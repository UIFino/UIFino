# Obsidian SaaS — Linear Architecture DESIGN.md

## 1. Visual Direction
Obsidian-grade engineering workspace aesthetic anchored on deep neutral carbon surfaces (`#08090A`) with subtle 8%-opacity white structural hairlines (`#23252A`) and disciplined electric-indigo focus accents (`#5E6AD2`). Designed for developer infrastructure, AI tooling, and issue-tracking SaaS products.

## 2. Color Tokens (`src/styles/tokens.css`)
- **Canvas (`--obs-canvas`)**: `#08090A` (Dark) / `#FAF9F6` (Light)
- **Surface (`--obs-surface`)**: `#121316` (Dark) / `#FFFFFF` (Light)
- **Elevated (`--obs-elevated`)**: `#1A1B20` (Dark) / `#F2EFE9` (Light)
- **Border Hairline (`--obs-border`)**: `#23252A` (Dark) / `#E2DFD7` (Light)
- **Ink Primary (`--obs-ink`)**: `#F4F5F8` (Dark) / `#141413` (Light)
- **Ink Muted (`--obs-muted`)**: `#8A8F98` (Dark) / `#5C5B55` (Light)
- **Brand Accent (`--obs-accent`)**: `#5E6AD2` with `#FFFFFF` foreground

## 3. Typography & Rhythm
- **Display / Body**: `Inter Variable`, `Inter`, system sans-serif with `letter-spacing: -0.025em` on headings >= 24px and weight `510`–`600` (avoid over-bold `800`/`900` weights).
- **Monospace**: `Berkeley Mono`, `JetBrains Mono`, `ui-monospace` for route breadcrumbs, CLI commands, semantic version tags, and SHA commits.
- **Numeric Discipline**: Always apply `tabular-nums` on telemetry metrics, pricing figures, seat counters, and release dates.

## 4. Layout & Structural Rules
1. Container max width `1120px` with `1px` edge-to-edge section dividers and zero fuzzy box shadows.
2. Prefer razor-sharp corners (`2px`–`6px`) for inspector cards and pricing columns; reserve pill geometry strictly for keyboard hints (`⌘K`) and version badges.
3. Preserve a strict visual hierarchy: primary CTA uses accent/high-contrast fill; secondary actions use 1px bordered neutral chrome.

## 5. Do & Don't Guardrails
- **DO** bind every background, border, and ink value to `--obs-*` CSS variables so `data-obsidian-mode="light"` switches seamlessly.
- **DO** keep marketing claims quantitative (`12.4ms P99`, `1.8M ops/s`) rather than generic adjectives.
- **DON'T** introduce thick colored borders, rainbow gradients, glassmorphic blur blobs, or multi-shadow cards.
- **DON'T** render latin filler copy or fake system health badges in headers.
