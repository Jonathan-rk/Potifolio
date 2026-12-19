import { CopyEmailButton } from "../components/CopyEmailButton";
import { Icon, type IconName } from "../components/Icon";
import { PROFILE, whatsappUrl } from "../data/profile";
import { useI18n } from "../i18n/I18nProvider";
import { reveal } from "../lib/reveal";
import styles from "./Contact.module.css";

export function Contact() {
  const { t } = useI18n();
  const channels: { name: string; href: string; icon: IconName; detail: string }[] = [
    { name: "LinkedIn", href: PROFILE.linkedin, icon: "linkedin", detail: "in/jonathan-redmerski-kalinoski" },
    { name: "GitHub", href: PROFILE.github, icon: "github", detail: "@Jonathan-rk" },
    { name: "WhatsApp", href: whatsappUrl(t.contact.whatsappMessage), icon: "whatsapp", detail: PROFILE.phoneDisplay },
  ];

  return (
    <section id="contato" className="section" aria-labelledby="contato-title">
      <div className="container">
        <div className={styles.panel} {...reveal(0, "scale")}>
          <p className="label">{t.contact.index}</p>
          <h2 id="contato-title" className={styles.title}>
            {t.contact.title}
          </h2>
          <p className={styles.lead}>{t.contact.lead}</p>
          <div className={styles.emailRow}>
            <a href={`mailto:${PROFILE.email}`} className={styles.email}>
              <Icon name="mail" size={20} />
              {PROFILE.email}
            </a>
            <CopyEmailButton email={PROFILE.email} />
          </div>
          <ul className={styles.channels}>
            {channels.map((c, i) => (
              <li key={c.name} {...reveal(i + 2)}>
                <a href={c.href} target="_blank" rel="noopener noreferrer" className={styles.channel}>
                  <Icon name={c.icon} size={20} />
                  <span>
                    <strong>{c.name}</strong>
                    <span className={styles.detail}>{c.detail}</span>
                  </span>
                  <Icon name="arrowUpRight" size={16} className={styles.arrow} />
                  <span className="visually-hidden">{t.a11y.opensNewTab}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
