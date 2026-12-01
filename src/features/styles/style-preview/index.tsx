"use client";

import { useLocale } from "next-intl";
import { parseAsString, useQueryState } from "nuqs";
import type { RadiusStop, ThemeMode } from "@/core/tokens";
import { findUiStyleBySlug } from "@/registry/styles";
import { LiveStyleCanonicalStage } from "../specimens/canonical-stage";

const VALID_RADII: readonly RadiusStop[] = [0, 4, 8, 16];

export function StylePurePreview({ slug }: { readonly slug: string }) {
  const locale = useLocale();
  const isZh = locale === "zh";
  const item = findUiStyleBySlug(slug);

  const [modeRaw] = useQueryState("mode", parseAsString.withDefault(""));
  const [radiusRaw] = useQueryState("r", parseAsString.withDefault(""));

  if (!item) {
    return null;
  }

  const mode: ThemeMode =
    modeRaw === "dark" || modeRaw === "light" ? modeRaw : item.primaryTone;
  const parsedRadius = Number.parseInt(radiusRaw, 10) as RadiusStop;
  const radiusOverride = VALID_RADII.includes(parsedRadius) ? parsedRadius : undefined;

  return (
    <div className="min-h-screen w-full overflow-x-hidden">
      <LiveStyleCanonicalStage
        style={item}
        mode={mode}
        isZh={isZh}
        view="showcase"
        radiusOverride={radiusOverride}
        fullBleed
      />
    </div>
  );
}
