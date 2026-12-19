import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router-dom";
import styles from "./Button.module.css";

export type ButtonVariant = "primary" | "secondary" | "ghost";

interface Common {
  variant?: ButtonVariant;
  children: ReactNode;
  className?: string;
}

type AsButton = Common & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined; to?: undefined };
type AsAnchor = Common & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; to?: undefined };
type AsRouterLink = Common & { to: string; href?: undefined; onClick?: () => void };

export type ButtonProps = AsButton | AsAnchor | AsRouterLink;

function classes(variant: ButtonVariant, extra?: string): string {
  return [styles.button, styles[variant], extra].filter(Boolean).join(" ");
}

/** One visual button, rendered as <button>, <a> or a router <Link> depending on props. */
export function Button(props: ButtonProps) {
  const { variant = "primary", className, children } = props;
  const cls = classes(variant, className);

  if (props.to !== undefined) {
    return (
      <Link to={props.to} className={cls} onClick={props.onClick}>
        {children}
      </Link>
    );
  }
  if (props.href !== undefined) {
    const { variant: _v, className: _c, children: _ch, ...anchor } = props as AsAnchor;
    return (
      <a {...anchor} className={cls}>
        {children}
      </a>
    );
  }
  const { variant: _v, className: _c, children: _ch, ...button } = props as AsButton;
  return (
    <button type="button" {...button} className={cls}>
      {children}
    </button>
  );
}
