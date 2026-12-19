import { Link } from "react-router-dom";
import { AvatarPhoto } from "../components/AvatarPhoto";
import { Button } from "../components/Button";
import { Icon } from "../components/Icon";
import { StatusPill } from "../components/StatusPill";
import { PROFILE } from "../data/profile";
import { useI18n } from "../i18n/I18nProvider";
import styles from "./Hero.module.css";

export function Hero() {
  const { t } = useI18n();
  return (
    <section className={`container ${styles.hero}`} aria-labelledby="hero-title">
      <div className={styles.copy}>
        <div className={`${styles.intro} enter`}>
          <span className={styles.avatarSlot}>
            <AvatarPhoto />
          </span>
          <StatusPill tone="success">{t.hero.status}</StatusPill>
        </div>
        <p className="label enter enter-2">{t.hero.eyebrow}</p>
        <h1 id="hero-title" className={`${styles.title} enter enter-2`}>
          {t.hero.titleStart}
          <span className={styles.highlight}>{t.hero.titleHighlight}</span>
        </h1>
        <p className={`${styles.lead} enter enter-3`}>{t.hero.lead}</p>
        <div className={`${styles.ctas} enter enter-4`}>
          <Button variant="primary" to="/#projetos">
            {t.hero.ctaProjects}
            <Icon name="arrowRight" size={16} />
          </Button>
          <Button variant="secondary" href={PROFILE.resumePdf} download>
            <Icon name="download" size={16} />
            {t.hero.ctaResume}
          </Button>
        </div>
        <div className={`${styles.social} enter enter-5`}>
          <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <Icon name="linkedin" size={20} />
          </a>
          <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <Icon name="github" size={20} />
          </a>
          <Link to={PROFILE.resumePage} className={styles.resumeLink}>
            {t.nav.resume} online
            <Icon name="arrowUpRight" size={14} />
          </Link>
        </div>
      </div>

      <div className={styles.visual}>
        <img
          src={PROFILE.photo}
          alt={t.hero.photoAlt}
          width={640}
          height={800}
          fetchPriority="high"
          className={`${styles.photo} enter-photo`}
        />
        <dl className={`${styles.facts} enter enter-5`}>
          {t.hero.facts.map((f) => (
            <div key={f.label}>
              <dt className="label">{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
