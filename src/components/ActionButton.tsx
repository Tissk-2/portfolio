import Link from "next/link";
import type { ReactNode } from "react";

interface BaseProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "sheet-primary" | "sheet-secondary";
  size?: "md" | "sm";
  className?: string;
  ariaLabel?: string;
  cue?: string;
}

type ButtonProps =
  | (BaseProps & {
      href: string;
      external?: boolean;
      download?: string;
      onClick?: never;
      type?: never;
    })
  | (BaseProps & {
      href?: never;
      external?: never;
      download?: never;
      onClick?: () => void;
      type?: "button" | "submit" | "reset";
    });

export function ActionButton({
  children,
  variant = "primary",
  size = "md",
  className = "",
  ariaLabel,
  cue,
  href,
  external,
  download,
  onClick,
  type = "button",
}: ButtonProps) {
  const classes = `btn btn--${variant}${size === "sm" ? " btn--sm" : ""}${
    className ? ` ${className}` : ""
  }`;
  const inner = (
    <>
      <span className="btn__fill" aria-hidden="true" />
      <span className="btn__content">{children}</span>
    </>
  );

  if (typeof href === "string") {
    if (
      external ||
      download ||
      href.startsWith("mailto:") ||
      href.startsWith("http")
    ) {
      return (
        <a
          href={href}
          className={classes}
          aria-label={ariaLabel}
          target={external && !download ? "_blank" : undefined}
          rel={external && !download ? "noopener noreferrer" : undefined}
          download={download}
          data-no-transition={download ? "" : undefined}
          data-fill
        >
          {inner}
        </a>
      );
    }
    return (
      <Link
        href={href}
        prefetch={false}
        className={classes}
        aria-label={ariaLabel}
        data-cue={cue}
        data-fill
      >
        {inner}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      aria-label={ariaLabel}
      onClick={onClick}
      data-fill
    >
      {inner}
    </button>
  );
}
