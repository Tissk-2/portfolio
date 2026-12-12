"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { profile } from "@/data/profile";
import { FileIcon } from "@/components/Icons";

const navItems = [
  { label: "Builds", href: "/#work" },
  { label: "Dossier", href: "/#about" },
  { label: "Arcade", href: "/#arcade" },
  { label: "Contact", href: "/#contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const drawerId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="container">
        <div className="nav-shell">
          <Link
            href="/"
            className="nav-brand"
            aria-label={`${profile.fullName}, home`}
            onClick={() => setMenuOpen(false)}
          >
            <img
              src={profile.avatar.src}
              width={profile.avatar.width}
              height={profile.avatar.height}
              alt=""
              aria-hidden="true"
              className="nav-brand__avatar"
            />
            <span className="nav-brand__name">{profile.shortName}</span>
            <span className="nav-brand__handle">@{profile.githubUsername}</span>
          </Link>

          <nav className="nav-links" aria-label="Primary">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="nav-link">
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="nav-end">
            <Link
              href="/resume/"
              className={`nav-resume${pathname?.startsWith("/resume") ? " nav-resume--active" : ""}`}
              aria-current={pathname?.startsWith("/resume") ? "page" : undefined}
            >
              <FileIcon className="icon-xs" />
              <span>Resume</span>
            </Link>

            <button
              ref={toggleRef}
              type="button"
              className="nav-toggle"
              aria-expanded={menuOpen}
              aria-controls={drawerId}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>

        {menuOpen ? (
          <nav
            id={drawerId}
            className="nav-drawer"
            aria-label="Mobile navigation"
          >
            <ul className="nav-drawer__list">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="nav-drawer__link"
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/resume/"
                  className="nav-drawer__link nav-drawer__link--accent"
                  onClick={() => setMenuOpen(false)}
                >
                  Printable resume
                </Link>
              </li>
            </ul>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
