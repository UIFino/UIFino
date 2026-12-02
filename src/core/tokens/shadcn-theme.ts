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
  /** Mode-independent variables: radius, density (Tailwind --spacing), body and display fonts. */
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

/** WCAG AA for body-size text, which is what button labels are. */
const MIN_TEXT_CONTRAST = 4.5;

function relativeLuminance(hex: string): number | undefined {
  const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(hex.trim());
  if (!m?.[1]) return undefined;
  const digits = m[1].length === 3 ? [...m[1]].map((c) => c + c).join("") : m[1];
  const channel = (offset: number) => {
    const v = parseInt(digits.slice(offset, offset + 2), 16) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(0) + 0.7152 * channel(2) + 0.0722 * channel(4);
}

export function contrastRatio(a: string, b: string): number | undefined {
  const la = relativeLuminance(a);
  const lb = relativeLuminance(b);
  if (la === undefined || lb === undefined) return undefined;
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

/**
 * Some scraped skins pair their accent with a label colour that fails AA (Claude's terracotta with
 * white is 3.8:1). Keep the brand accent as the button colour and use the first of the skin's own
 * colours that passes; only if none does, take the most legible one.
 */
function legibleOn(background: string, preferred: string, alternatives: readonly string[]): string {
  const ratio = (fg: string) => contrastRatio(background, fg) ?? MIN_TEXT_CONTRAST;
  const passing = [preferred, ...alternatives].find((fg) => ratio(fg) >= MIN_TEXT_CONTRAST);
  if (passing) return passing;
  return [preferred, ...alternatives].reduce((best, fg) => (ratio(fg) > ratio(best) ? fg : best));
}

/**
 * Dark skins tend to put elevated fills and control borders a shade off the card, so selected
 * rows, skeletons, unchecked radios and switch tracks disappear. Those colours are lifted toward
 * the ink until they clear these ratios against the card and the page: fills only in dark mode,
 * control borders in both (some light skins draw an off switch the same grey as the page). Muted
 * text is lifted the same way until it reads on the elevated fill (tabs, badges and key caps put
 * it there).
 */
const MIN_DARK_FILL_CONTRAST = 1.25;
const MIN_CONTROL_CONTRAST: Record<ThemeMode, number> = { light: 1.45, dark: 1.6 };
const LIFT_STEPS = 20;

function hexChannels(hex: string): readonly [number, number, number] | undefined {
  const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(hex.trim());
  if (!m?.[1]) return undefined;
  const digits = m[1].length === 3 ? [...m[1]].map((c) => c + c).join("") : m[1];
  return [0, 2, 4].map((offset) => parseInt(digits.slice(offset, offset + 2), 16)) as unknown as readonly [number, number, number];
}

function mixHex(from: string, to: string, amount: number): string {
  const a = hexChannels(from);
  const b = hexChannels(to);
  if (!a || !b) return from;
  return `#${a.map((v, i) => Math.round(v + ((b[i] ?? v) - v) * amount).toString(16).padStart(2, "0")).join("")}`;
}

function liftAgainst(color: string, background: string, toward: string, minRatio: number): string {
  for (let step = 0; step <= LIFT_STEPS; step += 1) {
    const candidate = mixHex(color, toward, step / LIFT_STEPS);
    if ((contrastRatio(background, candidate) ?? minRatio) >= minRatio) return candidate;
  }
  return color;
}

/** Popovers sit on surface so hover rows and key caps (accent / muted = elevated) stay visible on them. */
function paletteToShadcn(p: ThemePalette, mode: ThemeMode): ShadcnVarMap {
  const onAccent = legibleOn(p.accent, p.accentFg, [p.ink, p.canvas, "#FFFFFF", "#000000"]);
  const elevated = mode === "dark" ? liftAgainst(p.elevated, p.surface, p.ink, MIN_DARK_FILL_CONTRAST) : p.elevated;
  const control = liftAgainst(
    liftAgainst(p.border, p.surface, p.ink, MIN_CONTROL_CONTRAST[mode]),
    p.canvas,
    p.ink,
    MIN_CONTROL_CONTRAST[mode]
  );
  const mutedText = liftAgainst(p.muted, elevated, p.ink, MIN_TEXT_CONTRAST);
  return {
    background: p.canvas,
    foreground: p.ink,
    card: p.surface,
    "card-foreground": p.ink,
    popover: p.surface,
    "popover-foreground": p.ink,
    primary: p.accent,
    "primary-foreground": onAccent,
    secondary: elevated,
    "secondary-foreground": p.ink,
    muted: elevated,
    "muted-foreground": mutedText,
    accent: elevated,
    "accent-foreground": p.ink,
    destructive: DESTRUCTIVE[mode],
    border: p.border,
    input: control,
    ring: p.accent,
    "chart-1": p.accent,
    "chart-2": CHART_HUES[mode][0],
    "chart-3": CHART_HUES[mode][1],
    "chart-4": CHART_HUES[mode][2],
    "chart-5": CHART_HUES[mode][3],
    sidebar: p.surface,
    "sidebar-foreground": p.ink,
    "sidebar-primary": p.accent,
    "sidebar-primary-foreground": onAccent,
    "sidebar-accent": elevated,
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
    shared["font-display"] = skin.fonts.serif
      ? `"${skin.fonts.display}", var(--font-instrument-serif), var(--font-noto-serif-sc), serif`
      : `"${skin.fonts.display}", var(--font-geist-sans)`;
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
