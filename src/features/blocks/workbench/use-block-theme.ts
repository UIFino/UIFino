"use client";

import { parseAsString, useQueryState } from "nuqs";
import {
  type DensityMode,
  type RadiusStop,
  RADIUS_STOP_VALUES,
  type ThemeMode
} from "@/core/tokens";
import type { BlockMeta } from "@/registry/blocks";
import { useWorkbenchPresetStore } from "@/stores/workbench-preset.store";

export interface BlockThemeState {
  readonly skin: string;
  readonly mode: ThemeMode;
  readonly radius: RadiusStop;
  readonly density: DensityMode;
  readonly setSkin: (skin: string) => void;
  readonly setMode: (mode: ThemeMode) => void;
  readonly setRadius: (radius: RadiusStop) => void;
  readonly setDensity: (density: DensityMode) => void;
  readonly reset: () => void;
}

function asRadius(raw: string): RadiusStop | undefined {
  const n = Number(raw);
  return raw.trim() && RADIUS_STOP_VALUES.includes(n as RadiusStop) ? (n as RadiusStop) : undefined;
}

function asDensity(raw: string): DensityMode | undefined {
  return raw === "compact" || raw === "default" || raw === "spacious" ? raw : undefined;
}

function asMode(raw: string): ThemeMode | undefined {
  return raw === "light" || raw === "dark" ? raw : undefined;
}

/**
 * Theme for the preview. Precedence: shared link (URL) > the block's own default > the visitor's
 * saved preference. Opening a shared link never overwrites the saved preference; only the
 * visitor's own changes are saved.
 */
export function useBlockTheme(meta: BlockMeta): BlockThemeState {
  const store = useWorkbenchPresetStore();
  const [skinQ, setSkinQ] = useQueryState("skin", parseAsString.withDefault(""));
  const [modeQ, setModeQ] = useQueryState("mode", parseAsString.withDefault(""));
  const [radiusQ, setRadiusQ] = useQueryState("radius", parseAsString.withDefault(""));
  const [densityQ, setDensityQ] = useQueryState("density", parseAsString.withDefault(""));

  return {
    skin: skinQ.trim() || meta.defaultSkin || store.skin,
    mode: asMode(modeQ) ?? meta.defaultMode ?? store.stageMode,
    radius: asRadius(radiusQ) ?? store.radius,
    density: asDensity(densityQ) ?? store.density,
    setSkin: (skin) => {
      store.setSkin(skin);
      void setSkinQ(skin);
    },
    setMode: (mode) => {
      store.setStageMode(mode);
      void setModeQ(mode);
    },
    setRadius: (radius) => {
      store.setRadius(radius);
      void setRadiusQ(String(radius));
    },
    setDensity: (density) => {
      store.setDensity(density);
      void setDensityQ(density);
    },
    reset: () => {
      store.resetPreset();
      void setSkinQ("");
      void setModeQ("");
      void setRadiusQ("");
      void setDensityQ("");
    }
  };
}
