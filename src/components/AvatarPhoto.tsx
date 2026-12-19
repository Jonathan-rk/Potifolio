import { useRef } from "react";
import { PROFILE } from "../data/profile";
import { useI18n } from "../i18n/I18nProvider";
import { Icon } from "./Icon";
import styles from "./AvatarPhoto.module.css";

/**
 * Small round photo for narrow screens, where the big hero photo is hidden to save space.
 * Tapping it opens the full photo in a native modal dialog (focus trap and Esc come built in).
 */
export function AvatarPhoto() {
  const { t } = useI18n();
  const dialogRef = useRef<HTMLDialogElement>(null);

  const open = () => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
  };
  const close = () => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
  };

  return (
    <>
      <button type="button" className={styles.avatar} onClick={open} aria-haspopup="dialog">
        <img src={PROFILE.photo} alt="" width={64} height={64} />
        <span className="visually-hidden">{t.hero.viewPhoto}</span>
        <span className={styles.zoom} aria-hidden="true">
          <Icon name="expand" size={12} />
        </span>
      </button>

      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-label={t.hero.photoAlt}
        // A click on the backdrop lands on the <dialog> itself, not on its content.
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        <img src={PROFILE.photo} alt={t.hero.photoAlt} width={640} height={800} className={styles.full} />
        <button type="button" className={styles.close} onClick={close} aria-label={t.hero.closePhoto}>
          <Icon name="close" size={20} />
        </button>
      </dialog>
    </>
  );
}
