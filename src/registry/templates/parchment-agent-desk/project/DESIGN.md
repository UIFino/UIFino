# Atelier Desk (`parchment-agent-desk`) — DESIGN.md

## 1. Visual Direction & Reference Lineage
Atelier Desk is a warm-parchment editorial AI agent workspace built for research analysts, product strategists, and long-form writing teams.
Visual discipline draws from three real production benchmarks:
- **Claude (`claude.ai`)**: Calm warm-paper canvas (`#FAF9F5`), refined serif display headings, terracotta focus accents (`#B85232`), and split-pane chat + live artifact framing.
- **Notion (`notion.so`)**: Uncluttered long-form reading hierarchy, clean tabular metadata, and scannable document outlines without decorative noise.
- **Perplexity (`perplexity.ai`)**: Collapsible source-grounded reasoning trails and focused follow-up prompt chips that keep human verification in the loop.

## 2. Unified Semantic Token Contract (`src/styles/tokens.css`)
All components bind strictly to unified `--tpl-*` CSS custom properties with Light mode as the default surface and full Dark mode parity.

| Token | Light Default (Warm Parchment) | Dark Mode (Warm Carbon Study) | Semantic Role |
| :--- | :--- | :--- | :--- |
| `--tpl-canvas` | `#FAF9F5` | `#151412` | Primary reading and workspace canvas |
| `--tpl-surface` | `#FFFFFF` | `#1F1D1A` | Pure paper cards, artifact sheets, prompt composer |
| `--tpl-elevated` | `#F3F0E8` | `#282520` | Sidebar rail, active thread rows, muted toolbars |
| `--tpl-border` | `#E6E2D8` | `#302D28` | Subtle `1px` warm hairline dividers |
| `--tpl-ink` | `#1C1917` | `#F5F2EB` | High-contrast headings and long-form prose |
| `--tpl-muted` | `#645F59` | `#A8A298` | Timestamps, secondary metadata, footnotes |
| `--tpl-accent` | `#B85232` | `#E07A56` | Terracotta primary buttons, active indicators |
| `--tpl-accent-fg` | `#FFFFFF` | `#151412` | High-contrast AA foreground label on `--tpl-accent` fills |
| `--tpl-accent-soft` | `rgba(184, 82, 50, 0.10)` | `rgba(224, 122, 86, 0.16)` | Soft tinted highlights and selected tags |
| `--tpl-ok` | `#1F7A53` | `#46A77A` | Verified status, copied feedback, active keys |
| `--tpl-warn` | `#B45309` | `#F0AD4E` | Caution notices and pending reviews |
| `--tpl-danger` | `#C43D32` | `#F06E64` | Key revocation actions and destructive warnings |
| `--tpl-radius` | `10px` | `10px` | Warm tactile radius for sheets and controls |

Theme selectors respond to both standalone `:root` / `[data-theme="light" | "dark"]` and embedded preview `[data-tpl-mode="light" | "dark"]`. `ParchmentDeskShell` omits `data-tpl-mode` unless explicitly provided so standalone apps inherit `<html data-theme="...">` seamlessly.

## 3. Typography & Long-Form Readability
- **Display (`--tpl-font-display`)**: `"Newsreader", "Source Serif 4", Georgia, serif` for workspace headers, document titles, and editorial headings (`letter-spacing: -0.02em`, weight `500`–`600`).
- **Body (`--tpl-font-body`)**: `"Inter Variable", "Inter", system-ui, sans-serif` with comfortable `1.6` line height for chat threads, comparison tables, and prompt builders.
- **Monospace (`--tpl-font-mono`)**: `"JetBrains Mono", ui-monospace, monospace` for Markdown source views, variable tokens, and API key prefixes.
- **Numeric Discipline**: Apply `tabular-nums` to word counts, citation counters, timestamps, and member quotas.

## 4. Layout Rhythm & Container Responsiveness
- **Four Synchronized Routes**: `/` (Chat & Live Artifact Split-Pane), `/artifacts` (Searchable Artifact Library), `/prompts` (Variable-Driven Prompt Workshop), `/settings` (Reasoning Preferences, Team Roles & API Keys).
- **Container Queries First**: `ParchmentDeskShell` establishes a `@container` root so multi-pane chat + artifact views adapt cleanly across `390px` mobile phones, `~780px` embedded workbench frames, and `1440px` widescreen monitors with zero horizontal overflow.
- **Navigation Restraint**: Global top bar carries strictly four primary destinations (`Chat`, `Artifacts`, `Prompts`, `Settings`) plus a quiet model indicator badge.

## 5. Do & Don't Guardrails for AI Expansion
- **DO** use `next/link` for every cross-route link with optional `onNavigate` interception so standalone exports work out of the box.
- **DO** bind all colors, borders, radii, and font stacks to `var(--tpl-*)` so compatible skins (`claude`, `editorial-serif`, `clean-saas`, `linear`, `monochrome-minimal`) switch cleanly.
- **DO** preserve human-readable prose, grounded citations, and real stateful controls when adding new routes such as `/sources` or `/history`.
- **DON'T** introduce neon glows, dark cyberpunk gradients, plastic shadows, or generic filler text.
- **DON'T** use `@/` path aliases inside `src/`; keep all intra-project imports relative for strict standalone `tsc --noEmit` builds.
