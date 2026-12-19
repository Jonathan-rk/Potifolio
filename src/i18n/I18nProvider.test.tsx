import { render, screen } from "@testing-library/react";
import { I18nProvider, useI18n } from "./I18nProvider";

function Probe() {
  const { lang, t } = useI18n();
  return (
    <p>
      {lang}:{t.nav.projects}
    </p>
  );
}

beforeEach(() => localStorage.clear());

test("uses the saved language when present", () => {
  localStorage.setItem("lang", "en");
  render(
    <I18nProvider>
      <Probe />
    </I18nProvider>,
  );
  expect(screen.getByText("en:Projects")).toBeInTheDocument();
});

test("ignores invalid saved values and falls back to the browser language", () => {
  localStorage.setItem("lang", "fr");
  vi.spyOn(navigator, "language", "get").mockReturnValue("pt-BR");
  render(
    <I18nProvider>
      <Probe />
    </I18nProvider>,
  );
  expect(screen.getByText("pt:Projetos")).toBeInTheDocument();
});

test("useI18n throws a helpful error outside the provider", () => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  expect(() => render(<Probe />)).toThrow("useI18n must be used inside <I18nProvider>");
});
