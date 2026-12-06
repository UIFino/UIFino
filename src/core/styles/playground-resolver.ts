import type { RadiusStop, ThemeMode } from "@/core/tokens";
import { computeContrastRatio, hexToRelativeLuminance } from "./contrast";
import type { ResolvedStylePlaygroundPhysics, UiStyleSpec } from "./types";

function hexWithAlpha(hex: string, alpha: number): string {
  const clean = hex.trim().replace(/^#/, "");
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((ch) => ch + ch)
          .join("")
      : clean;
  if (full.length !== 6) return hex;
  const r = Number.parseInt(full.slice(0, 2), 16);
  const g = Number.parseInt(full.slice(2, 4), 16);
  const b = Number.parseInt(full.slice(4, 6), 16);
  if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) return hex;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function darkenHex(hex: string, factor: number): string {
  const clean = hex.trim().replace(/^#/, "");
  if (clean.length !== 6) return hex;
  const scale = (v: number) => Math.max(0, Math.min(255, Math.round(v * factor)));
  const r = scale(Number.parseInt(clean.slice(0, 2), 16));
  const g = scale(Number.parseInt(clean.slice(2, 4), 16));
  const b = scale(Number.parseInt(clean.slice(4, 6), 16));
  if ([r, g, b].some(Number.isNaN)) return hex;
  return `#${[r, g, b].map((c) => c.toString(16).padStart(2, "0")).join("")}`;
}

export function resolveStylePlaygroundPhysics(
  style: UiStyleSpec,
  mode: ThemeMode,
  radiusOverride?: RadiusStop
): ResolvedStylePlaygroundPhysics {
  const palette = mode === "light" ? style.light : style.dark;
  const baseRadius = radiusOverride ?? style.defaultRadius;
  const ctrlRadiusPx = baseRadius === 0 ? 0 : Math.max(4, Math.round(baseRadius * 0.65));

  const isHairlineGrid = style.surfaceEffect === "hairline";
  const isFlatMono = style.surfaceEffect === "flat-mono";
  const isNeoBrutal = style.surfaceEffect === "brutalist-offset";
  const isSwiss = style.surfaceEffect === "swiss-rule";
  const isFrosted = style.surfaceEffect === "frosted-glass";
  const isSoftTactile = style.surfaceEffect === "soft-tactile";
  const isRetro = style.surfaceEffect === "retro-terminal";
  const isCleanSaas = style.surfaceEffect === "soft-shadow";
  const isBento = style.surfaceEffect === "bento-ring";
  const isGiltFolio = style.surfaceEffect === "gilt-folio";
  const isAmberHud = style.surfaceEffect === "amber-hud";
  const isTactileLip = style.surfaceEffect === "tactile-lip";
  const isOrganicLinen = style.surfaceEffect === "organic-linen";
  const isLuxuryHairline = style.surfaceEffect === "luxury-hairline";
  const isDenseConsole = style.surfaceEffect === "dense-console";

  const badgeRadiusPx =
    isFrosted || isBento || isTactileLip || isOrganicLinen
      ? 999
      : baseRadius === 0
        ? 0
        : Math.max(2, Math.round(baseRadius * 0.5));

  const borderWidthPx = isNeoBrutal || isTactileLip ? 2 : 1;

  const accentLuminance = hexToRelativeLuminance(palette.accent);
  const accentSurfaceContrast = computeContrastRatio(palette.accent, palette.surface).ratio;
  const accentIsLuminousOnLight = mode === "light" && accentLuminance > 0.45;
  const useMonochromeAction =
    !isTactileLip && (isHairlineGrid || isFlatMono || accentIsLuminousOnLight);

  const actionBg = useMonochromeAction ? palette.ink : palette.accent;
  const actionFg = useMonochromeAction
    ? mode === "light"
      ? palette.surface
      : palette.canvas
    : palette.accentFg;
  const signalBg = palette.accent;
  const signalFg = palette.accentFg;
  const accentText = accentSurfaceContrast >= 4.5 ? palette.accent : palette.ink;
  const accentSoft =
    mode === "dark"
      ? hexWithAlpha(palette.accent, 0.12)
      : accentIsLuminousOnLight
        ? hexWithAlpha(palette.accent, 0.34)
        : hexWithAlpha(palette.accent, 0.09);
  const accentBorder =
    mode === "dark"
      ? hexWithAlpha(palette.accent, 0.36)
      : accentIsLuminousOnLight
        ? hexWithAlpha(palette.ink, 0.22)
        : hexWithAlpha(palette.accent, 0.32);
  const subtleBorder =
    mode === "dark" ? "rgba(255, 255, 255, 0.06)" : "rgba(9, 9, 11, 0.06)";

  let cardShadow = "none";
  let buttonShadow = "none";
  let inputInsetShadow = "none";

  if (isNeoBrutal) {
    const hardColor = mode === "light" ? "#111111" : palette.accent;
    cardShadow = `4px 4px 0px ${hardColor}`;
    buttonShadow = `3px 3px 0px ${hardColor}`;
  } else if (isTactileLip) {
    cardShadow = `0 4px 0px ${palette.border}`;
    buttonShadow = `0 4px 0px ${darkenHex(actionBg, 0.72)}`;
  } else if (isGiltFolio) {
    cardShadow =
      mode === "light"
        ? "inset 0 1px 0 rgba(255, 255, 255, 0.75), 0 10px 26px -14px rgba(30, 24, 16, 0.12)"
        : "inset 0 1px 0 rgba(223, 184, 107, 0.14), 0 14px 30px -14px rgba(0, 0, 0, 0.65)";
  } else if (isAmberHud) {
    cardShadow =
      mode === "dark"
        ? `inset 0 1px 0 ${hexWithAlpha(palette.accent, 0.14)}, 0 10px 24px -12px rgba(0, 0, 0, 0.72)`
        : "0 1px 3px rgba(18, 17, 14, 0.07)";
    inputInsetShadow =
      mode === "dark"
        ? "inset 0 1px 3px rgba(0, 0, 0, 0.65)"
        : "inset 0 1px 2px rgba(18, 17, 14, 0.06)";
  } else if (isOrganicLinen) {
    cardShadow =
      mode === "light"
        ? "0 8px 24px -10px rgba(42, 52, 40, 0.08)"
        : "0 12px 28px -12px rgba(0, 0, 0, 0.5)";
  } else if (isLuxuryHairline) {
    cardShadow =
      mode === "dark"
        ? `inset 0 1px 0 ${hexWithAlpha(palette.accent, 0.2)}`
        : "0 6px 20px -12px rgba(15, 15, 15, 0.08)";
  } else if (isDenseConsole) {
    cardShadow =
      mode === "light"
        ? "0 1px 2px rgba(15, 23, 42, 0.05)"
        : "inset 0 1px 0 rgba(255, 255, 255, 0.04)";
    inputInsetShadow =
      mode === "light"
        ? "inset 0 1px 2px rgba(15, 23, 42, 0.06)"
        : "inset 0 1px 2px rgba(0, 0, 0, 0.45)";
  } else if (isCleanSaas) {
    cardShadow =
      mode === "light"
        ? "0 1px 2px rgba(15, 23, 42, 0.05), 0 10px 24px -8px rgba(15, 23, 42, 0.08)"
        : "0 10px 28px -10px rgba(0, 0, 0, 0.55)";
    buttonShadow = "0 1px 2px rgba(15, 23, 42, 0.12)";
  } else if (isFrosted) {
    cardShadow =
      mode === "dark"
        ? "inset 0 1px 0 rgba(255, 255, 255, 0.16), 0 16px 36px -12px rgba(2, 6, 23, 0.65)"
        : "inset 0 1px 0 rgba(255, 255, 255, 0.85), 0 14px 32px -12px rgba(15, 23, 42, 0.12)";
  } else if (isSoftTactile) {
    cardShadow =
      mode === "light"
        ? "inset 0 1px 0 rgba(255, 255, 255, 0.92), 0 6px 14px -4px rgba(15, 23, 42, 0.09)"
        : "inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 8px 18px -4px rgba(0, 0, 0, 0.55)";
    buttonShadow =
      mode === "light"
        ? "inset 0 1px 0 rgba(255, 255, 255, 0.45), 0 2px 5px rgba(15, 23, 42, 0.16)"
        : "inset 0 1px 0 rgba(255, 255, 255, 0.2), 0 2px 6px rgba(0, 0, 0, 0.5)";
    inputInsetShadow =
      mode === "light"
        ? "inset 0 2px 4px rgba(15, 23, 42, 0.08)"
        : "inset 0 2px 5px rgba(0, 0, 0, 0.55)";
  } else if (isBento) {
    cardShadow =
      mode === "dark"
        ? "inset 0 1px 0 rgba(255, 255, 255, 0.05)"
        : "0 2px 8px -2px rgba(15, 23, 42, 0.06)";
  }

  const surfaceAlphaBg = isFrosted
    ? mode === "dark"
      ? "rgba(18, 25, 46, 0.58)"
      : "rgba(255, 255, 255, 0.64)"
    : palette.surface;

  const elevatedAlphaBg = isFrosted
    ? mode === "dark"
      ? "rgba(30, 41, 72, 0.66)"
      : "rgba(255, 255, 255, 0.82)"
    : palette.elevated;

  const fontDisplayCss =
    isRetro || isAmberHud
      ? "var(--font-mono)"
      : style.fonts.serif || isGiltFolio
        ? "var(--font-serif)"
        : "var(--font-sans)";

  const fontBodyCss = isRetro || isAmberHud ? "var(--font-mono)" : "var(--font-sans)";

  return {
    mode,
    palette,
    actionBg,
    actionFg,
    signalBg,
    signalFg,
    accentText,
    accentSoft,
    accentBorder,
    subtleBorder,
    isHairlineGrid,
    cardRadiusPx: baseRadius,
    ctrlRadiusPx,
    badgeRadiusPx,
    borderWidthPx,
    cardShadow,
    buttonShadow,
    inputInsetShadow,
    backdropFilter: isFrosted ? "blur(16px)" : "none",
    surfaceAlphaBg,
    elevatedAlphaBg,
    fontDisplayCss,
    fontBodyCss,
    letterSpacing: style.fonts.tracking,
    uppercaseLabels: isRetro || isAmberHud || isSwiss || isLuxuryHairline,
    hasAmbientOrbs: isFrosted,
    hasScanlines: isRetro || (isAmberHud && mode === "dark"),
    hasTopHeavyRule: isSwiss || isGiltFolio
  };
}
