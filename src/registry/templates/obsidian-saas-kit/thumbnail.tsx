import type { ThemeMode } from "@/core/tokens";

export function ObsidianSaasThumbnail({ mode }: { readonly mode: ThemeMode }) {
  const isLight = mode === "light";
  const canvas = isLight ? "#FAF9F6" : "#08090A";
  const surface = isLight ? "#FFFFFF" : "#121316";
  const elevated = isLight ? "#F2EFE9" : "#1A1B20";
  const border = isLight ? "#E2DFD7" : "#23252A";
  const ink = isLight ? "#141413" : "#F4F5F8";
  const muted = isLight ? "#5C5B55" : "#8A8F98";
  const accent = isLight ? "#4C58C4" : "#5E6AD2";

  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden p-3"
      style={{ backgroundColor: canvas, color: ink }}
    >
      {/* Top Bar */}
      <div
        className="flex items-center justify-between border-b pb-2"
        style={{ borderColor: border }}
      >
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 border" style={{ borderColor: accent }} />
          <span className="text-[10px] font-semibold tracking-tight">Obsidian</span>
        </div>
        <div className="flex items-center gap-1.5 font-mono text-[8.5px]" style={{ color: muted }}>
          <span>/</span>
          <span>/pricing</span>
          <span>/docs</span>
        </div>
        <span
          className="px-1.5 py-0.5 font-mono text-[8px] font-medium text-white"
          style={{ backgroundColor: accent }}
        >
          Deploy
        </span>
      </div>

      {/* Main Inspector Grid */}
      <div className="grid gap-1.5 py-1.5">
        <div className="h-2 w-24" style={{ backgroundColor: ink, opacity: 0.9 }} />
        <div className="h-1.5 w-36" style={{ backgroundColor: muted, opacity: 0.45 }} />
      </div>

      {/* Bottom 4-Col Telemetry & Bento */}
      <div
        className="grid grid-cols-3 border"
        style={{ backgroundColor: surface, borderColor: border }}
      >
        {[
          { label: "P99", val: "12.4ms", hi: true },
          { label: "SLA", val: "99.99%", hi: false },
          { label: "OPS", val: "1.8M", hi: false }
        ].map((cell, idx) => (
          <div
            key={cell.label}
            className="grid gap-0.5 px-2 py-2"
            style={{
              backgroundColor: cell.hi ? elevated : surface,
              borderRight: idx < 2 ? `1px solid ${border}` : undefined
            }}
          >
            <span className="font-mono text-[8px]" style={{ color: muted }}>
              {cell.label}
            </span>
            <span
              className="font-mono text-[10px] font-semibold tabular-nums"
              style={{ color: cell.hi ? accent : ink }}
            >
              {cell.val}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
