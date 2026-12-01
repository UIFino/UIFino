import { computeWcagContrast } from "@/core/studios/colors";
import type { BrandSkinContract, BrandTypography, ThemeMode, ThemePalette } from "@/core/tokens";
import type { VideoTemplateSpec } from "@/registry/videos/_taxonomy";

export interface ExtendedVideoSkinCandidate extends BrandSkinContract {
  readonly slug?: string;
  readonly nameZh?: string;
  readonly defaultRadius?: number | string;
}

export interface VideoPaletteContrastAudit {
  readonly inkOnCanvas: number;
  readonly inkOnSurface: number;
  readonly mutedOnCanvas: number;
  readonly accentFgOnAccent: number;
  readonly accentTextOnCanvas: number;
  readonly accentTextOnSurface: number;
  readonly adjusted: boolean;
}

export interface ResolvedVideoSkin {
  readonly id: string;
  readonly name: string;
  readonly nameZh: string;
  readonly source: "catalog" | "style" | "native";
  readonly isDefault: boolean;
  readonly radiusPx: number;
  readonly swatch: readonly [string, string];
  readonly dark: ThemePalette;
  readonly light: ThemePalette;
  readonly darkAccentText: string;
  readonly lightAccentText: string;
  readonly fonts: BrandTypography;
  readonly darkAudit: VideoPaletteContrastAudit;
  readonly lightAudit: VideoPaletteContrastAudit;
}

function parseHexRgb(hex: string): readonly [number, number, number] {
  const clean = hex.replace("#", "").trim();
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((ch) => `${ch}${ch}`)
          .join("")
      : clean;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) {
    return [94, 106, 210];
  }
  return [
    Number.parseInt(full.slice(0, 2), 16),
    Number.parseInt(full.slice(2, 4), 16),
    Number.parseInt(full.slice(4, 6), 16)
  ];
}

function rgbToHex(r: number, g: number, b: number): string {
  const c = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
  return `#${[c(r), c(g), c(b)]
    .map((n) => n.toString(16).padStart(2, "0"))
    .join("")
    .toUpperCase()}`;
}

function mixHex(hexA: string, hexB: string, weightB: number): string {
  const [ar, ag, ab] = parseHexRgb(hexA);
  const [br, bg, bb] = parseHexRgb(hexB);
  const t = Math.max(0, Math.min(1, weightB));
  return rgbToHex(ar + (br - ar) * t, ag + (bg - ag) * t, ab + (bb - ab) * t);
}

function relativeLuminance(hex: string): number {
  const [r, g, b] = parseHexRgb(hex);
  const lin = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

function hexToRgba(hex: string, alpha: number): string {
  const [r, g, b] = parseHexRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function parseRadiusPx(raw: number | string | undefined, fallback = 8): number {
  if (typeof raw === "number" && Number.isFinite(raw)) {
    return Math.max(0, Math.min(24, raw));
  }
  if (typeof raw === "string") {
    const match = raw.match(/(\d+(?:\.\d+)?)/);
    if (match?.[1]) {
      const parsed = Number.parseFloat(match[1]);
      if (Number.isFinite(parsed)) {
        return Math.max(0, Math.min(24, parsed));
      }
    }
  }
  return fallback;
}

/**
 * Ensures foreground color meets WCAG AA (`minRatio`, default 4.5:1) against
 * one or more background surfaces by nudging toward white or near-black.
 */
export function ensureContrastForeground(
  fgHex: string,
  bgHexes: readonly string[],
  minRatio = 4.5
): { readonly hex: string; readonly adjusted: boolean } {
  const minAgainstAll = (candidate: string) =>
    Math.min(...bgHexes.map((bg) => computeWcagContrast(candidate, bg).ratio));

  if (minAgainstAll(fgHex) >= minRatio) {
    return { hex: fgHex, adjusted: false };
  }

  const avgLum =
    bgHexes.reduce((sum, bg) => sum + relativeLuminance(bg), 0) / Math.max(1, bgHexes.length);
  const primaryAnchor = avgLum < 0.4 ? "#FFFFFF" : "#0A0B0E";
  const fallbackAnchor = avgLum < 0.4 ? "#0A0B0E" : "#FFFFFF";

  for (const anchor of [primaryAnchor, fallbackAnchor]) {
    for (let step = 1; step <= 20; step += 1) {
      const candidate = mixHex(fgHex, anchor, step / 20);
      if (minAgainstAll(candidate) >= minRatio) {
        return { hex: candidate, adjusted: true };
      }
    }
  }

  const whiteMin = minAgainstAll("#FFFFFF");
  const blackMin = minAgainstAll("#0A0B0E");
  return {
    hex: whiteMin >= blackMin ? "#FFFFFF" : "#0A0B0E",
    adjusted: true
  };
}

/**
 * Hardens a ThemePalette so `--vid-ink`, `--vid-muted`, `--vid-accent-fg`, and `--vid-accent-text`
 * always satisfy WCAG AA (>= 4.5:1) readability regardless of which of the 94+ skins is applied.
 */
export function enforceVideoPaletteContrast(palette: ThemePalette): {
  readonly palette: ThemePalette;
  readonly accentText: string;
  readonly audit: VideoPaletteContrastAudit;
} {
  const inkRes = ensureContrastForeground(palette.ink, [palette.canvas, palette.surface], 4.5);
  const mutedRes = ensureContrastForeground(palette.muted, [palette.canvas, palette.surface], 4.5);
  const accentFgRes = ensureContrastForeground(palette.accentFg, [palette.accent], 4.5);
  const accentTextRes = ensureContrastForeground(
    palette.accent,
    [palette.canvas, palette.surface],
    4.5
  );

  const safePalette: ThemePalette = {
    ...palette,
    ink: inkRes.hex,
    muted: mutedRes.hex,
    accentFg: accentFgRes.hex
  };

  return {
    palette: safePalette,
    accentText: accentTextRes.hex,
    audit: {
      inkOnCanvas: computeWcagContrast(safePalette.ink, safePalette.canvas).ratio,
      inkOnSurface: computeWcagContrast(safePalette.ink, safePalette.surface).ratio,
      mutedOnCanvas: computeWcagContrast(safePalette.muted, safePalette.canvas).ratio,
      accentFgOnAccent: computeWcagContrast(safePalette.accentFg, safePalette.accent).ratio,
      accentTextOnCanvas: computeWcagContrast(accentTextRes.hex, safePalette.canvas).ratio,
      accentTextOnSurface: computeWcagContrast(accentTextRes.hex, safePalette.surface).ratio,
      adjusted: inkRes.adjusted || mutedRes.adjusted || accentFgRes.adjusted || accentTextRes.adjusted
    }
  };
}

function buildFallbackNativeSkin(video: VideoTemplateSpec): ResolvedVideoSkin {
  const darkChecked = enforceVideoPaletteContrast({
    canvas: video.canvas,
    surface: video.surface,
    elevated: "#1A1B20",
    border: video.border,
    ink: "#F4F5F8",
    muted: "#9AA0AA",
    accent: video.accent,
    accentFg: "#FFFFFF"
  });

  const lightChecked = enforceVideoPaletteContrast({
    canvas: "#FAF9F6",
    surface: "#FFFFFF",
    elevated: "#F2EFE9",
    border: "#DDD9CE",
    ink: "#141413",
    muted: "#585650",
    accent: video.accent,
    accentFg: "#FFFFFF"
  });

  return {
    id: video.skinId,
    name: video.skinLabel,
    nameZh: video.skinLabel,
    source: "native",
    isDefault: true,
    radiusPx: 8,
    swatch: [darkChecked.palette.canvas, darkChecked.palette.accent],
    dark: darkChecked.palette,
    light: lightChecked.palette,
    darkAccentText: darkChecked.accentText,
    lightAccentText: lightChecked.accentText,
    fonts: {
      display: "Inter",
      body: "Inter",
      mono: "JetBrains Mono",
      tracking: "-0.025em",
      serif: false
    },
    darkAudit: darkChecked.audit,
    lightAudit: lightChecked.audit
  };
}

function toResolvedSkin(
  candidate: ExtendedVideoSkinCandidate,
  isDefault: boolean
): ResolvedVideoSkin {
  const isStyle = typeof candidate.nameZh === "string" && candidate.nameZh.length > 0;
  const darkChecked = enforceVideoPaletteContrast(candidate.dark);
  const lightChecked = enforceVideoPaletteContrast(candidate.light);

  return {
    id: candidate.id,
    name: candidate.name,
    nameZh: candidate.nameZh ?? candidate.name,
    source: isStyle ? "style" : "catalog",
    isDefault,
    radiusPx: parseRadiusPx(candidate.defaultRadius, 8),
    swatch: [darkChecked.palette.canvas, darkChecked.palette.accent],
    dark: darkChecked.palette,
    light: lightChecked.palette,
    darkAccentText: darkChecked.accentText,
    lightAccentText: lightChecked.accentText,
    fonts: candidate.fonts,
    darkAudit: darkChecked.audit,
    lightAudit: lightChecked.audit
  };
}

export function getVideoCompatibleSkinIds(video: VideoTemplateSpec): readonly string[] {
  const seen = new Set<string>([video.skinId]);
  const ordered = [video.skinId];
  for (const id of video.compatibleSkinIds) {
    const trimmed = id.trim();
    if (trimmed && !seen.has(trimmed)) {
      seen.add(trimmed);
      ordered.push(trimmed);
    }
  }
  return ordered;
}

export function resolveVideoSkinOptions(
  video: VideoTemplateSpec,
  allSkins: readonly ExtendedVideoSkinCandidate[]
): readonly ResolvedVideoSkin[] {
  const skinById = new Map<string, ExtendedVideoSkinCandidate>();
  for (const skin of allSkins) {
    skinById.set(skin.id, skin);
  }

  const options: ResolvedVideoSkin[] = [];
  for (const id of getVideoCompatibleSkinIds(video)) {
    const found = skinById.get(id);
    if (found) {
      options.push(toResolvedSkin(found, id === video.skinId));
    } else if (id === video.skinId) {
      options.push(buildFallbackNativeSkin(video));
    }
  }

  if (options.length === 0) {
    options.push(buildFallbackNativeSkin(video));
  }

  return options;
}

export function resolveVideoSkin(
  video: VideoTemplateSpec,
  allSkins: readonly ExtendedVideoSkinCandidate[],
  requestedSkinId?: string
): ResolvedVideoSkin {
  const options = resolveVideoSkinOptions(video, allSkins);
  const clean = requestedSkinId?.trim();
  if (!clean || clean === video.skinId) {
    return options[0] ?? buildFallbackNativeSkin(video);
  }

  const inCompatible = options.find((opt) => opt.id === clean);
  if (inCompatible) {
    return inCompatible;
  }

  const fromGlobal = allSkins.find((s) => s.id === clean);
  if (fromGlobal) {
    return toResolvedSkin(fromGlobal, false);
  }

  return options[0] ?? buildFallbackNativeSkin(video);
}

export function buildVideoCssVarsRecord(
  palette: ThemePalette,
  mode: ThemeMode,
  skin: ResolvedVideoSkin
): Readonly<Record<string, string>> {
  const accentText = ensureContrastForeground(
    palette.accent,
    [palette.canvas, palette.surface],
    4.5
  ).hex;
  const accentSoft = hexToRgba(palette.accent, mode === "dark" ? 0.16 : 0.11);
  const ok = mode === "dark" ? "#30A46C" : "#18794E";
  const warn = mode === "dark" ? "#F5A524" : "#B45309";
  const danger = mode === "dark" ? "#F06060" : "#C62828";
  const displayStack = skin.fonts.serif
    ? `"${skin.fonts.display}", Georgia, serif`
    : `"${skin.fonts.display}", -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif`;
  const bodyStack = `"${skin.fonts.body}", -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif`;
  const monoStack = `"${skin.fonts.mono}", ui-monospace, SFMono-Regular, Menlo, monospace`;

  return {
    "--vid-canvas": palette.canvas,
    "--vid-surface": palette.surface,
    "--vid-elevated": palette.elevated,
    "--vid-border": palette.border,
    "--vid-ink": palette.ink,
    "--vid-muted": palette.muted,
    "--vid-accent": palette.accent,
    "--vid-accent-fg": palette.accentFg,
    "--vid-accent-text": accentText,
    "--vid-accent-soft": accentSoft,
    "--vid-ok": ok,
    "--vid-warn": warn,
    "--vid-danger": danger,
    "--vid-radius": `${skin.radiusPx}px`,
    "--vid-font-display": displayStack,
    "--vid-font-body": bodyStack,
    "--vid-font-mono": monoStack
  };
}

function buildThemeVarLines(
  palette: ThemePalette,
  mode: ThemeMode,
  skin: ResolvedVideoSkin
): string {
  const record = buildVideoCssVarsRecord(palette, mode, skin);
  return Object.entries(record)
    .map(([key, value]) => `  ${key}: ${value};`)
    .join("\n");
}

export function compileVideoTokensCss(video: VideoTemplateSpec, skin: ResolvedVideoSkin): string {
  const darkLines = buildThemeVarLines(skin.dark, "dark", skin);
  const lightLines = buildThemeVarLines(skin.light, "light", skin);
  const defaultMode = video.defaultMode ?? "dark";

  const darkSelectors =
    defaultMode === "dark"
      ? `:root,\n[data-theme="dark"],\n[data-vid-mode="dark"]`
      : `[data-theme="dark"],\n[data-vid-mode="dark"]`;
  const lightSelectors =
    defaultMode === "light"
      ? `:root,\n[data-theme="light"],\n[data-vid-mode="light"]`
      : `[data-theme="light"],\n[data-vid-mode="light"]`;

  return `/* ${video.name} — UIFino Video Skin Contract (${skin.name}) */
${darkSelectors} {
${darkLines}
}

${lightSelectors} {
${lightLines}
}
`;
}

export function buildScopedVideoSkinCss(
  scopeId: string,
  skin: ResolvedVideoSkin,
  mode: ThemeMode
): string {
  const palette = mode === "light" ? skin.light : skin.dark;
  const varLines = buildThemeVarLines(palette, mode, skin);
  const scope = `[data-vid-skin-scope="${scopeId}"]`;

  return `${scope},
${scope} [data-vid-mode="${mode}"],
${scope} [data-theme="${mode}"] {
${varLines}
}`;
}
