import type { ResolvedStylePlaygroundPhysics } from "@/core/styles";

export function HairlineGridThumbnail({
  physics: p,
  isZh
}: {
  readonly physics: ResolvedStylePlaygroundPhysics;
  readonly isZh: boolean;
}) {
  const { palette } = p;
  const isDark = p.mode === "dark";
  const hatchColor = isDark ? "rgba(255, 255, 255, 0.075)" : "rgba(9, 9, 11, 0.065)";
  const crosshairColor = isDark ? "#5A6070" : "#9CA3AF";
  const heroImgSrc = isDark
    ? "/styles/hairline-grid/hero-optic-dark.png"
    : "/styles/hairline-grid/hero-optic-light.png";

  return (
    <div
      className="relative flex h-full w-full items-stretch px-2.5 py-2"
      style={{ backgroundColor: palette.canvas, color: palette.ink }}
    >
      {/* Left 45° Blueprint Gutter */}
      <div
        aria-hidden="true"
        className="w-2 shrink-0 border-y border-l"
        style={{
          borderColor: palette.border,
          backgroundImage: `repeating-linear-gradient(-45deg, ${hatchColor} 0px, ${hatchColor} 1px, transparent 1px, transparent 5px)`
        }}
      />

      {/* Main Collapsed 1px Blueprint Frame */}
      <div
        className="relative flex min-w-0 flex-1 flex-col justify-between border"
        style={{
          borderColor: palette.border,
          backgroundColor: palette.surface,
          borderRadius: p.cardRadiusPx > 0 ? `${Math.min(6, p.cardRadiusPx)}px` : "0px"
        }}
      >
        {/* Corner Registration Crosshairs */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-1.5 -left-1 z-20 font-mono text-[9px] leading-none"
          style={{ color: crosshairColor }}
        >
          +
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-1.5 -right-1 z-20 font-mono text-[9px] leading-none"
          style={{ color: crosshairColor }}
        >
          +
        </span>

        {/* Coordinate Header Bar */}
        <div
          className="flex items-center justify-between border-b px-2.5 py-1 font-mono text-[8px]"
          style={{ borderColor: palette.border }}
        >
          <span className="flex items-center gap-1.5 font-semibold tracking-[0.14em]">
            <span
              className="inline-block h-1.5 w-1.5"
              style={{
                backgroundColor: p.signalBg,
                border: `1px solid ${p.accentBorder}`
              }}
            />
            VERNIER M4
          </span>
          <span
            className="px-1 py-0.5 text-[7px] font-bold tracking-[0.06em]"
            style={{
              backgroundColor: p.signalBg,
              color: p.signalFg,
              borderRadius: `${p.badgeRadiusPx}px`
            }}
          >
            1PX
          </span>
        </div>

        {/* Center Asymmetric Split: Typography + Optical Hardware Jewel */}
        <div
          className="grid flex-1 grid-cols-[1.15fr_0.85fr] gap-px overflow-hidden"
          style={{ backgroundColor: palette.border }}
        >
          <div
            className="flex flex-col justify-between p-2.5"
            style={{ backgroundColor: palette.surface }}
          >
            <div
              className="text-[12.5px] leading-[1.18] font-medium tracking-[-0.03em]"
              style={{ fontFamily: p.fontDisplayCss }}
            >
              {isZh ? "亚微米光尺" : "Sub-Micron"}
              <span className="mt-0.5 block" style={{ color: palette.muted }}>
                {isZh ? "建筑细线秩序" : "Blueprint Grid"}
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <span
                className="inline-flex items-center px-1.5 py-0.5 text-[7.5px] font-semibold"
                style={{
                  backgroundColor: p.actionBg,
                  color: p.actionFg,
                  borderRadius: `${p.ctrlRadiusPx}px`
                }}
              >
                {isZh ? "实测规格 →" : "Specs →"}
              </span>
            </div>
          </div>

          <div
            className="relative flex items-center justify-center overflow-hidden"
            style={{ backgroundColor: isDark ? palette.canvas : "#FFFFFF" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={heroImgSrc}
              alt=""
              className="h-full w-full scale-110 object-contain"
              style={
                isDark
                  ? { mixBlendMode: "lighten" }
                  : { mixBlendMode: "multiply", filter: "brightness(1.03) contrast(1.03)" }
              }
            />
            <svg
              aria-hidden="true"
              viewBox="0 0 60 60"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
            >
              <circle
                cx="30"
                cy="30"
                r="21"
                fill="none"
                stroke={isDark ? "#F4F5F7" : "#09090B"}
                strokeWidth="0.6"
                strokeDasharray="2 2"
              />
              <path
                d="M30 4V11M30 49V56M4 30H11M49 30H56"
                stroke={isDark ? "#D4FF33" : "#09090B"}
                strokeWidth="0.75"
              />
            </svg>
          </div>
        </div>

        {/* Bottom 3-Col Collapsed Metric Seam */}
        <div
          className="grid grid-cols-3 gap-px border-t font-mono"
          style={{ borderColor: palette.border, backgroundColor: palette.border }}
        >
          {[
            ["TOL", "±0.4μm"],
            ["WAVE", "1550nm"],
            ["SEAM", "1px/0px"]
          ].map(([k, v], idx) => (
            <div
              key={k}
              className="flex items-baseline justify-between px-2 py-1"
              style={{ backgroundColor: palette.canvas }}
            >
              <span className="text-[6.5px]" style={{ color: palette.muted }}>
                {k}
              </span>
              <span
                className="text-[8.5px] font-semibold tabular-nums"
                style={{ color: idx === 0 && isDark ? p.signalBg : palette.ink }}
              >
                {v}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Right 45° Blueprint Gutter */}
      <div
        aria-hidden="true"
        className="w-2 shrink-0 border-y border-r"
        style={{
          borderColor: palette.border,
          backgroundImage: `repeating-linear-gradient(-45deg, ${hatchColor} 0px, ${hatchColor} 1px, transparent 1px, transparent 5px)`
        }}
      />
    </div>
  );
}
