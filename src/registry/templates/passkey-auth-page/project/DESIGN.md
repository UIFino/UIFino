# Vaultline Passkey Split Auth (`passkey-auth-page`) — DESIGN.md

## 1. Visual Direction & Reference Lineage
Vaultline is a drop-in split-screen enterprise authentication page built for developer tools, security platforms, and B2B SaaS workspaces adopting passwordless Passkey and federated SSO workflows.
Visual architecture draws from three production benchmarks:
- **Vercel (`vercel.com/login`)**: Pure high-contrast monochrome surfaces (`#09090B` dark / `#FAFAFA` light), crisp `1px` architectural hairlines, and high-visibility inverted primary action buttons.
- **Linear (`linear.app/login`)**: Zero-noise centered focus for passkey, OAuth, and email actions without decorative clutter.
- **Clerk (`clerk.com`)**: Stateful multi-mode verification flows including domain-aware Enterprise SSO discovery and 6-digit tabular OTP input.

## 2. Unified Semantic Token Contract (`src/styles/tokens.css`)
All components bind exclusively to unified `--tpl-*` CSS custom properties with Dark monochrome as the default mode and crisp Light monochrome parity (`> 18:1` primary button contrast in both modes).

| Token | Dark Default (Monochrome Carbon) | Light Mode (Crisp Architectural White) | Semantic Role |
| :--- | :--- | :--- | :--- |
| `--tpl-canvas` | `#09090B` | `#FAFAFA` | Page canvas backdrop |
| `--tpl-surface` | `#111114` | `#FFFFFF` | Primary auth card and trust panel |
| `--tpl-elevated` | `#19191E` | `#F4F4F5` | Mode tabs, OTP cells, hover controls |
| `--tpl-border` | `#27272A` | `#E4E4E7` | `1px` architectural dividers |
| `--tpl-ink` | `#FAFAFA` | `#09090B` | High-contrast headings and form text |
| `--tpl-muted` | `#A1A1AA` | `#52525B` | Secondary captions and field labels |
| `--tpl-accent` | `#FAFAFA` | `#09090B` | Primary CTA fill and active mode pills |
| `--tpl-accent-fg` | `#09090B` | `#FFFFFF` | Inverted AA/AAA foreground on accent fills |
| `--tpl-accent-soft` | `rgba(250, 250, 250, 0.10)` | `rgba(9, 9, 11, 0.07)` | Subtle highlight surface |
| `--tpl-ok` | `#34D399` | `#15803D` | Verified Passkey / OTP success states |
| `--tpl-warn` | `#FBBF24` | `#B45309` | Policy caution notes |
| `--tpl-danger` | `#F87171` | `#B91C1C` | Invalid email or OTP error alerts |
| `--tpl-radius` | `8px` | `8px` | Sharp architectural corner radius |

`PasskeyAuthView` only attaches `data-tpl-mode={mode}` when explicitly passed so standalone host apps control Dark/Light via `<html data-theme="...">`.

## 3. Typography & Tabular Numeric Discipline
- **Display & Body (`--tpl-font-display`, `--tpl-font-body`)**: `"Inter Variable", "Inter", system-ui, sans-serif` with `-0.025em` heading tracking.
- **Monospace (`--tpl-font-mono`)**: `"JetBrains Mono", ui-monospace, monospace` for 6-digit OTP inputs, domain badges, and WebAuthn policy specs.
- **Tabular Figures**: Apply `tabular-nums` to OTP cells, resend countdown timers, and session windows.

## 4. Modular Drop-In Structure & Container Responsiveness
- **`src/components/auth-card.tsx` (`AuthCard`)**: Three switchable auth modes (Passkey + OAuth + validated work email, Enterprise SSO domain discovery, and embedded 6-digit OTP flow).
- **`src/components/otp-verify-panel.tsx` (`OtpVerifyPanel`)**: Interactive 6-cell paste-aware numeric verification input with backspace navigation, resend timer, and verified/error feedback.
- **`src/components/brand-trust-panel.tsx` (`BrandTrustPanel`)**: Architectural right-hand security baseline grid and restrained customer engineering quote (`#trust`).
- **Container Queries**: Root wrapper establishes `@container`; desktop renders a balanced 50/50 split card while `390px` mobile stacks cleanly with zero horizontal overflow.

## 5. Do & Don't Guardrails for AI Expansion
- **DO** bind all colors, borders, and font stacks to `var(--tpl-*)` and avoid using `--tpl-accent` directly as text color so every compatible skin (`vercel`, `linear`, `stripe`, `clean-saas`, `monochrome-minimal`) stays WCAG AA legible.
- **DO** keep relative imports clean inside `src/` with zero `@/` aliases.
- **DON'T** add marketing bloat, vanity team counts, fake SLA banners, or neon glow blobs to authentication flows.
