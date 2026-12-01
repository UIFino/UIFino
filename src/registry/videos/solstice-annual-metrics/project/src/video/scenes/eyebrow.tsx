import { SolsticeMark } from "../brand-mark";
import { readSlot, type VideoAspect } from "../config";
import { Easing, interpolate, spring } from "../motion";

export interface SceneCommonProps {
  readonly localFrame: number;
  readonly durationInFrames: number;
  readonly fps: number;
  readonly width: number;
  readonly height: number;
  readonly aspect: VideoAspect;
  readonly isZh: boolean;
  readonly slots: Readonly<Record<string, string>>;
}

export function EyebrowScene({
  localFrame,
  durationInFrames,
  fps,
  width,
  height,
  aspect,
  isZh,
  slots
}: SceneCommonProps) {
  const isVertical = aspect === "9:16";
  const isSquare = aspect === "1:1";
  const padX = Math.round(width * 0.07);
  const padY = Math.round(height * 0.07);

  const brandName = readSlot(slots, "brandName", isZh);
  const reportBadge = readSlot(slots, "reportBadge", isZh);

  const enterP = spring({ frame: localFrame, fps, config: { damping: 20, stiffness: 175 } });
  const titleP = spring({
    frame: localFrame,
    fps,
    delay: 12,
    config: { damping: 20, stiffness: 175 }
  });
  const ruleW = interpolate(localFrame, [16, 56], [0, 1], { easing: Easing.easeOutQuart });
  const fadeOut = interpolate(
    localFrame,
    [durationInFrames - 18, durationInFrames - 2],
    [1, 0],
    { easing: Easing.easeOutCubic }
  );

  const anchors = isZh
    ? [
        { k: "联网微电网", v: "164 座园区" },
        { k: "并网储能容量", v: "420 MWh" },
        { k: "峰谷调峰可用率", v: "99.4%" }
      ]
    : [
        { k: "MICROGRIDS", v: "164 Sites" },
        { k: "STORAGE POOL", v: "420 MWh" },
        { k: "PEAK DISPATCH", v: "99.4% Ready" }
      ];

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        padding: `${padY}px ${padX}px`,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        opacity: (0.42 + 0.58 * enterP) * fadeOut,
        boxSizing: "border-box"
      }}
    >
      {/* Top editorial masthead */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          paddingBottom: 18,
          borderBottom: "1px solid var(--vid-border)"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <SolsticeMark size={isVertical ? 38 : 34} />
          <span
            style={{
              fontFamily: "var(--vid-font-display)",
              fontSize: isVertical ? 26 : 22,
              fontWeight: 700,
              color: "var(--vid-ink)"
            }}
          >
            {brandName}
          </span>
        </div>

        <span
          style={{
            padding: "6px 14px",
            borderRadius: "var(--vid-radius)",
            border: "1px solid var(--vid-border)",
            backgroundColor: "var(--vid-surface)",
            fontFamily: "var(--vid-font-mono)",
            fontSize: isVertical ? 16 : 13,
            fontWeight: 700,
            color: "var(--vid-accent-text)"
          }}
        >
          {reportBadge}
        </span>
      </div>

      {/* Center Warm Editorial Title */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: isVertical ? 32 : 26,
          maxWidth: isVertical ? "100%" : isSquare ? 880 : 1260,
          margin: "0 auto"
        }}
      >
        <div
          style={{
            fontFamily: "var(--vid-font-mono)",
            fontSize: isVertical ? 18 : 15,
            fontWeight: 700,
            letterSpacing: "0.08em",
            color: "var(--vid-accent-text)"
          }}
        >
          {isZh ? "分布式微电网与园区储能年报" : "DISTRIBUTED MICROGRID & STORAGE REPORT"}
        </div>

        <div style={{ overflow: "hidden", paddingBottom: 8 }}>
          <h1
            style={{
              margin: 0,
              fontFamily: "var(--vid-font-display)",
              fontSize: isVertical ? 66 : isSquare ? 62 : 84,
              fontWeight: 700,
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
              color: "var(--vid-ink)",
              transform: `translateY(${(1 - titleP) * 48}px)`,
              opacity: 0.35 + 0.65 * titleP
            }}
          >
            {isZh ? "让每一度阳光都稳定流向园区" : "Steady clean power for every campus"}
          </h1>
        </div>

        <div
          style={{
            width: `${Math.round(ruleW * (isVertical ? 320 : 420))}px`,
            height: 2,
            backgroundColor: "var(--vid-accent)"
          }}
        />

        {/* Three Editorial Anchor Stats */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isVertical ? "1fr" : "repeat(3, 1fr)",
            gap: isVertical ? 14 : 20,
            width: isVertical ? "100%" : isSquare ? 820 : 920
          }}
        >
          {anchors.map((item, idx) => {
            const p = spring({
              frame: localFrame,
              fps,
              delay: 28 + idx * 9,
              config: { damping: 20, stiffness: 175 }
            });
            return (
              <div
                key={item.k}
                style={{
                  padding: isVertical ? "18px 22px" : "18px 20px",
                  borderRadius: "var(--vid-radius)",
                  border: "1px solid var(--vid-border)",
                  backgroundColor: "var(--vid-surface)",
                  display: "flex",
                  flexDirection: isVertical ? "row" : "column",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 6,
                  opacity: p,
                  transform: `translateY(${(1 - p) * 14}px)`
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--vid-font-mono)",
                    fontSize: isVertical ? 16 : 13,
                    color: "var(--vid-muted)"
                  }}
                >
                  {item.k}
                </span>
                <span
                  style={{
                    fontFamily: "var(--vid-font-mono)",
                    fontSize: isVertical ? 24 : 22,
                    fontWeight: 700,
                    fontVariantNumeric: "tabular-nums",
                    color: "var(--vid-ink)"
                  }}
                >
                  {item.v}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom warm ruler footer */}
      <div
        style={{
          paddingTop: 18,
          borderTop: "1px solid var(--vid-border)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontFamily: "var(--vid-font-mono)",
          fontSize: isVertical ? 16 : 13,
          color: "var(--vid-muted)"
        }}
      >
        <span>{isZh ? "计量周期：2026.01.01 — 2026.12.31" : "PERIOD: JAN 01 — DEC 31, 2026"}</span>
        <span>ISO 14064 VERIFIED</span>
      </div>
    </div>
  );
}
