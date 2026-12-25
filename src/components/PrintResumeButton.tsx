"use client";

import { PrinterIcon } from "./Icons";

interface PrintResumeButtonProps {
  size?: "md" | "sm";
  variant?: "sheet-secondary" | "sheet-primary" | "secondary";
}

export function PrintResumeButton({
  size = "sm",
  variant = "sheet-secondary",
}: PrintResumeButtonProps) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className={`btn btn--${variant}${size === "sm" ? " btn--sm" : ""}`}
      data-fill
    >
      <span className="btn__fill" aria-hidden="true" />
      <span className="btn__content">
        <PrinterIcon width={14} height={14} />
        <span>Print / Save PDF</span>
      </span>
    </button>
  );
}
