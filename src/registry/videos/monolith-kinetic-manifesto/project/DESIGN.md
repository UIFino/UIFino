# Monolith Kinetic Manifesto — `DESIGN.md`

- **Video ID**: `monolith-kinetic-manifesto`
- **Category**: `typography` (Kinetic Typographic Manifesto)
- **Duration & Cadence**: `10s` (`600` frames @ `60fps`)
- **Native Aspect Ratios**: `16:9` (`1920×1080`) · `9:16` (`1080×1920`) · `1:1` (`1080×1080`)
- **Visual References**: `vercel.com`, `stripe.com`
- **Default Skin**: `swiss-typographic` (Warm uncoated paper light default with 0px orthogonal geometry & vermilion highlight, full Dark/Light parity)

## 1. Cinematography & Visual Tone

Rooted in Basel and Zürich International Typographic Style, this 10-second kinetic manifesto relies on asymmetric column grids, crisp `2px` ink horizontal rules (`--vid-ink`), `0px` orthogonal sheet geometry (`--vid-radius`), heavy grotesk display type, and disciplined vermilion highlights (`--vid-accent` paired strictly with `--vid-accent-fg`).

## 2. Unified `--vid-*` Semantic Token Contract

All four scenes read strictly from CSS custom properties defined in `src/styles/tokens.css`:
- Surfaces & Structure: `--vid-canvas`, `--vid-surface`, `--vid-elevated`, `--vid-border`
- Typography & Contrast: `--vid-ink`, `--vid-muted`, `--vid-accent`, `--vid-accent-fg`, `--vid-accent-text`, `--vid-accent-soft`
- Semantic & Orthogonal Geometry: `--vid-ok`, `--vid-warn`, `--vid-danger`, `--vid-radius`
- Font Stacks: `--vid-font-display`, `--vid-font-body`, `--vid-font-mono`

## 3. Storyboard Rhythm & Motion Physics (4 Scenes)

Unified spring profile: `damping: 20`, `stiffness: 210`, `mass: 1` (punchy editorial poster snaps with zero wobble).

1. **Opening Spread (`opening` · 0–120f · 2.0s)**: Swiss 2px horizontal ink rules and Issue 14 masthead establish the grid while the giant opening manifesto (`lineOne`) snaps into position cleanly without word-gap splits.
2. **Vermilion Highlight (`highlight` · 120–280f · 2.67s · Poster Frame 215)**: Asymmetric poster layout spotlights `focusWord` inside a sweeping solid `--vid-accent` highlight bar with high-contrast `--vid-accent-fg` lettering alongside Swiss print colophon metadata.
3. **High-Contrast Invert (`invert` · 280–440f · 2.67s)**: Full-canvas inversion (`--vid-ink` backdrop + `--vid-canvas` lettering) punches three rhythmic editorial beat words (`Clarity`, `Restraint`, `Permanence`) above `lineTwo`.
4. **Publication Signoff (`signoff` · 440–600f · 2.67s)**: Returns to uncoated paper with orthogonal 2px framed publisher wordmark, closing line, and high-contrast subscription URL button.

## 4. Safe Zone & Native 3-Aspect Reflow Rules

- Maintain `>= 6.5%` safe margins across `16:9`, `9:16`, and `1:1`.
- Reflow asymmetric 2-column Swiss poster grids vertically in `9:16` and `1:1` while keeping every headline unbroken (`columnGap: 0` for Chinese copy).

## 5. Mandatory Anti-Video-Slop Guardrails for AI Edits

- **Deterministic Math Only**: Drive every slide, highlight bar sweep, and rhythmic beat strictly from `(frame, fps)`. NEVER add CSS `transition`, `@keyframes`, or `Math.random()`.
- **High-Contrast Inversion**: Always invert using `--vid-ink` as background and `--vid-canvas` as text so every dark/light mode and compatible skin preserves >= 10:1 contrast.
- **Zero Fluff**: Never use rounded SaaS pill buttons, blurred shadows, or rainbow gradients inside a Swiss editorial poster.
