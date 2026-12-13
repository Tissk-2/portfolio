"use client";

import { PrinterIcon } from "./Icons";

interface PrintResumeButtonProps {
  size?: "md" | "sm";
  variant?: "primary" | "secondary";
  className?: string;
}

export function PrintResumeButton({
  size = "md",
  variant = "secondary",
  className = "",
}: PrintResumeButtonProps) {
  const classes = [
    "btn",
    variant === "primary" ? "btn--primary" : "btn--secondary",
    size === "sm" ? "btn--sm" : "",
    "no-print",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button type="button" className={classes} onClick={() => window.print()}>
      <PrinterIcon width={15} height={15} />
      <span>Print page</span>
    </button>
  );
}
