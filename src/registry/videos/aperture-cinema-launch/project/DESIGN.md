# Aperture Cinema Launch — `DESIGN.md`

- **Asset ID**: `aperture-cinema-launch`
- **Asset Kind**: `film` (Centerpiece Cinema Launch Film #1)
- **Category**: `film` (Continuous-Camera Tech Launch Film)
- **Runtime**: `18s` (`1080` frames @ `60fps`) · Poster Frame `F760`
- **Native Aspect Ratios**: `16:9` (`1920×1080`) · `9:16` (`1080×1920`) · `1:1` (`1080×1080`)
- **Visual References**: `linear.app`, `apple.com`, `vercel.com`
- **Default Skin**: `linear` (Deep obsidian dark default with studio indigo accent & full Dark/Light WCAG AA parity)
- **Real Product Media**: Built on `ProductFrame3D` using authentic high-resolution product screenshots (`/catalog/linear/pages/home-desktop.jpg` by default, hot-swappable with any uploaded PNG/JPG/WebP screenshot)

## 1. Cinematography Philosophy (Zero PPT Slide Cuts)

Aperture treats the entire 18-second launch film as a **single continuous 3D optical world** rather than five separate slides:
- Every movement uses sharp-takeoff, silky-landing cinema curves (`expoOut`, `power4Out`, `power2InOut`, `anticipate`) instead of linear or mechanical CSS easing.
- Directional SVG motion blur (`<feGaussianBlur stdDeviation="blurX blurY">`) is mathematically derived from finite-difference camera velocity `(frame - 1, frame + 1)` and whip-pan envelopes—strikingly visible mid-flight and snapping to exact `0px` (`filter: none`) on every landed reading beat.
- Three-layer `FilmGrade` (slow-drifting radial studio light field + frame-stepped deterministic SVG grain + optical edge vignette & specular sheen) wraps the entire timeline continuously.

## 2. Unified `--vid-*` Semantic Token Contract

All five beats bind strictly to CSS custom properties defined in `src/styles/tokens.css`:
- Canvas & Surfaces: `--vid-canvas`, `--vid-surface`, `--vid-elevated`, `--vid-border`
- Foreground & Contrast: `--vid-ink`, `--vid-muted`, `--vid-accent`, `--vid-accent-fg`, `--vid-accent-text`, `--vid-accent-soft`
- Semantic Status & Geometry: `--vid-ok`, `--vid-warn`, `--vid-danger`, `--vid-radius`
- Font Stacks: `--vid-font-display`, `--vid-font-body`, `--vid-font-mono`
- **Strict Text Rule**: Never apply `color: var(--vid-accent)` directly on neutral backgrounds; always use `var(--vid-accent-text)` or `var(--vid-ink)`, and reserve `var(--vid-accent-fg)` for solid `var(--vid-accent)` fills.

## 3. Five-Beat Continuous Storyboard (1080f @ 60fps)

1. **Beat 01 · Optical Focus Opening (`opening` · `0–156f` · 2.6s)**: Words emerge from soft optical defocus (`18px -> 0px`, `scale 1.09 -> 1`) into a crisp 0.8s hold, then punch forward via `evaluateZoomThrough` with radial blur into Beat 02.
2. **Beat 02 · 2.5D Product Establishing (`establishing` · `156–360f` · 3.4s)**: Real product screenshot inside `ProductFrame3D` rises smoothly (`power4Out`) to `rotateX(13deg) rotateY(-11deg) scale(0.86)` with a 45° glass specular sheen sweep and 1.1s breathing hold.
3. **Beat 03 · Virtual Camera Push-In & Live Interaction (`push-in` · `360–636f` · 4.6s · Poster `F518`)**: Same continuous product stage! Virtual 3D camera dives smoothly to `2.05×` while leveling tilt (`evaluateCameraRig`), dims periphery into a focal spotlight, glides a damped studio cursor to click with a micro-ripple, and raises a crisp single callout pill.
4. **Beat 04 · Whip-Pan Blur & Match-Cut Impact (`whip-impact` · `636–888f` · 4.2s)**: 4-frame reverse anticipation -> `0.35s` horizontal whip-pan (`evaluateWhipPan`, peak horizontal blur at `F655`) -> product frame morphs cleanly into side framing (`evaluateMatchCutMorph`) opposite one bold masked kinetic headline (`type-mask-slam`) and one `tabular-nums` hero metric.
5. **Beat 05 · Specular Pullback & End Card (`outro` · `888–1080f` · 3.2s)**: Diagonal specular light-wipe reveals the Aperture shutter iris, brand name (`brandName`), and high-contrast solid-accent URL CTA pill with a 2.0s breathing hold.

## 4. Safe Zone & Native 3-Aspect Reflow Rules

- Maintain `>= 6%` safe margins across `16:9`, `9:16`, and `1:1`.
- `16:9`: Full cinema widescreen staging with horizontal side-by-side split in Beat 04.
- `9:16`: Vertical editorial framing with tighter product bezel framing and stacked Beat 04 impact panel below the product showcase.
- `1:1`: Balanced square framing scaling product bezel cleanly with stacked lower kinetic metric band.

## 5. Companion Director Protocols

Always read `./STORYBOARD.md` and `./MOTION.md` alongside this file before modifying beats, timing, or camera curves.
