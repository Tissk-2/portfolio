# Arfan Akbar Dwinarta (`Tissk`) — Portfolio

Personal portfolio website for **Arfan Akbar Dwinarta** (`@Tissk-2`), a Class XI Software Engineering (RPL) student at SMKN 4 Malang building full-stack web applications and Flutter tools.

## Stack

- **Framework:** Next.js 16 (App Router, static export via `output: "export"`)
- **UI:** React 19, TypeScript, custom CSS tokens & responsive layout
- **Package manager:** pnpm

## Routes

- `/` — Home (hero, filterable project showcase with interactive screen previews, tech stack mosaic, profile & competition dossier, side quests & arcade, and contact links)
- `/projects/shin-joy-spa/` — Shin Joy Spa architecture & booking system case study
- `/projects/grafidu/` — Grafidu vocational LMS case study
- `/projects/sinom-ara/` — Sinom ARA storefront & motion experiment case study
- `/projects/alnu/` — ALNU Indonesian flora & fauna catalog case study
- `/resume/` — Printable one-page resume

## Development

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`.

## Build & Lint

```bash
pnpm lint
pnpm build
```

Static production output is generated in `out/` and deploys cleanly to Vercel or any static host.
