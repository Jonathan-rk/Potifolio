import { render } from "@testing-library/react";
import type { ReactElement } from "react";
import { MemoryRouter } from "react-router-dom";
import { I18nProvider } from "../i18n/I18nProvider";
import type { Locale } from "../i18n/types";
import { ThemeProvider } from "../lib/theme";

export function renderWithProviders(ui: ReactElement, { route = "/", locale = "pt" }: { route?: string; locale?: Locale } = {}) {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <ThemeProvider>
        <I18nProvider initialLocale={locale}>{ui}</I18nProvider>
      </ThemeProvider>
    </MemoryRouter>,
  );
}
