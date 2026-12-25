# DESIGN.md — Arfan Akbar Dwinarta Portfolio

## Brief (Phase 0)

- **Subject:** Arfan Akbar Dwinarta (`@Tissk-2`, handle `Tissk`), Class XI Software Engineering (RPL) student at SMKN 4 Malang, Malang, Indonesia (WIB / UTC+7). Builds full-stack web and mobile apps with PHP 8.4, Laravel, Next.js, TypeScript, Vue 3, PostgreSQL, MySQL, and Flutter. Competes in English Storytelling and News Anchor stage competitions.
- **Audience:** Engineering leads, hiring managers, and mentors evaluating candidates for vocational PKL internships and junior full-stack roles, plus engineers inspecting his GitHub repositories.
- **Job:** Make Arfan memorable in 3 seconds, prove backend engineering rigor alongside visual craft, and guide visitors to his case studies, ATS-friendly one-page resume (`/resume/` + `/arfan-akbar-dwinarta-resume.pdf`), or email (`Ajaarpan2@gmail.com`).
- **Assets:** Real screenshots of every shipped project in `public/images/` and downloadable A4 PDF resume at `public/arfan-akbar-dwinarta-resume.pdf`.
- **Language:** English. Sentence case for prose and UI. Zero em or en dashes in visible text.
- **Constraints:** Preserve Next.js 16.5.1 App Router static export (`output: "export"`, `trailingSlash: true`, `images: { unoptimized: true }`), existing routes (`/`, `/projects/[slug]/`, `/resume/`, `404`, `sitemap.xml`, `robots.txt`), print A4 resume styling, and 100% honest verified project data.
- **Stack decision:** Next.js 16 (App Router, TypeScript, static export) because the repo already ships it with React 19, `reactCompiler`, and `next/font/google`; port only the `awwwards` motion engine (`gsap`, `lenis`, `ogl`) into `src/engine/`.

---

## Concept Exploration (Phase 1)

| Territory | Concept | Anchor (unique to Arfan) | Signature | Emotion | Scores (O / F / Fe / P↓) |
|---|---|---|---|---|---|
| **Personal craft & process** | **A. Broadcast Desk / Cue Sheet** — The portfolio runs like a live broadcast desk from Malang (WIB): Arfan opens on air, each shipped build is a timed segment cued onto the live Program Monitor, and one studio clock drives everything. | News Anchor and English Storytelling competitor in Malang (WIB) who builds time- and concurrency-critical systems (2s outbox retries, 45s AI timeouts, live room locks, Telegram webhooks). | Scroll-linked + hover-switched sticky Program Monitor (`data-gl`) using a custom scan-refraction channel-lock shader; shutter-wipe page transitions; live Malang WIB studio clock. | Focused, sharp, live, unmistakable | **5 / 5 / 4 / 2 (Winner)** |
| **Profession material** | **B. Concurrency Lock Matrix** — Every project occupies a serialized reservation lane on a single room-schedule grid; only one build holds the lock at a time. | Shin Joy Spa `REPEATABLE-READ lockForUpdate()` + outbox queue and Grafidu 1-slot/user AI limiter. | Interactive lock acquisition lane timeline. | Technical, systematic | 4 / 4 / 4 / 3 |
| **Place & culture** | **C. Malang Highland Meridians** — Projects sit on topographic elevation bands stamped from Malang (`7.97° S, 112.63° E`). | Lives and studies at SMKN 4 Malang. | Fullscreen GL contour field reacting to elevation. | Atmospheric, calm | 3 / 3 / 4 / 4 |

**Winner:** **Concept A (Broadcast Desk / Cue Sheet)** — highest originality and fit, lowest portability (2/5), unifies both his engineering systems and his News Anchor/Storytelling voice, and survives coherently through home, case studies, resume, loader, transitions, and 404 (`OFF AIR / NO SIGNAL`).
- Secondary detail borrowed from B: real concurrency/retry telemetry pills (`60s`, `5m`, `15m`, `1h`, `1 slot/user`) inside the cue sheet and case study panels.
- Secondary detail borrowed from C: real Malang coordinates (`7.97° S, 112.63° E`) and live WIB clock (`Asia/Jakarta`) in the studio masthead and colophon.

### Concept Card

```
Idea:        The portfolio runs like a live broadcast control desk from Malang (WIB), cueing each shipped engineering system onto a single Program Monitor.
Metaphor:    A broadcast studio switcher, teleprompter, and timed cue sheet.
Signature:   Sticky live Program Monitor driven by one broadcast state module (scroll chapter + hover/focus lock) over a WebGL signal-field canvas, with shutter-wipe channel transitions and scan-refraction image planes.
Emotion:     Composed, electric, and sharply intentional within the first 3 seconds.
Motion verb: Cue and lock (crisp shutter snaps, zero mushy bounce).
Screenshot:  Monumental wide "ARFAN DWINARTA" across the obsidian stage with the cobalt tally cue line, live Malang WIB timecode, and the lit Shin Joy Spa Program Monitor below.
```

---

## Art Direction System (Phase 2)

### Palette (Role-named tokens)

Two intentional surface polarities tied to the concept: **Obsidian Control Room** (hero, live monitor showcase, archive index, finale footer, 404) and **Mineral Cue Sheet** (engineering narrative, toolbox inspector, case-study technical reading, printable A4 resume). All text passes WCAG AA (`>= 4.5:1`).

| Role | Token | Hex | Usage & Contrast |
|---|---|---|---|
| Control room ground | `--c-bg` | `#0A0B0E` | Primary obsidian canvas |
| Control room raised | `--c-bg-elev` | `#12141A` | Subtle frames, monitor housings, hover bands |
| Control room ink | `--c-fg` | `#F1F2EE` | Primary chalk text on obsidian (`~17.6:1`) |
| Control room muted | `--c-muted` | `#A4ACB9` | Captions, metadata, secondary copy on obsidian (`~8.5:1`) |
| Control room hairline | `--c-line` | `rgb(241 242 238 / 0.14)` | Architectural grid rules and cue row dividers |
| Studio cue paper | `--c-sheet` | `#EDEEE9` | Cool mineral paper for narrative, toolbox, reading prose, resume |
| Sheet white plate | `--c-sheet-card` | `#F7F8F5` | Crisp flat surface plates on the sheet band |
| Sheet ink | `--c-sheet-ink` | `#0D0F12` | Primary ink on mineral paper (`~16.6:1`) |
| Sheet muted | `--c-sheet-muted` | `#474F5C` | Captions, metadata on mineral paper (`~7.1:1`) |
| Sheet hairline | `--c-sheet-line` | `rgb(13 15 18 / 0.15)` | Cue sheet grid lines and code headers |
| Broadcast cobalt (dark fill) | `--c-accent` | `#2E58FF` | Primary CTA fill on dark (`#FFFFFF` ink `~5.15:1`) |
| Broadcast cobalt (dark ink) | `--c-accent-text` | `#8CA8FF` | Accent labels, active cue markers on dark (`~8.0:1`) |
| Broadcast cobalt (sheet) | `--c-accent-sheet` | `#1A3FD1` | Primary CTA fill & links on mineral paper (`#FFFFFF` `~7.2:1`, on `#EDEEE9` `~6.8:1`) |
| Tally live (open status) | `--c-live` | `#34D399` | Tiny 6px indicator dot on dark (`Open for PKL`) |
| Tally live (sheet text) | `--c-live-sheet` | `#14532D` | Verified checks and open badge text on mineral paper (`~7.9:1`) |
| Curtain panel | `--c-curtain` | `#0F1218` | Broadcast shutter wipe panel carrying next route label |

### Typography (`next/font/google`)

- **Display & UI (`--f-display`):** `Archivo` variable (`axes: ['wdth']`, weights `400..800`), Google Fonts via `next/font/google`.
  - Display masthead: `wdth 122` on desktop (`wdth 96` on narrow phones so `DWINARTA` never breaks mid-word), tight negative tracking (`-0.04em` to `-0.05em`), leading `0.86` to `0.94`, optical left alignment (`margin-left: -0.04em`).
  - Body prose: `Archivo` normal width (`wdth 100`), `16px` to `18px` (`clamp(1rem, 0.95rem + 0.18vw, 1.125rem)`), leading `1.55`, measure `<= 62ch`.
- **Technical Data & Timecode (`--f-mono`):** `JetBrains Mono` (`400`, `500`, `600`), `tabular-nums`, reserved strictly for live Malang WIB timecode, cue numbers, retry cadences, code sheets, stack lines, and dates.

### Fluid Scale

- `--t-mega`: `clamp(2.35rem, 11.2vw, 10.5rem)` (hero masthead, tuned container-safe for `390px` to `1920px`)
- `--t-finale`: `clamp(2.5rem, 9.6vw, 8.75rem)` (closing sign-off)
- `--t-xl`: `clamp(2.1rem, 1.2rem + 3.8vw, 4.75rem)` (case titles, section display headings)
- `--t-l`: `clamp(1.45rem, 1.1rem + 1.5vw, 2.5rem)` (statement prose, cue row titles)
- `--t-m`: `clamp(1.15rem, 1.05rem + 0.45vw, 1.45rem)` (subheadings)
- `--t-body`: `clamp(1rem, 0.96rem + 0.16vw, 1.1rem)`
- `--t-s`: `0.875rem`
- `--t-xs`: `0.75rem` (hard 12px readability floor)

### Grid, Rhythm, Shape & Motion

- **Grid:** 12-column desktop CSS Grid (`repeat(12, minmax(0, 1fr))`), fluid `--gutter: clamp(1rem, 0.6rem + 1.8vw, 2.75rem)`, max content span `1680px` centered inside full-bleed bands. Strong vertical anchor lines at `col 1`, `col 5`, `col 9`. Mobile: 4-column fluid grid (`<= 767px`) redesigned deliberately.
- **Section Rhythm:** Full-viewport poster hero (`100svh`) -> airy sticky Program Showcase (`--u * 14` gaps between chapters) -> compact crisp mineral Cue Sheet & Toolbox (`--u * 12`) -> tight ruled Side Builds Index (`--u * 10`) -> dramatic closing Sign-Off (`--u * 14`).
- **Shape Rule:** One radius token `--radius: 2px` across all buttons, frames, monitors, tiles, and code sheets. Circular radius (`999px`) strictly for the 6px status indicator dot and fine-pointer cursor follower badge.
- **Motion Language:**
  - Single clock: `gsap.ticker` drives Lenis (`lerp: 0.1`), ScrollTrigger, idle drift (`src/motion/idle.ts`), live Malang WIB clock, and the OGL WebGL renderer.
  - Eases: `ease.out = 'expo.out'`, `ease.inOut = 'expo.inOut'`, `ease.soft = 'power3.out'`.
  - Loader: Real fonts + critical hero image progress (`1.1s` min, `2.1s` max), dual-shutter horizontal split exit handing cleanly into the hero `data-intro` reveal.
  - Page transition: Horizontal shutter curtain wipe carrying the destination cue label (<= `0.65s` leave + `0.75s` enter).
  - Micro-interactions (one treatment per role):
    - Primary buttons: directional shutter fill wipe from pointer entry (`data-fill`) + press scale `0.98`.
    - Nav & cue links: clipped vertical label roll (`.roll`), underline fallback under reduced motion.
    - Program Monitor / project frames: OGL scan-refraction & hover zoom inside clipped frame + subtle cursor follower label (`Inspect`, `Read`, `Open`).
    - Inline body links: persistent underline at rest rising into a crisp thicker rule on hover/focus.
    - Utility/social links: subtle color shift.
  - Idle state: Fullscreen OGL Broadcast Signal Field (`uTime`, `uMouse`, `uScroll`, `uVelocity`) plus a subtle ticking Malang WIB clock (`Asia/Jakarta`) keep the concept alive while reading; paused off-tab and fully static under `prefers-reduced-motion`.

### Composition Plan (ASCII Wireframes)

**Home (`/`) — 5 distinct layout families, each used once:**

```text
[HEADER — 4-corner frame: Arfan Dwinarta / MLG WIB | Work  About  Resume]
+-------------------------------------------------------------------------+
| 1. POSTER HERO (100svh, Obsidian + subtle GL Broadcast Signal Field)    |
|                                                                         |
|  [LIVE · Open for PKL]                      7.97° S · 112.63° E (WIB)  |
|                                                                         |
|  ARFAN                                                                  |
|  DWINARTA                                                               |
|                                                                         |
|  Cols 1-5: 1-sentence role + CTAs      Cols 7-12: Program Monitor 01    |
|  [Selected work] [Resume]              [Shin Joy Spa real screenshot]   |
+-------------------------------------------------------------------------+
| 2. STICKY PROGRAM STAGE (#work, Obsidian — cols 1-4 sticky / 5-12 roll) |
|  CUE 01/04                             [Shin Joy Spa — Storefront 16:10]|
|  Shin Joy Spa                          [Shin Joy Spa — Schedule frame]  |
|  (role, real summary, stack,           [Grafidu — Landing 16:9 plate]   |
|   Read case study CTA, 4-row cue       [Sinom ARA — Hero 16:10 plate]   |
|   selector that jumps/locks frame)     [ALNU — Live site 16:10 plate]   |
+-------------------------------------------------------------------------+
| 3. MANIFESTO + TOOLBOX SHEET (#about, Mineral Paper #EDEEE9)            |
|  Cols 1-9: Large statement prose on real constraints + stage speaking.  |
|  Cols 1-12: 4 real data stats (80% PHPUnit, 2s outbox, 1 slot/user, 4)  |
|  Cols 1-5: Bio + SMKN 4 stage note | Cols 6-12: 4-tab Daily Toolbox     |
+-------------------------------------------------------------------------+
| 4. INDEX LIST WITH CURSOR PREVIEW (#archive, Obsidian)                  |
|  Side builds + stage notes (hairline rows, floating preview on desktop) |
|  SuaRasa      | Flutter audiobook     | Flutter, Dart         | Source  |
|  GlitchCalc   | Keyboard math puzzle  | JS, HTML, CSS         | Live    |
|  24 Possib.   | Math card game        | HTML, JS, PHP         | Live    |
+-------------------------------------------------------------------------+
| 5. FINALE SIGN-OFF FOOTER (Obsidian)                                    |
|  OPEN FOR PKL                                                           |
|  [Copy Ajaarpan2@gmail.com] [Email me] [Resume]                         |
|  GitHub · LinkedIn · Discord · YouTube · Instagram | Colophon + WIB     |
+-------------------------------------------------------------------------+
```

**Case Study (`/projects/[slug]/`):**
Obsidian header + 2x2 spec ledger + full-width `data-gl data-gl-instant` hero frame -> Mineral Paper 8/4 reading layout (narrative, tall-safe figures, copyable code sheet, sticky verification + highlight pills) -> Obsidian Next Broadcast Segment banner with GL plate.

**Resume (`/resume/`):**
Mineral Paper A4-ready linear layout with screen-only obsidian top bar, Copy email / Print / Download PDF controls, Summary, Technical Skills, chronological Projects, Additional Projects, Education and Achievements, plus preserved `@media print` single-page A4 rules.

**404 (`/not-found`):**
Obsidian `NO SIGNAL` screen with giant `404`, brief cue message, and direct links home, to `/resume/`, and to all four case studies.

### Genericness Test

- Generic model would generate: cream + serif + terracotta, or purple glow SaaS cards, or neon green terminal, or static centered hero.
- What was changed to make this unmistakably Arfan's:
  1. Tied the entire rule system to his real combination of **News Anchor / Storytelling** + **time-critical backend engineering** + **Malang WIB**.
  2. Used **Obsidian + Cool Mineral Paper + Broadcast Cobalt** (zero cream/terracotta, zero purple-blue blob, zero neon green, zero vermilion-on-black cliché).
  3. Replaced the typical 3-card grid and horizontal gallery with a **sticky Program Monitor switcher driven by one broadcast clock/state module**, paired with a **real floating-preview index** for side builds.
  4. Chose **Archivo variable width (`wdth`) + JetBrains Mono** (one expressive variable neo-grotesk + functional mono strictly for data/timecode).

### Assumptions & Honesty Notes

- All project descriptions, ownership, launch statuses (Shin Joy Spa real Malang spa client build, Grafidu unplaced team-of-5 competition entry, Sinom ARA unlaunched storefront + live Vercel motion lab, ALNU live GitHub Pages + PHP/SQL backend), test suites, and contact links come verbatim from the verified repository data (`src/data/profile.ts` and `src/data/projects.ts`). Zero fabricated awards, metrics, or client logos.
- `anatomy` explainer figure skill is not installed in this environment; engineering architecture is explained clearly through copyable source snippets and structured specs.
