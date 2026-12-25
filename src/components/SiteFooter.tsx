"use client";

import { usePathname } from "next/navigation";
import { ActionButton } from "./ActionButton";
import { CopyAction } from "./CopyAction";
import { ArrowUpRightIcon } from "./Icons";
import { profile, site } from "@/data/site";

export function SiteFooter() {
  const pathname = usePathname() || "/";
  const isResume = pathname.startsWith("/resume");

  return (
    <footer className="site-footer no-print">
      <div className="band-wrap">
        <div className="footer-top">
          <div className="footer-signal">
            <span className="live-dot" aria-hidden="true" />
            <span>{profile.availability} · {profile.availabilityDetail}</span>
          </div>

          <h2 className="footer-display" data-split="lines">
            Open for PKL
          </h2>

          <p className="footer-lead">
            {isResume
              ? "Review the shipped case studies, download the one-page A4 PDF, or email directly."
              : "Looking for a vocational PKL internship or junior full-stack team in Malang or remote (WIB). Inspect the one-page resume or reach out directly."}
          </p>

          <div className="footer-actions">
            {isResume ? (
              <ActionButton
                href="/arfan-akbar-dwinarta-resume.pdf"
                download="Arfan-Akbar-Dwinarta-Resume.pdf"
                variant="primary"
              >
                Download PDF
              </ActionButton>
            ) : (
              <ActionButton href="/resume/" variant="primary" cue="Resume">
                Open resume
              </ActionButton>
            )}
            <CopyAction
              value={profile.email}
              label={`Copy ${profile.email}`}
              copiedLabel="Email copied"
              variant="secondary"
              mono
            />
            <ActionButton href={site.inquiryMailto} variant="secondary">
              <span>Email me</span>
              <ArrowUpRightIcon width={14} height={14} />
            </ActionButton>
          </div>
        </div>

        <div className="footer-bottom">
          <ul className="footer-socials" aria-label="Profiles and contact">
            {profile.socials.map((item) => (
              <li key={item.label}>
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="footer-link"
                  >
                    <span>{item.label}</span>
                    {item.href.startsWith("http") ? (
                      <ArrowUpRightIcon width={12} height={12} />
                    ) : null}
                  </a>
                ) : (
                  <CopyAction
                    value={item.copyValue ?? item.handle}
                    label={`${item.label}: ${item.handle}`}
                    ariaLabel={`${item.label}: ${item.handle}, copy handle`}
                    copiedLabel={`${item.label} copied`}
                    variant="quiet"
                  />
                )}
              </li>
            ))}
          </ul>

          <div className="footer-colophon">
            <span>{site.location} · {site.coordinates}</span>
            <span className="tabular" data-wib-clock>
              Malang WIB
            </span>
            <span>Set in Archivo &amp; JetBrains Mono</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
