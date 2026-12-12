"use client";

import { PrinterIcon } from "./Icons";

interface PrintResumeButtonProps {
  size?: "md" | "sm";
  className?: string;
}

export function PrintResumeButton({
  size = "md",
  className = "",
}: PrintResumeButtonProps) {
  const classes = [
    "btn",
    "btn--primary",
    size === "sm" ? "btn--sm" : "",
    "no-print",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button type="button" className={classes} onClick={() => window.print()}>
      <PrinterIcon width={15} height={15} />
      <span>Print PDF</span>
    </button>
  );
}
