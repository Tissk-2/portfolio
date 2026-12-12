export interface ProjectMedia {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}

export interface FeaturedProject {
  slug: string;
  title: string;
  year: string;
  category: string;
  badgeText: string;
  stackSummary: string;
  stackList: string[];
  role: string;
  context: string;
  indexSummary: string;
  oneLiner: string;
  repoUrl: string;
  secondaryRepoUrl?: string;
  secondaryRepoLabel?: string;
  liveUrl?: string;
  cover: ProjectMedia;
  gallery: ProjectMedia[];
  overview: string;
  whatWasBuilt: string[];
  architectureNotes: string[];
  verificationNotes: string[];
}

export interface SecondaryProject {
  title: string;
  year: string;
  stack: string;
  shortLine: string;
  summary: string;
  repoUrl: string;
  liveUrl?: string;
  thumb: {
    src: string;
    width: number;
    height: number;
    alt: string;
  };
}

export const featuredProjects: FeaturedProject[] = [
  {
    slug: "shin-joy-spa",
    title: "Shin Joy Spa",
    year: "2026",
    category: "Full-stack booking platform",
    badgeText: "Laravel + Vue 3",
    stackSummary: "Laravel, Inertia, Vue 3, TypeScript",
    stackList: [
      "PHP 8.4",
      "Laravel",
      "Inertia.js",
      "Vue 3",
      "TypeScript",
      "Tailwind CSS",
      "MySQL / SQLite",
      "Playwright & PHPUnit",
    ],
    role: "Backend & Full-Stack Developer",
    context: "Bilingual spa reservation system with admin scheduling and Telegram actions",
    indexSummary: "Booking, room locks, Telegram alerts.",
    oneLiner:
      "Bilingual spa booking system with live room scheduling, staff roles, an admin panel, and two-way Telegram alerts.",
    repoUrl: "https://github.com/Tissk-2/Shin-Joy-Spa-Website",
    cover: {
      src: "/images/shin-joy-storefront.png",
      width: 1440,
      height: 900,
      alt: "Shin Joy Spa live storefront with Indonesian and English switcher and reservation buttons",
      caption: "Public bilingual storefront with ID/EN switcher and direct booking entry.",
    },
    gallery: [
      {
        src: "/images/shin-joy-storefront.png",
        width: 1440,
        height: 900,
        alt: "Shin Joy Spa live storefront with Indonesian and English switcher and reservation buttons",
        caption: "Public storefront in Indonesian and English with online reservation entry.",
      },
      {
        src: "/images/shin-joy-booking.png",
        width: 1280,
        height: 1358,
        alt: "Shin Joy Spa admin booking creation screen showing package selection, therapist count, and approval toggle",
        caption: "Admin reservation intake supporting walk-in, phone, and WhatsApp bookings.",
      },
      {
        src: "/images/shin-joy-schedule.png",
        width: 1440,
        height: 1521,
        alt: "Shin Joy Spa daily room schedule showing Anggrek and Melati room reservations, cleaning windows, and maintenance blocks",
        caption: "Daily room schedule tracking room assignments, cleaning buffers, and maintenance blocks.",
      },
    ],
    overview:
      "Shin Joy Spa needed more than a brochure page. Guests browse treatments in Indonesian or English, verify accounts by email, pick available dates and times, and wait for staff confirmation without double-booking a room.",
    whatWasBuilt: [
      "Bilingual Indonesian and English public service catalogue with regular and VIP treatment durations",
      "Customer accounts with email verification, password reset, and online reservation tracking",
      "Admin panel for managing bookings, rooms, maintenance blocks, catalogue items, and staff roles",
      "Transactional outbox pipeline delivering Telegram booking alerts and customer status emails",
      "Two-way Telegram staff webhook allowing linked staff to confirm or decline bookings from chat",
    ],
    architectureNotes: [
      "Bookings write an outbox delivery row in the same database transaction so web requests never block on Telegram or SMTP.",
      "A 2-second Laravel scheduler dispatches due deliveries with a 5-minute lease and fixed retry backoff (60s, 5m, 15m, 1h).",
      "Room scheduling serializes approvals and maintenance blocks under MySQL REPEATABLE-READ isolation to prevent overlapping reservations.",
      "Webhook updates are deduplicated per bot and update ID, rate-limited per sender, and verified with a secret header token.",
    ],
    verificationNotes: [
      "PHPUnit feature test suite with an 80% line-coverage gate plus a separate multi-process race suite (phpunit.concurrency.xml).",
      "Vitest unit tests and vue-tsc type checking on the Vue 3 and TypeScript frontend.",
      "Playwright end-to-end tests booting an isolated Laravel server and fresh SQLite fixture database per spec.",
    ],
  },
  {
    slug: "grafidu",
    title: "Grafidu",
    year: "2026",
    category: "Vocational LMS with AI guidance",
    badgeText: "Next.js + Postgres",
    stackSummary: "Next.js, TypeScript, PostgreSQL",
    stackList: [
      "Next.js (App Router)",
      "TypeScript 5",
      "PostgreSQL (postgres.js)",
      "Server Actions",
      "Tailwind CSS v4",
    ],
    role: "Full-Stack Web Developer",
    context: "Education platform built for XI RPL students and teachers",
    indexSummary: "XI RPL grades, tasks, AI study.",
    oneLiner:
      "School platform tying grades, teacher materials, assignments, and role-aware AI study recommendations into one workspace.",
    repoUrl: "https://github.com/Tissk-2/Grafidu",
    cover: {
      src: "/images/grafidu-teacher.png",
      width: 2160,
      height: 1350,
      alt: "Grafidu teacher workspace showing XI RPL classes, student grade averages, and AI quiz prompts",
      caption: "Teacher dashboard showing class averages, grading queue, and AI quiz recommendations.",
    },
    gallery: [
      {
        src: "/images/grafidu-teacher.png",
        width: 2160,
        height: 1350,
        alt: "Grafidu teacher workspace showing XI RPL classes, student grade averages, and AI quiz prompts",
        caption: "Teacher workspace surfacing class averages, ungraded submissions, and quiz generation.",
      },
      {
        src: "/images/grafidu-student.png",
        width: 2160,
        height: 1350,
        alt: "Grafidu student dashboard with calendar, subject grades, and AI recommendation panel",
        caption: "Student dashboard linking subject averages, teacher classes, calendar tasks, and AI tips.",
      },
      {
        src: "/images/grafidu-landing.png",
        width: 2160,
        height: 1150,
        alt: "Grafidu public overview pairing the headline with grade tracking cards",
        caption: "Public overview introducing grade tracking and study planning.",
      },
    ],
    overview:
      "Students often know a subject grade is low without knowing which teacher material or practice set fixes it first. Grafidu brings grades, tasks, announcements, and study prompts together for both students and teachers.",
    whatWasBuilt: [
      "Role-split student and teacher dashboards covering tasks, submissions, announcements, and profile settings",
      "Per-subject grade tracking with class average visibility so teachers spot struggling students quickly",
      "AI study assistant for students and AI quiz maker for teachers grounded in class subjects",
      "Custom authentication flow covering signup, login, password changes, and hashed session tokens",
    ],
    architectureNotes: [
      "Server-rendered Next.js App Router configured with standalone output for self-hosted VPS deployment.",
      "Single shared PostgreSQL pool via postgres.js kept strictly on the server with writes routed through Next.js Server Actions.",
      "Session tokens hashed in public.sessions rather than relying on an opaque third-party auth wrapper.",
      "Tailwind CSS v4 design tokens aligned directly against the team’s Figma screen exports.",
    ],
    verificationNotes: [
      "Strict TypeScript compilation across server actions, route handlers, and dashboard components.",
      "Automated multi-route screenshot script capturing student, teacher, auth, and AI views for visual regression checks.",
    ],
  },
  {
    slug: "sinom-ara",
    title: "Sinom ARA",
    year: "2026",
    category: "Storefront & reseller site",
    badgeText: "Live on Vercel",
    stackSummary: "Next.js, React 19, Framer Motion",
    stackList: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Framer Motion",
      "Vitest & Playwright",
    ],
    role: "Frontend & Motion Developer",
    context: "Retail order and reseller site for a traditional herbal drink brand",
    indexSummary: "Herbal drink site and Vercel motion.",
    oneLiner:
      "Storefront and reseller partnership site for a traditional sinom drink brand, paired with a live motion experiment on Vercel.",
    repoUrl: "https://github.com/Tissk-2/ara-sinom-website",
    secondaryRepoUrl: "https://github.com/Tissk-2/Sinom-Ara-experiment-website",
    secondaryRepoLabel: "Animated experiment repo",
    liveUrl: "https://sinom-ara-experiment-website.vercel.app",
    cover: {
      src: "/images/ara-sinom-home.png",
      width: 2880,
      height: 1800,
      alt: "Sinom ARA live website hero showing chilled herbal drink photography",
      caption: "Live animated experiment deployed on Vercel for Sinom ARA.",
    },
    gallery: [
      {
        src: "/images/ara-sinom-home.png",
        width: 2880,
        height: 1800,
        alt: "Sinom ARA live website hero showing chilled herbal drink photography",
        caption: "Full-bleed drink photography opening the scroll-driven experiment build.",
      },
    ],
    overview:
      "Built in two tracks for Sinom ARA: a production-oriented retail and reseller site, plus a separate experimental build exploring scroll choreography and Framer Motion transitions.",
    whatWasBuilt: [
      "Retail ordering flow and reseller partnership information tailored to local buyers",
      "Standalone animated experiment deployed live on Vercel testing motion pacing and sharp imagery",
      "Automated verification pipeline combining ESLint, Vitest coverage, production build, and Playwright tests",
    ],
    architectureNotes: [
      "Built on React 19, Next.js 16, and Tailwind CSS v4 with TypeScript strict mode.",
      "Experiment repo pairs Framer Motion with sharp image optimization and automated Playwright E2E checks.",
      "Main site tests content integrity directly via Node’s built-in test runner before deployment.",
    ],
    verificationNotes: [
      "Deployed live on Vercel at sinom-ara-experiment-website.vercel.app.",
      "Single verify command chains lint, Vitest coverage, production build, and Playwright checks.",
    ],
  },
  {
    slug: "alnu",
    title: "ALNU",
    year: "2026",
    category: "Indonesian flora & fauna catalog",
    badgeText: "Live on GitHub Pages",
    stackSummary: "HTML, PHP, SQL, Audio",
    stackList: ["HTML5", "CSS", "JavaScript", "PHP", "SQL", "GitHub Pages"],
    role: "Full-Stack Web Developer",
    context: "School project that grew past its assignment into a PHP-backed species archive",
    indexSummary: "Species archive with PHP backend.",
    oneLiner:
      "Catalog of Indonesian archipelago flora and fauna with species pages, wildlife audio clips, quizzes, comments, and photo uploads.",
    repoUrl: "https://github.com/Tissk-2/ALNU-",
    secondaryRepoUrl: "https://github.com/Tissk-2/ALNU--Backend-",
    secondaryRepoLabel: "PHP backend repo",
    liveUrl: "https://tissk-2.github.io/ALNU-/Landing-Page2.html",
    cover: {
      src: "/images/alnu-live.png",
      width: 2880,
      height: 1800,
      alt: "ALNU Alam Nusantara homepage showing Komodo dragons and species search bar",
      caption: "ALNU public landing page hosted on GitHub Pages with species search.",
    },
    gallery: [
      {
        src: "/images/alnu-live.png",
        width: 2880,
        height: 1800,
        alt: "ALNU Alam Nusantara homepage showing Komodo dragons and species search bar",
        caption: "Homepage featuring Nusantara wildlife and direct search across flora and fauna entries.",
      },
      {
        src: "/images/alnu-detail.jpg",
        width: 500,
        height: 500,
        alt: "ALNU Alam Nusantara hornbill and tropical leaf emblem",
        caption: "Brand mark designed for the Alam Nusantara archive.",
      },
    ],
    overview:
      "ALNU (Alam Nusantara) started as a static HTML school catalog of Indonesian flora and fauna. After the assignment ended, I kept building a full PHP backend so visitors could log in, upload profile avatars, comment, like species entries, and take quizzes.",
    whatWasBuilt: [
      "Dedicated flora and fauna pages covering Indonesian species such as Komodo dragons, Sumatran tigers, Javan eagles, Rafflesia, and black orchids",
      "Embedded wildlife audio recordings on fauna detail pages alongside species facts",
      "PHP backend adding authentication, user profiles with avatar uploads, likes, comments, and search",
      "Interactive species quiz API and admin dashboard for managing catalog records",
    ],
    architectureNotes: [
      "Split into a static frontend repository deployed on GitHub Pages and a dedicated PHP backend repository.",
      "Backend modularizes species loading, metadata schemas, quiz endpoints, like handlers, and shared navigation templates.",
      "Shares navigation templates and metadata helpers across static catalog pages and dynamic PHP endpoints.",
    ],
    verificationNotes: [
      "Static edition live on GitHub Pages at tissk-2.github.io/ALNU-/Landing-Page2.html.",
      "Full PHP and SQL backend versioned openly in ALNU--Backend-.",
    ],
  },
];

export const secondaryProjects: SecondaryProject[] = [
  {
    title: "SuaRasa",
    year: "2026",
    stack: "Flutter, Dart, audioplayers",
    shortLine:
      "Indonesian folklore audiobook app (Timun Mas, Malin Kundang, Si Pitung).",
    summary:
      "Mobile app for Indonesian folklore stories including Timun Mas, Malin Kundang, Jaka Tarub, and Si Pitung with narrated audio playback, collections, and achievements.",
    repoUrl: "https://github.com/Tissk-2/SuaRasa",
    thumb: {
      src: "/images/suarasa-cover.png",
      width: 756,
      height: 342,
      alt: "SuaRasa folklore story illustration for Timun Mas",
    },
  },
  {
    title: "GlitchCalc",
    year: "2026",
    stack: "JavaScript, HTML, CSS",
    shortLine: "Monochrome math puzzle: hit zero before moves run out.",
    summary:
      "Minimal monochrome arithmetic puzzle game where you combine limited operations to hit zero before running out of moves, with full keyboard support.",
    repoUrl: "https://github.com/Tissk-2/GlitchCalc",
    liveUrl: "https://glitch-calc.vercel.app",
    thumb: {
      src: "/images/glitchcalc-home.png",
      width: 2880,
      height: 1800,
      alt: "GlitchCalc live monochrome arithmetic puzzle interface",
    },
  },
  {
    title: "24 Possibilities",
    year: "2026",
    stack: "HTML, JavaScript, PHP",
    shortLine: "Browser 24 math card game.",
    summary:
      "Browser version of the classic 24 math card game built as a school portfolio project, challenging players to combine four numbers into 24.",
    repoUrl: "https://github.com/Tissk-2/24-Possibilities",
    liveUrl: "https://24-possibilities.vercel.app",
    thumb: {
      src: "/images/24-possibilities-home.png",
      width: 2880,
      height: 1800,
      alt: "24 Possibilities browser math card game interface",
    },
  },
];

export function getFeaturedProject(slug: string): FeaturedProject | undefined {
  return featuredProjects.find((project) => project.slug === slug);
}
