# Kestrel 2.0 Launch Film — `DESIGN.md`

- **Video ID**: `kestrel-launch-film`
- **Category**: `launch` (Product Launch Film)
- **Duration & Cadence**: `18s` (`1080` frames @ `60fps`)
- **Native Aspect Ratios**: `16:9` (`1920×1080`) · `9:16` (`1080×1920`) · `1:1` (`1080×1080`)
- **Visual References**: `linear.app`, `vercel.com`
- **Default Skin**: `linear` (Dark-first obsidian baseline, full Dark/Light & 94-skin parity)

## 1. Cinematography & Visual Tone

Inspired by Linear's obsidian hairline discipline and Vercel's architectural grid restraint, this launch film keeps >= 90% of the canvas in neutral surfaces (`--vid-canvas`, `--vid-surface`, `--vid-elevated`) structured by crisp `1px` borders (`--vid-border`). Accent color (`--vid-accent`) is reserved strictly for status telemetry indicators, progress fills, and primary call-to-action pills paired with contrast-verified `--vid-accent-fg`.

## 2. Unified `--vid-*` Semantic Token Contract

All scenes bind strictly to CSS custom properties defined in `src/styles/tokens.css`:
- Surfaces & Structure: `--vid-canvas`, `--vid-surface`, `--vid-elevated`, `--vid-border`
- Typography & Contrast: `--vid-ink`, `--vid-muted`, `--vid-accent`, `--vid-accent-fg`, `--vid-accent-text`, `--vid-accent-soft`
- Semantic Telemetry & Geometry: `--vid-ok`, `--vid-warn`, `--vid-danger`, `--vid-radius`
- Font Stacks: `--vid-font-display`, `--vid-font-body`, `--vid-font-mono`

## 3. Storyboard Rhythm & Motion Physics (5 Scenes)

Unified spring profile: `damping: 18`, `stiffness: 175`, `mass: 1` (crisp engineering stop with zero floaty overshoot).

1. **Hook (`hook` · 0–180f · 3.0s)**: High-contrast tension question revealed token-by-token over a quiet architectural grid, grounded by three compact engineering friction chips.
2. **Brand Reveal (`reveal` · 180–360f · 3.0s)**: Structural 1px crosshair lines extend from center, framing the geometric Kestrel wing emblem and tight-tracked display headline.
3. **Product Spotlight (`product` · 360–660f · 5.0s · Poster Frame 520)**: High-fidelity Kestrel 2.0 cycle workspace with gentle camera push-in, deterministic cursor click onto Cycle 24, smooth progress surge (`61% → 84%`), and live burn-up path draw.
4. **Capabilities Bento (`bento` · 660–900f · 4.0s)**: Three staggered 1px-bordered capability cards with tabular-nums readouts (`2.4×`, `14 Days`, `38 sec`) and micro-chart reveals.
5. **End Card (`outro` · 900–1080f · 3.0s)**: Centered brand emblem, headline lockup, and high-contrast website pill (`kestrel.build`).

## 4. Safe Zone & Native 3-Aspect Reflow Rules

- Maintain `>= 6.5%` inner safe margin on all four edges (`124px × 70px` in 16:9, `70px × 124px` in 9:16, `70px × 70px` in 1:1).
- In `9:16` vertical, convert multi-column workspace and 3-column bento into generous vertical stacks with larger legible mobile typography.
- In `1:1` square, arrange bento as 1 full-width hero card over 2 paired cards and collapse workspace rail into a crisp top bar.

## 5. Mandatory Anti-Video-Slop Guardrails for AI Edits

- **Deterministic Math Only**: Drive every transform, opacity, cursor position, and counter solely from `(frame, fps)` via `spring()` and `interpolate()`. NEVER add CSS `transition`, `@keyframes`, `setInterval`, or `Math.random()`.
- **No Tacky Effects**: NEVER add rainbow gradient headlines, neon outer glow blooms, spinning slide entrances, or cluttered 3D clip-art.
- **No Fake Metrics**: Keep copy grounded in real product release planning; never insert cliché "99.99% SLA" or "10,000+ happy teams" text.
- **Tabular Numbers**: Always set `fontVariantNumeric: "tabular-nums"` on percentages, issue keys, and counters.
