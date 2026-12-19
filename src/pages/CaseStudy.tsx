import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { Button } from "../components/Button";
import { Icon } from "../components/Icon";
import { StatusPill } from "../components/StatusPill";
import { FEATURED_PROJECTS, findFeaturedProject } from "../data/projects";
import { useI18n } from "../i18n/I18nProvider";
import { reveal } from "../lib/reveal";
import { NotFound } from "./NotFound";
import styles from "./CaseStudy.module.css";

export function CaseStudy() {
  const { slug } = useParams();
  const { t, pick } = useI18n();
  const project = findFeaturedProject(slug);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [slug]);

  if (!project) return <NotFound title={t.caseStudy.notFoundTitle} lead={t.caseStudy.notFoundLead} />;

  const index = FEATURED_PROJECTS.indexOf(project);
  const next = FEATURED_PROJECTS[(index + 1) % FEATURED_PROJECTS.length];
  const cs = project.caseStudy;

  return (
    <article className={`container ${styles.page}`} aria-labelledby="case-title">
      <Link to={{ pathname: "/", hash: "#projetos" }} className={`${styles.back} enter`}>
        <Icon name="arrowLeft" size={16} />
        {t.caseStudy.back}
      </Link>

      <header className={`${styles.header} enter enter-2`}>
        <p className="label">{pick(project.category)}</p>
        <h1 id="case-title" className={styles.title}>
          {project.name}
        </h1>
        <p className={styles.lead}>{pick(project.summary)}</p>
      </header>

      <dl className={`${styles.facts} enter enter-3`}>
        <div>
          <dt className="label">{t.featured.role}</dt>
          <dd>{pick(project.role)}</dd>
        </div>
        <div>
          <dt className="label">{t.caseStudy.status}</dt>
          <dd>
            <StatusPill tone={project.status === "live" ? "success" : "warning"}>
              {project.status === "live" ? t.status.live : t.status.building}
            </StatusPill>
          </dd>
        </div>
        <div>
          <dt className="label">{t.featured.focus}</dt>
          <dd>{pick(project.focus)}</dd>
        </div>
        {project.url && (
          <div>
            <dt className="label">{t.caseStudy.link}</dt>
            <dd>
              <a href={project.url} target="_blank" rel="noopener noreferrer" className={styles.extLink}>
                {project.url.replace(/^https?:\/\//, "")} <Icon name="arrowUpRight" size={14} />
                <span className="visually-hidden">{t.a11y.opensNewTab}</span>
              </a>
            </dd>
          </div>
        )}
      </dl>

      <img className={`${styles.cover} enter-photo`} src={project.image} alt="" width={1200} height={675} fetchPriority="high" />

      <div className={styles.content}>
        <section aria-labelledby="cs-context" {...reveal()}>
          <h2 id="cs-context">{t.caseStudy.context}</h2>
          <p>{pick(cs.context)}</p>
        </section>
        <section aria-labelledby="cs-built" {...reveal()}>
          <h2 id="cs-built">{t.caseStudy.built}</h2>
          <ul>
            {pick(cs.built).map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="cs-principles" {...reveal()}>
          <h2 id="cs-principles">{t.caseStudy.principles}</h2>
          <ul>
            {pick(cs.principles).map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="cs-next" {...reveal()}>
          <h2 id="cs-next">{t.caseStudy.next}</h2>
          <p>{pick(cs.next)}</p>
        </section>
      </div>

      {next && next.slug !== project.slug && (
        <nav {...reveal()} className={styles.nextNav} aria-label={t.caseStudy.nextProject}>
          <p className="label">{t.caseStudy.nextProject}</p>
          <Button variant="secondary" to={`/projetos/${next.slug}`}>
            {next.name}
            <Icon name="arrowRight" size={16} />
          </Button>
        </nav>
      )}
    </article>
  );
}
