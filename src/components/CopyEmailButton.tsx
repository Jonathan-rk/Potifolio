import { useEffect, useRef, useState } from "react";
import { useI18n } from "../i18n/I18nProvider";
import { Button } from "./Button";
import { Icon } from "./Icon";

type CopyState = "idle" | "copied" | "error";
const RESET_MS = 2500;

/** Copies the email in one click; the result is announced to screen readers. */
export function CopyEmailButton({ email }: { email: string }) {
  const { t } = useI18n();
  const [state, setState] = useState<CopyState>("idle");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    try {
      if (!navigator.clipboard) throw new Error("Clipboard API unavailable");
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("error");
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), RESET_MS);
  }

  return (
    <>
      <Button variant="primary" onClick={copy}>
        <Icon name={state === "copied" ? "check" : "copy"} size={16} />
        {state === "copied" ? t.contact.copied : t.contact.copy}
      </Button>
      <span role="status" className={state === "error" ? undefined : "visually-hidden"}>
        {state === "copied" && t.contact.copied}
        {state === "error" && `${t.contact.copyError} ${email}`}
      </span>
    </>
  );
}
