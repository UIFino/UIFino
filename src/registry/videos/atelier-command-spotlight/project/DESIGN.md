# Atelier Command Spotlight — `DESIGN.md`

- **Video ID**: `atelier-command-spotlight`
- **Category**: `spotlight` (Interactive UI Close-Up & Command Palette)
- **Duration & Cadence**: `14s` (`840` frames @ `60fps`)
- **Native Aspect Ratios**: `16:9` (`1920×1080`) · `9:16` (`1080×1920`) · `1:1` (`1080×1080`)
- **Visual References**: `raycast.com`, `linear.app`
- **Default Skin**: `raycast` (Obsidian crimson-accent dark default, full Dark/Light & global skin parity)

## 1. Cinematography & Visual Tone

Inspired by Raycast's obsidian launcher chrome, Linear's 1px structural framing, and Screen Studio's focused zoom choreography, this 14-second spotlight keeps >= 90% of the viewport in dark neutral surfaces (`--vid-canvas`, `--vid-surface`, `--vid-elevated`) accented by a subtle diagonal atmospheric wash (`--vid-accent-soft`) and sharp keyboard keycaps.

## 2. Unified `--vid-*` Semantic Token Contract

All four scenes bind strictly to CSS custom properties defined in `src/styles/tokens.css`:
- Surfaces & Framing: `--vid-canvas`, `--vid-surface`, `--vid-elevated`, `--vid-border`
- Typography & Contrast: `--vid-ink`, `--vid-muted`, `--vid-accent`, `--vid-accent-fg`, `--vid-accent-text`, `--vid-accent-soft`
- Verification Telemetry & Geometry: `--vid-ok`, `--vid-warn`, `--vid-danger`, `--vid-radius`
- Font Stacks: `--vid-font-display`, `--vid-font-body`, `--vid-font-mono`

## 3. Storyboard Rhythm & Motion Physics (4 Scenes)

Unified spring profile: `damping: 19`, `stiffness: 185`, `mass: 1` (responsive launcher feel with crisp stop).

1. **Workspace & `⌘K` Trigger (`workspace` · 0–180f · 3.0s)**: Design token workbench enters; a pixel-calibrated cursor glides to the top-right `⌘K` command button and clicks dead-center at local frame `112`.
2. **Command Palette (`palette` · 180–420f · 4.0s)**: Centered launcher modal pops open, deterministically types `searchQuery`, highlights `Hairline Grid Theme`, and executes the switch at local frame `158`.
3. **Token Zoom Focus (`zoom` · 420–660f · 4.0s · Poster Frame 555)**: Smooth Screen Studio-style localized push-in focuses on the refreshed token spec & live `AA 12.4:1` contrast badge with micro-lifting cursor.
4. **Brand Lockup (`outro` · 660–840f · 3.0s)**: Geometric Atelier mark, brand name, headline, shortcut badge, and high-contrast website pill.

## 4. Safe Zone & Native 3-Aspect Reflow Rules

- Maintain `>= 6.5%` safe margins across `16:9`, `9:16`, and `1:1`.
- Keep `⌘K` button coordinates pixel-coupled (`targetBtnX = windowInnerW - 24 - btnW / 2`, `targetBtnY = chromeH / 2`) across all three aspect ratios.
- Stack token grids and zoom inspector cards vertically in `9:16` and `1:1` with generous spacing.

## 5. Mandatory Anti-Video-Slop Guardrails for AI Edits

- **Deterministic Math Only**: Drive every cursor path, keystroke, zoom scale, and contrast readout strictly from `(frame, fps)`. NEVER add CSS `transition`, `@keyframes`, or `Math.random()`.
- **AA Text Contrast**: Always use `--vid-accent-text` or `--vid-ok` for colored text on neutral surfaces; reserve `--vid-accent` for solid fills paired with `--vid-accent-fg`.
- **Tabular Numbers**: Apply `fontVariantNumeric: "tabular-nums"` to contrast ratios, token counts, and radius measurements.
