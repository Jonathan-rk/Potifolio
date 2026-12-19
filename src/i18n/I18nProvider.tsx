import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { STRINGS, type Strings } from "./strings";
import { isLocale, type Locale, type Localized } from "./types";

const STORAGE_KEY = "lang";

interface I18nValue {
  lang: Locale;
  setLang: (lang: Locale) => void;
  t: Strings;
  pick: <T>(value: Localized<T>) => T;
}

const I18nContext = createContext<I18nValue | null>(null);

function readInitialLocale(): Locale {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (isLocale(saved)) return saved;
  } catch {
    /* storage unavailable (private mode) — fall back to browser language */
  }
  return typeof navigator !== "undefined" && navigator.language?.toLowerCase().startsWith("en") ? "en" : "pt";
}

export function I18nProvider({ children, initialLocale }: { children: ReactNode; initialLocale?: Locale }) {
  const [lang, setLangState] = useState<Locale>(() => initialLocale ?? readInitialLocale());

  const setLang = useCallback((next: Locale) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore persistence failure; the choice still applies for this visit */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
    document.title = STRINGS[lang].meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", STRINGS[lang].meta.description);
  }, [lang]);

  const value = useMemo<I18nValue>(
    () => ({ lang, setLang, t: STRINGS[lang], pick: (v) => v[lang] }),
    [lang, setLang],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside <I18nProvider>");
  return ctx;
}
