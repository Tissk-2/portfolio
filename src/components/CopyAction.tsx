"use client";

import { useEffect, useState } from "react";
import { AlertIcon, CheckIcon, CopyIcon } from "@/components/Icons";

interface CopyActionProps {
  value: string;
  label: string;
  copiedLabel?: string;
}

export function CopyAction({
  value,
  label,
  copiedLabel = "Copied!",
}: CopyActionProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = window.setTimeout(() => setStatus("idle"), 2400);
    return () => window.clearTimeout(timer);
  }, [status]);

  async function handleCopy() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
        setStatus("copied");
        return;
      }
      const field = document.createElement("textarea");
      field.value = value;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(field);
      setStatus(ok ? "copied" : "failed");
    } catch {
      setStatus("failed");
    }
  }

  const stateClass =
    status === "copied"
      ? " btn-copy--done"
      : status === "failed"
        ? " btn-copy--error"
        : "";

  return (
    <span className="copy-action">
      <button
        type="button"
        className={`btn-copy${stateClass}`}
        onClick={handleCopy}
        aria-label={`${label}: ${value}`}
      >
        {status === "copied" ? (
          <CheckIcon className="icon-xs" />
        ) : status === "failed" ? (
          <AlertIcon className="icon-xs" />
        ) : (
          <CopyIcon className="icon-xs" />
        )}
        <span>
          {status === "copied"
            ? copiedLabel
            : status === "failed"
              ? "Copy unavailable"
              : label}
        </span>
      </button>
      <span className="visually-hidden" aria-live="polite">
        {status === "copied"
          ? `${value} copied to clipboard.`
          : status === "failed"
            ? `Could not copy ${value}.`
            : ""}
      </span>
    </span>
  );
}
