import type { ResolvedStylePlaygroundPhysics } from "@/core/styles";

export function BentoModularThumbnail({
  physics: p,
  isZh
}: {
  readonly physics: ResolvedStylePlaygroundPhysics;
  readonly isZh: boolean;
}) {
  const { palette } = p;
  const isDark = p.mode === "dark";
  const outerR = p.cardRadiusPx > 0 ? Math.min(10, p.cardRadiusPx) : 0;
  const innerR = outerR > 0 ? Math.max(4, outerR - 4) : 0;

  return (
    <div
      className="grid h-full w-full grid-cols-12 grid-rows-2 gap-1.5 overflow-hidden p-2 select-none"
      style={{
        backgroundColor: palette.canvas,
        color: palette.ink,
        fontFamily: p.fontBodyCss
      }}
    >
      {/* 2x2 Left Hero Camera Tile */}
      <div
        className="col-span-7 row-span-2 flex flex-col justify-between overflow-hidden border p-1.5"
        style={{
          borderColor: palette.border,
          backgroundColor: palette.surface,
          borderRadius: `${outerR}px`,
          boxShadow: isDark ? "inset 0 1px 0 rgba(255,255,255,0.06)" : "none"
        }}
      >
        <div
          className="min-h-0 flex-1 overflow-hidden"
          style={{
            borderRadius: `${innerR}px`,
            backgroundColor: "#111318"
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/styles/bento-modular/hero-lumina-body.png"
            alt=""
            className="h-full w-full object-cover"
          />
        </div>
        <div className="mt-1 flex items-center justify-between px-0.5 text-[8px] font-bold">
          <span>LUMINA M1</span>
          <span className="font-mono text-[7.5px]" style={{ color: palette.muted }}>
            {isZh ? "旁轴机身" : "CNC BODY"}
          </span>
        </div>
      </div>

      {/* Top-Right Electric-Violet Focal Tile */}
      <div
        className="col-span-5 row-span-1 flex flex-col justify-between overflow-hidden p-2"
        style={{
          backgroundColor: p.signalBg,
          color: p.signalFg,
          borderRadius: `${outerR}px`
        }}
      >
        <span className="text-[7px] font-medium opacity-90">
          {isZh ? "全画幅感光" : "BSI SENSOR"}
        </span>
        <span className="font-mono text-[13px] leading-none font-bold tabular-nums">
          61.4 MP
        </span>
      </div>

      {/* Bottom-Right Split 1x1 Pair */}
      <div className="col-span-5 row-span-1 grid grid-cols-2 gap-1.5">
        <div
          className="flex flex-col justify-between overflow-hidden border p-1.5"
          style={{
            borderColor: palette.border,
            backgroundColor: palette.surface,
            borderRadius: `${outerR}px`
          }}
        >
          <span className="text-[6.5px]" style={{ color: palette.muted }}>
            {isZh ? "净重" : "MASS"}
          </span>
          <span className="font-mono text-[9.5px] leading-none font-bold tabular-nums">
            405g
          </span>
        </div>

        <div
          className="flex flex-col justify-between overflow-hidden border p-1.5"
          style={{
            borderColor: palette.border,
            backgroundColor: palette.surface,
            borderRadius: `${outerR}px`
          }}
        >
          <span className="text-[6.5px]" style={{ color: palette.muted }}>
            {isZh ? "宽容度" : "RANGE"}
          </span>
          <span className="font-mono text-[9.5px] leading-none font-bold tabular-nums">
            15.4EV
          </span>
        </div>
      </div>
    </div>
  );
}
