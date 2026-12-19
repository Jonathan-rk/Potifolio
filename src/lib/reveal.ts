import { useEffect, type CSSProperties } from "react";

/** Elements marked with `data-reveal` animate in the first time they scroll into view. */
export const REVEAL_SELECTOR = "[data-reveal]";
export const REVEALED_CLASS = "is-revealed";
export const READY_CLASS = "reveal-ready";

export type RevealVariant = "up" | "scale" | "fade";

/**
 * Props that mark an element for the scroll reveal.
 * `index` staggers siblings: each step waits a little longer (see --reveal-i in global.css).
 */
export function reveal(index = 0, variant: RevealVariant = "up") {
  return {
    "data-reveal": variant,
    style: { "--reveal-i": index } as CSSProperties,
  };
}

function prefersReducedMotion() {
  return typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Watches every `[data-reveal]` element, including ones added later (route changes, filters),
 * and adds `is-revealed` once it enters the viewport. Content stays visible without JS,
 * without IntersectionObserver and with reduced motion: the hiding CSS only applies under `.reveal-ready`.
 */
export function useScrollReveal() {
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined" || prefersReducedMotion()) return;

    const root = document.documentElement;
    const pending = new Set<Element>();
    const show = (el: Element) => {
      el.classList.add(REVEALED_CLASS);
      pending.delete(el);
      io.unobserve(el);
    };
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) show(entry.target);
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0 },
    );

    // A jump (anchor link, fast fling) can skip an element without it ever intersecting:
    // anything already above the viewport is shown, so scrolling back up never finds a gap.
    let frame = 0;
    const catchUp = () => {
      frame = 0;
      pending.forEach((el) => {
        if (!el.isConnected) pending.delete(el);
        else if (el.getBoundingClientRect().bottom < 0) show(el);
      });
    };
    const onScroll = () => {
      if (!frame && pending.size > 0) frame = requestAnimationFrame(catchUp);
    };

    const observe = (el: Element) => {
      if (el.classList.contains(REVEALED_CLASS)) return;
      pending.add(el);
      io.observe(el);
    };
    const scan = (node: ParentNode) => node.querySelectorAll(REVEAL_SELECTOR).forEach(observe);

    const mo = new MutationObserver((mutations) => {
      for (const m of mutations) {
        m.addedNodes.forEach((node) => {
          if (!(node instanceof Element)) return;
          if (node.matches(REVEAL_SELECTOR)) observe(node);
          scan(node);
        });
      }
    });

    scan(document);
    mo.observe(document.body, { childList: true, subtree: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    root.classList.add(READY_CLASS);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
      mo.disconnect();
      root.classList.remove(READY_CLASS);
    };
  }, []);
}
