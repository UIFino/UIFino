# Tiered Pricing Page (`tiered-pricing-page`) — DESIGN.md

## 1. Visual Direction & Reference Lineage
A drop-in fintech-grade SaaS pricing page designed to embed cleanly into any existing Next.js + Tailwind v4 application without introducing proprietary UI runtimes.
Visual hierarchy draws from three real production benchmarks:
- **Stripe (`stripe.com/pricing`)**: Crisp cool-slate canvas (`#F6F9FC`), pure white elevated tier cards (`#FFFFFF`), indigo primary accents (`#5850EC`), and disciplined tabular alignment across pricing figures.
- **Linear (`linear.app/pricing`)**: Restrained `1px` architectural borders, uncluttered tier lists, and calm negative space around conversion actions.
- **Vercel (`vercel.com/pricing`)**: Scannable categorized feature matrices and transparent usage-based metering calculators.

## 2. Unified Semantic Token Contract (`src/styles/tokens.css`)
All sections bind exclusively to unified `--tpl-*` CSS custom properties with Light mode as the default surface and full WCAG AA contrast across both modes.

| Token | Light Default (Crisp Slate) | Dark Mode (Deep Fintech Navy) | Semantic Role |
| :--- | :--- | :--- | :--- |
| `--tpl-canvas` | `#F6F9FC` | `#0A1628` | Page backdrop canvas |
| `--tpl-surface` | `#FFFFFF` | `#11223A` | Tier cards, comparison table, FAQ accordion |
| `--tpl-elevated` | `#EEF2F7` | `#182E4D` | Table headers, featured tier, active controls |
| `--tpl-border` | `#DFE5EE` | `#243D5E` | `1px` crisp structural dividers |
| `--tpl-ink` | `#0A2540` | `#F1F5F9` | High-contrast headings and primary numbers |
| `--tpl-muted` | `#425466` | `#94A3B8` | Supporting labels, billing notes, footnotes |
| `--tpl-accent` | `#5850EC` | `#818CF8` | Primary CTA fills, active tabs, slider track |
| `--tpl-accent-fg` | `#FFFFFF` | `#0A1628` | AA-verified (`>= 4.5:1`) foreground on accent fills |
| `--tpl-accent-soft` | `rgba(88, 80, 236, 0.10)` | `rgba(129, 140, 248, 0.16)` | Soft tinted badges and selected highlights |
| `--tpl-ok` | `#0E7C52` | `#34D399` | Included checkmarks, savings, verified feedback |
| `--tpl-warn` | `#B45309` | `#FBBF24` | Usage threshold hints |
| `--tpl-danger` | `#C62828` | `#F87171` | Form validation alerts |
| `--tpl-radius` | `10px` | `10px` | Consistent fintech card & control radius |

`TieredPricingView` only attaches `data-tpl-mode={mode}` when explicitly passed so standalone host projects control Light/Dark cleanly from their own `<html data-theme="...">`.

## 3. Typography & Tabular Numeric Discipline
- **Display & Body (`--tpl-font-display`, `--tpl-font-body`)**: `"Inter Variable", "Inter", system-ui, sans-serif` with tight `-0.025em` tracking on headings.
- **Monospace (`--tpl-font-mono`)**: `"JetBrains Mono", ui-monospace, monospace` for currency figures, metered event tiers, and retention windows.
- **Tabular Figures**: Apply `tabular-nums` to all prices, currency conversions, usage add-ons, and savings callouts to prevent layout jitter when toggling billing periods.

## 4. Modular Drop-In Sections & Container Responsiveness
- **`src/components/tier-cards.tsx` (`TierCards`)**: Annual/monthly toggle, USD/EUR currency switcher, metered usage slider (`#billing`), three hairline-divided plans (`#tiers`), and interactive selected-plan confirmation summary.
- **`src/components/plan-comparison.tsx` (`PlanComparison`)**: Category-filterable comparison matrix (`#comparison`) that collapses into clean per-feature cards on narrow `390px` viewports with zero horizontal overflow.
- **`src/components/pricing-faq.tsx` (`PricingFaq`)**: Collapsible procurement FAQ accordion (`#faq`) paired with a validated enterprise inquiry strip.
- **Container Queries**: Root wrapper establishes `@container` so embedded split panes and `390px` mobile screens adapt seamlessly.

## 5. Do & Don't Guardrails for AI Expansion
- **DO** keep all colors, borders, and font stacks bound to `var(--tpl-*)` for seamless skin switching (`stripe`, `clean-saas`, `linear`, `vercel`, `monochrome-minimal`).
- **DO** preserve clean relative imports inside `src/` and zero `@/` aliases for standalone TypeScript verification.
- **DON'T** introduce hardcoded hex colors, neon glows, multi-layer drop shadows, or inflated vanity SLA claims.
