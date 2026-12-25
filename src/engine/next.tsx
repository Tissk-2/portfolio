"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { boot, cleanup, enter, leave, onPage, scrollToTarget, type PageFn } from "./index";

export function Engine({ setup }: { setup?: () => void }) {
  const router = useRouter();
  const pathname = usePathname();
  const mode = useRef<"idle" | "push" | "pop">("idle");
  const pendingHash = useRef<string>("");
  const first = useRef(true);

  useEffect(() => {
    boot(setup);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const onClick = async (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }
      const a = (e.target as Element | null)?.closest("a");
      if (
        !a ||
        (a.target && a.target !== "_self") ||
        a.hasAttribute("download") ||
        a.hasAttribute("data-no-transition")
      ) {
        return;
      }
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;

      const norm = (p: string) => p.replace(/\/+$/, "") || "/";
      if (norm(url.pathname) === norm(window.location.pathname)) {
        if (url.hash) {
          const target = document.querySelector(url.hash);
          if (target) {
            e.preventDefault();
            scrollToTarget(url.hash);
          }
        }
        return;
      }

      e.preventDefault();
      if (mode.current !== "idle") return;
      mode.current = "push";
      pendingHash.current = url.hash;
      const href = url.pathname + url.search + url.hash;
      router.prefetch(href);

      const labelEl = document.querySelector<HTMLElement>("[data-curtain-label]");
      if (labelEl) {
        const cue = a.getAttribute("data-cue") || a.textContent?.trim() || "";
        labelEl.textContent = cue.slice(0, 32);
      }

      (document.activeElement as HTMLElement | null)?.blur?.();
      await leave();
      cleanup();
      router.push(href, { scroll: false });
    };

    const onPop = () => {
      mode.current = "pop";
      pendingHash.current = "";
      (document.activeElement as HTMLElement | null)?.blur?.();
      cleanup();
    };

    document.addEventListener("click", onClick, true);
    window.addEventListener("popstate", onPop);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onPop);
    };
  }, [router]);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const pop = mode.current === "pop";
    const hash = pendingHash.current;
    mode.current = "idle";
    pendingHash.current = "";
    enter({ transition: !pop, scrollTop: !pop && !hash }).then(() => {
      if (hash) {
        requestAnimationFrame(() => scrollToTarget(hash, true));
      }
    });
  }, [pathname]);

  return null;
}

export function usePage(fn: PageFn) {
  useEffect(() => onPage(fn), [fn]);
}
