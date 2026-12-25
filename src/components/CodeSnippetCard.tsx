"use client";

import { useEffect, useRef, useState } from "react";
import { CheckIcon, CopyIcon } from "./Icons";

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
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  async function onCopy() {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      timerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <figure className="code-sheet" aria-label={filename}>
      <figcaption className="code-sheet__head">
        <div className="code-sheet__meta">
          <span className="code-sheet__file">{filename}</span>
          <span className="code-sheet__tag">{meta}</span>
        </div>
        <button
          type="button"
          className={`code-sheet__copy${copied ? " is-copied" : ""}`}
          onClick={onCopy}
          aria-label={`Copy ${filename} snippet`}
        >
          {copied ? <CheckIcon width={13} height={13} /> : <CopyIcon width={13} height={13} />}
          <span>{copied ? "Copied" : "Copy"}</span>
        </button>
      </figcaption>
      <pre className="code-sheet__pre" tabIndex={0}>
        <code>{code}</code>
      </pre>
    </figure>
  );
}
