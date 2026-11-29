# Tiered Pricing Page — Stripe Fintech DESIGN.md

## 1. Visual Signature
Deep slate-navy structural canvas (`#0A2540`) paired with electric-blurple interactive highlights (`#635BFF`) and hairline precision rules (`#1E3F63`). Light mode pivots crisply to crisp alabaster (`#F6F9FC`) and pure white surface cards (`#FFFFFF`) with indigo contrast (`#635BFF`).

## 2. Color Tokens (`src/styles/tokens.css`)
- **Canvas (`--stp-canvas`)**: `#0A2540` (Dark) / `#F6F9FC` (Light)
- **Surface (`--stp-surface`)**: `#112F4E` (Dark) / `#FFFFFF` (Light)
- **Elevated (`--stp-elevated`)**: `#163A5F` (Dark) / `#EEF3F8` (Light)
- **Border Hairline (`--stp-border`)**: `#1E3F63` (Dark) / `#DCE4EE` (Light)
- **Brand Accent (`--stp-accent`)**: `#635BFF` with `#FFFFFF` label contrast
- **Telemetry / Mint (`--stp-mint`)**: `#00D4B6` (Dark) / `#0E9F6E` (Light)

## 3. Typography & Numeric Alignment
- **Sans Headings / Copy**: `Sohne`, `Inter`, system sans-serif with `-0.02em` tracking.
- **Numbers & Usage Sliders**: Monospace or strict `tabular-nums` on monthly/annual prices, percentage rebates, and API quota increments (`100K` – `2.0M`) so value scrubbing never shifts column widths.

## 4. Interactive State & Contrast Discipline
- **Recommended Tier**: Elevate with `--stp-elevated` fill and crisp `#635BFF` top highlight pill rather than drop-shadow glow blobs.
- **Metered Range Slider**: Anchor accent color to `--stp-accent` and synchronize live cost breakdown in a dedicated right-hand tabular chip.
- **Accessibility**: Maintain >= 4.5:1 text contrast on muted secondary copy (`#9EB3C8` dark / `#425466` light) and visible focus outlines on accordion buttons.

## 5. Module Breakdown & Do / Don't Guardrails
- Split standalone pricing experience into `tier-cards.tsx`, `plan-comparison.tsx`, and `pricing-faq.tsx` so sections can be lifted independently.
- **DO** keep billing state (Monthly vs Yearly, metered add-on requests) synchronized across all plan cards.
- **DO** group comparison matrix rows under functional categories with crisp 1px horizontal rules.
- **DON'T** obscure unit pricing behind vague sales forms when transparent tiers fit cleanly.
- **DON'T** insert generic latin filler text or unrequested badge fluff.
