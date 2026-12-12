# Portfolio Design System (Cool Daylight Blue & White)

## Visual Direction

Architectural daylight studio portfolio framed inside a `1280px` shell with `32px` diagonal-hatched drafting side rails (`<= 1080px` collapses cleanly to single column with `0px` horizontal overflow). Built under **Cool Daylight Blue & White** discipline: crisp cool porcelain ground, pure white surfaces, cool mist editorial bands, soft ice-sky committed stages, and softened sunlit denim blue as the sole primary accent.

No dark mode slabs, no warm beige/apricot clashes, no decorative kickers above headings, no ghost cards (borders and wide shadows are never combined on the same element), and no nested bordered cards.

## Color Tokens (`src/app/tokens.css`)

| Token | Hex | Role | Contrast / Notes |
| --- | --- | --- | --- |
| `--bg-page` | `#F6F8FB` | Cool porcelain canvas | Ground across all routes |
| `--bg-surface` | `#FFFFFF` | Pure white surface | Elevated plates, flat ledger cards, nav pill |
| `--bg-mist` | `#EDF1F7` | Cool mist band | Daily toolbox, Grafidu split, code sheets, Resume bottom |
| `--bg-sky-wash` | `#E2EAF6` | Soft ice-sky stage | Hero collage, Case Study hero stage, Side builds, stage pass |
| `--blue-primary` | `#4E6FA8` | Sunlit denim blue | Primary buttons, flagship card, active toolbox tile (`5.04:1` white text) |
| `--blue-hover` | `#3F5D91` | Denim hover state | Hover state on primary interactive controls (`6.57:1` white text) |
| `--blue-ink` | `#3B5789` | Tinted-surface link blue | Inline links, active nav/drawer labels, resume years (`5.97:1` on `#E2EAF6`, `6.37:1` on `#EDF1F7`) |
| `--blue-soft-ink` | `#F2F5FA` | Secondary ink on denim | Body prose inside denim cards (`4.62:1` on `#4E6FA8`) |
| `--ink-primary` | `#151B26` | Deep slate charcoal | Headings & primary copy (`16.22:1` on white) |
| `--ink-sky` | `#1C2B45` | Deep navy on ice-sky | Text & labels on `#E2EAF6` (`11.71:1`) |
| `--ink-secondary` | `#434D5E` | Cool slate body prose | Long-form descriptions (`8.02:1` on porcelain) |
| `--ink-muted` | `#586478` | Metadata slate | Captions, dates, stack lines (`5.63:1` porcelain / `5.28:1` mist) |
| `--rule` | `#DCE3EE` | Architectural 1px hairline | Shell dividers, flat ledgers, diagonal hatch rail lines |
| `--rule-strong` | `#C5D0E0` | Structural divider hairline | Nav/footer dividers and tool-chip separators |
| `--control-border` | `#7A8AA5` | Interactive control border | Secondary button borders (`3.50:1` on white, `3.29:1` on porcelain, `3.08:1` on mist; WCAG 1.4.11 pass) |
| `--sage-ink` / `--sage-bg` | `#15573C` / `#E2F3EB` | Semantic verified/open | Availability dot, verification checkmarks, copied feedback |
| `--error-ink` / `--error-bg` | `#B91C1C` / `#FEF2F2` | Semantic error | Clipboard blocked feedback |

## Typography (`next/font/google`)

- **Display / Headings & UI Controls (`--font-display`):** `Onest` (`500`, `600`, `700`, `800`), tight display tracking (`-0.025em` to `-0.035em`).
- **Body Prose (`--font-body`):** `Fira Sans` (`400`, `500`, `600`), relaxed `1.6` to `1.7` line-height.
- **Technical Specs & Code (`--font-mono`):** `JetBrains Mono` (`400`, `500`, `600`, `700`) with `tabular-nums`, reserved strictly for code sheets, dates/times, handles, and compact stack summaries.

## Surface & Elevation Rules

- **Flat hairline cards** (bio card, schedule card, spec ledger, verification card, ALNU emblem plate, resume ledger): `#FFFFFF` + `1px solid var(--rule)`, zero drop shadow.
- **Borderless lifted surfaces** (center nav pill, overlay mobile drawer, hero collage frames, Grafidu plate, Case Study hero plate, uniform-height toolbox tiles): `#FFFFFF` + calibrated shadow token (`--shadow-pill`, `--shadow-lift`, or `--shadow-stage`), zero `1px` border.
- **Tonal structural bands** (Daily toolbox `#EDF1F7`, Grafidu `#EDF1F7`, aligned tall case-study screenshot frames `#EDF1F7`, Ice-Sky stages `#E2EAF6`, Denim Blue focal cards `#4E6FA8` with borderless metadata chips): zero outer card borders on bands; bounded by full-width architectural section hairlines.

## Responsive Tiers & Component Rhythm

- **Desktop (`>= 1081px`):** Full `1280px` framed shell with `32px` diagonal-hatched side rails, 3-card hero collage with corner-pinned non-overlapping project tags, 5/7 workshop bento (uniform `82px` 4-track Daily Toolbox with stable `174px` detail panel + live Malang WIB local time readout), Grafidu editorial split, balanced `50/50` `16:10` hairline duo (Sinom ARA & ALNU), and 3-column Side Builds rows.
- **Tablet (`640px` to `1080px`):** Side rails collapse cleanly (`0px` overflow) and single-column workshop elevates `#projects` above `#stack` via CSS `order` to match nav order. Centered desktop pill navigation stays visible down to `720px` (symmetric `1fr auto 1fr` down to `760px`), 3-card hero collage down to `680px`, 4-up Daily Toolbox down to `561px`, single-column `16:10` duo below `901px`, and 3-column Side Builds rows down to `640px`.
- **Mobile (`<= 639px` / `<= 719px` header):** Mobile header with true overlay drawer (`position: absolute; top: 100%`, backdrop-dismissible, zero layout shift), single-card flagship hero stage (duplicate floating pill hidden below `680px`), 2x2 uniform Daily Toolbox (`<= 560px`), col-2 aligned Side Builds stack labels, 2x2 compact Spec Ledger down to `340px`, flush-left `>= 44px` footer links, and scroll-aware right-edge fade on keyboard-focusable code sheets.

## Accessibility & Print

- Explicit `3px solid var(--blue-primary)` `:focus-visible` outlines (`--bg-surface` white outline inside denim cards, inset outline on scrollable `.code-sheet__pre`), WCAG 1.4.11 `>= 3:1` secondary control borders (`--control-border`), `[id]` sticky-header `scroll-margin-top`, `>= 12px` (`0.75rem`) screen font floor, themed `::selection`, `caret-color`, and `prefers-reduced-motion: reduce` guard.
- Interactive targets maintain `>= 44px` hit areas across mobile and coarse-pointer controls (`<= 820px` and `@media (pointer: coarse)`), with `Escape` closing, click-outside backdrop dismissal, background `inert`, and focus restoration on the mobile overlay menu.
- `/resume/` pairs a direct downloadable static A4 PDF (`/arfan-akbar-dwinarta-resume.pdf`) with a single-page `@media print` A4 stylesheet (`10mm` margins, compact row spacing, complete 4-handle `.print-only` contact line once at the top, screen-only controls and bottom contact strip hidden via `.no-print`).
