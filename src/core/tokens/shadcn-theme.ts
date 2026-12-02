import { normalizeDensityMode, normalizeRadiusStop } from "./resolver";
import { DEFAULT_UIFINO_PALETTE } from "./scales";
import type { BrandSkinContract, DensityMode, ThemeMode, ThemePalette } from "./types";

/**
 * Maps a UIFino skin (8 colours per mode) onto the shadcn/ui variable contract.
 * Blocks only use shadcn semantic classes (bg-primary, text-muted-foreground…), so the
 * same output drives the /view preview, the downloadable registry:theme and AI delivery.
 */

export type ShadcnVarMap = Readonly<Record<string, string>>;

export interface ShadcnTheme {
  readonly id: string;
  readonly name: string;
  /** Mode-independent variables: radius, density (Tailwind --spacing) and body font. */
  readonly shared: ShadcnVarMap;
  readonly light: ShadcnVarMap;
  readonly dark: ShadcnVarMap;
}

export interface ShadcnThemeInput {
  readonly skin?: BrandSkinContract;
  readonly radius?: number;
  readonly density?: string;
}

/** Tailwind v4 multiplies every spacing utility by --spacing, so one value scales the whole block. */
export const DENSITY_SPACING: Record<DensityMode, string> = {
  compact: "0.22rem",
  default: "0.25rem",
  spacious: "0.28rem"
};

/**
 * Chart 1 is the brand accent; 2–5 are fixed, clearly different hues so status and series
 * colours stay readable on every skin (2 reads as "good", 4 as "warning" by convention).
 */
const CHART_HUES: Record<ThemeMode, readonly [string, string, string, string]> = {
  light: ["oklch(0.5 0.11 180)", "oklch(0.45 0.09 240)", "oklch(0.6 0.15 65)", "oklch(0.55 0.2 35)"],
  dark: ["oklch(0.696 0.17 162.48)", "oklch(0.6 0.12 250)", "oklch(0.769 0.188 70.08)", "oklch(0.645 0.246 16.439)"]
};

const DESTRUCTIVE: Record<ThemeMode, string> = {
  light: "oklch(0.52 0.21 27)",
  dark: "oklch(0.704 0.191 22.216)"
};


/** Popovers sit on surface so hover rows and key caps (accent / muted = elevated) stay visible on them. */
function paletteToShadcn(p: ThemePalette, mode: ThemeMode): ShadcnVarMap {
  return {
    background: p.canvas,
    foreground: p.ink,
    card: p.surface,
    "card-foreground": p.ink,
    popover: p.surface,
    "popover-foreground": p.ink,
    primary: p.accent,
    "primary-foreground": p.accentFg,
    secondary: p.elevated,
    "secondary-foreground": p.ink,
    muted: p.elevated,
    "muted-foreground": p.muted,
    accent: p.elevated,
    "accent-foreground": p.ink,
    destructive: DESTRUCTIVE[mode],
    border: p.border,
    input: p.border,
    ring: p.accent,
    "chart-1": p.accent,
    "chart-2": CHART_HUES[mode][0],
    "chart-3": CHART_HUES[mode][1],
    "chart-4": CHART_HUES[mode][2],
    "chart-5": CHART_HUES[mode][3],
    sidebar: p.surface,
    "sidebar-foreground": p.ink,
    "sidebar-primary": p.accent,
    "sidebar-primary-foreground": p.accentFg,
    "sidebar-accent": p.elevated,
    "sidebar-accent-foreground": p.ink,
    "sidebar-border": p.border,
    "sidebar-ring": p.accent
  };
}

export function buildShadcnTheme(input: ShadcnThemeInput = {}): ShadcnTheme {
  const { skin } = input;
  const radius = normalizeRadiusStop(input.radius);
  const density = normalizeDensityMode(input.density);
  const light = skin?.light ?? DEFAULT_UIFINO_PALETTE.light;
  const dark = skin?.dark ?? DEFAULT_UIFINO_PALETTE.dark;

  const shared: Record<string, string> = {
    radius: `${radius / 16}rem`,
    spacing: DENSITY_SPACING[density]
  };
  if (skin) {
    shared["font-body"] = `"${skin.fonts.body}", var(--font-geist-sans)`;
  }

  return {
    id: skin?.id ?? "default",
    name: skin?.name ?? "UIFino",
    shared,
    light: paletteToShadcn(light, "light"),
    dark: paletteToShadcn(dark, "dark")
  };
}

function declarations(vars: ShadcnVarMap): string {
  return Object.entries(vars)
    .map(([key, value]) => `--${key}:${value};`)
    .join("");
}

/** CSS text for a document that toggles light/dark with the `.dark` class on <html>. */
export function serializeShadcnThemeCss(theme: ShadcnTheme): string {
  return `:root{${declarations(theme.shared)}${declarations(theme.light)}}.dark{${declarations(theme.dark)}}`;
}

/** A shadcn `registry:theme` item: `npx shadcn add <url>` writes these variables into the user's CSS. */
export function toShadcnRegistryTheme(theme: ShadcnTheme) {
  const { radius } = theme.shared;
  return {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: `uifino-${theme.id}`,
    type: "registry:theme" as const,
    title: theme.name,
    cssVars: {
      light: { ...theme.light, ...(radius ? { radius } : {}) },
      dark: theme.dark
    }
  };
}
