"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";
import { ArrowLeftIcon, CloseIcon, MenuIcon } from "./Icons";

const navItems = [
  { href: "/", label: "Home", match: "home" },
  { href: "/#projects", label: "Projects", match: "projects" },
  { href: "/#stack", label: "Stack", match: "stack" },
  { href: "/resume/", label: "Resume", match: "resume" },
] as const;

type HomeSection = "home" | "projects" | "stack";

export function SiteHeader() {
  const pathname = usePathname() ?? "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const [homeSection, setHomeSection] = useState<HomeSection>("home");
  const toggleRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLElement | null>(null);
  const clickLockUntilRef = useRef<number>(0);

  const isResume = pathname.startsWith("/resume");
  const isProject = pathname.startsWith("/projects");
  const isHome = pathname === "/";

  function closeMenu(restoreFocus = false) {
    setMenuOpen(false);
    if (restoreFocus) {
      toggleRef.current?.focus();
    }
  }

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const mainEl = document.querySelector("main");
    const footerEl = document.querySelector("footer");
    mainEl?.setAttribute("inert", "");
    footerEl?.setAttribute("inert", "");

    const focusFirstFrame = window.requestAnimationFrame(() => {
      const firstLink = drawerRef.current?.querySelector<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      firstLink?.focus();
    });

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setMenuOpen(false);
        toggleRef.current?.focus();
        return;
      }

      if (event.key !== "Tab") return;

      const drawerItems = drawerRef.current
        ? Array.from(
            drawerRef.current.querySelectorAll<HTMLElement>(
              'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
            ),
          )
        : [];
      const focusables = toggleRef.current
        ? [toggleRef.current, ...drawerItems]
        : drawerItems;

      if (focusables.length === 0) return;

      const currentIndex = focusables.indexOf(
        document.activeElement as HTMLElement,
      );

      if (currentIndex === -1) {
        event.preventDefault();
        focusables[event.shiftKey ? focusables.length - 1 : 0]?.focus();
        return;
      }

      if (event.shiftKey) {
        if (currentIndex === 0) {
          event.preventDefault();
          focusables[focusables.length - 1]?.focus();
        } else if (currentIndex === 1) {
          event.preventDefault();
          focusables[0]?.focus();
        }
      } else if (currentIndex === focusables.length - 1) {
        event.preventDefault();
        focusables[0]?.focus();
      } else if (currentIndex === 0) {
        event.preventDefault();
        focusables[1]?.focus();
      }
    }

    const desktopMedia = window.matchMedia("(min-width: 720px)");
    function onDesktopMatch(event: MediaQueryListEvent) {
      if (event.matches) {
        setMenuOpen(false);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    desktopMedia.addEventListener("change", onDesktopMatch);

    return () => {
      window.cancelAnimationFrame(focusFirstFrame);
      document.body.style.overflow = previousOverflow;
      mainEl?.removeAttribute("inert");
      footerEl?.removeAttribute("inert");
      window.removeEventListener("keydown", onKeyDown);
      desktopMedia.removeEventListener("change", onDesktopMatch);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!isHome) return;

    const projectsEl = document.getElementById("projects");
    const stackEl = document.getElementById("stack");
    const grafiduEl = document.getElementById("grafidu");
    const duoEl = document.querySelector<HTMLElement>(".duo-section");
    const sideEl = document.querySelector<HTMLElement>(".side-shelf");
    const targets = [projectsEl, stackEl, grafiduEl, duoEl, sideEl].filter(
      (el): el is HTMLElement => el !== null,
    );

    function resolveSection() {
      if (Date.now() < clickLockUntilRef.current) return;

      if (window.scrollY < 240) {
        setHomeSection("home");
        return;
      }

      const anchorLine = Math.min(200, Math.max(110, window.innerHeight * 0.22));

      if (grafiduEl && grafiduEl.getBoundingClientRect().top <= anchorLine) {
        setHomeSection("projects");
        return;
      }

      if (
        (duoEl && duoEl.getBoundingClientRect().top <= anchorLine) ||
        (sideEl && sideEl.getBoundingClientRect().top <= anchorLine)
      ) {
        setHomeSection("projects");
        return;
      }

      if (stackEl && projectsEl) {
        const stackTop = stackEl.getBoundingClientRect().top;
        const projectsTop = projectsEl.getBoundingClientRect().top;
        if (
          stackTop <= anchorLine + 24 &&
          Math.abs(stackTop - 88) <= Math.abs(projectsTop - 88)
        ) {
          setHomeSection("stack");
        } else {
          setHomeSection("projects");
        }
        return;
      }

      if (stackEl && stackEl.getBoundingClientRect().top <= anchorLine + 24) {
        setHomeSection("stack");
        return;
      }

      setHomeSection("projects");
    }

    function syncFromHash() {
      const hash = window.location.hash;
      if (hash === "#stack") {
        clickLockUntilRef.current = Date.now() + 700;
        setHomeSection("stack");
      } else if (hash === "#projects" || hash === "#grafidu") {
        clickLockUntilRef.current = Date.now() + 700;
        setHomeSection("projects");
      } else {
        resolveSection();
      }
    }

    const initFrame = window.requestAnimationFrame(syncFromHash);

    let scrollRaf = 0;
    function scheduleResolve() {
      if (scrollRaf) return;
      scrollRaf = window.requestAnimationFrame(() => {
        scrollRaf = 0;
        resolveSection();
      });
    }

    const observer =
      targets.length > 0
        ? new IntersectionObserver(scheduleResolve, {
            rootMargin: "-12% 0px -55% 0px",
            threshold: [0, 0.25],
          })
        : null;

    for (const el of targets) {
      observer?.observe(el);
    }

    window.addEventListener("hashchange", syncFromHash);
    window.addEventListener("scroll", scheduleResolve, { passive: true });
    window.addEventListener("resize", scheduleResolve, { passive: true });

    return () => {
      window.cancelAnimationFrame(initFrame);
      if (scrollRaf) window.cancelAnimationFrame(scrollRaf);
      observer?.disconnect();
      window.removeEventListener("hashchange", syncFromHash);
      window.removeEventListener("scroll", scheduleResolve);
      window.removeEventListener("resize", scheduleResolve);
    };
  }, [isHome]);

  function handleNavClick(match: (typeof navItems)[number]["match"]) {
    setMenuOpen(false);
    if (match === "home" || match === "projects" || match === "stack") {
      clickLockUntilRef.current = Date.now() + 700;
      setHomeSection(match);
    }
  }

  const activeMatch = isResume
    ? "resume"
    : isProject
      ? "projects"
      : isHome
        ? homeSection
        : "";

  const menuButton = (
    <button
      ref={toggleRef}
      type="button"
      className="btn btn--primary btn--sm"
      aria-expanded={menuOpen}
      aria-controls="mobile-nav-drawer"
      onClick={() => setMenuOpen((prev) => !prev)}
    >
      {menuOpen ? (
        <CloseIcon width={15} height={15} />
      ) : (
        <MenuIcon width={15} height={15} />
      )}
      <span>{menuOpen ? "Close" : "Menu"}</span>
    </button>
  );

  return (
    <>
      <header className="site-header">
        <div className="site-header__bar">
          <Link
            href="/"
            className="brand-mark"
            onClick={() => handleNavClick("home")}
          >
            <span className="brand-mark__badge" aria-hidden="true">
              {profile.monogram}
            </span>
            <span>{profile.shortName}</span>
          </Link>

          <nav className="site-nav__pill" aria-label="Primary navigation">
            {navItems.map((item) => {
              const active = item.match === activeMatch;
              const ariaCurrent = active
                ? isHome && item.match !== "home"
                  ? "location"
                  : "page"
                : undefined;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`site-nav__link${active ? " site-nav__link--active" : ""}`}
                  aria-current={ariaCurrent}
                  onClick={() => handleNavClick(item.match)}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="site-header__actions">
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="header-text-link"
            >
              GitHub
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="header-text-link"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="btn btn--primary btn--sm"
            >
              Email Arfan
            </a>
          </div>

          <div className="site-header__mobile-actions">
            {!menuOpen ? (
              isResume ? (
                <Link
                  href="/"
                  className="btn btn--secondary btn--sm"
                  onClick={() => setMenuOpen(false)}
                >
                  <ArrowLeftIcon width={14} height={14} />
                  <span>Home</span>
                </Link>
              ) : isProject ? (
                <Link
                  href="/#projects"
                  className="btn btn--secondary btn--sm"
                  onClick={() => setMenuOpen(false)}
                >
                  <ArrowLeftIcon width={14} height={14} />
                  <span>Projects</span>
                </Link>
              ) : (
                <Link
                  href="/resume/"
                  className="btn btn--secondary btn--sm"
                  onClick={() => setMenuOpen(false)}
                >
                  Resume
                </Link>
              )
            ) : null}
            {menuButton}
          </div>
        </div>

        {menuOpen ? (
          <nav
            ref={drawerRef}
            id="mobile-nav-drawer"
            className="mobile-drawer"
            aria-label="Mobile navigation"
          >
            <ul className="mobile-drawer__list">
              {navItems.map((item) => {
                const active = item.match === activeMatch;
                const ariaCurrent = active
                  ? isHome && item.match !== "home"
                    ? "location"
                    : "page"
                  : undefined;

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`mobile-drawer__link${active ? " mobile-drawer__link--active" : ""}`}
                      aria-current={ariaCurrent}
                      onClick={() => handleNavClick(item.match)}
                    >
                      <span>{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="mobile-drawer__socials">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn--secondary btn--sm"
                onClick={() => setMenuOpen(false)}
              >
                GitHub
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn--secondary btn--sm"
                onClick={() => setMenuOpen(false)}
              >
                LinkedIn
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="btn btn--primary btn--sm"
                onClick={() => setMenuOpen(false)}
              >
                Email Arfan
              </a>
            </div>
          </nav>
        ) : null}
      </header>
      {menuOpen ? (
        <div
          className="mobile-drawer-backdrop"
          aria-hidden="true"
          onClick={() => closeMenu(true)}
        />
      ) : null}
    </>
  );
}
