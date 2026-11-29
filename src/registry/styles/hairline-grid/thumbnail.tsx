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
  const crosshairColor = isDark ? "#525663" : "#A1A1AA";

  return (
    <div
      className="relative flex h-full w-full flex-col justify-between p-3.5"
      style={{ backgroundColor: palette.canvas, color: palette.ink }}
    >
      {/* Collapsed Outer 1px Blueprint Frame */}
      <div
        className="relative flex flex-1 flex-col justify-between border"
        style={{ borderColor: palette.border, backgroundColor: palette.surface }}
      >
        {/* Corner Architectural Crosshairs */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-1.5 -left-1 font-mono text-[9px] leading-none"
          style={{ color: crosshairColor }}
        >
          +
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-1 -bottom-1.5 font-mono text-[9px] leading-none"
          style={{ color: crosshairColor }}
        >
          +
        </span>

        {/* Top Bar */}
        <div
          className="flex items-center justify-between border-b px-2.5 py-1.5 font-mono text-[8.5px]"
          style={{ borderColor: palette.border }}
        >
          <span className="font-semibold tracking-[0.12em]">KESTREL</span>
          <span
            className="px-1.5 py-0.5 text-[7.5px] font-bold"
            style={{
              backgroundColor: p.signalBg,
              color: p.signalFg,
              border: `1px solid ${p.accentBorder}`
            }}
          >
            0PX GRID
          </span>
        </div>

        {/* Hero Headline Slice */}
        <div className="px-2.5 py-2">
          <div
            className="text-[13.5px] leading-[1.15] font-semibold tracking-[-0.03em]"
            style={{ fontFamily: p.fontDisplayCss }}
          >
            {isZh ? "1px 建筑细线网格" : "Architectural 1px Grid"}
          </div>
          <div className="mt-1 font-mono text-[8.5px]" style={{ color: palette.muted }}>
            {isZh ? "零投影 · 共享边线 · 38 节点" : "Zero shadow · Shared seams"}
          </div>
        </div>

        {/* Bottom 3-Col Seamless Metric Strip */}
        <div
          className="grid grid-cols-3 gap-px border-t font-mono"
          style={{ borderColor: palette.border, backgroundColor: palette.border }}
        >
          {[
            ["P99", "3.8ms"],
            ["SLA", "99.99%"],
            ["POP", "38"]
          ].map(([k, v], i) => (
            <div
              key={k}
              className="grid gap-0.5 px-2 py-1.5"
              style={{ backgroundColor: palette.canvas }}
            >
              <span className="text-[7px]" style={{ color: palette.muted }}>
                {k}
              </span>
              <span
                className="text-[10px] font-semibold tabular-nums"
                style={{ color: i === 0 && isDark ? p.signalBg : palette.ink }}
              >
                {v}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
