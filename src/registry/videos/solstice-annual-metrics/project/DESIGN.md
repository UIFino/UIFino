# Solstice Annual Metrics — `DESIGN.md`

- **Video ID**: `solstice-annual-metrics`
- **Category**: `metrics` (Annual Milestone & Clean Energy Data Report)
- **Duration & Cadence**: `12s` (`720` frames @ `60fps`)
- **Native Aspect Ratios**: `16:9` (`1920×1080`) · `9:16` (`1080×1920`) · `1:1` (`1080×1080`)
- **Visual References**: `claude.ai`, `stripe.com`
- **Default Skin**: `claude` (Warm editorial parchment light default with terracotta accent and serif display headlines, full Dark/Light parity)

## 1. Cinematography & Visual Tone

Inspired by Anthropic Claude's warm uncoated parchment surfaces (`#FAF9F5` / `#FFFFFF`) and Stripe's disciplined `tabular-nums` data reporting, this 12-second milestone recap replaces cold neon charts with calm editorial warmth, crisp 1px warm-stone rules (`--vid-border`), and purposeful terracotta highlights (`--vid-accent`).

## 2. Unified `--vid-*` Semantic Token Contract

All four scenes bind strictly to CSS custom properties defined in `src/styles/tokens.css`:
- Surfaces & Warm Stone Rules: `--vid-canvas`, `--vid-surface`, `--vid-elevated`, `--vid-border`
- Typography & Contrast: `--vid-ink`, `--vid-muted`, `--vid-accent`, `--vid-accent-fg`, `--vid-accent-text`, `--vid-accent-soft`
- Semantic Telemetry & Geometry: `--vid-ok`, `--vid-warn`, `--vid-danger`, `--vid-radius`
- Font Stacks: `--vid-font-display`, `--vid-font-body`, `--vid-font-mono`

## 3. Storyboard Rhythm & Motion Physics (4 Scenes)

Unified spring profile: `damping: 20`, `stiffness: 175`, `mass: 1` (calm editorial poise without frantic bounce).

1. **Report Eyebrow (`eyebrow` · 0–150f · 2.5s)**: Warm parchment canvas with fine ruler markings introduces the `2026 Annual Report` badge, editorial serif heading, and three grounded operational anchors.
2. **Milestone Counters (`counters` · 150–340f · 3.17s)**: Three `tabular-nums` KPI cards (`48.6 GWh`, `31,200 t`, `164 Sites`) roll smoothly upward with ease-out-cubic precision alongside YoY green deltas.
3. **Monthly Output Trend (`trend` · 340–560f · 3.67s · Poster Frame 475)**: Monthly generation histogram grows sequentially across the year, spotlighting August peak output (`5.84 GWh`) with a solid `--vid-accent` bar and high-contrast peak callout tag.
4. **Editorial Closing (`closing` · 560–720f · 2.67s)**: Centered warm paper lockup with Solstice starburst mark, brand name, gratitude note, and annual report URL CTA.

## 4. Safe Zone & Native 3-Aspect Reflow Rules

- Maintain `>= 6.5%` safe margins across `16:9`, `9:16`, and `1:1`.
- In `9:16` vertical, aggregate the monthly trend into 6 spacious bi-monthly columns (`Feb`, `Apr`, `Jun`, `Aug ★`, `Oct`, `Dec`) paired with a 2-card summary strip below so x-axis labels never crowd or overlap.
- In `1:1` square, arrange the three milestone counters as 1 full-width hero tile over 2 paired tiles.

## 5. Mandatory Anti-Video-Slop Guardrails for AI Edits

- **Deterministic Math Only**: Drive every counter roll, bar height, and card entry strictly from `(frame, fps)`. NEVER add CSS `transition`, `@keyframes`, or `Math.random()`.
- **AA Text Contrast**: Always pair `--vid-accent` fills with `--vid-accent-fg`, and use `--vid-accent-text` or `--vid-ok` for colored text on parchment or dark charcoal surfaces.
- **Tabular Numbers**: Apply `fontVariantNumeric: "tabular-nums"` on every generation figure, YoY delta, and monthly axis figure.
