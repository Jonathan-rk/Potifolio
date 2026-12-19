import { SectionHeading } from "../components/SectionHeading";
import { JOURNEY } from "../data/journey";
import { useI18n } from "../i18n/I18nProvider";
import { reveal } from "../lib/reveal";
import styles from "./Journey.module.css";

export function Journey() {
  const { t, pick } = useI18n();
  return (
    <section id="jornada" className="section" aria-labelledby="jornada-title">
      <div className="container">
        <SectionHeading id="jornada-title" index={t.journey.index} title={t.journey.title} />
        <ol className={styles.timeline}>
          {JOURNEY.map((item, i) => (
            <li
              key={item.id}
              className={styles.item}
              data-current={item.current ? "true" : undefined}
              {...reveal(i)}
            >
              <p className={`label ${styles.period}`}>
                {pick(item.period)}
                {item.current && <span className={styles.now}>{t.journey.now}</span>}
              </p>
              <div className={styles.body}>
                <h3 className={styles.title}>{pick(item.title)}</h3>
                <p className={styles.org}>{pick(item.org)}</p>
              </div>
              <p className={styles.description}>{pick(item.description)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
