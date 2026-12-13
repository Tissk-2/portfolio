export interface SocialLink {
  label: string;
  handle: string;
  href?: string;
  copyValue?: string;
  group: "primary" | "casual";
}

export interface StackGroup {
  area: string;
  tools: string;
  note: string;
}

export interface ToolboxItem {
  id: string;
  code: string;
  label: string;
  shortLabel: string;
  summary: string;
  pairedTools: readonly string[];
  projectSlugs: readonly string[];
  sideProjectTitle?: string;
}

export const PKL_INQUIRY_MAILTO =
  "mailto:Ajaarpan2@gmail.com?subject=PKL%20%2F%20Junior%20Developer%20Inquiry";

export const profile = {
  fullName: "Arfan Akbar Dwinarta",
  shortName: "Arfan",
  monogram: "AD",
  handle: "Tissk",
  githubUsername: "Tissk-2",
  role: "Full-Stack Web Developer",
  availability: "Open for PKL and junior roles",
  availabilityDetail: "Malang, Indonesia (WIB), remote or on-site",
  location: "Malang, Indonesia",
  school: "SMKN 4 Malang",
  program: "Software Engineering (RPL), Class XI",
  classLabel: "SMKN 4 Malang (Class XI RPL)",
  email: "Ajaarpan2@gmail.com",
  discord: "tissk2",
  githubUrl: "https://github.com/Tissk-2",
  linkedinUrl: "https://www.linkedin.com/in/arfan-akbar-dwinarta-8b068a399/",
  competitions: [
    {
      name: "English Storytelling",
      detail: "Spoken English narrative delivery on stage.",
    },
    {
      name: "News Anchor",
      detail: "Live script reading and clear on-camera pacing.",
    },
  ],
  toolbox: [
    {
      id: "laravel",
      code: "LV",
      label: "Laravel & PHP",
      shortLabel: "Laravel",
      summary:
        "PHP 8.4 backends with MySQL REPEATABLE-READ room locks, transactional outbox queues, Telegram webhooks, and modular PHP/SQL species APIs.",
      pairedTools: ["PHP 8.4", "Laravel", "Inertia.js", "PHPUnit 80%", "SQL"],
      projectSlugs: ["shin-joy-spa", "alnu"],
    },
    {
      id: "nextjs-vue",
      code: "NX",
      label: "Next.js & Vue",
      shortLabel: "Next & Vue",
      summary:
        "App Router, React 19, Server Actions, typed Vue 3 Inertia interfaces, Tailwind CSS v4, and Framer Motion.",
      pairedTools: [
        "Next.js 16",
        "React 19",
        "Vue 3",
        "TypeScript",
        "Tailwind v4",
        "Framer Motion",
      ],
      projectSlugs: ["grafidu", "sinom-ara", "shin-joy-spa"],
    },
    {
      id: "postgres-sql",
      code: "PG",
      label: "Postgres & SQL",
      shortLabel: "Postgres",
      summary:
        "Shared postgres.js server pools, hashed session tables, MySQL concurrency locks, SQLite fixtures, and automated browser checks.",
      pairedTools: [
        "PostgreSQL",
        "postgres.js",
        "MySQL",
        "SQLite",
        "Vitest",
        "Playwright",
      ],
      projectSlugs: ["grafidu", "shin-joy-spa", "alnu"],
    },
    {
      id: "flutter-web",
      code: "FL",
      label: "Mobile & Web Shipping",
      shortLabel: "Mobile & Web",
      summary:
        "Flutter and Dart mobile apps with audio playback (SuaRasa), plus static web deployments on Vercel and GitHub Pages.",
      pairedTools: [
        "Flutter",
        "Dart",
        "audioplayers",
        "Git",
        "Vercel",
        "GitHub Pages",
      ],
      projectSlugs: ["sinom-ara", "alnu"],
      sideProjectTitle: "SuaRasa",
    },
  ] satisfies ToolboxItem[],
  stack: [
    {
      area: "Backend and APIs",
      tools: "PHP 8.4, Laravel, Inertia, Server Actions, Telegram Webhooks",
      note: "Bookings, hashed sessions, transactional outbox queues, and admin workflows",
    },
    {
      area: "Frontend",
      tools: "TypeScript, React 19, Next.js 16, Vue 3, Tailwind CSS, Framer Motion",
      note: "Accessible layouts, responsive systems, and interactive product interfaces",
    },
    {
      area: "Data and testing",
      tools: "PostgreSQL, MySQL, SQLite, PHPUnit, Vitest, Playwright",
      note: "Schemas, migrations, concurrency locks, coverage gates, and browser E2E",
    },
    {
      area: "Mobile and shipping",
      tools: "Flutter, Dart, Git, Vercel, GitHub Pages",
      note: "Cross-platform mobile apps, static exports, and continuous deployment",
    },
  ] satisfies StackGroup[],
  socials: [
    {
      label: "GitHub",
      handle: "github.com/Tissk-2",
      href: "https://github.com/Tissk-2",
      group: "primary",
    },
    {
      label: "LinkedIn",
      handle: "arfan-akbar-dwinarta-8b068a399",
      href: "https://www.linkedin.com/in/arfan-akbar-dwinarta-8b068a399/",
      group: "primary",
    },
    {
      label: "Email",
      handle: "Ajaarpan2@gmail.com",
      href: "mailto:Ajaarpan2@gmail.com",
      copyValue: "Ajaarpan2@gmail.com",
      group: "primary",
    },
    {
      label: "Discord",
      handle: "tissk2",
      copyValue: "tissk2",
      group: "casual",
    },
    {
      label: "YouTube",
      handle: "@arfanypkzt",
      href: "https://www.youtube.com/@arfanypkzt",
      group: "casual",
    },
    {
      label: "Instagram",
      handle: "@arfanypkzt",
      href: "https://www.instagram.com/arfanypkzt/",
      group: "casual",
    },
  ] satisfies SocialLink[],
} as const;
