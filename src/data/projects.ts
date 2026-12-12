export interface ProjectMedia {
  src: string;
  srcSet?: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  compact?: boolean;
}

export interface ProjectSpecCell {
  label: string;
  value: string;
}

export interface ProjectVerificationItem {
  title: string;
  detail: string;
  href?: string;
  linkLabel?: string;
}

export interface ProjectHighlightCard {
  title: string;
  description: string;
  pills: string[];
}

export interface ProjectCodeSnippet {
  filename: string;
  meta: string;
  code: string;
}

export interface ProjectDeepDiveSection {
  id: string;
  heading: string;
  body: string;
  galleryIndex?: number;
  showSnippet?: boolean;
}

export interface FeaturedProject {
  slug: string;
  title: string;
  year: string;
  category: string;
  stackSummary: string;
  stackList: string[];
  role: string;
  context: string;
  oneLiner: string;
  nextSummary: string;
  repoUrl: string;
  secondaryRepoUrl?: string;
  secondaryRepoLabel?: string;
  liveUrl?: string;
  cover: ProjectMedia;
  gallery: ProjectMedia[];
  specs: ProjectSpecCell[];
  overview: string;
  deepDive: ProjectDeepDiveSection[];
  codeSnippet: ProjectCodeSnippet;
  whatWasBuilt: string[];
  architectureNotes: string[];
  verificationHeading: string;
  verificationItems: ProjectVerificationItem[];
  highlightCard: ProjectHighlightCard;
  resumeBullets: string[];
}

export interface SecondaryProject {
  title: string;
  year: string;
  stack: string;
  stackCompact: string;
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
    stackSummary: "PHP 8.4 · Laravel · Inertia · Vue 3 · MySQL · Playwright",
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
    role: "Backend & Full-Stack",
    context: "Bilingual spa reservation platform with admin scheduling and Telegram actions",
    oneLiner:
      "Bilingual spa reservation and operations platform with MySQL REPEATABLE-READ room locks, transactional outbox queues, and verified two-way Telegram staff webhooks.",
    nextSummary:
      "Bilingual Laravel and Vue 3 booking engine with MySQL REPEATABLE-READ isolation, 2s transactional outbox, and two-way Telegram webhooks.",
    repoUrl: "https://github.com/Tissk-2/Shin-Joy-Spa-Website",
    cover: {
      src: "/images/shin-joy-storefront.webp",
      srcSet:
        "/images/shin-joy-storefront-720.webp 720w, /images/shin-joy-storefront.webp 1280w",
      width: 1280,
      height: 800,
      alt: "Shin Joy Spa live storefront with Indonesian and English switcher and reservation buttons",
      caption:
        "Bilingual Indonesian and English storefront with direct treatment catalog and online booking.",
    },
    gallery: [
      {
        src: "/images/shin-joy-storefront.webp",
        srcSet:
          "/images/shin-joy-storefront-720.webp 720w, /images/shin-joy-storefront.webp 1280w",
        width: 1280,
        height: 800,
        alt: "Shin Joy Spa live storefront with Indonesian and English switcher and reservation buttons",
        caption:
          "Bilingual Indonesian and English storefront with direct treatment catalog and online booking.",
      },
      {
        src: "/images/shin-joy-booking.webp",
        width: 960,
        height: 1019,
        alt: "Shin Joy Spa admin booking creation screen showing package selection, therapist count, and approval toggle",
        caption:
          "Automated Playwright E2E fixture capture of front-desk reservation intake supporting walk-in, phone, and WhatsApp bookings alongside online requests.",
      },
      {
        src: "/images/shin-joy-schedule.webp",
        width: 1024,
        height: 1082,
        alt: "Shin Joy Spa daily room schedule showing Anggrek and Melati room reservations, cleaning windows, and maintenance blocks",
        caption:
          "Automated Playwright E2E fixture capture (using the 01/12/2099 test fixture date) of the daily room schedule tracking Anggrek and Melati suite assignments, cleaning buffers, and maintenance windows.",
      },
    ],
    specs: [
      { label: "Role", value: "Backend & Full-Stack" },
      { label: "Stack", value: "Laravel · Vue 3 · MySQL" },
      { label: "Concurrency", value: "REPEATABLE-READ locks" },
      { label: "Verification", value: "PHPUnit 80% + Playwright" },
    ],
    overview:
      "Shin Joy Spa needed more than a brochure page. Guests browse treatments in Indonesian or English, verify accounts by email, pick available dates and times, and wait for staff confirmation without double-booking a room.",
    deepDive: [
      {
        id: "intake",
        heading: "Online reservations and front-desk walk-ins in one ledger",
        body: "Customers reserve online through email-verified accounts, while front-desk staff log walk-in, phone, and WhatsApp bookings from a single intake view supporting regular or VIP durations and therapist counts.",
        galleryIndex: 1,
      },
      {
        id: "architecture",
        heading: "Atomic room locking without blocking HTTP requests",
        body: "HTTP requests never stall on SMTP or Telegram. Each booking writes an outbox delivery row inside the same database transaction while room approvals and maintenance windows serialize under MySQL REPEATABLE-READ isolation.",
        showSnippet: true,
      },
      {
        id: "schedule",
        heading: "Room scheduling, cleaning buffers, and live Telegram actions",
        body: "Verified two-way Telegram staff webhooks allow reception staff to confirm or decline bookings directly from chat, immediately updating Anggrek and Melati suite schedules with cleaning buffers. Updates are deduplicated per bot and update ID, rate-limited per sender, and checked with a secret header token.",
        galleryIndex: 2,
      },
    ],
    codeSnippet: {
      filename: "app/Actions/ApproveReservation.php",
      meta: "PHP 8.4 · MySQL",
      code: `DB::transaction(function () use ($booking, $room) {
  // Serialize competing approvals and maintenance windows
  $locked = Room::whereKey($room->id)->lockForUpdate()->first();
  // Commit Telegram and SMTP outbox row atomically
  OutboxDelivery::enqueue($booking, ['60s', '5m', '15m', '1h']);
});`,
    },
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
    verificationHeading: "Verification suite",
    verificationItems: [
      {
        title: "PHPUnit 80% line-coverage gate",
        detail: "Enforced across booking and outbox logic",
      },
      {
        title: "phpunit.concurrency.xml",
        detail: "Multi-process race tests proving zero double-books",
      },
      {
        title: "Vitest and vue-tsc",
        detail: "Frontend component and strict type verification",
      },
      {
        title: "Playwright E2E on SQLite",
        detail: "Isolated Laravel server and fresh database per test",
      },
    ],
    highlightCard: {
      title: "Outbox retry cadence",
      description:
        "A 2-second Laravel scheduler dispatches due deliveries under a 5-minute worker lease.",
      pills: ["60s", "5m", "15m", "1h"],
    },
    resumeBullets: [
      "Built bilingual ID/EN storefront, email-verified customer booking portal, and admin intake dashboard.",
      "Serialized room locks under MySQL REPEATABLE-READ isolation with transactional outbox (2s poll, 5m lease) and two-way Telegram webhooks.",
      "Verified with PHPUnit 80% line-coverage gate, multi-process concurrency suite, Vitest, vue-tsc, and Playwright SQLite E2E.",
    ],
  },
  {
    slug: "grafidu",
    title: "Grafidu",
    year: "2026",
    category: "Vocational LMS with AI guidance",
    stackSummary: "Next.js · TypeScript · PostgreSQL · Server Actions · Tailwind",
    stackList: [
      "Next.js (App Router)",
      "TypeScript 5",
      "PostgreSQL (postgres.js)",
      "Server Actions",
      "Tailwind CSS v4",
    ],
    role: "Full-Stack Web Developer",
    context: "Vocational learning management system built for XI RPL students and teachers",
    oneLiner:
      "Vocational learning management system built for XI RPL classes, tying grades, teacher materials, assignments, and role-aware AI study guidance into one PostgreSQL workspace.",
    nextSummary:
      "Role-split XI RPL student and teacher LMS built with Next.js App Router, shared postgres.js pool, hashed sessions, and AI study guidance.",
    repoUrl: "https://github.com/Tissk-2/Grafidu",
    cover: {
      src: "/images/grafidu-landing.webp",
      srcSet:
        "/images/grafidu-landing-720.webp 720w, /images/grafidu-landing.webp 1280w",
      width: 1280,
      height: 681,
      alt: "Grafidu landing hero pairing the headline Know where you are, Know what to do next with grade tracking previews",
      caption:
        "Grafidu public overview introducing subject grade visibility, teacher materials, and AI study planning.",
    },
    gallery: [
      {
        src: "/images/grafidu-landing.webp",
        srcSet:
          "/images/grafidu-landing-720.webp 720w, /images/grafidu-landing.webp 1280w",
        width: 1280,
        height: 681,
        alt: "Grafidu landing hero pairing the headline Know where you are, Know what to do next with grade tracking previews",
        caption:
          "Grafidu public overview introducing subject grade visibility, teacher materials, and AI study planning.",
      },
      {
        src: "/images/grafidu-teacher.webp",
        width: 1280,
        height: 800,
        alt: "Grafidu teacher workspace showing XI RPL classes, student grade averages, and AI quiz prompts",
        caption:
          "Teacher workspace surfacing class averages, ungraded submissions, and subject-grounded quiz generation.",
      },
      {
        src: "/images/grafidu-student.webp",
        width: 1280,
        height: 800,
        alt: "Grafidu student dashboard with calendar, subject grades, and AI recommendation panel",
        caption:
          "Student dashboard linking subject averages, teacher classes, calendar tasks, and AI study prompts.",
      },
    ],
    specs: [
      { label: "Role", value: "Full-Stack Developer" },
      { label: "Stack", value: "Next.js · TypeScript · Postgres" },
      { label: "Data layer", value: "Shared postgres.js pool" },
      { label: "Auth", value: "Hashed public.sessions" },
    ],
    overview:
      "Students often know a subject grade is low without knowing which teacher material or practice set fixes it first. Grafidu brings grades, tasks, announcements, and role-aware study prompts together for both students and teachers.",
    deepDive: [
      {
        id: "teacher-view",
        heading: "Teacher class averages, grading queues, and AI quiz creation",
        body: "Teachers monitor per-subject averages across XI RPL classes, review student submissions, post announcements, and generate subject-grounded quizzes without switching tools.",
        galleryIndex: 1,
      },
      {
        id: "architecture",
        heading: "Shared postgres.js server pool and hashed session tokens",
        body: "All database reads and writes stay on the server through a single shared postgres.js connection pool and Next.js Server Actions. Custom authentication hashes session tokens directly into public.sessions instead of wrapping an opaque external auth provider.",
        showSnippet: true,
      },
      {
        id: "student-view",
        heading: "Student grade tracking paired with actionable study prompts",
        body: "Students see live subject averages beside upcoming class tasks and calendar deadlines, with AI study recommendations anchored directly to weak class topics.",
        galleryIndex: 2,
      },
    ],
    codeSnippet: {
      filename: "src/lib/sessions.ts (architecture)",
      meta: "TypeScript · postgres.js",
      code: `// Server-only shared PostgreSQL pool via postgres.js
const tokenHash = hashSessionToken(rawCookieToken);
const [session] = await sql\`
  SELECT user_id, role FROM public.sessions
  WHERE token_hash = \${tokenHash} AND expires_at > NOW()
\`;`,
    },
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
      "Tailwind CSS v4 design tokens aligned directly against the team's Figma screen exports.",
    ],
    verificationHeading: "Quality and deployment",
    verificationItems: [
      {
        title: "Strict TypeScript checks",
        detail: "Verified across Server Actions, route handlers, and UI views",
      },
      {
        title: "Automated route screenshots",
        detail: "Multi-route capture script checking student, teacher, auth, and AI views",
      },
      {
        title: "Standalone VPS output",
        detail: "Next.js App Router configured for self-hosted deployment",
      },
      {
        title: "Figma token parity",
        detail: "Tailwind CSS v4 tokens mapped directly to team screen exports",
      },
    ],
    highlightCard: {
      title: "Server-first architecture",
      description:
        "Next.js App Router standalone build keeping PostgreSQL queries and session hashes strictly on the server.",
      pills: ["App Router", "Server Actions", "postgres.js", "Hashed Auth"],
    },
    resumeBullets: [
      "Built role-split student and teacher vocational LMS workspaces for XI RPL grades, assignments, and announcements.",
      "Implemented shared postgres.js pool, Server Actions, hashed session auth, and subject-grounded AI study and quiz tools.",
    ],
  },
  {
    slug: "sinom-ara",
    title: "Sinom ARA",
    year: "2026",
    category: "Storefront & reseller site",
    stackSummary: "Next.js 16 · React 19 · Framer Motion · Vitest · Playwright",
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
    oneLiner:
      "Retail ordering and reseller partnership storefront for a traditional herbal drink brand, paired with a live Framer Motion choreography experiment hosted on Vercel.",
    nextSummary:
      "Herbal drink retail and reseller storefront built with Next.js 16 and React 19, paired with a live Framer Motion experiment on Vercel.",
    repoUrl: "https://github.com/Tissk-2/ara-sinom-website",
    secondaryRepoUrl: "https://github.com/Tissk-2/Sinom-Ara-experiment-website",
    secondaryRepoLabel: "Animated experiment repo",
    liveUrl: "https://sinom-ara-experiment-website.vercel.app",
    cover: {
      src: "/images/ara-sinom-home.webp",
      srcSet:
        "/images/ara-sinom-home-720.webp 720w, /images/ara-sinom-home.webp 1280w",
      width: 1280,
      height: 800,
      alt: "Sinom ARA live website hero showing chilled herbal drink photography",
      caption: "Full-bleed drink photography opening the scroll-driven experiment build live on Vercel.",
    },
    gallery: [
      {
        src: "/images/ara-sinom-home.webp",
        srcSet:
          "/images/ara-sinom-home-720.webp 720w, /images/ara-sinom-home.webp 1280w",
        width: 1280,
        height: 800,
        alt: "Sinom ARA live website hero showing chilled herbal drink photography",
        caption: "Full-bleed drink photography opening the scroll-driven experiment build live on Vercel.",
      },
    ],
    specs: [
      { label: "Role", value: "Frontend & Motion" },
      { label: "Stack", value: "Next.js 16 · React 19" },
      { label: "Motion", value: "Framer Motion on Vercel" },
      { label: "Verification", value: "Vitest + Playwright E2E" },
    ],
    overview:
      "Built in two focused tracks for Sinom ARA: a production-oriented retail ordering and reseller partnership storefront, plus a dedicated Vercel experiment testing scroll choreography, Framer Motion timing, and sharp imagery.",
    deepDive: [
      {
        id: "tracks",
        heading: "Retail ordering flow paired with a live motion lab",
        body: "The primary storefront gives local retail buyers and prospective resellers clear product tiers and direct ordering paths, while the companion Vercel build isolates scroll-linked transitions and visual pacing without complicating production releases.",
      },
      {
        id: "architecture",
        heading: "Single-command verification before every deployment",
        body: "Both tracks enforce strict TypeScript and automated quality gates: Node's built-in test runner validates storefront content integrity, while the experiment repository chains ESLint, Vitest coverage, production build, and Playwright browser checks in one command.",
        showSnippet: true,
      },
    ],
    codeSnippet: {
      filename: "package.json (verify chain)",
      meta: "Next.js 16 · Vitest · Playwright",
      code: `# Single verification gate before deploy
pnpm lint
  && pnpm test:coverage   # Vitest suite
  && pnpm build           # Next.js 16 production build
  && pnpm test:e2e        # Playwright browser checks`,
    },
    whatWasBuilt: [
      "Retail ordering flow and reseller partnership information tailored to local buyers",
      "Standalone animated experiment deployed live on Vercel testing motion pacing and sharp imagery",
      "Automated verification pipeline combining ESLint, Vitest coverage, production build, and Playwright tests",
    ],
    architectureNotes: [
      "Built on React 19, Next.js 16, and Tailwind CSS v4 with TypeScript strict mode.",
      "Experiment repo pairs Framer Motion with sharp image optimization and automated Playwright E2E checks.",
      "Main site tests content integrity directly via Node's built-in test runner before deployment.",
    ],
    verificationHeading: "Verification suite",
    verificationItems: [
      {
        title: "Live deployment on Vercel",
        detail: "sinom-ara-experiment-website.vercel.app",
        href: "https://sinom-ara-experiment-website.vercel.app",
        linkLabel: "sinom-ara-experiment-website.vercel.app",
      },
      {
        title: "ESLint and TypeScript strict",
        detail: "Zero-error lint and type checks across React 19 components",
      },
      {
        title: "Vitest coverage & Node runner",
        detail: "Unit coverage plus direct storefront content integrity assertions",
      },
      {
        title: "Playwright E2E suite",
        detail: "End-to-end browser checks paired with production builds",
      },
    ],
    highlightCard: {
      title: "Release verify chain",
      description:
        "One verify script validates linting, unit coverage, production bundle, and Playwright checks.",
      pills: ["ESLint", "Vitest", "Build", "Playwright"],
    },
    resumeBullets: [
      "Shipped retail and reseller storefront paired with a live Framer Motion choreography experiment hosted on Vercel.",
    ],
  },
  {
    slug: "alnu",
    title: "ALNU",
    year: "2026",
    category: "Indonesian flora & fauna catalog",
    stackSummary: "HTML5 · CSS · JavaScript · PHP · SQL · GitHub Pages",
    stackList: ["HTML5", "CSS", "JavaScript", "PHP", "SQL", "GitHub Pages"],
    role: "Full-Stack Web Developer",
    context: "School project that grew past its assignment into a PHP-backed species archive",
    oneLiner:
      "Indonesian archipelago flora and fauna catalog live on GitHub Pages with wildlife audio clips, extended by a standalone PHP and SQL backend for auth, uploads, likes, comments, and quizzes.",
    nextSummary:
      "Indonesian flora and fauna archive live on GitHub Pages with wildlife audio and a standalone PHP and SQL backend.",
    repoUrl: "https://github.com/Tissk-2/ALNU-",
    secondaryRepoUrl: "https://github.com/Tissk-2/ALNU--Backend-",
    secondaryRepoLabel: "PHP backend repo",
    liveUrl: "https://tissk-2.github.io/ALNU-/Landing-Page2.html",
    cover: {
      src: "/images/alnu-live.webp",
      srcSet: "/images/alnu-live-720.webp 720w, /images/alnu-live.webp 1280w",
      width: 1280,
      height: 800,
      alt: "ALNU Alam Nusantara homepage showing Komodo dragons and species search bar",
      caption:
        "ALNU public landing page hosted on GitHub Pages featuring Nusantara wildlife and direct species search.",
    },
    gallery: [
      {
        src: "/images/alnu-live.webp",
        srcSet: "/images/alnu-live-720.webp 720w, /images/alnu-live.webp 1280w",
        width: 1280,
        height: 800,
        alt: "ALNU Alam Nusantara homepage showing Komodo dragons and species search bar",
        caption:
          "ALNU public landing page hosted on GitHub Pages featuring Nusantara wildlife and direct species search.",
      },
      {
        src: "/images/alnu-detail.webp",
        width: 360,
        height: 360,
        alt: "Alam Nusantara bird and tropical leaf emblem",
        caption: "Alam Nusantara bird and tropical leaf emblem designed for the Indonesian flora and fauna archive.",
        compact: true,
      },
    ],
    specs: [
      { label: "Role", value: "Full-Stack Developer" },
      { label: "Stack", value: "HTML5 · CSS · JS · PHP · SQL" },
      { label: "Frontend host", value: "Live on GitHub Pages" },
      { label: "Backend", value: "Modular PHP & SQL repo" },
    ],
    overview:
      "ALNU (Alam Nusantara) started as a static HTML school catalog of Indonesian flora and fauna. After the assignment ended, I kept extending it with a full PHP and SQL backend so visitors could sign in, upload profile avatars, like and comment on species entries, and take quizzes.",
    deepDive: [
      {
        id: "catalog",
        heading: "Indonesian flora, fauna archive, and brand identity",
        body: "Dedicated species pages document Komodo dragons, Sumatran tigers, Javan eagles, Rafflesia, and black orchids, pairing structured biological facts with embedded wildlife audio recordings, direct search, and the Alam Nusantara emblem.",
        galleryIndex: 1,
      },
      {
        id: "architecture",
        heading: "Static GitHub Pages edition paired with a modular PHP backend",
        body: "The project cleanly separates its lightweight static catalog hosted on GitHub Pages from ALNU--Backend-, a standalone PHP and SQL repository modularizing species loaders, metadata schemas, avatar uploads, likes, comments, quiz endpoints, and an admin management dashboard.",
        showSnippet: true,
      },
    ],
    codeSnippet: {
      filename: "ALNU--Backend- (module map)",
      meta: "PHP · SQL · Shared Templates",
      code: `ALNU-/                -> Static catalog & wildlife audio (GitHub Pages)
ALNU--Backend-/
  ├── auth/           -> Login, signup, profile avatar uploads
  ├── species/        -> SQL loaders, metadata schemas, search
  ├── interactions/   -> Likes, comments, interactive quiz API
  └── admin/          -> Catalog record dashboard & shared nav`,
    },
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
    verificationHeading: "Shipped highlights",
    verificationItems: [
      {
        title: "Live catalog on GitHub Pages",
        detail: "Open live catalog",
        href: "https://tissk-2.github.io/ALNU-/Landing-Page2.html",
        linkLabel: "Open live catalog",
      },
      {
        title: "Open PHP & SQL backend",
        detail: "Full server modules and schemas versioned in ALNU--Backend-",
      },
      {
        title: "Embedded wildlife audio",
        detail: "Direct browser playback on fauna detail pages",
      },
      {
        title: "Interactive quiz & admin CRUD",
        detail: "Quiz endpoints, likes, comments, and avatar upload flows",
      },
    ],
    highlightCard: {
      title: "Backend capabilities",
      description:
        "Standalone PHP and SQL repository extending the static archive into an interactive community catalog.",
      pills: ["Auth", "Uploads", "Quiz API", "Comments"],
    },
    resumeBullets: [
      "Deployed Indonesian flora and fauna catalog on GitHub Pages with wildlife audio and a standalone PHP/SQL backend.",
    ],
  },
];

export const secondaryProjects: SecondaryProject[] = [
  {
    title: "SuaRasa",
    year: "2026",
    stack: "Flutter, Dart, audioplayers",
    stackCompact: "Flutter · Dart",
    shortLine:
      "Indonesian folklore audiobook app with narrated collections.",
    summary:
      "Mobile app for Indonesian folklore stories including Timun Mas, Malin Kundang, Jaka Tarub, and Si Pitung with narrated audio playback, collections, and achievements.",
    repoUrl: "https://github.com/Tissk-2/SuaRasa",
    thumb: {
      src: "/images/suarasa-cover.webp",
      width: 384,
      height: 174,
      alt: "SuaRasa folklore story illustration for Timun Mas",
    },
  },
  {
    title: "GlitchCalc",
    year: "2026",
    stack: "JavaScript, HTML, CSS",
    stackCompact: "JS · HTML · CSS",
    shortLine: "Monochrome keyboard arithmetic puzzle hosted on Vercel.",
    summary:
      "Minimal monochrome arithmetic puzzle game where you combine limited operations to hit zero before running out of moves, with full keyboard support.",
    repoUrl: "https://github.com/Tissk-2/GlitchCalc",
    liveUrl: "https://glitch-calc.vercel.app",
    thumb: {
      src: "/images/glitchcalc-thumb.webp",
      width: 384,
      height: 240,
      alt: "GlitchCalc arithmetic puzzle display and operation keypad",
    },
  },
  {
    title: "24 Possibilities",
    year: "2026",
    stack: "HTML, JavaScript, PHP",
    stackCompact: "HTML · JS · PHP",
    shortLine: "Classic 24 math card browser game hosted on Vercel.",
    summary:
      "Browser version of the classic 24 math card game built as a school portfolio project, challenging players to combine four numbers into 24.",
    repoUrl: "https://github.com/Tissk-2/24-Possibilities",
    liveUrl: "https://24-possibilities.vercel.app",
    thumb: {
      src: "/images/24-possibilities-thumb.webp",
      width: 384,
      height: 240,
      alt: "24 Possibilities math card browser game title and play screen",
    },
  },
];

export function getFeaturedProject(slug: string): FeaturedProject | undefined {
  return featuredProjects.find((project) => project.slug === slug);
}
