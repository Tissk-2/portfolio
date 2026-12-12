"use client";

import { useEffect, useRef, useState } from "react";
import { AlertIcon, CheckIcon, CopyIcon } from "./Icons";

interface CopyActionProps {
  value: string;
  label: string;
  ariaLabel?: string;
  copiedLabel?: string;
  variant?: "dark" | "soft" | "secondary";
  size?: "md" | "sm";
  mono?: boolean;
  className?: string;
}

type CopyState = "idle" | "copied" | "failed";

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
  const [state, setState] = useState<CopyState>("idle");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  async function handleCopy() {
    if (timerRef.current) clearTimeout(timerRef.current);
    let ok = false;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
        ok = true;
      }
    } catch {
      ok = false;
    }

    if (!ok) {
      try {
        const helper = document.createElement("textarea");
        helper.value = value;
        helper.setAttribute("readonly", "");
        helper.style.position = "fixed";
        helper.style.opacity = "0";
        document.body.appendChild(helper);
        helper.select();
        ok = document.execCommand("copy");
        document.body.removeChild(helper);
      } catch {
        ok = false;
      }
    }

    if (ok) {
      setState("copied");
      timerRef.current = setTimeout(() => setState("idle"), 2400);
    } else {
      setState("failed");
      timerRef.current = setTimeout(() => setState("idle"), 6000);
    }
  }

  const stateClass =
    state === "copied"
      ? "btn--copied"
      : state === "failed"
        ? "btn--error"
        : `btn--${variant}`;

  const classes = [
    "btn",
    stateClass,
    size === "sm" ? "btn--sm" : "",
    mono ? "btn--mono" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const text =
    state === "copied"
      ? copiedLabel
      : state === "failed"
        ? "Copy failed"
        : label;

  const buttonAriaLabel = ariaLabel ?? `Copy ${label}`;
  const readableTarget = ariaLabel
    ? ariaLabel.replace(/^Copy\s+/i, "")
    : label;

  return (
    <>
      <button
        type="button"
        className={classes}
        onClick={handleCopy}
        aria-label={buttonAriaLabel}
      >
        {state === "copied" ? (
          <CheckIcon width={14} height={14} />
        ) : state === "failed" ? (
          <AlertIcon width={14} height={14} />
        ) : (
          <CopyIcon width={14} height={14} />
        )}
        <span>{text}</span>
        <span className="sr-only" aria-live="polite">
          {state === "copied"
            ? `${readableTarget} copied to clipboard.`
            : state === "failed"
              ? `Copy failed for ${readableTarget}. Select and copy manually.`
              : ""}
        </span>
      </button>
      {state === "failed" ? (
        <p className="copy-fallback" role="status">
          {value.length <= 60 ? (
            <>
              Select manually: <code>{value}</code>
            </>
          ) : (
            "Clipboard blocked. Select text manually."
          )}
        </p>
      ) : null}
    </>
  );
}
