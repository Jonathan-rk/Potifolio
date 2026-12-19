import { PROFILE } from "../data/profile";
import { useI18n } from "../i18n/I18nProvider";
import styles from "./Footer.module.css";

export function Footer() {
  const { t } = useI18n();
  const year = new Date().getFullYear();
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p>
          © {year} {PROFILE.shortName}. {t.footer.rights}
        </p>
        <a href="#top" className={styles.top}>
          {t.footer.backToTop} ↑
        </a>
      </div>
    </footer>
  );
}
