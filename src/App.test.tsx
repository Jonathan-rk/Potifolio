import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { App } from "./App";
import { renderWithProviders } from "./test/render";

beforeAll(() => {
  // jsdom lacks these browser APIs.
  window.scrollTo = vi.fn();
  Element.prototype.scrollIntoView = vi.fn();
});

beforeEach(() => localStorage.clear());

describe("home page", () => {
  test("shows name, availability and the two primary calls to action", () => {
    renderWithProviders(<App />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Construo produtos web");
    expect(screen.getByText("Disponível para oportunidades")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Ver projetos/ })).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: /Baixar currículo/ })[0]).toHaveAttribute("href", "/curriculo.pdf");
  });

  test("lists both SaaS as personal projects with case-study links", () => {
    renderWithProviders(<App />);
    for (const name of ["Ordemo", "Chamou"]) {
      const card = screen.getByRole("article", { name });
      expect(within(card).getByText("Projeto próprio · do zero ao deploy")).toBeInTheDocument();
      expect(within(card).getByRole("link", { name: new RegExp(`Ler estudo de caso — ${name}`) })).toHaveAttribute(
        "href",
        `/projetos/${name.toLowerCase()}`,
      );
    }
  });

  test("filters study projects and reflects the active filter", async () => {
    const user = userEvent.setup();
    renderWithProviders(<App />);
    const group = screen.getByRole("group", { name: "Filtrar projetos" });
    const list = () => document.querySelector(".project-list") as HTMLElement;
    expect(within(list()).getAllByRole("listitem")).toHaveLength(6);

    await user.click(within(group).getByRole("button", { name: "React" }));
    expect(within(group).getByRole("button", { name: "React" })).toHaveAttribute("aria-pressed", "true");
    expect(within(list()).getAllByRole("listitem")).toHaveLength(1);
    expect(within(list()).getByText("Design Fusion")).toBeInTheDocument();
  });

  test("switches language to English and remembers the choice", async () => {
    const user = userEvent.setup();
    renderWithProviders(<App />);
    await user.click(screen.getAllByRole("button", { name: "English" })[0]!);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("I build web products");
    expect(localStorage.getItem("lang")).toBe("en");
    expect(document.documentElement.lang).toBe("en");
  });

  test("toggles the color theme", async () => {
    const user = userEvent.setup();
    renderWithProviders(<App />);
    await user.click(screen.getByRole("button", { name: "Ativar tema claro" }));
    expect(document.documentElement.dataset.theme).toBe("light");
    expect(localStorage.getItem("theme")).toBe("light");
    await user.click(screen.getByRole("button", { name: "Ativar tema escuro" }));
    expect(document.documentElement.dataset.theme).toBe("dark");
  });
});

describe("mobile menu", () => {
  test("opens as a dialog, closes with Escape and returns focus to the trigger", async () => {
    const user = userEvent.setup();
    renderWithProviders(<App />);
    const trigger = screen.getByRole("button", { name: "Abrir menu" });
    await user.click(trigger);
    const dialog = screen.getByRole("dialog");
    expect(within(dialog).getByRole("link", { name: /Contato/ })).toBeInTheDocument();
    expect(document.body.style.overflow).toBe("hidden");

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
    expect(document.body.style.overflow).toBe("");
  });

  test("keeps keyboard focus inside the dialog", async () => {
    const user = userEvent.setup();
    renderWithProviders(<App />);
    await user.click(screen.getByRole("button", { name: "Abrir menu" }));
    const dialog = screen.getByRole("dialog");
    const focusables = dialog.querySelectorAll<HTMLElement>("a[href], button");
    focusables[focusables.length - 1]!.focus();
    await user.tab();
    expect(focusables[0]).toHaveFocus();
    await user.tab({ shift: true });
    expect(focusables[focusables.length - 1]).toHaveFocus();
  });
});

describe("case study page", () => {
  test("renders the project story and links to the next project", () => {
    renderWithProviders(<App />, { route: "/projetos/ordemo" });
    expect(screen.getByRole("heading", { level: 1, name: "Ordemo" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "O que construí" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Chamou/ })).toHaveAttribute("href", "/projetos/chamou");
  });

  test("shows a not-found message for an unknown project", () => {
    renderWithProviders(<App />, { route: "/projetos/inexistente" });
    expect(screen.getByRole("heading", { name: "Projeto não encontrado" })).toBeInTheDocument();
  });
});

describe("other routes", () => {
  test("resume page shows every section of the resume", () => {
    renderWithProviders(<App />, { route: "/curriculo" });
    for (const heading of ["Resumo profissional", "Competências", "Projetos", "Experiência profissional", "Formação"]) {
      expect(screen.getByRole("heading", { name: heading })).toBeInTheDocument();
    }
    expect(screen.getByText("Ordemo — Projeto próprio")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Baixar PDF/ })).toHaveAttribute("href", "/curriculo.pdf");
  });

  test("unknown paths show the 404 page", () => {
    renderWithProviders(<App />, { route: "/nao-existe" });
    expect(screen.getByRole("heading", { name: "Página não encontrada" })).toBeInTheDocument();
  });
});
