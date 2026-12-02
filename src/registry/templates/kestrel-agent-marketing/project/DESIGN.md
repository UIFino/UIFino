# Kestrel Agent Marketing (`kestrel-agent-marketing`) — DESIGN.md

## 1. Benchmark Lineage & Original Brand Replacement
This starter is a production-grade 1:1 visual replication of the **Agenforce Marketing Template** architecture, re-authored with 100% original brand identity, icons, copy, portraits, and interactive data for **Kestrel** — an enterprise autonomous agent orchestration and approval-guardrails platform.
- **Primary Live Benchmark**: `https://agenforce-marketing-template.vercel.app/`
- **Template Reference**: `https://ui.aceternity.com/templates/agenforce-marketing-template`

All trademarks, logos, copy, and imagery from the reference site are fully replaced with original Kestrel assets, including 6 studio-lit portraits (`/templates/kestrel-agent-marketing/portraits/portrait-01.jpg` through `portrait-06.jpg`) and 6 original monochrome customer marks (`Northwind`, `Helios`, `Monolith`, `Verve`, `Solstice`, `Cinder`).

## 2. Measured Visual & Spatial Blueprint
- **Content Container**: `max-w-7xl mx-auto px-4 md:px-8`
- **Section Breathing Rhythm**: Generous vertical cadence `py-14 md:py-24 lg:py-32`
- **Display Hierarchy**: `text-3xl md:text-4xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.03]`
- **Supporting Prose**: `text-base md:text-lg leading-[1.6] text-[var(--tpl-muted)]`
- **Primary CTA Signature**: `h-9 px-4 rounded-[6px] text-sm font-medium bg-[var(--tpl-accent)] text-[var(--tpl-accent-fg)]` paired with multi-layer directional shadow `--tpl-shadow-brand`
- **3D Tilted Product Showcases**: `perspective: 4000px` outer stage wrapping dual overlapping boards transformed via `rotateY(20deg) rotateX(40deg) rotateZ(-20deg)` with smooth right-edge and bottom-edge fade masks into `var(--tpl-canvas)`
- **3D Perspective Footer Grid**: `40px × 40px` hairline grid floor tilted with `perspective(600px) rotateX(60deg)` and radial vignette mask

## 3. Unified Semantic Token Contract (`src/styles/tokens.css`)
Every component binds strictly to unified `--tpl-*` variables with Light as the default commercial surface and full Dark parity.

| Token | Light Default (Crisp White) | Dark Mode (Deep Carbon) | Semantic Role |
| :--- | :--- | :--- | :--- |
| `--tpl-canvas` | `#FFFFFF` | `#0A0A0A` | Primary page canvas and elevated inner card surface |
| `--tpl-surface` | `#F5F5F5` | `#171717` | Soft borderless feature cards, pricing cards, FAQ tiles |
| `--tpl-elevated` | `#FAFAFA` | `#262626` | Nested panels, subtle hover chrome, modal highlights |
| `--tpl-border` | `#E5E5E5` | `#262626` | Hairline dividers and bento cross-rules |
| `--tpl-ink` | `#0A0A0A` | `#FAFAFA` | Display headings, primary body, monochrome marks |
| `--tpl-muted` | `#5C5C5C` | `#A1A1A1` | Secondary copy, timestamps, metadata (AA ≥ 6.0:1 on surface) |
| `--tpl-accent` | `#171717` | `#FAFAFA` | Primary solid CTA buttons and active dark/light pills |
| `--tpl-accent-fg` | `#FAFAFA` | `#171717` | High-contrast AA/AAA foreground on `--tpl-accent` fills |
| `--tpl-accent-soft` | `rgba(23, 23, 23, 0.08)` | `rgba(250, 250, 250, 0.10)` | Soft tinted highlights |
| `--tpl-badge-*` | AA Light Tints | High-Clarity Dark Tints | Domain/status badges controlled purely by `[data-tpl-mode]` (zero Tailwind `dark:` prefixes) |

`KestrelShell` omits `data-tpl-mode` unless explicitly passed so standalone Next.js hosts inherit `<html data-theme="...">` seamlessly.

## 4. Motion & Interactive Craft (`motion/react`)
- Hero content enters immediately via `initial` + `animate` (never gated behind scroll).
- Below-the-fold scroll reveals use `viewport={{ once: true, amount: "some" }}` so tall sections never stall at `opacity: 0`.
- Interactive feature cards open an `AnimatePresence` spring detail dialog; Workflow Studio switches 3 live steps; Role-Based Access focuses clicked portraits with depth-of-field blur; Guardrail Engine crossfades rules with `filter: blur(6px) -> blur(0px)`; FAQ cards expand smoothly.

## 5. Do & Don't Guardrails
- **DO** keep body copy and icons bound to `--tpl-ink` / `--tpl-muted` and reserve `--tpl-accent` for solid button fills paired with `--tpl-accent-fg` so all compatible skins (`clean-saas`, `vercel`, `monochrome-minimal`, `linear`, `stripe`) pass WCAG AA contrast cleanly.
- **DO** preserve clean relative imports inside `project/src/` with zero `@/` aliases so standalone exports pass strict `tsc --noEmit`.
- **DON'T** replace rich visual bento artifacts with plain text boxes, introduce heavy borders around soft surface cards, or hardcode external image URLs.
