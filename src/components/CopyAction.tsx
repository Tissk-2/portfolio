"use client";

import { useEffect, useRef, useState } from "react";
import { AlertIcon, CheckIcon, CopyIcon } from "./Icons";

interface CopyActionProps {
  value: string;
  label: string;
  ariaLabel?: string;
  copiedLabel?: string;
  variant?: "primary" | "secondary" | "sheet-primary" | "sheet-secondary" | "quiet";
  size?: "md" | "sm";
  mono?: boolean;
  className?: string;
}

type CopyState = "idle" | "copied" | "error";

export function CopyAction({
  value,
  label,
  ariaLabel,
  copiedLabel = "Copied",
  variant = "secondary",
  size = "md",
  mono = false,
  className = "",
}: CopyActionProps) {
  const [status, setStatus] = useState<CopyState>("idle");
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  async function handleCopy() {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    try {
      await navigator.clipboard.writeText(value);
      setStatus("copied");
    } catch {
      try {
        const input = document.createElement("textarea");
        input.value = value;
        input.setAttribute("readonly", "");
        input.style.position = "fixed";
        input.style.opacity = "0";
        document.body.appendChild(input);
        input.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(input);
        setStatus(ok ? "copied" : "error");
      } catch {
        setStatus("error");
      }
    }
    timerRef.current = window.setTimeout(() => setStatus("idle"), 2400);
  }

  const display =
    status === "copied"
      ? copiedLabel
      : status === "error"
        ? "Copy blocked"
        : label;

  const isQuiet = variant === "quiet";
  const classes = isQuiet
    ? `copy-quiet${status !== "idle" ? ` is-${status}` : ""}${
        className ? ` ${className}` : ""
      }`
    : `btn btn--${variant}${size === "sm" ? " btn--sm" : ""}${
        mono ? " is-mono" : ""
      }${status !== "idle" ? ` is-${status}` : ""}${
        className ? ` ${className}` : ""
      }`;

  return (
    <button
      type="button"
      className={classes}
      onClick={handleCopy}
      aria-label={ariaLabel}
      data-fill={!isQuiet ? "" : undefined}
    >
      {!isQuiet ? <span className="btn__fill" aria-hidden="true" /> : null}
      <span className={isQuiet ? "copy-quiet__inner" : "btn__content"}>
        {status === "copied" ? (
          <CheckIcon width={14} height={14} />
        ) : status === "error" ? (
          <AlertIcon width={14} height={14} />
        ) : (
          <CopyIcon width={14} height={14} />
        )}
        <span>{display}</span>
      </span>
      <span className="sr-only" role="status" aria-live="polite">
        {status === "copied"
          ? `${copiedLabel}: ${value}`
          : status === "error"
            ? `Clipboard blocked. Value is ${value}`
            : ""}
      </span>
    </button>
  );
}
