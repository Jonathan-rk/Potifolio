import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "../components/Button";
import { Icon } from "../components/Icon";
import { PROFILE } from "../data/profile";
import { RESUME } from "../data/resume";
import styles from "./Resume.module.css";

/**
 * Printable resume (A4). `npm run resume:pdf` prints this route to public/curriculo.pdf.
 * Always light and Portuguese, like the source document.
 */
export function Resume() {
  useEffect(() => {
    document.title = `Currículo — ${PROFILE.name}`;
  }, []);

  return (
    <div className={styles.page}>
      <div className={styles.toolbar}>
        <Link to="/" className={styles.back}>
          <Icon name="arrowLeft" size={16} /> Voltar ao portfólio
        </Link>
        <div className={styles.toolbarActions}>
          <Button variant="secondary" onClick={() => window.print()}>
            Imprimir
          </Button>
          <Button variant="primary" href={PROFILE.resumePdf} download>
            <Icon name="download" size={16} /> Baixar PDF
          </Button>
        </div>
      </div>

      <main id="conteudo" className={styles.sheet} lang="pt-BR">
        <header className={styles.head}>
          <h1>{PROFILE.name}</h1>
          <p className={styles.headline}>{RESUME.headline}</p>
          <p className={styles.contacts}>
            <span>Joinville – SC</span>
            <a href={`tel:+${PROFILE.whatsappNumber}`}>{PROFILE.phoneDisplay}</a>
            <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            <a href={PROFILE.linkedin}>linkedin.com/in/jonathan-redmerski-kalinoski</a>
            <a href="https://jonathanrk.netlify.app">jonathanrk.netlify.app</a>
          </p>
        </header>

        <section>
          <h2>Resumo profissional</h2>
          <p>{RESUME.summary}</p>
        </section>

        <section>
          <h2>Competências</h2>
          <ul className={styles.skills}>
            {RESUME.skills.map((s) => (
              <li key={s.area}>
                <strong>{s.area}:</strong> {s.items}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2>Projetos</h2>
          {RESUME.projects.map((p) => (
            <div key={p.title} className={styles.entry}>
              <p className={styles.entryHead}>
                <strong>{p.title}</strong>
                <span>{p.meta}</span>
              </p>
              <ul>
                {p.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section>
          <h2>Experiência profissional</h2>
          {RESUME.experience.map((e) => (
            <div key={e.title} className={styles.entry}>
              <p className={styles.entryHead}>
                <strong>
                  {e.title} — {e.org}
                </strong>
                <span>{e.period}</span>
              </p>
              <ul>
                {e.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section>
          <h2>Formação</h2>
          <ul className={styles.skills}>
            {RESUME.education.map((e) => (
              <li key={e.title}>
                <strong>{e.title}</strong> — {e.detail}
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
