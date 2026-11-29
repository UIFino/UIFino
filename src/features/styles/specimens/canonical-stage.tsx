"use client";

import { resolveStylePlaygroundPhysics, type UiStyleSpec } from "@/core/styles";
import type { RadiusStop, ThemeMode } from "@/core/tokens";
import { cn } from "@/lib/cn";
import { StyleSpecimenSheet } from "./specimen-sheet";

export type StyleStageView = "showcase" | "specimen";

export interface LiveStyleCanonicalStageProps {
  readonly style: UiStyleSpec;
  readonly mode: ThemeMode;
  readonly isZh: boolean;
  readonly view?: StyleStageView;
  readonly radiusOverride?: RadiusStop;
  readonly fullBleed?: boolean;
}

export function LiveStyleCanonicalStage({
  style,
  mode,
  isZh,
  view = "showcase",
  radiusOverride,
  fullBleed = true
}: LiveStyleCanonicalStageProps) {
  const p = resolveStylePlaygroundPhysics(style, mode, radiusOverride);
  const { palette } = p;
  const CustomShowcase = view === "showcase" ? style.Showcase : undefined;

  return (
    <div
      className={cn(
        "@container relative flex min-h-full flex-1 flex-col transition-colors duration-200",
        fullBleed ? "" : "border-hairline border"
      )}
      style={{
        backgroundColor: palette.canvas,
        color: palette.ink,
        fontFamily: p.fontBodyCss
      }}
    >
      {CustomShowcase ? (
        <CustomShowcase physics={p} isZh={isZh} />
      ) : (
        <StyleSpecimenSheet style={style} physics={p} isZh={isZh} />
      )}
    </div>
  );
}
