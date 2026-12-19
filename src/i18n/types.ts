export type Locale = "pt" | "en";

export const LOCALES: readonly Locale[] = ["pt", "en"] as const;

/** A value available in every supported locale. */
export type Localized<T = string> = Record<Locale, T>;

export function isLocale(value: unknown): value is Locale {
  return value === "pt" || value === "en";
}
