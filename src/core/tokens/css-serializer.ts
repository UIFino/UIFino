import { SURFACE_ELEVATION_MAP } from "./scales";
import type { ResolvedWorkbenchTokens } from "./types";

export function serializeTokensCss(tokens: ResolvedWorkbenchTokens): string {
  const light = tokens.lightPalette;
  const dark = tokens.darkPalette;
  const lightElev = SURFACE_ELEVATION_MAP.light;
  const darkElev = SURFACE_ELEVATION_MAP.dark;

  return `/* UIFino Dual-Theme Component Tokens — Skin: ${tokens.skinName} (default preview: ${tokens.mode}) */
:root {
  --ui-canvas: ${light.canvas};
  --ui-surface: ${light.surface};
  --ui-elevated: ${light.elevated};
  --ui-border: ${light.border};
  --ui-ink: ${light.ink};
  --ui-muted: ${light.muted};
  --ui-accent: ${light.accent};
  --ui-accent-fg: ${light.accentFg};
  --ui-shadow-card: ${lightElev.shadowCard};
  --ui-highlight: ${lightElev.highlight};
  --ui-radius-card: ${tokens.card};
  --ui-radius-ctrl: ${tokens.ctrl};
  --ui-radius-badge: ${tokens.badge};
  --ui-pad-stage: ${tokens.padStage};
  --ui-pad-card: ${tokens.padCard};
  --ui-gap: ${tokens.gap};
  --ui-btn-h: ${tokens.btnH};
  --ui-font-display: ${tokens.fontDisplay};
}

.dark {
  --ui-canvas: ${dark.canvas};
  --ui-surface: ${dark.surface};
  --ui-elevated: ${dark.elevated};
  --ui-border: ${dark.border};
  --ui-ink: ${dark.ink};
  --ui-muted: ${dark.muted};
  --ui-accent: ${dark.accent};
  --ui-accent-fg: ${dark.accentFg};
  --ui-shadow-card: ${darkElev.shadowCard};
  --ui-highlight: ${darkElev.highlight};
}`;
}
