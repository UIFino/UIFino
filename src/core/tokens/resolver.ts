import {
  DEFAULT_UIFINO_PALETTE,
  DENSITY_SCALE_MAP,
  RADIUS_SCALE_MAP,
  RADIUS_STOP_VALUES,
  SURFACE_ELEVATION_MAP
} from "./scales";
import type {
  DensityMode,
  RadiusStop,
  ResolvedWorkbenchTokens,
  ThemeMode,
  ThemePalette,
  WorkbenchTokenInput
} from "./types";

export function normalizeRadiusStop(raw?: number): RadiusStop {
  const num = Number(raw);
  if (RADIUS_STOP_VALUES.includes(num as RadiusStop)) {
    return num as RadiusStop;
  }
  return 8;
}

export function normalizeDensityMode(raw?: string): DensityMode {
  if (raw === "compact" || raw === "default" || raw === "spacious") {
    return raw;
  }
  return "default";
}

export function normalizeThemeMode(raw?: string): ThemeMode {
  return raw === "light" ? "light" : "dark";
}

export function resolveWorkbenchTokens(input: WorkbenchTokenInput = {}): ResolvedWorkbenchTokens {
  const radius = normalizeRadiusStop(input.radius);
  const density = normalizeDensityMode(input.density);
  const mode = normalizeThemeMode(input.mode);
  const skinId = input.skinId && input.skinId.trim() ? input.skinId : "default";

  const radiusTokens = RADIUS_SCALE_MAP[radius];
  const densityTokens = DENSITY_SCALE_MAP[density];

  let lightPalette: ThemePalette = DEFAULT_UIFINO_PALETTE.light;
  let darkPalette: ThemePalette = DEFAULT_UIFINO_PALETTE.dark;
  let fontDisplay = "var(--font-sans)";
  let skinName = "uifino Architectural";

  if (skinId !== "default" && input.brands?.length) {
    const matchedBrand = input.brands.find((brand) => brand.id === skinId);
    if (matchedBrand) {
      lightPalette = matchedBrand.light;
      darkPalette = matchedBrand.dark;
      fontDisplay = matchedBrand.fonts.serif ? "var(--font-serif)" : "var(--font-sans)";
      skinName = matchedBrand.name;
    }
  }

  const palette = mode === "light" ? lightPalette : darkPalette;
  const elevation = SURFACE_ELEVATION_MAP[mode];

  return {
    radius,
    density,
    mode,
    skinId,
    skinName,
    fontDisplay,
    lightPalette,
    darkPalette,
    ...radiusTokens,
    ...densityTokens,
    ...palette,
    ...elevation
  };
}
