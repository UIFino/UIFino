# Cadence SaaS (`obsidian-saas-kit`) — DESIGN.md

## 1. Visual Direction & Reference Lineage
Cadence is a high-craft product planning, cycle scheduling, and release collaboration website starter engineered for modern software teams.
Visual discipline draws from three real production benchmarks:
- **Linear (`linear.app`)**: Deep neutral carbon surfaces (`#08090A`), disciplined medium-weight display headings (`-0.03em` tracking), generous vertical breathing room, and interactive workspace framing.
- **Vercel (`vercel.com`)**: Razor-sharp `1px` architectural hairline dividers, crisp daylight high-contrast surfaces (`#FFFFFF` / `#FAFAFB`), and restrained monochrome trust strips.
- **Raycast (`raycast.com`)**: Keyboard-first ergonomics, tactile `<kbd>` shortcut chips, and instant command-palette inspection patterns.

## 2. Unified Semantic Token Contract (`src/styles/tokens.css`)
Every component binds strictly to unified `--tpl-*` CSS custom properties. Never hardcode hex values or introduce private variable prefixes.

| Token | Dark Default (`#08090A` Carbon) | Light Default (`#FFFFFF` Crisp) | Semantic Role |
| :--- | :--- | :--- | :--- |
| `--tpl-canvas` | `#08090A` | `#FFFFFF` | Page canvas background |
| `--tpl-surface` | `#111215` | `#FAFAFB` | Primary cards, header bar, sidebar panels |
| `--tpl-elevated` | `#181A1F` | `#F2F3F5` | Hover states, active tabs, featured pricing column |
| `--tpl-border` | `#23252C` | `#E4E5E9` | `1px` structural dividers and card outlines |
| `--tpl-ink` | `#F3F4F6` | `#111214` | Primary headings and high-contrast body text |
| `--tpl-muted` | `#8A8F98` | `#5B606A` | Secondary captions, metadata, and subtle labels |
| `--tpl-accent` | `#5E6AD2` | `#4C58C4` | Primary actions, active states, focus rings |
| `--tpl-accent-fg` | `#FFFFFF` | `#FFFFFF` | Text/icons rendered on `--tpl-accent` fills |
| `--tpl-accent-soft` | `rgba(94, 106, 210, 0.14)` | `rgba(76, 88, 196, 0.10)` | Soft tinted highlights and selected pills |
| `--tpl-ok` | `#30A46C` | `#18794E` | Completed tasks, verified feedback |
| `--tpl-warn` | `#F5A524` | `#B45309` | High-priority markers, caution states |
| `--tpl-danger` | `#F06060` | `#C62828` | Urgent priority, validation errors |
| `--tpl-radius` | `6px` | `6px` | Base container radius (cards & controls) |

Theme selectors must respond to both standalone `[data-theme="dark" | "light"]` and embedded preview `[data-tpl-mode="dark" | "light"]`.

## 3. Typography & Numeric Discipline
- **Display & Body (`--tpl-font-display`, `--tpl-font-body`)**: `"Inter Variable", "Inter", system-ui, sans-serif`. Headings `>= 24px` use weight `500`–`600` with tight tracking (`-0.025em` to `-0.03em`). Avoid chunky `800`/`900` weights.
- **Monospace (`--tpl-font-mono`)**: `"Berkeley Mono", "JetBrains Mono", ui-monospace, monospace` for issue keys (`CAD-418`), semantic versions (`v2.6.0`), keyboard chords (`⌘K`), and code blocks.
- **Tabular Figures**: Apply `tabular-nums` to all pricing totals, seat counters, progress ratios, release dates, and keyboard metrics.

## 4. Layout Rhythm & Container Responsiveness
- **Max Content Width**: `1120px` centered with `20px`–`24px` horizontal padding.
- **Container Queries First**: `ObsidianShell` establishes a `@container` root so all routes adapt cleanly inside narrow `390px` mobile viewports, `~760px` three-column workbench frames, and `1440px` full-bleed displays without horizontal overflow.
- **Navigation Restraint**: Global top bar carries strictly 4 top-level product destinations (`Product`, `Pricing`, `Changelog`, `Docs`) plus `Log in` and `Start trial`.
- **Route Architecture**: Five synchronized routes (`/`, `/pricing`, `/changelog`, `/docs`, `/login`) share `ObsidianShell` and clean relative imports (`../components/*`).

## 5. Do & Don't Guardrails for AI Expansion
- **DO** reuse `ObsidianShell` and `var(--tpl-*)` tokens when adding routes such as `/customers` or `/security`.
- **DO** build genuine stateful product widgets (filters, calculators, accordions, form validation) rather than static mock boxes.
- **DO** keep contrast ratios `>= 4.5:1` for body copy in both Dark and Light modes and across compatible UIFino skins (`linear`, `vercel`, `raycast`, `monochrome-minimal`, `clean-saas`).
- **DON'T** add neon glow blobs, rainbow gradients, thick multi-color borders, or fuzzy drop shadows.
- **DON'T** fabricate inflated vanity user/team counts, fake cloud-latency slogans, or mechanical section numbering eyebrows.
- **DON'T** introduce `@/` path aliases inside `src/`; keep all intra-project imports relative so standalone exports pass strict `tsc --noEmit`.
