# Real UI assets

Captured from our own site (Next dev server, Chrome headless). All 1920x1080 CSS viewport. Full pages are 3840x2160 (DPR 2), crops are DPR 3. JPEG q92. Total about 9 MB.

Theme is set through localStorage `theme` (next-themes, `data-theme` attribute). Kestrel preview uses `?mode=` and `?route=`; the preview toolbar and frame were hidden by CSS so only the template shows (the template keeps its own 1440px max width, so dark/light side margins remain on Kestrel full pages).

| File | Source route | Theme | Lang | Pixels | Shows | Suggested use |
|---|---|---|---|---|---|---|
| tools-background-dark-en.jpg | /en/tools/background | dark | en | 3840x2160 | Background studio, grid preview, layer sliders, CSS output | full-bleed push-in |
| tools-background-light-en.jpg | /en/tools/background | light | en | 3840x2160 | same, light theme | full-bleed push-in, theme-switch cut |
| tools-background-dark-zh.jpg | /zh/tools/background | dark | zh | 3840x2160 | same, Chinese UI | full-bleed push-in (zh film) |
| tools-shadow-light-en.jpg | /en/tools/shadow | light | en | 3840x2160 | Shadow studio, 3-tier elevation ladder, sliders | full-bleed push-in |
| tools-colors-dark-en.jpg | /en/tools/colors | dark | en | 3840x2160 | Colors (OKLCH contrast) studio | full-bleed push-in |
| tools-typography-light-en.jpg | /en/tools/typography | light | en | 3840x2160 | Fluid clamp() type ladder and pairing controls | full-bleed push-in |
| tools-motion-dark-en.jpg | /en/tools/motion | dark | en | 3840x2160 | Motion studio after "Trigger Dual-Track Race" (drawers shown) | full-bleed push-in |
| kestrel-home-dark-en.jpg | /en/preview/templates/kestrel-agent-marketing | dark | en | 3840x2160 | Kestrel landing hero, 3D kanban | full-bleed push-in |
| kestrel-home-dark-en-tall.jpg | same | dark | en | 3840x6480 | Landing, 3 screens: hero, feature cards, 3D list | scroll pan |
| kestrel-pricing-dark-en.jpg | ...?route=/pricing | dark | en | 3840x2160 | Pricing hero and two plan cards | full-bleed push-in |
| kestrel-pricing-light-en.jpg | ...?route=/pricing&mode=light | light | en | 3840x2160 | same, light | push-in, theme-switch cut |
| kestrel-login-dark-en.jpg | ...?route=/login | dark | en | 3840x2160 | Login form (has Google/GitHub marks, use sparingly) | background only |
| crop-shadow-elevation-dark-en.jpg | /en/tools/shadow | dark | en | 3318x2127 | Elevation ladder + presets + CSS panel | component lift |
| crop-bg-layer-params-dark-en.jpg | /en/tools/background | dark | en | 2214x1242 | Layer parameter sliders panel | component lift, slider drag |
| crop-motion-presets-dark-en.jpg | /en/tools/motion | dark | en | 2214x1650 | Curated motion presets and sliders | component lift |
| crop-kestrel-pricing-cards-dark-en.jpg | Kestrel /pricing | dark | en | 3456x1425 | Headline, billing toggle, two plan cards | component lift |
| crop-kestrel-pricing-cards-light-en.jpg | Kestrel /pricing | light | en | 3456x1425 | same, light | component lift |
| crop-kestrel-features-dark-en.jpg | Kestrel / | dark | en | 3840x2586 | Three feature cards (task stack, planner, shield) | component lift |

## Caveats

- Tool pages carry the site header and footer. Footer lists third-party brand names as links (e.g. "Linear DESIGN.md"); every asset here is cropped above the footer, do not capture tall tool pages.
- Tool pages are only about 1.4 screens tall, so no tall shots of them.
- Motion studio preview panes are empty until the trigger button is clicked; the shot above was taken after clicking.
- Pricing crops include the left headline column (the card container has no tighter wrapper).
