"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CopyAction } from "./CopyAction";
import { CloseIcon, MenuIcon } from "./Icons";
import { RollLink } from "./RollLink";
import { ThemeToggle } from "./ThemeToggle";
import { site } from "@/data/site";

export function SiteHeader() {
  const pathname = usePathname() || "/";
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const open = openForPath === pathname;
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const isResume = pathname.startsWith("/resume");
  const isProjects = pathname.startsWith("/projects");

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const firstLink = menuRef.current?.querySelector<HTMLElement>("a, button");
    firstLink?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpenForPath(null);
        triggerRef.current?.focus();
        return;
      }
      if (e.key === "Tab" && menuRef.current) {
        const nodes = [
          ...menuRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled])',
          ),
        ];
        if (!nodes.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function closeMenu() {
    setOpenForPath(null);
    triggerRef.current?.focus();
  }

  return (
    <>
      <header className="site-header no-print">
        <div className="site-header__inner">
          <div className="site-header__brand">
            <Link
              href="/"
              prefetch={false}
              className="brand-mark"
              data-cue="Home"
              aria-current={pathname === "/" ? "page" : undefined}
            >
              <span className="brand-mark__dot" aria-hidden="true" />
              <span className="brand-mark__name">
                {site.firstName} {site.lastName}
              </span>
            </Link>
            <span className="site-header__clock tabular" data-wib-clock>
              Malang WIB
            </span>
          </div>

          <div className="site-header__controls">
            <nav className="site-nav" aria-label="Primary">
              {site.nav.map((item) => {
                const active =
                  item.href === "/resume/"
                    ? isResume
                    : item.href === "/#work"
                      ? isProjects
                      : false;
                return (
                  <RollLink
                    key={item.href}
                    href={item.href}
                    label={item.label}
                    className="site-nav__link"
                    ariaCurrent={active ? "page" : undefined}
                    cue={item.label}
                  />
                );
              })}
            </nav>

            <ThemeToggle />

            <button
              ref={triggerRef}
              type="button"
              className="menu-toggle"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpenForPath(open ? null : pathname)}
            >
              {open ? <CloseIcon width={16} height={16} /> : <MenuIcon width={16} height={16} />}
              <span>{open ? "Close" : "Menu"}</span>
            </button>
          </div>
        </div>
        <div className="cue-rail" aria-hidden="true">
          <span className="cue-rail__fill" data-cue-progress />
        </div>
      </header>

      <div
        id="mobile-menu"
        ref={menuRef}
        className={`mobile-menu no-print${open ? " is-open" : ""}`}
        hidden={!open}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
      >
        <div className="mobile-menu__head">
          <span className="mobile-menu__tag">
            <span className="live-dot" aria-hidden="true" />
            {site.availabilityShort}
          </span>
          <button
            type="button"
            className="menu-toggle"
            onClick={closeMenu}
            aria-label="Close navigation menu"
          >
            <CloseIcon width={16} height={16} />
            <span>Close</span>
          </button>
        </div>

        <nav className="mobile-menu__nav" aria-label="Mobile">
          <Link
            href="/"
            prefetch={false}
            className="mobile-menu__link"
            aria-current={pathname === "/" ? "page" : undefined}
            onClick={() => setOpenForPath(null)}
          >
            Home
          </Link>
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              prefetch={false}
              className="mobile-menu__link"
              aria-current={
                (item.href === "/resume/" && isResume) ||
                (item.href === "/#work" && isProjects)
                  ? "page"
                  : undefined
              }
              onClick={() => setOpenForPath(null)}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="mobile-menu__foot">
          <p className="mobile-menu__meta tabular" data-wib-clock>
            Malang WIB
          </p>
          <p className="mobile-menu__meta">{site.coordinates}</p>
          <div className="mobile-menu__actions">
            <CopyAction
              value={site.email}
              label={`Copy ${site.email}`}
              copiedLabel="Email copied"
              variant="primary"
              mono
            />
          </div>
        </div>
      </div>
    </>
  );
}
