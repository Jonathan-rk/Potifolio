import type { StudyProject } from "../data/projects";
import { useI18n } from "../i18n/I18nProvider";
import { reveal } from "../lib/reveal";
import { Icon } from "./Icon";
import styles from "./ProjectRow.module.css";

export function ProjectRow({ project, index = 0 }: { project: StudyProject; index?: number }) {
  const { t, pick } = useI18n();
  return (
    <li className={styles.row} {...reveal(index)}>
      <img className={styles.thumb} src={project.image} alt="" width={160} height={90} loading="lazy" decoding="async" />
      <div className={styles.text}>
        <h3 className={styles.title}>{project.name}</h3>
        <p className={styles.summary}>{pick(project.summary)}</p>
      </div>
      <p className={`label ${styles.tags}`}>{project.tags}</p>
      <a className={styles.demo} href={project.demo} target="_blank" rel="noopener noreferrer">
        {t.others.demo}
        <span className="visually-hidden">
          {" "}
          — {project.name} {t.a11y.opensNewTab}
        </span>
        <Icon name="arrowUpRight" size={16} />
      </a>
    </li>
  );
}
