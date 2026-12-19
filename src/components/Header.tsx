import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { PROFILE } from "../data/profile";
import { useI18n } from "../i18n/I18nProvider";
import { useTheme } from "../lib/theme";
import { useActiveSection } from "../lib/useActiveSection";
import { useScrolled } from "../lib/useScrolled";
import { Button } from "./Button";
import { Icon } from "./Icon";
import { LanguageSwitch } from "./LanguageSwitch";
import { MobileMenu } from "./MobileMenu";
import styles from "./Header.module.css";

export const SECTION_IDS = ["projetos", "sobre", "jornada", "contato"] as const;
export type SectionId = (typeof SECTION_IDS)[number];

export function useNavItems() {
  const { t } = useI18n();
  const labels: Record<SectionId, string> = {
    projetos: t.nav.projects,
    sobre: t.nav.about,
    jornada: t.nav.journey,
    contato: t.nav.contact,
  };
  return SECTION_IDS.map((id) => ({ id, label: labels[id], to: { pathname: "/", hash: `#${id}` } }));
}

export function Header() {
  const { t } = useI18n();
  const { theme, toggleTheme } = useTheme();
  const { pathname } = useLocation();
  const items = useNavItems();
  const active = useActiveSection(SECTION_IDS, pathname === "/");
  const [menuOpen, setMenuOpen] = useState(false);
  const isScrolled = useScrolled();
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    menuButtonRef.current?.focus();
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <header className={styles.header} data-scrolled={isScrolled ? "true" : undefined}>
      <div className={`container ${styles.inner}`}>
        <Link to="/" className={styles.brand} aria-label={`${PROFILE.shortName} — início`}>
          <span className={styles.mark} aria-hidden="true">J</span>
          <span className={styles.brandName}>{PROFILE.shortName}</span>
        </Link>

        <nav aria-label={t.a11y.mainNav} className={styles.nav}>
          <ul className={styles.links}>
            {items.map((item) => (
              <li key={item.id}>
                <Link to={item.to} className={styles.link} aria-current={active === item.id ? "true" : undefined}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <LanguageSwitch className={styles.hideMobile} />
          <button
            type="button"
            className={styles.iconButton}
            onClick={toggleTheme}
            aria-label={theme === "dark" ? t.a11y.toLight : t.a11y.toDark}
          >
            <Icon name={theme === "dark" ? "sun" : "moon"} />
          </button>
          <Button variant="secondary" href={PROFILE.resumePdf} download className={styles.hideMobile}>
            <Icon name="download" size={16} />
            {t.nav.resume}
          </Button>
          <button
            ref={menuButtonRef}
            type="button"
            className={`${styles.iconButton} ${styles.menuButton}`}
            aria-label={t.a11y.openMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(true)}
          >
            <Icon name="menu" size={20} />
          </button>
        </div>
      </div>
      {menuOpen && <MobileMenu items={items} onClose={closeMenu} />}
    </header>
  );
}
