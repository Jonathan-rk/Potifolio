import type { ReactNode } from "react";
import { reveal } from "../lib/reveal";
import styles from "./SectionHeading.module.css";

interface SectionHeadingProps {
  id: string;
  index: string;
  title: string;
  lead?: string;
  aside?: ReactNode;
}

export function SectionHeading({ id, index, title, lead, aside }: SectionHeadingProps) {
  return (
    <header className={styles.heading} {...reveal()}>
      <div className={styles.text}>
        <p className="label">{index}</p>
        <h2 id={id} className={styles.title}>
          {title}
        </h2>
        {lead && <p className={styles.lead}>{lead}</p>}
      </div>
      {aside && <div className={styles.aside}>{aside}</div>}
    </header>
  );
}
