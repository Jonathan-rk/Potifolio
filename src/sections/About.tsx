import { Icon } from "../components/Icon";
import { SectionHeading } from "../components/SectionHeading";
import { STACK } from "../data/profile";
import { useI18n } from "../i18n/I18nProvider";
import { reveal } from "../lib/reveal";
import styles from "./About.module.css";

export function About() {
  const { t } = useI18n();
  const groups = [
    { key: "front", title: t.about.groups.front, items: STACK.front },
    { key: "back", title: t.about.groups.back, items: STACK.back },
    { key: "tools", title: t.about.groups.tools, items: STACK.tools },
  ] as const;

  return (
    <section id="sobre" className="section" aria-labelledby="sobre-title">
      <div className="container">
        <SectionHeading id="sobre-title" index={t.about.index} title={t.about.title} />
        {/* DOM order = reading order; the grid only rearranges on wide screens. */}
        <div className={styles.bento}>
          <article className={`${styles.tile} ${styles.bio}`} {...reveal(0, "scale")}>
            {t.about.bio.map((p, i) => (
              <p key={i} className={i === 0 ? styles.bioLead : "muted"}>
                {p}
              </p>
            ))}
            <ul className={styles.facts}>
              {t.about.facts.map((f, i) => (
                <li key={f}>
                  {i === 0 && <Icon name="pin" size={14} />}
                  {f}
                </li>
              ))}
            </ul>
          </article>

          <article className={`${styles.tile} ${styles.stack}`} aria-labelledby="stack-title" {...reveal(1, "scale")}>
            <h3 id="stack-title" className="label">
              {t.about.stackTitle}
            </h3>
            {groups.map((g) => (
              <div key={g.key} className={styles.group}>
                <h4 className={styles.groupTitle}>{g.title}</h4>
                <ul className={styles.tags}>
                  {g.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </article>

          <article className={`${styles.tile} ${styles.soft}`} aria-labelledby="soft-title" {...reveal(2, "scale")}>
            <h3 id="soft-title" className="label">
              {t.about.softTitle}
            </h3>
            <ul className={styles.softList}>
              {t.about.soft.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
