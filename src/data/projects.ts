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

export interface SignalCadenceStep {
  pill: string;
  attemptLabel: string;
  elapsed: string;
  state: string;
  detail: string;
}

export interface ProjectHighlightCard {
  title: string;
  description: string;
  pills: string[];
  cadenceSteps?: SignalCadenceStep[];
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
  period: string;
  cardContext: string;
  category: string;
  stackSummary: string;
  stackList: string[];
  role: string;
  context: string;
  oneLiner: string;
  seoDescription: string;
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
    period: "Aug to Dec 2026",
    cardContext: "Solo full-stack · Built for a real Malang spa",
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
    role: "Solo Full-Stack",
    context:
      "Solo client build for a real Malang spa: bilingual reservation platform, admin scheduling, and Telegram actions",
    oneLiner:
      "Solo full-stack reservation and operations platform built for a real Malang spa, using MySQL REPEATABLE-READ room locks, a 2s transactional outbox, and verified two-way Telegram staff webhooks.",
    seoDescription:
      "Solo Laravel and Vue 3 booking platform for a Malang spa, with MySQL room locks, a 2s transactional outbox, and Telegram staff webhooks.",
    nextSummary:
      "Solo client build for a real Malang spa: Laravel and Vue 3 booking engine with MySQL REPEATABLE-READ locks, 2s outbox, and two-way Telegram webhooks.",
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
          "Admin front-desk reservation intake supporting walk-in, phone, and WhatsApp bookings alongside online requests (demo staff account).",
      },
      {
        src: "/images/shin-joy-schedule.webp",
        width: 1024,
        height: 1082,
        alt: "Shin Joy Spa daily room schedule showing Anggrek and Melati room reservations, cleaning windows, and maintenance blocks",
        caption:
          "Daily room schedule captured with sample Indonesian demo bookings on 01/12/2026 tracking Anggrek and Melati suite assignments, cleaning buffers, and maintenance windows.",
      },
    ],
    specs: [
      { label: "Ownership", value: "Solo · Full-Stack" },
      { label: "Status", value: "Client build (real Malang spa)" },
      { label: "Concurrency", value: "MySQL REPEATABLE-READ" },
      { label: "Verification", value: "PHPUnit 80% + Playwright" },
    ],
    overview:
      "Built solo for a real spa in Malang that needed bilingual online booking without risking double-booked treatment rooms. Fresh-server deployment runbooks were verified in November 2026; launch success is tracked by zero room double-bookings, staff confirmation turnaround from Telegram, and completed online reservations.",
    deepDive: [
      {
        id: "intake",
        heading: "One booking ledger across online guests and walk-ins",
        body: "Reception handles phone, WhatsApp, and walk-in guests alongside email-verified online bookings. Putting every channel into a single intake schema prevented separate spreadsheets from clashing on Anggrek and Melati room availability.",
        galleryIndex: 1,
      },
      {
        id: "architecture",
        heading: "Why a 2s DB outbox and pessimistic locks instead of Redis queues",
        body: "I chose a MySQL transactional outbox polled every 2 seconds over adding Redis and Horizon so a single spa VPS has fewer services to monitor and HTTP requests never stall on SMTP or Telegram. For room approvals, pessimistic lockForUpdate() under MySQL REPEATABLE-READ beat optimistic version checks once multi-process tests in phpunit.concurrency.xml showed competing staff approvals racing on the same slot.",
        showSnippet: true,
      },
      {
        id: "schedule",
        heading: "SQLite for fast tests, MySQL for live Telegram actions",
        body: "Verified two-way Telegram webhooks let staff confirm or decline bookings from chat, updating suite schedules and cleaning buffers immediately. Keeping SQLite as the zero-config default made isolated Playwright E2E runs fast, while MySQL 8+ REPEATABLE-READ stays mandatory in production where concurrent webhook clicks execute.",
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
        "A 2-second Laravel scheduler dispatches due deliveries under a 5-minute worker lease (max 5 attempts).",
      pills: ["60s", "5m", "15m", "1h"],
      cadenceSteps: [
        {
          pill: "60s",
          attemptLabel: "Retry 1 of 4",
          elapsed: "+1m 00s",
          state: "OutboxDeliveryState::Retry",
          detail:
            "First retryable failure (SMTP or Telegram error). Clears lease token and sets available_at +60s.",
        },
        {
          pill: "5m",
          attemptLabel: "Retry 2 of 4",
          elapsed: "+6m 00s",
          state: "OutboxDeliveryState::Retry",
          detail:
            "Second backoff delay (300s). Dispatched on the next 2s scheduler poll once available_at passes.",
        },
        {
          pill: "15m",
          attemptLabel: "Retry 3 of 4",
          elapsed: "+21m 00s",
          state: "OutboxDeliveryState::Retry",
          detail:
            "Third backoff delay (900s). Avoids hammering rate-limited Telegram or mail relays during brief outages.",
        },
        {
          pill: "1h",
          attemptLabel: "Retry 4 of 4",
          elapsed: "+1h 21m",
          state: "Final retry before Failed",
          detail:
            "Fourth backoff delay (3600s). Once attempts hits max_attempts (5), DeliverOutboxMessage marks the row Failed.",
        },
      ],
    },
    resumeBullets: [
      "Architected a solo bilingual (ID/EN) reservation platform for a real Malang spa using Laravel, Inertia.js, and Vue 3, unifying online bookings with walk-in, phone, and WhatsApp intake.",
      "Prevented room double-bookings by serializing approvals under MySQL REPEATABLE-READ locks and shipping a 2-second transactional outbox (5-minute lease, fixed retry backoff) with verified two-way Telegram staff webhooks.",
      "Enforced an 80% PHPUnit line-coverage gate alongside multi-process concurrency tests, Vitest, vue-tsc, Playwright SQLite E2E, and a verified fresh-server Ubuntu deployment runbook.",
    ],
  },
  {
    slug: "grafidu",
    title: "Grafidu",
    year: "2026",
    period: "Sep to Oct 2026",
    cardContext: "Team of 5 · Competition entry · Self-hosted 9Router AI",
    category: "Vocational LMS with AI guidance",
    stackSummary: "Next.js · TypeScript · PostgreSQL · 9Router · Server Actions",
    stackList: [
      "Next.js (App Router)",
      "TypeScript 5",
      "PostgreSQL (postgres.js)",
      "9Router (OpenAI-compatible)",
      "Server Actions",
      "Tailwind CSS v4",
    ],
    role: "Full-Stack (Team of 5)",
    context: "5-person competition entry for a vocational LMS with self-hosted 9Router AI guidance",
    oneLiner:
      "5-person software competition LMS for XI RPL classes, combining PostgreSQL grade tracking, hashed sessions, and a loopback-only 9Router AI gateway with per-user rate limits.",
    seoDescription:
      "Team of 5 vocational competition LMS using Next.js, PostgreSQL, hashed sessions, and a loopback 9Router AI gateway with rate limiting per user.",
    nextSummary:
      "5-person vocational competition LMS built with Next.js App Router, shared postgres.js pool, hashed sessions, and a loopback-only 9Router AI gateway.",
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
          "Teacher workspace captured with competition demo seed data (Jessie Cooper) showing XI RPL averages, grading queues, and 9Router quiz prompts.",
      },
      {
        src: "/images/grafidu-student.webp",
        width: 1280,
        height: 800,
        alt: "Grafidu student dashboard with calendar, subject grades, and AI recommendation panel",
        caption:
          "Student dashboard captured with demo seed data linking subject averages, class tasks, calendar deadlines, and 9Router study prompts.",
      },
    ],
    specs: [
      { label: "Ownership", value: "Team of 5 · Full-Stack" },
      { label: "Status", value: "Competition entry (unplaced)" },
      { label: "Data & Auth", value: "postgres.js · Hashed sessions" },
      { label: "AI Gateway", value: "Self-hosted 9Router (127.0.0.1)" },
    ],
    overview:
      "Built in a team of five for a vocational software competition; we did not win, and the entry never rolled out to live school classes. Teammates produced the Figma screen designs while I built the full-stack Next.js App Router app, PostgreSQL layer, session auth, and 9Router AI integration. On a live classroom rollout, success would be measured by weekly quiz completion and turnaround time on remedial tasks.",
    deepDive: [
      {
        id: "teacher-view",
        heading: "Why loopback-only 9Router and a 1-slot user limiter for AI",
        body: "Free LLM tiers fail fast under demo traffic and cannot have provider keys exposed to browsers. Instead of hardcoding a single paid API, I ran 9Router on 127.0.0.1:20128 under systemd with a First_combo fallback pool across free providers, added an in-process 1-concurrent-request-per-user limiter (ai-limiter.ts) because free tiers handle ~1-2 replies/second, and wrote outer-brace JSON recovery in ai-router.ts for upstream providers that append trailing SSE data: [DONE] text.",
        galleryIndex: 1,
      },
      {
        id: "architecture",
        heading: "Why raw postgres.js and custom hashed sessions on a VPS",
        body: "Because competition hosting ran on a single self-hosted VPS without managed auth, I chose a shared server-only postgres.js pool and hashed session tokens in public.sessions over an external auth provider or heavy ORM. That kept cold deploys simple and gave full control over student and teacher role checks inside Server Actions.",
        showSnippet: true,
      },
      {
        id: "student-view",
        heading: "Grounding study prompts in real class grades",
        body: "Generic chat prompts drift off syllabus. Both the student AI assistant and teacher quiz maker inject subject averages and class context server-side before calling 9Router under a 45-second timeout, with route-level error fallbacks verified by setup/ai-router-verify.mjs.",
        galleryIndex: 2,
      },
    ],
    codeSnippet: {
      filename: "src/lib/ai-router.ts + ai-limiter.ts",
      meta: "TypeScript · 9Router · Server-only",
      code: `// Loopback-only 9Router gateway (127.0.0.1:20128) + 1 slot/user guard
if (!tryAcquireAiSlot(session.userId)) return NextResponse.json({ error: "Busy" }, { status: 429 });
try {
  const res = await fetch(\`\${BASE_URL}/chat/completions\`, {
    method: "POST",
    body: JSON.stringify({ model: "First_combo", messages, max_tokens: 1200 }),
    signal: AbortSignal.timeout(45000),
  });
  return recoverJsonContent(await res.text()); // strips stray SSE artifacts
} finally {
  releaseAiSlot(session.userId);
}`,
    },
    whatWasBuilt: [
      "Role-split student and teacher dashboards covering tasks, submissions, announcements, and profile settings",
      "Per-subject grade tracking with class average visibility so teachers spot struggling students quickly",
      "9Router OpenAI-compatible AI gateway (127.0.0.1:20128 systemd service) with First_combo provider fallback and 1-slot per-user concurrency guard",
      "Custom authentication flow covering signup, login, password changes, and hashed session tokens in public.sessions",
    ],
    architectureNotes: [
      "Server-rendered Next.js App Router configured with standalone output for self-hosted VPS deployment.",
      "Single shared PostgreSQL pool via postgres.js kept strictly on the server with writes routed through Next.js Server Actions.",
      "9Router runs strictly on loopback 127.0.0.1:20128 so provider credentials never touch the browser or public firewall.",
      "ai-router.ts recovers outer JSON objects when free upstream providers leak SSE data: [DONE] suffixes, checked via setup/ai-router-verify.mjs.",
    ],
    verificationHeading: "Quality and AI checks",
    verificationItems: [
      {
        title: "setup/ai-router-verify.mjs",
        detail: "Smoke-checks 9Router health, First_combo responses, and JSON recovery",
      },
      {
        title: "1-slot per-user AI limiter",
        detail: "Prevents multi-tab 45s requests from exhausting free upstream quota",
      },
      {
        title: "Strict TypeScript checks",
        detail: "Verified across Server Actions, route handlers, and UI views",
      },
      {
        title: "Automated route screenshots",
        detail: "Multi-route capture script checking student, teacher, auth, and AI views",
      },
    ],
    highlightCard: {
      title: "Self-hosted AI gateway",
      description:
        "Loopback-only 9Router service with provider fallback, 45s timeout, and per-user concurrency cap.",
      pills: ["9Router", "127.0.0.1", "1 Slot/User", "45s Timeout"],
    },
    resumeBullets: [
      "Built the full-stack Next.js App Router, TypeScript, and PostgreSQL (postgres.js) LMS for a 5-person vocational competition entry (teammates designed the Figma UI), featuring Server Actions and hashed public.sessions auth.",
      "Integrated a loopback-only 9Router AI gateway (127.0.0.1:20128 under systemd) with multi-provider fallback, outer-brace SSE JSON recovery, a 45-second timeout, and a single-slot per-user concurrency limiter to protect free upstream quotas.",
    ],
  },
  {
    slug: "sinom-ara",
    title: "Sinom ARA",
    year: "2026",
    period: "Aug to Oct 2026",
    cardContext: "Solo build · Unlaunched storefront + live Vercel motion lab",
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
    role: "Solo Frontend & Motion",
    context: "Solo storefront build and separate live Vercel motion experiment for a Malang herbal drink brand",
    oneLiner:
      "Solo retail and reseller storefront for a Malang herbal drink brand (unlaunched), paired with a separate live Framer Motion choreography lab on Vercel.",
    seoDescription:
      "Solo Next.js 16 and React 19 storefront for a Malang herbal drink brand (unlaunched), paired with a live Framer Motion lab on Vercel.",
    nextSummary:
      "Solo Next.js 16 and React 19 storefront (unlaunched) paired with a live Framer Motion choreography lab on Vercel.",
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
      alt: "Sinom ARA packaging comparison grid showing 10 pcs and 24 pcs box formats with floating WhatsApp ordering dock",
      caption:
        "Packaging tiers and floating WhatsApp ordering dock inside the live scroll-driven build on Vercel.",
    },
    gallery: [
      {
        src: "/images/ara-sinom-home.webp",
        srcSet:
          "/images/ara-sinom-home-720.webp 720w, /images/ara-sinom-home.webp 1280w",
        width: 1280,
        height: 800,
        alt: "Sinom ARA packaging comparison grid showing 10 pcs and 24 pcs box formats with floating WhatsApp ordering dock",
        caption:
          "Packaging tiers and floating WhatsApp ordering dock inside the live scroll-driven build on Vercel.",
      },
    ],
    specs: [
      { label: "Ownership", value: "Solo · Frontend & Motion" },
      { label: "Status", value: "Unlaunched store · Live lab" },
      { label: "Stack", value: "Next.js 16 · React 19 · Motion" },
      { label: "Verification", value: "Vitest + Playwright E2E" },
    ],
    overview:
      "Built solo for ARA Sinom Malang so retail buyers and local resellers can compare packs and partnership tiers without wading through chat screenshots. The retail storefront has not launched for live customer orders yet; the companion motion lab is live on Vercel, and post-launch success would be measured by mobile order completion and reseller inquiry rate.",
    deepDive: [
      {
        id: "tracks",
        heading: "Why I split the storefront from the live Framer Motion lab",
        body: "Aggressive scroll choreography can slow down or destabilise a mobile ordering page. Instead of mixing experimental Framer Motion transitions straight into the main retail repo, I isolated them in Sinom-Ara-experiment-website on Vercel so motion pacing and sharp image timing could be tested independently without risking checkout clarity.",
      },
      {
        id: "architecture",
        heading: "Single-command verification before every deployment",
        body: "I chose Node's built-in test runner for zero-dependency content assertions on the main storefront, while chaining ESLint, Vitest coverage, production build, and Playwright browser checks in one verify script on the experiment repo so animation tweaks cannot break layout or navigation.",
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
      "Engineered a solo Next.js 16 and React 19 retail and reseller storefront for ARA Sinom Malang, isolating a live Vercel Framer Motion choreography lab in a companion repo behind an ESLint, Vitest, build, and Playwright verify gate.",
    ],
  },
  {
    slug: "alnu",
    title: "ALNU",
    year: "2026",
    period: "Jun 2026",
    cardContext: "Team of 2 · Live on GitHub Pages + modular PHP/SQL backend",
    category: "Indonesian flora & fauna catalog",
    stackSummary: "HTML5 · CSS · JavaScript · PHP · SQL · GitHub Pages",
    stackList: ["HTML5", "CSS", "JavaScript", "PHP", "SQL", "GitHub Pages"],
    role: "Full-Stack (Team of 2)",
    context: "2-person school catalog extended with a live GitHub Pages showcase and standalone PHP/SQL backend",
    oneLiner:
      "2-person Indonesian flora and fauna catalog live on GitHub Pages with wildlife audio, extended by a separate PHP and SQL backend for auth, uploads, likes, comments, and quizzes.",
    seoDescription:
      "Team of 2 Indonesian flora and fauna catalog on GitHub Pages with wildlife audio, plus a separate PHP and SQL backend for auth, uploads, and quizzes.",
    nextSummary:
      "2-person Indonesian flora and fauna archive live on GitHub Pages with wildlife audio and a separate PHP/SQL backend.",
    repoUrl: "https://github.com/Tissk-2/ALNU-",
    secondaryRepoUrl: "https://github.com/Tissk-2/ALNU--Backend-",
    secondaryRepoLabel: "PHP backend repo",
    liveUrl: "https://tissk-2.github.io/ALNU-/Landing-Page2.html",
    cover: {
      src: "/images/alnu-live.webp",
      srcSet: "/images/alnu-live-720.webp 720w, /images/alnu-live.webp 1280w",
      width: 1280,
      height: 800,
      alt: "ALNU Alam Nusantara flora catalog with sorting, species search, and IUCN conservation status badges",
      caption:
        "ALNU flora catalog hosted on GitHub Pages with alphabetical sorting, search, and IUCN conservation badges.",
    },
    gallery: [
      {
        src: "/images/alnu-live.webp",
        srcSet: "/images/alnu-live-720.webp 720w, /images/alnu-live.webp 1280w",
        width: 1280,
        height: 800,
        alt: "ALNU Alam Nusantara flora catalog with sorting, species search, and IUCN conservation status badges",
        caption:
          "ALNU flora catalog hosted on GitHub Pages with alphabetical sorting, search, and IUCN conservation badges.",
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
      { label: "Ownership", value: "Team of 2 · Web & PHP/SQL" },
      { label: "Status", value: "Live on GitHub Pages" },
      { label: "Frontend", value: "Static catalog + wildlife audio" },
      { label: "Backend", value: "Modular PHP & SQL repo" },
    ],
    overview:
      "ALNU (Alam Nusantara) started as a 2-person school catalog of Indonesian flora and fauna. The static catalog and wildlife audio stay live on GitHub Pages, while the dynamic PHP and SQL backend extends it locally with user auth, avatar uploads, likes, comments, quizzes, and an admin CRUD panel.",
    deepDive: [
      {
        id: "catalog",
        heading: "Indonesian flora, fauna archive, and brand identity",
        body: "Dedicated species pages document Komodo dragons, Sumatran tigers, Javan eagles, Rafflesia, and black orchids, pairing structured biological facts with embedded wildlife audio recordings, direct search, and the Alam Nusantara emblem.",
        galleryIndex: 1,
      },
      {
        id: "architecture",
        heading: "Why split static GitHub Pages from the PHP backend repo",
        body: "A PHP and MySQL stack needs paid server hosting to stay online permanently, while school showcases often expire once hosting ends. Splitting ALNU- onto free GitHub Pages kept the core catalog and audio permanently reachable, while ALNU--Backend- modularises SQL species loaders, auth, avatar uploads, likes, comments, quiz endpoints, and admin CRUD cleanly when running on a PHP host.",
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
      "Co-built an Indonesian flora and fauna catalog with wildlife audio kept permanently live on GitHub Pages, extended by a standalone modular PHP and SQL backend for authentication, avatar uploads, likes, comments, quizzes, and admin CRUD.",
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
      width: 328,
      height: 140,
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
