# Anvil CLI Workflow — `DESIGN.md`

- **Video ID**: `anvil-cli-workflow`
- **Category**: `cli` (Developer Terminal & CLI Showcase)
- **Duration & Cadence**: `16s` (`960` frames @ `60fps`)
- **Native Aspect Ratios**: `16:9` (`1920×1080`) · `9:16` (`1080×1920`) · `1:1` (`1080×1080`)
- **Visual References**: `vercel.com`, `raycast.com`
- **Default Skin**: `vercel` (Dark-first stark monochrome baseline, full Dark/Light & global skin parity)

## 1. Cinematography & Visual Tone

Inspired by Vercel's monochrome hairline framing and Raycast's crisp developer cinema, this 16-second CLI demo maintains >= 92% neutral canvas (`--vid-canvas`, `--vid-surface`, `--vid-elevated`) anchored by `1px` frames (`--vid-border`). Semantic green (`--vid-ok`) is reserved exclusively for verified build passes, cache hits, and SHA-256 digests, while primary pills invert cleanly via `--vid-accent` + `--vid-accent-fg`.

## 2. Unified `--vid-*` Semantic Token Contract

All four scenes read strictly from CSS custom properties defined in `src/styles/tokens.css`:
- Surfaces & Framing: `--vid-canvas`, `--vid-surface`, `--vid-elevated`, `--vid-border`
- Typography & Contrast: `--vid-ink`, `--vid-muted`, `--vid-accent`, `--vid-accent-fg`, `--vid-accent-text`, `--vid-accent-soft`
- Verification Telemetry & Geometry: `--vid-ok`, `--vid-warn`, `--vid-danger`, `--vid-radius`
- Font Stacks: `--vid-font-display`, `--vid-font-body`, `--vid-font-mono`

## 3. Storyboard Rhythm & Motion Physics (4 Scenes)

Unified spring profile: `damping: 20`, `stiffness: 190`, `mass: 1` (fast engineering precision with zero floaty overshoot).

1. **Command Type-In (`typein` · 0–220f · 3.67s)**: Framed terminal window enters and types `installCmd` character-by-character (`F16–F102`) with a frame-driven blinking block cursor (`Math.floor(localFrame / 16) % 2`), triggering Enter at `F114` and streaming 3 workspace initialization checks.
2. **Build Pipeline (`pipeline` · 220–460f · 4.00s)**: Four sequential monorepo stages (`deps`, `typecheck`, `bundle`, `sign`) fill deterministically with quartic-out progress tracks and flip green, culminating in the verified `1.4s` cache-hit summary bar.
3. **Code Spotlight (`spotlight` · 460–760f · 5.00s · Poster Frame 635)**: `anvil.config.ts` sweeps a 3-stage line-by-line spotlight (dimming non-focused lines to `0.34` opacity while highlighting active lines with a `3px` left accent bar) synchronized with real package digest and cache-hit telemetry.
4. **Open-Source Install (`install` · 760–960f · 3.33s)**: Centered MIT brand lockup, headline, copy-ready `$ pnpm dlx anvil@latest init` capsule, `speedStat` badge, and high-contrast docs button.

## 4. Safe Zone & Native 3-Aspect Reflow Rules

- Maintain `>= 6.5%` safe margins on all four edges across `16:9`, `9:16`, and `1:1`.
- In `16:9` widescreen, render `spotlight` as a 54/46 side-by-side code editor + live verification output split.
- In `9:16` vertical and `1:1` square, automatically switch `spotlight` into a 50/50 top/bottom vertical split so every line of TypeScript and SHA-256 output remains readable without horizontal clipping.

## 5. Mandatory Anti-Video-Slop Guardrails for AI Edits

- **Deterministic Math Only**: Drive every keystroke count, cursor blink, spotlight block index, and progress fill from `(frame, fps)`. NEVER add CSS `transition`, `@keyframes`, `setInterval`, or `Math.random()`.
- **No Fake Terminal Fluff**: Keep CLI output grounded in real monorepo dependency graphs, content-hash caches, and SHA-256 verification—never add fake hacker scrolling matrices or generic edge-cloud slogans.
- **Strict Monochrome Contrast**: Always pair `--vid-accent` fills with `--vid-accent-fg` so buttons stay AA-readable across both dark and light Vercel/Raycast skins.
- **Tabular Numbers**: Always enable `fontVariantNumeric: "tabular-nums"` on stage timers, cache hit percentages, and worker counts.
