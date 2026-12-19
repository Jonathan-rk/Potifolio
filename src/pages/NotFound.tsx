import { Button } from "../components/Button";
import { useI18n } from "../i18n/I18nProvider";

export function NotFound({ title, lead }: { title?: string; lead?: string }) {
  const { t } = useI18n();
  return (
    <section className="container" style={{ paddingBlock: "var(--section-gap)", display: "grid", gap: "var(--space-6)", justifyItems: "start" }}>
      <p className="label">404</p>
      <h1 style={{ fontSize: "var(--fs-h1)" }}>{title ?? t.notFound.title}</h1>
      <p className="muted">{lead ?? t.notFound.lead}</p>
      <Button to="/">{t.notFound.home}</Button>
    </section>
  );
}
