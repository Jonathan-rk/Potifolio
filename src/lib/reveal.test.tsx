import { act, render, screen } from "@testing-library/react";
import { useState } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { READY_CLASS, REVEALED_CLASS, reveal, useScrollReveal } from "./reveal";

type Callback = (entries: Partial<IntersectionObserverEntry>[]) => void;

let observers: { callback: Callback; observed: Set<Element> }[] = [];

class FakeIntersectionObserver {
  private record: { callback: Callback; observed: Set<Element> };
  constructor(callback: Callback) {
    this.record = { callback, observed: new Set() };
    observers.push(this.record);
  }
  observe(el: Element) { this.record.observed.add(el); }
  unobserve(el: Element) { this.record.observed.delete(el); }
  disconnect() { this.record.observed.clear(); }
}

function enterViewport(el: Element) {
  act(() => {
    for (const o of observers) if (o.observed.has(el)) o.callback([{ target: el, isIntersecting: true }]);
  });
}

function mockReducedMotion(reduce: boolean) {
  vi.stubGlobal("matchMedia", (query: string) => ({ matches: reduce && query.includes("reduce"), media: query }));
}

function Demo() {
  const [extra, setExtra] = useState(false);
  useScrollReveal();
  return (
    <>
      <p {...reveal(2, "scale")}>first</p>
      <button type="button" onClick={() => setExtra(true)}>add</button>
      {extra && <p {...reveal()}>later</p>}
    </>
  );
}

describe("reveal()", () => {
  it("marks the element with its variant and stagger index", () => {
    expect(reveal(3, "fade")).toEqual({ "data-reveal": "fade", style: { "--reveal-i": 3 } });
    expect(reveal()).toEqual({ "data-reveal": "up", style: { "--reveal-i": 0 } });
  });
});

describe("useScrollReveal", () => {
  beforeEach(() => {
    observers = [];
    vi.stubGlobal("IntersectionObserver", FakeIntersectionObserver);
    mockReducedMotion(false);
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    document.documentElement.classList.remove(READY_CLASS);
  });

  it("reveals an element once it enters the viewport and stops watching it", () => {
    render(<Demo />);
    const el = screen.getByText("first");
    expect(document.documentElement).toHaveClass(READY_CLASS);
    expect(el).not.toHaveClass(REVEALED_CLASS);

    enterViewport(el);

    expect(el).toHaveClass(REVEALED_CLASS);
    expect(observers.some((o) => o.observed.has(el))).toBe(false);
  });

  it("also watches elements added after the first render", async () => {
    render(<Demo />);
    act(() => screen.getByRole("button", { name: "add" }).click());
    const later = await screen.findByText("later");
    // MutationObserver callbacks run as microtasks.
    await act(async () => {});

    enterViewport(later);

    expect(later).toHaveClass(REVEALED_CLASS);
  });

  it("shows elements that a jump scrolled past without ever intersecting", async () => {
    render(<Demo />);
    const el = screen.getByText("first");
    vi.spyOn(el, "getBoundingClientRect").mockReturnValue({ top: -500, bottom: -400 } as DOMRect);

    await act(async () => {
      window.dispatchEvent(new Event("scroll"));
      await new Promise((r) => requestAnimationFrame(() => r(null)));
    });

    expect(el).toHaveClass(REVEALED_CLASS);
  });

  it("does nothing when the user prefers reduced motion", () => {
    mockReducedMotion(true);
    render(<Demo />);
    expect(observers).toHaveLength(0);
    expect(document.documentElement).not.toHaveClass(READY_CLASS);
  });

  it("removes the ready class on unmount so content is never left hidden", () => {
    const { unmount } = render(<Demo />);
    unmount();
    expect(document.documentElement).not.toHaveClass(READY_CLASS);
  });
});
