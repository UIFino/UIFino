import { SolsticeMark } from "../brand-mark";
import { readSlot } from "../config";
import { Easing, interpolate, spring } from "../motion";
import type { SceneCommonProps } from "./eyebrow";

interface MonthlyDatum {
  readonly zh: string;
  readonly en: string;
  readonly shortEn: string;
  readonly gwh: number;
  readonly isPeak: boolean;
}

const FULL_YEAR_DATA: readonly MonthlyDatum[] = [
  { zh: "1月", en: "Jan", shortEn: "J", gwh: 2.65, isPeak: false },
  { zh: "2月", en: "Feb", shortEn: "F", gwh: 2.92, isPeak: false },
  { zh: "3月", en: "Mar", shortEn: "M", gwh: 3.48, isPeak: false },
  { zh: "4月", en: "Apr", shortEn: "A", gwh: 3.96, isPeak: false },
  { zh: "5月", en: "May", shortEn: "M", gwh: 4.52, isPeak: false },
  { zh: "6月", en: "Jun", shortEn: "J", gwh: 5.04, isPeak: false },
  { zh: "7月", en: "Jul", shortEn: "J", gwh: 5.48, isPeak: false },
  { zh: "8月", en: "Aug", shortEn: "A", gwh: 5.84, isPeak: true },
  { zh: "9月", en: "Sep", shortEn: "S", gwh: 4.86, isPeak: false },
  { zh: "10月", en: "Oct", shortEn: "O", gwh: 3.92, isPeak: false },
  { zh: "11月", en: "Nov", shortEn: "N", gwh: 3.18, isPeak: false },
  { zh: "12月", en: "Dec", shortEn: "D", gwh: 2.75, isPeak: false }
];

// On 9:16 portrait, aggregate cleanly into 6 spacious bi-monthly columns anchored on the August peak (zero x-axis label overlap!)
const VERTICAL_6_DATA: readonly MonthlyDatum[] = [
  FULL_YEAR_DATA[1]!, // Feb
  FULL_YEAR_DATA[3]!, // Apr
  FULL_YEAR_DATA[5]!, // Jun
  FULL_YEAR_DATA[7]!, // Aug (Peak)
  FULL_YEAR_DATA[9]!, // Oct
  FULL_YEAR_DATA[11]! // Dec
];

export function TrendScene({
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
  const padX = Math.round(width * 0.065);
  const padY = Math.round(height * 0.068);

  const brandName = readSlot(slots, "brandName", isZh);
  const heroNumber = readSlot(slots, "heroNumber", isZh);
  const heroLabel = readSlot(slots, "heroLabel", isZh);

  const enterP = spring({ frame: localFrame, fps, config: { damping: 20, stiffness: 175 } });
  const fadeOut = interpolate(
    localFrame,
    [durationInFrames - 18, durationInFrames - 2],
    [1, 0],
    { easing: Easing.easeOutCubic }
  );

  const bars = isVertical ? VERTICAL_6_DATA : FULL_YEAR_DATA;
  const maxVal = 6.2;
  const peakBadgeP = spring({
    frame: localFrame,
    fps,
    delay: 64,
    config: { damping: 18, stiffness: 190 }
  });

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
        gap: isVertical ? 24 : 20,
        opacity: (0.42 + 0.58 * enterP) * fadeOut,
        boxSizing: "border-box"
      }}
    >
      {/* Top editorial chart header */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          gap: 16,
          paddingBottom: 16,
          borderBottom: "1px solid var(--vid-border)"
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <SolsticeMark size={26} />
            <span
              style={{
                fontFamily: "var(--vid-font-mono)",
                fontSize: isVertical ? 17 : 14,
                color: "var(--vid-muted)"
              }}
            >
              {brandName} · {isZh ? "月度绿电趋势" : "MONTHLY GENERATION TREND"}
            </span>
          </div>
          <h2
            style={{
              margin: 0,
              fontFamily: "var(--vid-font-display)",
              fontSize: isVertical ? 48 : isSquare ? 42 : 52,
              fontWeight: 700,
              lineHeight: 1.1,
              color: "var(--vid-ink)"
            }}
          >
            {isZh ? "2026 全年逐月清洁发电曲线" : "2026 monthly clean energy output"}
          </h2>
        </div>

        {!isVertical ? (
          <div style={{ textAlign: "right" }}>
            <div style={{ fontFamily: "var(--vid-font-mono)", fontSize: 12, color: "var(--vid-muted)" }}>
              {heroLabel}
            </div>
            <div
              style={{
                fontFamily: "var(--vid-font-display)",
                fontSize: 34,
                fontWeight: 700,
                fontVariantNumeric: "tabular-nums",
                color: "var(--vid-ink)"
              }}
            >
              {heroNumber}
            </div>
          </div>
        ) : null}
      </div>

      {/* Main Warm Paper Chart Card */}
      <div
        style={{
          flex: 1,
          minHeight: 0,
          padding: isVertical ? "32px 26px 26px" : isSquare ? "26px 26px 22px" : "34px 36px 28px",
          borderRadius: "var(--vid-radius)",
          border: "1px solid var(--vid-border)",
          backgroundColor: "var(--vid-surface)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: isVertical ? 24 : 18,
          boxSizing: "border-box"
        }}
      >
        {/* Legend & Peak Highlight Summary */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 18,
              fontFamily: "var(--vid-font-mono)",
              fontSize: isVertical ? 16 : 13,
              color: "var(--vid-muted)"
            }}
          >
            <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
              <span style={{ width: 12, height: 12, borderRadius: 2, backgroundColor: "var(--vid-elevated)", border: "1px solid var(--vid-border)" }} />
              {isZh ? "常规月发电量 (GWh)" : "Monthly Output (GWh)"}
            </span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
              <span style={{ width: 12, height: 12, borderRadius: 2, backgroundColor: "var(--vid-accent)" }} />
              {isZh ? "年度峰值月份" : "Annual Peak Month"}
            </span>
          </div>

          <div
            style={{
              padding: "6px 14px",
              borderRadius: "var(--vid-radius)",
              backgroundColor: "var(--vid-accent)",
              color: "var(--vid-accent-fg)",
              fontFamily: "var(--vid-font-mono)",
              fontSize: isVertical ? 16 : 14,
              fontWeight: 800,
              fontVariantNumeric: "tabular-nums",
              opacity: 0.4 + 0.6 * peakBadgeP,
              transform: `translateY(${(1 - peakBadgeP) * 8}px)`
            }}
          >
            {isZh ? "峰值 8月 · 5.84 GWh" : "PEAK AUG · 5.84 GWh"}
          </div>
        </div>

        {/* Bar Chart Area */}
        <div
          style={{
            flex: 1,
            minHeight: 0,
            display: "grid",
            gridTemplateColumns: `repeat(${bars.length}, 1fr)`,
            gap: isVertical ? 20 : isSquare ? 12 : 18,
            alignItems: "end",
            paddingTop: isVertical ? 48 : 42,
            borderBottom: "1px solid var(--vid-border)"
          }}
        >
          {bars.map((item, idx) => {
            const delay = 8 + idx * (isVertical ? 8 : 5);
            const growP = interpolate(localFrame, [delay, delay + 46], [0, 1], {
              easing: Easing.easeOutQuart
            });
            const barPct = Math.round((item.gwh / maxVal) * 100 * growP);

            return (
              <div
                key={`${item.en}-${idx}`}
                style={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "flex-end",
                  alignItems: "center",
                  gap: 10
                }}
              >
                {/* Value label above bar (always shown on peak & on all 6 bars in 9:16; crisp & non-overlapping) */}
                {item.isPeak || isVertical ? (
                  <div
                    style={{
                      padding: item.isPeak ? "4px 10px" : "2px 4px",
                      borderRadius: "var(--vid-radius)",
                      backgroundColor: item.isPeak ? "var(--vid-accent)" : "transparent",
                      color: item.isPeak ? "var(--vid-accent-fg)" : "var(--vid-muted)",
                      fontFamily: "var(--vid-font-mono)",
                      fontSize: isVertical ? 17 : 13,
                      fontWeight: item.isPeak ? 800 : 600,
                      fontVariantNumeric: "tabular-nums",
                      whiteSpace: "nowrap",
                      opacity: growP
                    }}
                  >
                    {item.gwh.toFixed(2)}
                  </div>
                ) : (
                  <div
                    style={{
                      fontFamily: "var(--vid-font-mono)",
                      fontSize: isSquare ? 11 : 12,
                      color: "var(--vid-muted)",
                      fontVariantNumeric: "tabular-nums",
                      opacity: growP * 0.85
                    }}
                  >
                    {item.gwh.toFixed(1)}
                  </div>
                )}

                {/* Vertical Bar Column */}
                <div
                  style={{
                    width: "100%",
                    height: `${Math.max(4, barPct)}%`,
                    borderRadius: "var(--vid-radius) var(--vid-radius) 0 0",
                    backgroundColor: item.isPeak ? "var(--vid-accent)" : "var(--vid-elevated)",
                    border: `1px solid ${item.isPeak ? "var(--vid-accent)" : "var(--vid-border)"}`,
                    borderBottom: "none",
                    boxSizing: "border-box"
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* X-Axis Labels Row (Guaranteed Zero Overlap Across 16:9, 9:16, 1:1) */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${bars.length}, 1fr)`,
            gap: isVertical ? 20 : isSquare ? 12 : 18
          }}
        >
          {bars.map((item, idx) => (
            <div
              key={`lbl-${item.en}-${idx}`}
              style={{
                textAlign: "center",
                fontFamily: "var(--vid-font-mono)",
                fontSize: isVertical ? 20 : isSquare ? 13 : 15,
                fontWeight: item.isPeak ? 800 : 500,
                color: item.isPeak ? "var(--vid-accent-text)" : "var(--vid-muted)",
                whiteSpace: "nowrap"
              }}
            >
              {isZh ? item.zh : isSquare ? item.shortEn : item.en}
            </div>
          ))}
        </div>

        {/* Extra 2-Tile Summary Strip in 9:16 Portrait for Editorial Balance */}
        {isVertical ? (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 16,
              paddingTop: 10,
              borderTop: "1px solid var(--vid-border)"
            }}
          >
            <div
              style={{
                padding: "18px 20px",
                borderRadius: "var(--vid-radius)",
                border: "1px solid var(--vid-border)",
                backgroundColor: "var(--vid-canvas)"
              }}
            >
              <div style={{ fontFamily: "var(--vid-font-mono)", fontSize: 14, color: "var(--vid-muted)" }}>
                {heroLabel}
              </div>
              <div
                style={{
                  marginTop: 6,
                  fontFamily: "var(--vid-font-display)",
                  fontSize: 38,
                  fontWeight: 700,
                  fontVariantNumeric: "tabular-nums",
                  color: "var(--vid-ink)"
                }}
              >
                {heroNumber}
              </div>
            </div>
            <div
              style={{
                padding: "18px 20px",
                borderRadius: "var(--vid-radius)",
                border: "1px solid var(--vid-border)",
                backgroundColor: "var(--vid-canvas)"
              }}
            >
              <div style={{ fontFamily: "var(--vid-font-mono)", fontSize: 14, color: "var(--vid-muted)" }}>
                {isZh ? "夏峰调峰贡献" : "SUMMER PEAK"}
              </div>
              <div
                style={{
                  marginTop: 6,
                  fontFamily: "var(--vid-font-display)",
                  fontSize: 38,
                  fontWeight: 700,
                  fontVariantNumeric: "tabular-nums",
                  color: "var(--vid-ok)"
                }}
              >
                5.84 GWh
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
