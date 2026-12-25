import { profile, PKL_INQUIRY_MAILTO } from "./profile";
import { featuredProjects, secondaryProjects } from "./projects";
import { SITE_URL } from "@/lib/site";

export const site = {
  name: profile.fullName,
  firstName: "Arfan",
  lastName: "Dwinarta",
  handle: profile.handle,
  role: profile.role,
  url: SITE_URL,
  location: profile.location,
  coordinates: "7.97° S · 112.63° E",
  timezone: "WIB",
  school: profile.school,
  program: profile.program,
  email: profile.email,
  inquiryMailto: PKL_INQUIRY_MAILTO,
  availability: profile.availability,
  availabilityShort: "Open for PKL",
  description:
    "Full-stack software built in Malang by Arfan Akbar Dwinarta. Laravel, Next.js, Vue 3, PostgreSQL, MySQL, and Flutter systems engineered for reliability.",
  nav: [
    { label: "Work", href: "/#work" },
    { label: "About", href: "/#about" },
    { label: "Resume", href: "/resume/" },
  ] as const,
  facts: [
    {
      value: "80%",
      label: "PHPUnit line gate",
      detail: "Enforced on Shin Joy Spa booking and outbox logic",
    },
    {
      value: "2s",
      label: "Outbox dispatch poll",
      detail: "MySQL transactional queue with 60s, 5m, 15m, 1h backoff",
    },
    {
      value: "1 slot",
      label: "Per-user AI guard",
      detail: "Loopback 9Router limiter protecting free upstream quotas",
    },
    {
      value: "4",
      label: "Documented builds",
      detail: "Client booking engine, LMS, storefront, and archive",
    },
  ] as const,
  glPalette: ["#0a0b0e", "#2e58ff", "#1c2436"] as [string, string, string],
} as const;

export { profile, featuredProjects, secondaryProjects };
