# Meridian v3.4 Changelog — `DESIGN.md`

- **Video ID**: `meridian-v3-changelog`
- **Category**: `changelog` (Product Changelog Film)
- **Duration & Cadence**: `12s` (`720` frames @ `60fps`)
- **Native Aspect Ratios**: `16:9` (`1920×1080`) · `9:16` (`1080×1920`) · `1:1` (`1080×1080`)
- **Visual References**: `stripe.com`, `linear.app`
- **Default Skin**: `stripe` (Light-first crisp white & ice-slate architectural baseline, full Dark/Light & global skin parity)

## 1. Cinematography & Visual Tone

Inspired by Stripe's light architectural column hairlines and Linear's disciplined changelog rhythm, this 12-second release film keeps >= 90% of the canvas in crisp neutral surfaces (`--vid-canvas`, `--vid-surface`, `--vid-elevated`) structured by sharp `1px` rules (`--vid-border`) and clean `4px` radii (`--vid-radius`). Accent color (`--vid-accent`) is reserved strictly for version badges, primary reconciliation actions, and the active speedup bar, paired with WCAG AA-verified `--vid-accent-fg`.

## 2. Unified `--vid-*` Semantic Token Contract

All four scenes read strictly from CSS custom properties defined in `src/styles/tokens.css`:
- Surfaces & Hairlines: `--vid-canvas`, `--vid-surface`, `--vid-elevated`, `--vid-border`
- Typography & Contrast: `--vid-ink`, `--vid-muted`, `--vid-accent`, `--vid-accent-fg`, `--vid-accent-text`, `--vid-accent-soft`
- Semantic Reconciliation States & Geometry: `--vid-ok`, `--vid-warn`, `--vid-danger`, `--vid-radius`
- Font Stacks: `--vid-font-display`, `--vid-font-body`, `--vid-font-mono`

## 3. Storyboard Rhythm & Motion Physics (4 Scenes)

Unified spring profile: `damping: 20`, `stiffness: 185`, `mass: 1` (precision fintech stop with zero bounce).

1. **Release Badge (`badge` · 0–160f · 2.67s)**: Version pill (`v3.4`) springs onto a light architectural grid, revealing the single-string release headline via vertical mask clip and three staggered changelog chips.
2. **Automated Reconciliation (`reconcile` · 160–400f · 4.00s · Poster Frame 310)**: Multi-currency treasury ledger with four FX rails (`USD→EUR`, `GBP→USD`, `JPY→USD`, `SGD→HKD`). A pixel-calibrated cursor clicks `Auto-Reconcile` at local frame `104` (global `264`), clearing the `-$412.60` FX drift to `$0.00` and driving match rate from `75.0% → 100.0%`.
3. **Close Speedup (`speedup` · 400–580f · 3.00s)**: Side-by-side timing bars comparing `v2.x` manual close (`18.4 hrs`) against `v3.4` automated ledger (`4.0 hrs`), paired with a bold `tabular-nums` rollup (`4.6×` / `-78.3%`).
4. **Upgrade Lockup (`upgrade` · 580–720f · 2.33s)**: Centered brand mark, version tag, CLI upgrade snippet (`meridian upgrade --target v3.4`), and sharp 4px changelog URL button.

## 4. Safe Zone & Native 3-Aspect Reflow Rules

- Maintain `>= 6.5%` inner safe padding across all edges in `16:9`, `9:16`, and `1:1`.
- In `9:16` vertical and `1:1` square, stack the live match-rate & FX-variance summary strip above the four settlement rows, and stack timing comparison bars above the rollup KPI tile.
- Keep `reconcile` button coordinates pixel-coupled (`targetBtnX = windowInnerW - 24 - btnW / 2`, `targetBtnY = chromeH / 2`) across all three aspect ratios.

## 5. Mandatory Anti-Video-Slop Guardrails for AI Edits

- **Deterministic Math Only**: Drive every transform, cursor coordinate, progress width, and currency counter strictly from `(frame, fps)`. NEVER add CSS `transition`, `@keyframes`, `requestAnimationFrame`, or `Math.random()`.
- **No Tacky Effects**: NEVER flood ledger cards with neon gradients, blurry drop shadows, or bloated 9999px pills on Stripe-style buttons.
- **Grounded Finance Copy**: Keep batch IDs, currency rails, and close metrics authentic to enterprise treasury; never insert generic cloud boilerplate.
- **Tabular Numbers**: Always enable `fontVariantNumeric: "tabular-nums"` on currency amounts, variance deltas, percentages, and durations.
