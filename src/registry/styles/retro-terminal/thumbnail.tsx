import type { ResolvedStylePlaygroundPhysics } from "@/core/styles";

export function RetroTerminalThumbnail({
  physics: p,
  isZh
}: {
  readonly physics: ResolvedStylePlaygroundPhysics;
  readonly isZh: boolean;
}) {
  const { palette } = p;
  const isDark = p.mode === "dark";

  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden p-2.5 select-none"
      style={{
        backgroundColor: palette.canvas,
        color: palette.ink,
        fontFamily:
          'var(--font-geist-mono), "SFMono-Regular", Consolas, "PingFang SC", "Microsoft YaHei", monospace'
      }}
    >
      {/* Subtle CRT Scanline Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: isDark
            ? "repeating-linear-gradient(0deg, transparent 0px, transparent 2px, rgba(34,197,94,0.035) 2px, rgba(34,197,94,0.035) 4px)"
            : "repeating-linear-gradient(0deg, transparent 0px, transparent 2px, rgba(21,128,61,0.03) 2px, rgba(21,128,61,0.03) 4px)"
        }}
      />

      {/* Top Monospace Terminal Status Line */}
      <div
        className="relative z-10 flex items-center justify-between border-b pb-1 text-[8px] font-bold"
        style={{ borderColor: palette.border }}
      >
        <div className="flex items-center gap-1.5">
          <span
            className="inline-block h-2 w-1.5"
            style={{ backgroundColor: palette.accent }}
          />
          <span>QHT-ARRAY</span>
        </div>
        <span style={{ color: p.accentText }}>
          {isZh ? "[锁定 1420MHz]" : "[LOCK 1420MHz]"}
        </span>
      </div>

      {/* Split Console + CRT Scope Frame */}
      <div
        className="relative z-10 mt-1.5 grid min-h-0 flex-1 grid-cols-12 overflow-hidden border"
        style={{
          borderColor: palette.border,
          backgroundColor: palette.surface,
          borderRadius: p.cardRadiusPx > 0 ? `${Math.min(8, p.cardRadiusPx)}px` : "0px"
        }}
      >
        <div
          className="col-span-6 flex flex-col justify-between border-r p-2"
          style={{ borderColor: palette.border }}
        >
          <div>
            <div className="text-[7.5px]" style={{ color: p.accentText }}>
              PSR B1937+21
            </div>
            <div className="mt-0.5 text-[10.5px] leading-[1.18] font-bold">
              {isZh ? (
                <>
                  毫秒脉冲星
                  <br />
                  相干测时台
                </>
              ) : (
                <>
                  Pulsar TOA
                  <br />
                  CRT Console
                </>
              )}
            </div>
          </div>

          <div className="text-[7.5px] tabular-nums" style={{ color: palette.muted }}>
            {isZh ? "> 信噪比 +31.8dB" : "> SNR +31.8dB"}
          </div>
        </div>

        <div className="col-span-6 overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/styles/retro-terminal/crt-phosphor-scope.png"
            alt=""
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}
