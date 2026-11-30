import type { PartnerInstitute, StationPoint } from "./data";

export function CrosshairMark({
  color,
  className
}: {
  readonly color: string;
  readonly className: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute z-20 flex h-3 w-3 items-center justify-center select-none ${className}`}
      style={{ color }}
    >
      <svg width="9" height="9" viewBox="0 0 9 9" fill="none">
        <path d="M4.5 0V9M0 4.5H9" stroke="currentColor" strokeWidth="1" />
      </svg>
    </span>
  );
}

export function HatchDividerBand({
  borderColor,
  hatchColor,
  crosshairColor,
  coordLeft,
  coordRight,
  mutedColor,
  surfaceColor
}: {
  readonly borderColor: string;
  readonly hatchColor: string;
  readonly crosshairColor: string;
  readonly coordLeft?: string;
  readonly coordRight?: string;
  readonly mutedColor?: string;
  readonly surfaceColor?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-3.5 w-full items-center justify-between border-y px-4"
      style={{
        borderColor,
        backgroundImage: `repeating-linear-gradient(-45deg, ${hatchColor} 0px, ${hatchColor} 1px, transparent 1px, transparent 7px)`
      }}
    >
      <CrosshairMark color={crosshairColor} className="-top-1.5 -left-1.5" />
      <CrosshairMark color={crosshairColor} className="-top-1.5 -right-1.5" />
      <CrosshairMark color={crosshairColor} className="-bottom-1.5 -left-1.5" />
      <CrosshairMark color={crosshairColor} className="-right-1.5 -bottom-1.5" />

      {coordLeft && mutedColor && surfaceColor ? (
        <span
          className="px-1.5 font-mono text-[8.5px] leading-none tracking-[0.12em]"
          style={{ color: mutedColor, backgroundColor: surfaceColor }}
        >
          {coordLeft}
        </span>
      ) : (
        <span />
      )}
      {coordRight && mutedColor && surfaceColor ? (
        <span
          className="px-1.5 font-mono text-[8.5px] leading-none tracking-[0.12em]"
          style={{ color: mutedColor, backgroundColor: surfaceColor }}
        >
          {coordRight}
        </span>
      ) : null}
    </div>
  );
}

export function PartnerEmblem({
  kind,
  color
}: {
  readonly kind: PartnerInstitute["emblem"];
  readonly color: string;
}) {
  switch (kind) {
    case "ring":
      return (
        <svg width="15" height="15" viewBox="0 0 16 16" fill="none" style={{ color }}>
          <circle cx="7" cy="8" r="5" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="10" cy="8" r="3.5" stroke="currentColor" strokeWidth="1" />
        </svg>
      );
    case "cross":
      return (
        <svg width="15" height="15" viewBox="0 0 16 16" fill="none" style={{ color }}>
          <rect x="2" y="2" width="12" height="12" stroke="currentColor" strokeWidth="1.1" />
          <path d="M8 4.5V11.5M4.5 8H11.5" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      );
    case "prism":
      return (
        <svg width="15" height="15" viewBox="0 0 16 16" fill="none" style={{ color }}>
          <polygon points="8,2 14,13 2,13" stroke="currentColor" strokeWidth="1.15" />
          <path d="M8 2V13" stroke="currentColor" strokeWidth="0.9" />
        </svg>
      );
    case "truss":
      return (
        <svg width="15" height="15" viewBox="0 0 16 16" fill="none" style={{ color }}>
          <path d="M1.5 12.5L6 4L10 11L14.5 3.5" stroke="currentColor" strokeWidth="1.2" />
          <path d="M1.5 12.5H14.5" stroke="currentColor" strokeWidth="1" />
        </svg>
      );
    case "axis":
      return (
        <svg width="15" height="15" viewBox="0 0 16 16" fill="none" style={{ color }}>
          <path d="M2.5 13.5L13.5 2.5M2.5 6.5H9.5V13.5" stroke="currentColor" strokeWidth="1.15" />
        </svg>
      );
    case "orbit":
      return (
        <svg width="15" height="15" viewBox="0 0 16 16" fill="none" style={{ color }}>
          <ellipse
            cx="8"
            cy="8"
            rx="6.2"
            ry="2.8"
            transform="rotate(-28 8 8)"
            stroke="currentColor"
            strokeWidth="1.15"
          />
          <circle cx="8" cy="8" r="1.5" fill="currentColor" />
        </svg>
      );
  }
}

export function InterferogramViewportSvg({
  modeView,
  phasePath,
  phaseArea,
  spectralPath,
  spectralArea,
  stations,
  activeStationIdx,
  liveDeltaUm,
  onSelectStation,
  isDark,
  inkColor,
  mutedColor,
  borderColor,
  signalColor,
  surfaceColor
}: {
  readonly modeView: "phase" | "spectral";
  readonly phasePath: string;
  readonly phaseArea: string;
  readonly spectralPath: string;
  readonly spectralArea: string;
  readonly stations: readonly StationPoint[];
  readonly activeStationIdx: number;
  readonly liveDeltaUm: number;
  readonly onSelectStation: (idx: number) => void;
  readonly isDark: boolean;
  readonly inkColor: string;
  readonly mutedColor: string;
  readonly borderColor: string;
  readonly signalColor: string;
  readonly surfaceColor: string;
}) {
  const activeSt = stations[activeStationIdx] ?? stations[0]!;
  const activeY = modeView === "phase" ? activeSt.yPhase : activeSt.ySpectral;
  const primaryPath = modeView === "phase" ? phasePath : spectralPath;
  const primaryArea = modeView === "phase" ? phaseArea : spectralArea;
  const secondaryPath = modeView === "phase" ? spectralPath : phasePath;
  const strokeMain = isDark ? signalColor : inkColor;
  const gridStroke = isDark ? "rgba(255,255,255,0.055)" : "rgba(9,9,11,0.06)";

  return (
    <svg
      viewBox="0 0 564 196"
      className="block h-auto w-full select-none"
      role="img"
      aria-label="Optical Interferogram Profile"
    >
      <defs>
        <linearGradient id="vernierWaveFill" x1="0" y1="0" x2="0" y2="1">
          <stop
            offset="0%"
            stopColor={isDark ? signalColor : inkColor}
            stopOpacity={isDark ? "0.18" : "0.09"}
          />
          <stop offset="100%" stopColor={isDark ? signalColor : inkColor} stopOpacity="0.0" />
        </linearGradient>
      </defs>

      {/* Subtle 1px Coordinate Sub-Grid */}
      {[36, 68, 100, 132, 164].map((y) => (
        <line key={y} x1="48" y1={y} x2="540" y2={y} stroke={gridStroke} strokeWidth="1" />
      ))}
      {stations.map((st) => (
        <line
          key={`grid-${st.id}`}
          x1={st.x}
          y1="26"
          x2={st.x}
          y2="164"
          stroke={gridStroke}
          strokeWidth="1"
        />
      ))}

      {/* ISO ±2.0μm Tolerance Corridor Dashed Bounds */}
      <line
        x1="48"
        y1="56"
        x2="540"
        y2="56"
        stroke={borderColor}
        strokeWidth="1"
        strokeDasharray="3 3"
      />
      <line
        x1="48"
        y1="142"
        x2="540"
        y2="142"
        stroke={borderColor}
        strokeWidth="1"
        strokeDasharray="3 3"
      />

      {/* 0.0 μm Optical Datum Reference Axis */}
      <line
        x1="48"
        y1="99"
        x2="540"
        y2="99"
        stroke={mutedColor}
        strokeOpacity="0.4"
        strokeWidth="1"
      />

      {/* Y-Axis Precision Scale Labels */}
      <text x="41" y="59" textAnchor="end" fill={mutedColor} fontSize="8.5" fontFamily="var(--font-mono)">
        +2.0μm
      </text>
      <text x="41" y="102" textAnchor="end" fill={mutedColor} fontSize="8.5" fontFamily="var(--font-mono)">
        0.0μm
      </text>
      <text x="41" y="145" textAnchor="end" fill={mutedColor} fontSize="8.5" fontFamily="var(--font-mono)">
        -2.0μm
      </text>

      {/* Secondary Harmonic Envelope */}
      <path
        d={secondaryPath}
        fill="none"
        stroke={mutedColor}
        strokeOpacity="0.35"
        strokeWidth="1"
        strokeDasharray="2 3"
      />

      {/* Primary Coherent Wavefront Area + Curve */}
      <path d={primaryArea} fill="url(#vernierWaveFill)" />
      <path d={primaryPath} fill="none" stroke={strokeMain} strokeWidth="1.6" />

      {/* Active Vernier Laser Caliper Vertical Cursor */}
      <line
        x1={activeSt.x}
        y1="23"
        x2={activeSt.x}
        y2="164"
        stroke={isDark ? signalColor : inkColor}
        strokeWidth="1"
      />
      {/* Top Cursor Readout Tag */}
      <g transform={`translate(${Math.min(454, Math.max(48, activeSt.x - 42))}, 6)`}>
        <rect
          x="0"
          y="0"
          width="84"
          height="16"
          fill={isDark ? signalColor : inkColor}
        />
        <text
          x="42"
          y="11"
          textAnchor="middle"
          fill={isDark ? "#09090B" : surfaceColor}
          fontSize="8.5"
          fontWeight="600"
          fontFamily="var(--font-mono)"
        >
          {activeSt.id} · {liveDeltaUm > 0 ? `+${liveDeltaUm.toFixed(2)}` : liveDeltaUm.toFixed(2)}μm
        </text>
      </g>

      {/* Clickable Station Nodes S01..S08 */}
      {stations.map((st, idx) => {
        const y = modeView === "phase" ? st.yPhase : st.ySpectral;
        const selected = idx === activeStationIdx;
        return (
          <g
            key={st.id}
            onClick={() => onSelectStation(idx)}
            className="cursor-pointer"
          >
            {/* Invisible Wide Hit Target */}
            <rect x={st.x - 18} y="24" width="36" height="162" fill="transparent" />

            {selected ? (
              <>
                <circle
                  cx={st.x}
                  cy={y}
                  r="8"
                  fill="none"
                  stroke={isDark ? signalColor : inkColor}
                  strokeWidth="1"
                  strokeOpacity="0.55"
                />
                <rect
                  x={st.x - 3}
                  y={y - 3}
                  width="6"
                  height="6"
                  fill={signalColor}
                  stroke={inkColor}
                  strokeWidth={isDark ? "0" : "1"}
                />
              </>
            ) : (
              <rect
                x={st.x - 2}
                y={y - 2}
                width="4"
                height="4"
                fill={surfaceColor}
                stroke={mutedColor}
                strokeWidth="1"
              />
            )}

            <text
              x={st.x}
              y="181"
              textAnchor="middle"
              fill={selected ? inkColor : mutedColor}
              fontSize="9"
              fontWeight={selected ? "700" : "400"}
              fontFamily="var(--font-mono)"
            >
              {st.id}
            </text>
          </g>
        );
      })}

      {/* Crosshair Reticle Horizontal Tick on Active Node */}
      <line
        x1={activeSt.x - 14}
        y1={activeY}
        x2={activeSt.x + 14}
        y2={activeY}
        stroke={isDark ? signalColor : inkColor}
        strokeWidth="0.9"
      />
    </svg>
  );
}

export function CadIsometricFigure({
  kind,
  isDark,
  inkColor,
  mutedColor,
  borderColor,
  signalColor
}: {
  readonly kind: "heterodyne" | "risley" | "geodetic";
  readonly isDark: boolean;
  readonly inkColor: string;
  readonly mutedColor: string;
  readonly borderColor: string;
  readonly signalColor: string;
}) {
  const laserColor = isDark ? signalColor : inkColor;

  if (kind === "heterodyne") {
    return (
      <svg viewBox="0 0 240 124" className="h-[116px] w-full" fill="none" aria-hidden="true">
        {/* Isometric Base Grid Plane */}
        <polygon
          points="120,22 196,58 120,96 44,58"
          stroke={borderColor}
          strokeWidth="1"
        />
        <polygon
          points="120,34 176,60 120,86 64,60"
          stroke={borderColor}
          strokeDasharray="2 2"
          strokeWidth="1"
        />
        {/* Isometric Beam-Splitter Cube */}
        <polygon points="120,32 152,48 120,64 88,48" stroke={inkColor} strokeWidth="1.1" />
        <polygon points="88,48 120,64 120,92 88,76" stroke={mutedColor} strokeWidth="1" />
        <polygon points="152,48 120,64 120,92 152,76" stroke={inkColor} strokeWidth="1" />
        {/* Internal 45° Dichroic Diagonal Plane */}
        <line
          x1="104"
          y1="40"
          x2="136"
          y2="84"
          stroke={laserColor}
          strokeWidth="1.2"
        />
        {/* Orthogonal Coherent Laser Rays */}
        <line x1="34" y1="62" x2="120" y2="62" stroke={laserColor} strokeWidth="1.4" />
        <line x1="120" y1="62" x2="120" y2="14" stroke={laserColor} strokeWidth="1.4" />
        <line
          x1="120"
          y1="62"
          x2="206"
          y2="62"
          stroke={mutedColor}
          strokeDasharray="3 2"
          strokeWidth="1"
        />
        {/* Focal Lock Node */}
        <rect x="117" y="59" width="6" height="6" fill={signalColor} stroke={inkColor} strokeWidth={isDark ? "0" : "1"} />
        <text x="18" y="114" fill={mutedColor} fontSize="8.5" fontFamily="var(--font-mono)">
          Δf = 40.0 MHz
        </text>
        <text x="168" y="114" fill={mutedColor} fontSize="8.5" fontFamily="var(--font-mono)">
          PBS · 90°
        </text>
      </svg>
    );
  }

  if (kind === "risley") {
    return (
      <svg viewBox="0 0 240 124" className="h-[116px] w-full" fill="none" aria-hidden="true">
        {/* Dual Wedge Elliptical Prisms */}
        <ellipse cx="88" cy="62" rx="22" ry="40" stroke={inkColor} strokeWidth="1.1" />
        <ellipse cx="94" cy="62" rx="22" ry="40" stroke={mutedColor} strokeWidth="0.9" />
        <ellipse cx="144" cy="62" rx="22" ry="40" stroke={inkColor} strokeWidth="1.1" />
        <ellipse cx="150" cy="62" rx="22" ry="40" stroke={mutedColor} strokeWidth="0.9" />
        {/* Optical Axis & Steered Ray Cone */}
        <line x1="22" y1="62" x2="88" y2="62" stroke={laserColor} strokeWidth="1.4" />
        <line x1="88" y1="62" x2="144" y2="54" stroke={laserColor} strokeWidth="1.3" />
        <line x1="144" y1="54" x2="214" y2="34" stroke={laserColor} strokeWidth="1.4" />
        <line
          x1="144"
          y1="54"
          x2="214"
          y2="86"
          stroke={mutedColor}
          strokeDasharray="2 3"
          strokeWidth="1"
        />
        <circle cx="214" cy="60" r="28" stroke={borderColor} strokeWidth="1" strokeDasharray="2 2" />
        <rect x="211" y="31" width="6" height="6" fill={signalColor} stroke={inkColor} strokeWidth={isDark ? "0" : "1"} />
        <text x="18" y="114" fill={mutedColor} fontSize="8.5" fontFamily="var(--font-mono)">
          θ1 · +18.4°
        </text>
        <text x="166" y="114" fill={mutedColor} fontSize="8.5" fontFamily="var(--font-mono)">
          FOV · 70°
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 240 124" className="h-[116px] w-full" fill="none" aria-hidden="true">
      {/* Geodetic Triangulated Truss Network */}
      <polygon
        points="42,88 94,28 156,36 202,84 124,96"
        stroke={borderColor}
        strokeWidth="1"
      />
      <line x1="42" y1="88" x2="156" y2="36" stroke={mutedColor} strokeDasharray="3 2" strokeWidth="1" />
      <line x1="94" y1="28" x2="124" y2="96" stroke={inkColor} strokeWidth="1.1" />
      <line x1="156" y1="36" x2="124" y2="96" stroke={laserColor} strokeWidth="1.4" />
      <line x1="42" y1="88" x2="202" y2="84" stroke={laserColor} strokeWidth="1.2" />
      {[
        [42, 88],
        [94, 28],
        [156, 36],
        [202, 84],
        [124, 96]
      ].map(([cx, cy], idx) => (
        <g key={idx}>
          <rect
            x={cx! - 3}
            y={cy! - 3}
            width="6"
            height="6"
            fill={idx === 2 ? signalColor : isDark ? "#0E1014" : "#FFFFFF"}
            stroke={inkColor}
            strokeWidth="1"
          />
        </g>
      ))}
      <text x="18" y="114" fill={mutedColor} fontSize="8.5" fontFamily="var(--font-mono)">
        LOOP CLOSURE
      </text>
      <text x="158" y="114" fill={mutedColor} fontSize="8.5" fontFamily="var(--font-mono)">
        σ ≤ 0.3μm
      </text>
    </svg>
  );
}
