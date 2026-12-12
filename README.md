# Arfan Akbar Dwinarta (`Tissk`) - Portfolio

Personal engineering portfolio for **Arfan Akbar Dwinarta** (`@Tissk-2`), a Class XI Software Engineering (RPL) student at SMKN 4 Malang building full-stack web applications and Flutter tools.

## Stack

- **Framework:** Next.js 16 (App Router, static export via `output: "export"`, Rust React Compiler)
- **UI:** React 19, TypeScript, Cool Daylight Blue & White custom CSS token system (`Onest`, `Fira Sans`, `JetBrains Mono` via `next/font/google`)
- **Package manager:** pnpm

## Routes

- `/` - Home (centered hero + soft ice-sky 3-build collage, `Inside the workshop` asymmetric bento with interactive `Daily toolbox` and Malang WIB calendar, Grafidu editorial split, Sinom ARA & ALNU open duo, and `Side builds` shelf)
- `/projects/shin-joy-spa/` - Shin Joy Spa booking, room-locking, and two-way Telegram case study
- `/projects/grafidu/` - Grafidu vocational LMS case study
- `/projects/sinom-ara/` - Sinom ARA storefront & motion experiment case study
- `/projects/alnu/` - ALNU Indonesian flora & fauna catalog case study
- `/resume/` - Printable single-page A4 resume

See [PRODUCT.md](PRODUCT.md) and [DESIGN.md](DESIGN.md) for product architecture and locked WCAG AA design tokens.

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

Static production output is generated in `out/` and deploys cleanly to Vercel, GitHub Pages, or any static host.
