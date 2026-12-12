"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CopyAction } from "./CopyAction";

interface CodeSnippetCardProps {
  filename: string;
  meta: string;
  code: string;
}

export function CodeSnippetCard({
  filename,
  meta,
  code,
}: CodeSnippetCardProps) {
  const preRef = useRef<HTMLPreElement | null>(null);
  const [atEnd, setAtEnd] = useState(false);

  const syncScrollEnd = useCallback(() => {
    const el = preRef.current;
    if (!el) return;
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 2);
  }, []);

  useEffect(() => {
    const el = preRef.current;
    if (!el) return;

    const frame = window.requestAnimationFrame(syncScrollEnd);
    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(syncScrollEnd)
        : null;
    resizeObserver?.observe(el);
    window.addEventListener("resize", syncScrollEnd);

    return () => {
      window.cancelAnimationFrame(frame);
      resizeObserver?.disconnect();
      window.removeEventListener("resize", syncScrollEnd);
    };
  }, [syncScrollEnd, code]);

  return (
    <div className="code-sheet">
      <div className="code-sheet__head">
        <span className="code-sheet__file">{filename}</span>
        <div className="code-sheet__right">
          <span className="code-sheet__meta">{meta}</span>
          <CopyAction
            value={code}
            label="Copy"
            ariaLabel={`Copy ${filename} code`}
            copiedLabel="Copied"
            variant="secondary"
            size="sm"
          />
        </div>
      </div>
      <div
        className={`code-sheet__body${atEnd ? " code-sheet__body--at-end" : ""}`}
      >
        <pre
          ref={preRef}
          tabIndex={0}
          role="region"
          aria-label={`${filename} code`}
          className="code-sheet__pre"
          onScroll={syncScrollEnd}
        >
          <code>{code}</code>
        </pre>
      </div>
    </div>
  );
}
