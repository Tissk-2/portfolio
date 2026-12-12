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

export const profile = {
  fullName: "Arfan Akbar Dwinarta",
  shortName: "Arfan",
  handle: "Tissk",
  githubUsername: "Tissk-2",
  role: "Full-Stack Web Developer",
  availability: "Open for internship (PKL) and junior developer roles",
  location: "Malang, Indonesia",
  school: "SMKN 4 Malang",
  program: "Software Engineering (RPL), Class XI",
  email: "Ajaarpan2@gmail.com",
  discord: "tissk2",
  avatar: {
    src: "/images/avatar.jpg",
    width: 460,
    height: 460,
    alt: "Arfan’s GitHub avatar, a chibi Kafka character reading a book",
  },
  colophonNote:
    "Half-built things live on my disk before GitHub.",
  competitions: [
    {
      name: "Storytelling",
      detail: "Spoken English narrative delivery on stage.",
    },
    {
      name: "News Anchor",
      detail: "Live script reading and clear on-camera pacing.",
    },
  ],
  stack: [
    {
      area: "Backend",
      tools: "PHP, Laravel, Inertia, Telegram webhooks",
      note: "Bookings, auth, outbox queues, admin panels",
    },
    {
      area: "Frontend",
      tools: "TypeScript, React, Next.js, Vue 3, Tailwind CSS",
      note: "Interactive UIs, responsive layouts, animations",
    },
    {
      area: "Data",
      tools: "PostgreSQL, Prisma, SQLite, MySQL",
      note: "Schemas, migrations, concurrency-safe locks",
    },
    {
      area: "Mobile & Shipping",
      tools: "Flutter, Dart, Git, Vercel, Playwright",
      note: "Cross-platform mobile apps, E2E checks, deploys",
    },
  ] satisfies StackGroup[],
  socials: [
    {
      label: "GitHub",
      handle: "@Tissk-2",
      href: "https://github.com/Tissk-2",
      group: "primary",
    },
    {
      label: "LinkedIn",
      handle: "Arfan Akbar Dwinarta",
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
    {
      label: "Discord",
      handle: "tissk2",
      copyValue: "tissk2",
      group: "casual",
    },
  ] satisfies SocialLink[],
} as const;
