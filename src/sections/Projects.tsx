import { useState } from "react";
import { FeaturedCard } from "../components/FeaturedCard";
import { Icon } from "../components/Icon";
import { ProjectRow } from "../components/ProjectRow";
import { SectionHeading } from "../components/SectionHeading";
import { PROFILE } from "../data/profile";
import { FEATURED_PROJECTS, filterStudyProjects, STUDY_PROJECTS, type ProjectCategory } from "../data/projects";
import { useI18n } from "../i18n/I18nProvider";
import { reveal } from "../lib/reveal";
import styles from "./Projects.module.css";

const FILTERS: readonly (ProjectCategory | "all")[] = ["all", "react", "javascript", "sites"];

export function Projects() {
  const { t } = useI18n();
  const [filter, setFilter] = useState<ProjectCategory | "all">("all");
  const visible = filterStudyProjects(STUDY_PROJECTS, filter);

  return (
    <section id="projetos" className="section" aria-labelledby="projetos-title">
      <div className="container">
        <SectionHeading id="projetos-title" index={t.featured.index} title={t.featured.title} lead={t.featured.lead} />
        <div className={styles.featured}>
          {FEATURED_PROJECTS.map((p, i) => (
            <FeaturedCard key={p.slug} project={p} index={i} />
          ))}
        </div>

        <div className={styles.others}>
          <SectionHeading
            id="outros-title"
            index={t.others.index}
            title={t.others.title}
            lead={t.others.lead}
            aside={
              <div role="group" aria-label={t.others.filterLabel} className={styles.filters}>
                {FILTERS.map((f) => (
                  <button
                    key={f}
                    type="button"
                    aria-pressed={filter === f}
                    className={styles.filter}
                    onClick={() => setFilter(f)}
                  >
                    {t.others.filters[f]}
                  </button>
                ))}
              </div>
            }
          />
          {visible.length > 0 ? (
            <ul className={`project-list ${styles.list}`} aria-live="polite">
              {visible.map((p, i) => (
                <ProjectRow key={p.id} project={p} index={i} />
              ))}
            </ul>
          ) : (
            <p className="muted">{t.others.empty}</p>
          )}
          <a {...reveal()} className={styles.github} href={PROFILE.github} target="_blank" rel="noopener noreferrer">
            <Icon name="github" size={18} />
            {t.others.allOnGithub}
            <Icon name="arrowUpRight" size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
