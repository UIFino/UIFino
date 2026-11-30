import type { ResolvedStylePlaygroundPhysics } from "@/core/styles";
import type { PulsarTarget } from "./data";

export function PulsarPhosphorScope({
  physics: p,
  target,
  scanlinesOn,
  isZh
}: {
  readonly physics: ResolvedStylePlaygroundPhysics;
  readonly target: PulsarTarget;
  readonly scanlinesOn: boolean;
  readonly isZh: boolean;
}) {
  const { palette } = p;
  const isDark = p.mode === "dark";
  const gridStroke = isDark ? "rgba(34, 197, 94, 0.16)" : "rgba(21, 128, 61, 0.18)";
  const subStroke = isDark ? "rgba(34, 197, 94, 0.08)" : "rgba(21, 128, 61, 0.09)";

  return (
    <div
      className="relative overflow-hidden border p-4 select-none"
      style={{
        borderColor: palette.border,
        backgroundColor: isDark ? "#040905" : "#F3F8F4",
        borderRadius: `${p.cardRadiusPx}px`
      }}
    >
      {/* Optional <3.5% CRT Raster Overlay */}
      {scanlinesOn && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: isDark
              ? "repeating-linear-gradient(0deg, transparent 0px, transparent 2px, rgba(34,197,94,0.035) 2px, rgba(34,197,94,0.035) 4px)"
              : "repeating-linear-gradient(0deg, transparent 0px, transparent 2px, rgba(21,128,61,0.03) 2px, rgba(21,128,61,0.03) 4px)"
          }}
        />
      )}

      {/* Top Scope Status Strip */}
      <div
        className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b pb-2 text-[11px]"
        style={{ borderColor: palette.border }}
      >
        <div className="flex items-center gap-2 font-bold">
          <span style={{ color: p.accentText }}>{target.statusTag}</span>
          <span>{target.psrName}</span>
        </div>
        <span style={{ color: palette.muted }}>
          {isZh ? `折叠周期 ${target.periodMs}` : `FOLD ${target.periodMs}`}
        </span>
      </div>

      {/* Etched Graticule & Folded Pulsar Waveform SVG */}
      <div className="relative z-10 mt-3">
        <svg
          viewBox="0 0 320 108"
          className="h-32 w-full"
          role="img"
          aria-label={
            isZh
              ? `${target.psrName} 相干消色散脉冲轮廓波形`
              : `${target.psrName} dedispersed pulse profile trace`
          }
        >
          {/* Major & Minor Oscilloscope Graticule Lines */}
          {[20, 44, 68, 92].map((y) => (
            <line
              key={y}
              x1="0"
              y1={y}
              x2="320"
              y2={y}
              stroke={y === 92 ? gridStroke : subStroke}
              strokeWidth="1"
            />
          ))}
          {[40, 80, 120, 160, 200, 240, 280].map((x) => (
            <line
              key={x}
              x1={x}
              y1="6"
              x2={x}
              y2="102"
              stroke={x === 160 ? gridStroke : subStroke}
              strokeWidth="1"
            />
          ))}

          {/* Phosphor Pulse Trace (<path> for razor-clean vector curve) */}
          <path
            d={target.svgPath}
            fill="none"
            stroke={palette.accent}
            strokeWidth="2"
            strokeLinejoin="miter"
          />
        </svg>
      </div>

      {/* Bottom Graticule Phase Readout */}
      <div
        className="relative z-10 mt-2 flex flex-wrap items-center justify-between gap-2 border-t pt-2 text-[11px] tabular-nums"
        style={{ borderColor: palette.border, color: palette.muted }}
      >
        <span>PHASE 0.00 ──────── 0.50 ──────── 1.00</span>
        <span className="font-bold" style={{ color: p.accentText }}>
          SNR {target.snrDb}
        </span>
      </div>
    </div>
  );
}
