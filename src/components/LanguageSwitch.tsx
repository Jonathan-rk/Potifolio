import { useI18n } from "../i18n/I18nProvider";
import { LOCALES } from "../i18n/types";
import styles from "./LanguageSwitch.module.css";

const LABEL = { pt: "PT", en: "EN" } as const;
const FULL = { pt: "Português", en: "English" } as const;

export function LanguageSwitch({ className }: { className?: string }) {
  const { lang, setLang, t } = useI18n();
  return (
    <div role="group" aria-label={t.a11y.language} className={[styles.switch, className].filter(Boolean).join(" ")}>
      {LOCALES.map((l) => (
        <button
          key={l}
          type="button"
          lang={l === "pt" ? "pt-BR" : "en"}
          aria-pressed={lang === l}
          aria-label={FULL[l]}
          className={styles.option}
          onClick={() => setLang(l)}
        >
          {LABEL[l]}
        </button>
      ))}
    </div>
  );
}
