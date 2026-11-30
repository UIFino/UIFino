import type { ResolvedStylePlaygroundPhysics } from "@/core/styles";

export function FrostedGlassThumbnail({
  physics: p,
  isZh
}: {
  readonly physics: ResolvedStylePlaygroundPhysics;
  readonly isZh: boolean;
}) {
  const { palette } = p;
  const isDark = p.mode === "dark";
  const bgSrc = isDark
    ? "/styles/frosted-glass/bg-aurora-fjord-dark.png"
    : "/styles/frosted-glass/bg-glacier-prism-light.png";

  const glassStyle = {
    backgroundColor: isDark
      ? "rgba(11, 18, 34, 0.58)"
      : "rgba(255, 255, 255, 0.72)",
    backdropFilter: "blur(14px) saturate(165%)",
    WebkitBackdropFilter: "blur(14px) saturate(165%)",
    borderColor: isDark
      ? "rgba(255, 255, 255, 0.22)"
      : "rgba(255, 255, 255, 0.92)",
    boxShadow: isDark
      ? "inset 0 1px 0 rgba(255, 255, 255, 0.28), 0 10px 24px rgba(2, 6, 23, 0.55)"
      : "inset 0 1px 0 rgba(255, 255, 255, 0.98), 0 10px 24px rgba(15, 35, 75, 0.14)"
  };

  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden p-2.5 select-none"
      style={{
        backgroundColor: palette.canvas,
        color: palette.ink,
        fontFamily: p.fontBodyCss
      }}
    >
      {/* Real Atmospheric Aurora / Glacier Scene Behind Glass */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={bgSrc}
        alt=""
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />

      {/* Top Floating Spatial Capsule */}
      <div
        className="relative z-10 flex items-center justify-between border px-2.5 py-1"
        style={{
          ...glassStyle,
          borderRadius: p.cardRadiusPx > 0 ? "999px" : "0px"
        }}
      >
        <span
          className="text-[8.5px] font-semibold tracking-tight"
          style={{ fontFamily: p.fontDisplayCss }}
        >
          Borealis
        </span>
        <span
          className="font-mono text-[7.5px] font-medium tabular-nums"
          style={{ color: p.accentText }}
        >
          {isZh ? "69.6°N · 极光声场" : "69.6°N · 96kHz"}
        </span>
      </div>

      {/* Center Refracted Spatial Sanctuary Window */}
      <div
        className="relative z-10 mt-2 flex flex-col justify-between overflow-hidden border p-2.5"
        style={{
          ...glassStyle,
          borderRadius:
            p.cardRadiusPx > 0 ? `${Math.min(12, p.cardRadiusPx)}px` : "0px"
        }}
      >
        <div>
          <div
            className="text-[11px] leading-[1.15] font-semibold tracking-tight"
            style={{
              fontFamily: p.fontDisplayCss,
              letterSpacing: p.letterSpacing
            }}
          >
            {isZh ? "特罗姆瑟静水浮冰" : "Tromsø Mirror Fjord"}
          </div>
          <div
            className="mt-0.5 text-[7.5px]"
            style={{ color: palette.muted }}
          >
            {isZh ? "四阶全景声 · 1px 顶光玻璃舱" : "4th-Order Spatial Glass"}
          </div>
        </div>

        {/* Luminous Stem Progress Bar */}
        <div className="mt-2 flex items-center gap-2">
          <div
            className="h-1.5 flex-1 overflow-hidden rounded-full"
            style={{
              backgroundColor: isDark
                ? "rgba(255, 255, 255, 0.14)"
                : "rgba(15, 23, 42, 0.10)"
            }}
          >
            <div
              className="h-full w-[72%] rounded-full"
              style={{ backgroundColor: palette.accent }}
            />
          </div>
          <span className="font-mono text-[7.5px] tabular-nums">45:00</span>
        </div>
      </div>
    </div>
  );
}
