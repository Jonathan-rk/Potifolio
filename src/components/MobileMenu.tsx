import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Link, type To } from "react-router-dom";
import { PROFILE, whatsappUrl } from "../data/profile";
import { useI18n } from "../i18n/I18nProvider";
import { Button } from "./Button";
import { Icon } from "./Icon";
import { LanguageSwitch } from "./LanguageSwitch";
import styles from "./MobileMenu.module.css";

interface MobileMenuProps {
  items: { id: string; label: string; to: To }[];
  onClose: () => void;
}

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Full-screen navigation for small screens: focus is trapped inside, Esc closes it.
 * Rendered in a portal: the sticky header uses backdrop-filter, which would otherwise
 * become the containing block of this fixed panel and clip it to the header height.
 */
export function MobileMenu({ items, onClose }: MobileMenuProps) {
  const { t } = useI18n();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const panel = panelRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel?.querySelector<HTMLElement>(FOCUSABLE)?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !panel) return;
      const focusables = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE));
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  return createPortal(
    <div id="mobile-menu" ref={panelRef} role="dialog" aria-modal="true" aria-label={t.a11y.mainNav} className={styles.panel}>
      <div className={styles.top}>
        <LanguageSwitch />
        <button type="button" className={styles.close} aria-label={t.a11y.closeMenu} onClick={onClose}>
          <Icon name="close" size={20} />
        </button>
      </div>
      <nav aria-label={t.a11y.mainNav}>
        <ul className={styles.list}>
          {items.map((item, i) => (
            <li key={item.id}>
              <Link to={item.to} className={styles.link} onClick={onClose}>
                <span className="label">0{i + 1}</span>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className={styles.bottom}>
        <Button href={PROFILE.resumePdf} download variant="primary">
          <Icon name="download" size={16} />
          {t.hero.ctaResume}
        </Button>
        <div className={styles.social}>
          <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <Icon name="linkedin" size={20} />
          </a>
          <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <Icon name="github" size={20} />
          </a>
          <a href={whatsappUrl(t.contact.whatsappMessage)} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
            <Icon name="whatsapp" size={20} />
          </a>
        </div>
      </div>
    </div>,
    document.body,
  );
}
