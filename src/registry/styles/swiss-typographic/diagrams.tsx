import type { ResolvedStylePlaygroundPhysics } from "@/core/styles";

export function SwissRailwayClockDiagram({
  physics: p,
  secondStep,
  isZh
}: {
  readonly physics: ResolvedStylePlaygroundPhysics;
  readonly secondStep: number;
  readonly isZh: boolean;
}) {
  const { palette } = p;
  const isDark = p.mode === "dark";
  // Step through 56s -> 57s -> 58.5s (hold) -> 00s (minute jump)
  const secondsLookup = [58.5, 0, 14, 32, 47] as const;
  const currentSec = secondsLookup[secondStep % secondsLookup.length] ?? 58.5;
  const secAngle = (currentSec / 60) * 360;
  const minAngle = currentSec === 0 ? 60 : 54;
  const hourAngle = 305;

  const dialFace = isDark ? "#F2EFE6" : "#FFFFFF";
  const dialInk = "#111111";
  const bezelRing = isDark ? "#3A3832" : "#D6D2C6";

  return (
    <div
      className="relative flex h-full min-h-[250px] w-full flex-col items-center justify-center p-5 select-none"
      style={{ backgroundColor: isDark ? "#151412" : "#EAE7DD" }}
    >
      <svg
        viewBox="0 0 220 220"
        className="h-44 w-44 shrink-0"
        role="img"
        aria-label={
          isZh
            ? "瑞士联邦铁路母钟跳秒表盘示意"
            : "Swiss Federal Railway master pulse clock dial"
        }
      >
        {/* Spun Aluminum Outer Bezel */}
        <circle cx="110" cy="110" r="102" fill={bezelRing} stroke={dialInk} strokeWidth="2" />
        <circle cx="110" cy="110" r="95" fill={dialFace} stroke={dialInk} strokeWidth="1.5" />

        {/* 60 Orthogonal Baton Marks */}
        {Array.from({ length: 60 }).map((_, idx) => {
          const isHour = idx % 5 === 0;
          const deg = idx * 6;
          return (
            <rect
              key={idx}
              x={isHour ? 107.6 : 109}
              y={isHour ? 21 : 21}
              width={isHour ? 4.8 : 2}
              height={isHour ? 18 : 7}
              fill={dialInk}
              transform={`rotate(${deg} 110 110)`}
            />
          );
        })}

        {/* Tapered Hour Hand */}
        <g transform={`rotate(${hourAngle} 110 110)`}>
          <polygon points="106.2,126 107.6,52 112.4,52 113.8,126" fill={dialInk} />
        </g>

        {/* Tapered Minute Hand */}
        <g transform={`rotate(${minAngle} 110 110)`}>
          <polygon points="107,130 108.2,30 111.8,30 113,130" fill={dialInk} />
        </g>

        {/* Iconic Vermilion Paddle Second Hand */}
        <g transform={`rotate(${secAngle} 110 110)`}>
          <line
            x1="110"
            y1="136"
            x2="110"
            y2="46"
            stroke={palette.accent}
            strokeWidth="2.4"
          />
          <circle cx="110" cy="46" r="7.5" fill={palette.accent} />
          <circle cx="110" cy="110" r="4.2" fill={palette.accent} />
          <circle cx="110" cy="110" r="1.6" fill={dialFace} />
        </g>
      </svg>

      <div
        className="mt-3 flex items-center gap-2 font-mono text-[11px] tracking-tight"
        style={{ color: palette.muted }}
      >
        <span
          className="inline-block h-2 w-2 shrink-0"
          style={{ backgroundColor: palette.accent }}
        />
        <span>
          {currentSec === 58.5
            ? isZh
              ? "58.5s · 停顿等待母钟脉冲"
              : "58.5s · Holding for master pulse"
            : currentSec === 0
              ? isZh
                ? "00.0s · 分针跳进同步完成"
                : "00.0s · Minute impulse released"
              : isZh
                ? `${currentSec.toFixed(1)}s · 恒速扫秒运行`
                : `${currentSec.toFixed(1)}s · Continuous sweep`}
        </span>
      </div>
    </div>
  );
}

export function MonographCoverSpread({
  physics: p,
  edition
}: {
  readonly physics: ResolvedStylePlaygroundPhysics;
  readonly edition: "de-en" | "zh-en";
}) {
  const { palette } = p;
  const isDark = p.mode === "dark";
  const paperBg = isDark ? "#201F1C" : "#F8F6F0";

  return (
    <div
      className="relative flex flex-col justify-between border p-4 select-none"
      style={{
        backgroundColor: paperBg,
        borderColor: palette.border,
        minHeight: "188px"
      }}
    >
      {/* Swiss Book Spine & Top Heavy Bar */}
      <div
        className="flex items-center justify-between border-t-2 pt-2 font-mono text-[10px] tracking-wider uppercase"
        style={{ borderColor: palette.ink, color: palette.muted }}
      >
        <span>WERKHAUS VERLAG BASEL</span>
        <span>{edition === "de-en" ? "DE / EN" : "ZH / EN"}</span>
      </div>

      {/* Asymmetric Constructive Book Cover Grid */}
      <div className="my-4 grid grid-cols-12 items-end gap-3">
        <div className="col-span-7">
          <div
            className="text-lg leading-[1.06] font-bold tracking-tight"
            style={{ color: palette.ink, fontFamily: p.fontDisplayCss }}
          >
            {edition === "de-en" ? (
              <>
                Form und Mass
                <br />
                1926—2026
              </>
            ) : (
              <>
                形式与尺度
                <br />
                1926—2026
              </>
            )}
          </div>
          <div className="mt-1.5 font-mono text-[10px]" style={{ color: palette.muted }}>
            {edition === "de-en"
              ? "Hundert Jahre Schweizer Konstruktion"
              : "瑞士现代构造与工业设计百年图录"}
          </div>
        </div>

        {/* Geometric Constructive Vermilion Proportion Block */}
        <div className="col-span-5 flex flex-col items-end gap-1">
          <div className="grid w-full grid-cols-3 gap-1">
            <div className="h-7" style={{ backgroundColor: palette.ink }} />
            <div className="col-span-2 h-7" style={{ backgroundColor: palette.accent }} />
          </div>
          <div className="grid w-full grid-cols-3 gap-1">
            <div
              className="col-span-2 h-4 border"
              style={{ borderColor: palette.ink }}
            />
            <div className="h-4" style={{ backgroundColor: palette.ink }} />
          </div>
        </div>
      </div>

      <div
        className="flex items-center justify-between border-t pt-2 font-mono text-[10px]"
        style={{ borderColor: palette.border, color: palette.muted }}
      >
        <span>416 PP · 240 × 300 MM</span>
        <span>ISBN 978-3-907234-18-1</span>
      </div>
    </div>
  );
}
