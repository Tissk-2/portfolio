"use client";

import { useSyncExternalStore } from "react";
import { MoonIcon, SunIcon } from "./Icons";

type Theme = "dark" | "light";

const STORAGE_KEY = "ad_theme";
const THEME_EVENT = "ad:themechange";

function getThemeSnapshot(): Theme {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function getServerSnapshot(): Theme {
  return "dark";
}

function subscribeTheme(onChange: () => void) {
  const handleCustom = () => onChange();
  const handleStorage = (e: StorageEvent) => {
    if (e.key !== STORAGE_KEY) return;
    const next: Theme = e.newValue === "light" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    document.documentElement.style.colorScheme = next;
    onChange();
  };
  window.addEventListener(THEME_EVENT, handleCustom);
  window.addEventListener("storage", handleStorage);
  return () => {
    window.removeEventListener(THEME_EVENT, handleCustom);
    window.removeEventListener("storage", handleStorage);
  };
}

function applyTheme(next: Theme) {
  const root = document.documentElement;
  root.classList.add("theme-switching");
  root.dataset.theme = next;
  root.style.colorScheme = next;
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      root.classList.remove("theme-switching");
    });
  });
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Ignore storage errors in private browsing contexts.
  }
  window.dispatchEvent(new CustomEvent<Theme>(THEME_EVENT, { detail: next }));
}

interface ThemeToggleProps {
  compact?: boolean;
}

export function ThemeToggle({ compact = false }: ThemeToggleProps) {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerSnapshot,
  );
  const isLight = theme === "light";

  function onToggle() {
    applyTheme(getThemeSnapshot() === "light" ? "dark" : "light");
  }

  return (
    <button
      type="button"
      className={`theme-toggle${compact ? " theme-toggle--compact" : ""}`}
      onClick={onToggle}
      aria-pressed={isLight}
      aria-label={isLight ? "Switch to dark theme" : "Switch to light theme"}
    >
      <SunIcon className="theme-toggle__icon theme-toggle__icon--sun" width={15} height={15} />
      <MoonIcon className="theme-toggle__icon theme-toggle__icon--moon" width={15} height={15} />
      <span className="theme-toggle__text theme-toggle__text--light">Light</span>
      <span className="theme-toggle__text theme-toggle__text--dark">Dark</span>
    </button>
  );
}
