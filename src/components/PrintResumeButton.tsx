"use client";

import { FileIcon } from "@/components/Icons";

export function PrintResumeButton() {
  return (
    <button
      type="button"
      className="btn-candy btn-candy--pink"
      onClick={() => window.print()}
    >
      <FileIcon className="icon-xs" />
      <span>Print or save PDF</span>
    </button>
  );
}
