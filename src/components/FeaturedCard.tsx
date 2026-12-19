import { Link } from "react-router-dom";
import type { FeaturedProject } from "../data/projects";
import { useI18n } from "../i18n/I18nProvider";
import { reveal } from "../lib/reveal";
import { Icon } from "./Icon";
import { StatusPill } from "./StatusPill";
import styles from "./FeaturedCard.module.css";

export function FeaturedCard({ project, index = 0 }: { project: FeaturedProject; index?: number }) {
  const { t, pick } = useI18n();
  const caseUrl = `/projetos/${project.slug}`;
  const titleId = `project-${project.slug}`;

  return (
    <article className={styles.card} aria-labelledby={titleId} {...reveal(index, "scale")}>
      <Link to={caseUrl} className={styles.media} tabIndex={-1} aria-hidden="true">
        <img src={project.image} alt="" width={1200} height={675} loading="lazy" decoding="async" />
      </Link>
      <div className={styles.body}>
        <div className={styles.meta}>
          <span className="label">{pick(project.category)}</span>
          <StatusPill tone={project.status === "live" ? "success" : "warning"}>
            {project.status === "live" ? t.status.live : t.status.building}
          </StatusPill>
        </div>
        <h3 id={titleId} className={styles.title}>
          {project.name}
        </h3>
        <p className={styles.summary}>{pick(project.summary)}</p>
        <dl className={styles.facts}>
          <div>
            <dt className="label">{t.featured.role}</dt>
            <dd>{pick(project.role)}</dd>
          </div>
          <div>
            <dt className="label">{t.featured.focus}</dt>
            <dd>{pick(project.focus)}</dd>
          </div>
        </dl>
        <div className={styles.actions}>
          <Link to={caseUrl} className={styles.primaryLink}>
            {t.featured.readCase} <span className="visually-hidden">— {project.name}</span>
            <Icon name="arrowRight" size={16} />
          </Link>
          {project.url && (
            <a href={project.url} target="_blank" rel="noopener noreferrer" className={styles.secondaryLink}>
              {project.url.replace(/^https?:\/\//, "")}
              <span className="visually-hidden"> {t.a11y.opensNewTab}</span>
              <Icon name="arrowUpRight" size={14} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
