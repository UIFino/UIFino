import { MeridianMark } from "../brand-mark";
import { readSlot } from "../config";
import { Easing, interpolate, spring } from "../motion";
import type { SceneCommonProps } from "./badge";

export function SpeedupScene({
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
  const padY = Math.round(height * 0.07);

  const brandName = readSlot(slots, "brandName", isZh);
  const versionTag = readSlot(slots, "versionTag", isZh);
  const metricDelta = readSlot(slots, "metricDelta", isZh);

  const enterP = spring({ frame: localFrame, fps, config: { damping: 20, stiffness: 175 } });
  const fadeOut = interpolate(
    localFrame,
    [durationInFrames - 18, durationInFrames - 2],
    [1, 0],
    { easing: Easing.easeOutCubic }
  );

  const legacyBarP = interpolate(localFrame, [10, 62], [0, 1], { easing: Easing.easeOutQuart });
  const v34BarP = interpolate(localFrame, [26, 78], [0, 1], { easing: Easing.easeOutQuart });
  const fxBarP = interpolate(localFrame, [42, 92], [0, 1], { easing: Easing.easeOutQuart });

  const legacyHours = interpolate(localFrame, [10, 62], [0, 18.4], { easing: Easing.easeOutQuart });
  const newHours = interpolate(localFrame, [26, 78], [18.4, 4.0], { easing: Easing.easeOutQuart });
  const reductionPct = interpolate(localFrame, [26, 86], [0, 78.3], { easing: Easing.easeOutQuart });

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
        gap: isVertical ? 28 : 22,
        opacity: (0.42 + 0.58 * enterP) * fadeOut,
        boxSizing: "border-box"
      }}
    >
      {/* Top header */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          gap: 16,
          paddingBottom: 18,
          borderBottom: "1px solid var(--vid-border)"
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <MeridianMark size={26} />
            <span
              style={{
                fontFamily: "var(--vid-font-mono)",
                fontSize: isVertical ? 17 : 14,
                color: "var(--vid-muted)",
                letterSpacing: "0.05em"
              }}
            >
              {brandName} {versionTag} · {isZh ? "实测效能基准" : "CLOSE BENCHMARK"}
            </span>
          </div>
          <h2
            style={{
              margin: 0,
              fontFamily: "var(--vid-font-display)",
              fontSize: isVertical ? 48 : isSquare ? 44 : 52,
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: "-0.025em",
              color: "var(--vid-ink)"
            }}
          >
            {isZh ? "月度结账耗时前后对比" : "Monthly close duration: before vs. after"}
          </h2>
        </div>

        {!isVertical ? (
          <div
            style={{
              padding: "8px 16px",
              borderRadius: "var(--vid-radius)",
              backgroundColor: "var(--vid-accent)",
              color: "var(--vid-accent-fg)",
              fontFamily: "var(--vid-font-mono)",
              fontSize: 16,
              fontWeight: 700
            }}
          >
            {metricDelta}
          </div>
        ) : null}
      </div>

      {/* Main Comparison Body */}
      <div
        style={{
          flex: 1,
          minHeight: 0,
          display: "grid",
          gridTemplateColumns: isVertical || isSquare ? "1fr" : "1.45fr 1fr",
          gap: isVertical ? 24 : 22
        }}
      >
        {/* Left: Before / After Timing Bars */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: isVertical ? 22 : 18,
            padding: isVertical ? "28px 24px" : "28px 28px",
            borderRadius: "var(--vid-radius)",
            border: "1px solid var(--vid-border)",
            backgroundColor: "var(--vid-surface)",
            boxSizing: "border-box"
          }}
        >
          {/* Legacy Row */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span
                  style={{
                    fontFamily: "var(--vid-font-mono)",
                    fontSize: isVertical ? 16 : 13,
                    padding: "3px 8px",
                    borderRadius: "var(--vid-radius)",
                    border: "1px solid var(--vid-border)",
                    backgroundColor: "var(--vid-canvas)",
                    color: "var(--vid-muted)"
                  }}
                >
                  v2.x
                </span>
                <span
                  style={{
                    fontSize: isVertical ? 22 : 18,
                    fontWeight: 600,
                    color: "var(--vid-muted)"
                  }}
                >
                  {isZh ? "旧版手工导表对账" : "Legacy manual CSV close"}
                </span>
              </div>
              <span
                style={{
                  fontFamily: "var(--vid-font-mono)",
                  fontSize: isVertical ? 26 : 22,
                  fontWeight: 700,
                  fontVariantNumeric: "tabular-nums",
                  color: "var(--vid-muted)"
                }}
              >
                {legacyHours.toFixed(1)} {isZh ? "小时" : "hrs"}
              </span>
            </div>

            <div
              style={{
                width: "100%",
                height: isVertical ? 44 : 40,
                borderRadius: "var(--vid-radius)",
                border: "1px solid var(--vid-border)",
                backgroundColor: "var(--vid-canvas)",
                overflow: "hidden",
                padding: 4,
                boxSizing: "border-box"
              }}
            >
              <div
                style={{
                  width: `${Math.round(legacyBarP * 100)}%`,
                  height: "100%",
                  borderRadius: 2,
                  backgroundColor: "var(--vid-border)"
                }}
              />
            </div>

            <div style={{ fontSize: isVertical ? 16 : 13, color: "var(--vid-muted)" }}>
              {isZh ? "需 3 名财务人工核对银行回单与汇率表" : "Requires 3 analysts reconciling statements & FX sheets"}
            </div>
          </div>

          {/* v3.4 New Engine Row */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span
                  style={{
                    fontFamily: "var(--vid-font-mono)",
                    fontSize: isVertical ? 16 : 13,
                    fontWeight: 700,
                    padding: "3px 8px",
                    borderRadius: "var(--vid-radius)",
                    backgroundColor: "var(--vid-accent)",
                    color: "var(--vid-accent-fg)"
                  }}
                >
                  {versionTag}
                </span>
                <span
                  style={{
                    fontSize: isVertical ? 22 : 18,
                    fontWeight: 700,
                    color: "var(--vid-ink)"
                  }}
                >
                  {isZh ? "自动清分平账引擎" : "Automated multi-currency ledger"}
                </span>
              </div>
              <span
                style={{
                  fontFamily: "var(--vid-font-mono)",
                  fontSize: isVertical ? 30 : 26,
                  fontWeight: 800,
                  fontVariantNumeric: "tabular-nums",
                  color: "var(--vid-ok)"
                }}
              >
                {newHours.toFixed(1)} {isZh ? "小时" : "hrs"}
              </span>
            </div>

            <div
              style={{
                width: "100%",
                height: isVertical ? 44 : 40,
                borderRadius: "var(--vid-radius)",
                border: "1px solid var(--vid-border)",
                backgroundColor: "var(--vid-canvas)",
                overflow: "hidden",
                padding: 4,
                boxSizing: "border-box"
              }}
            >
              <div
                style={{
                  width: `${Math.round(v34BarP * 21.7)}%`,
                  minWidth: 12,
                  height: "100%",
                  borderRadius: 2,
                  backgroundColor: "var(--vid-accent)"
                }}
              />
            </div>

            <div style={{ fontSize: isVertical ? 16 : 13, color: "var(--vid-ink)" }}>
              {isZh ? "直连清算通道自动匹配，零手工导表与复核积压" : "Direct bank rail matching with zero spreadsheet backlog"}
            </div>
          </div>

          {/* Sub-metric: FX Diff Resolution */}
          <div
            style={{
              padding: isVertical ? "18px 20px" : "16px 18px",
              borderRadius: "var(--vid-radius)",
              border: "1px solid var(--vid-border)",
              backgroundColor: "var(--vid-canvas)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
              opacity: 0.4 + 0.6 * fxBarP
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span style={{ fontSize: isVertical ? 18 : 15, fontWeight: 600, color: "var(--vid-ink)" }}>
                {isZh ? "单笔汇差异常处理耗时" : "Single FX exception resolution"}
              </span>
              <span style={{ fontFamily: "var(--vid-font-mono)", fontSize: isVertical ? 15 : 13, color: "var(--vid-muted)" }}>
                {isZh ? "自动冲销凭证同步总账" : "Auto-posting adjustment entry to GL"}
              </span>
            </div>
            <div
              style={{
                fontFamily: "var(--vid-font-mono)",
                fontSize: isVertical ? 22 : 18,
                fontWeight: 700,
                fontVariantNumeric: "tabular-nums",
                color: "var(--vid-ok)",
                whiteSpace: "nowrap"
              }}
            >
              42m → 1.8s
            </div>
          </div>
        </div>

        {/* Right: Hero Tabular-Nums Rollup Card */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: isVertical ? "28px 24px" : "28px 28px",
            borderRadius: "var(--vid-radius)",
            border: "1px solid var(--vid-border)",
            backgroundColor: "var(--vid-surface)",
            boxSizing: "border-box"
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <span
              style={{
                fontFamily: "var(--vid-font-mono)",
                fontSize: isVertical ? 16 : 13,
                color: "var(--vid-muted)",
                letterSpacing: "0.06em"
              }}
            >
              {isZh ? "核心结账提速" : "NET CLOSE ACCELERATION"}
            </span>
            <div
              style={{
                fontFamily: "var(--vid-font-display)",
                fontSize: isVertical ? 56 : isSquare ? 50 : 60,
                fontWeight: 800,
                lineHeight: 1.05,
                letterSpacing: "-0.03em",
                fontVariantNumeric: "tabular-nums",
                color: "var(--vid-ink)"
              }}
            >
              {metricDelta}
            </div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "baseline",
                gap: 8,
                fontFamily: "var(--vid-font-mono)",
                fontSize: isVertical ? 28 : 24,
                fontWeight: 700,
                fontVariantNumeric: "tabular-nums",
                color: "var(--vid-ok)"
              }}
            >
              <span>-{reductionPct.toFixed(1)}%</span>
              <span style={{ fontSize: isVertical ? 16 : 14, color: "var(--vid-muted)", fontWeight: 500 }}>
                {isZh ? "月结总时长压缩" : "close time saved"}
              </span>
            </div>
          </div>

          {/* 3-Step Stage Time Breakdown for Balanced Card Density */}
          {!isSquare ? (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 10,
                padding: "16px 18px",
                borderRadius: "var(--vid-radius)",
                border: "1px solid var(--vid-border)",
                backgroundColor: "var(--vid-canvas)",
                fontFamily: "var(--vid-font-mono)",
                fontSize: isVertical ? 16 : 13
              }}
            >
              {[
                {
                  stepZh: "银行回单归集",
                  stepEn: "Statement Ingest",
                  before: "4.2h",
                  after: "0.3h"
                },
                {
                  stepZh: "多币种汇率重估",
                  stepEn: "FX Revaluation",
                  before: "8.6h",
                  after: "1.9h"
                },
                {
                  stepZh: "审计凭证复核",
                  stepEn: "Audit Sign-Off",
                  before: "5.6h",
                  after: "1.8h"
                }
              ].map((row) => (
                <div
                  key={row.stepEn}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 10
                  }}
                >
                  <span style={{ color: "var(--vid-ink)", fontFamily: "var(--vid-font-body)", fontWeight: 500 }}>
                    {isZh ? row.stepZh : row.stepEn}
                  </span>
                  <span style={{ fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>
                    <span style={{ color: "var(--vid-muted)" }}>{row.before}</span>
                    <span style={{ color: "var(--vid-muted)", margin: "0 6px" }}>→</span>
                    <span style={{ color: "var(--vid-ok)", fontWeight: 700 }}>{row.after}</span>
                  </span>
                </div>
              ))}
            </div>
          ) : null}

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 12,
              marginTop: isVertical ? 16 : 0
            }}
          >
            <div
              style={{
                padding: "16px 16px",
                borderRadius: "var(--vid-radius)",
                border: "1px solid var(--vid-border)",
                backgroundColor: "var(--vid-canvas)"
              }}
            >
              <div style={{ fontSize: isVertical ? 15 : 12, color: "var(--vid-muted)" }}>
                {isZh ? "账实一致率" : "LEDGER ACCURACY"}
              </div>
              <div
                style={{
                  marginTop: 6,
                  fontFamily: "var(--vid-font-mono)",
                  fontSize: isVertical ? 30 : 26,
                  fontWeight: 700,
                  fontVariantNumeric: "tabular-nums",
                  color: "var(--vid-ink)"
                }}
              >
                100.0%
              </div>
            </div>
            <div
              style={{
                padding: "16px 16px",
                borderRadius: "var(--vid-radius)",
                border: "1px solid var(--vid-border)",
                backgroundColor: "var(--vid-canvas)"
              }}
            >
              <div style={{ fontSize: isVertical ? 15 : 12, color: "var(--vid-muted)" }}>
                {isZh ? "自动清分币种" : "FX CURRENCIES"}
              </div>
              <div
                style={{
                  marginTop: 6,
                  fontFamily: "var(--vid-font-mono)",
                  fontSize: isVertical ? 30 : 26,
                  fontWeight: 700,
                  fontVariantNumeric: "tabular-nums",
                  color: "var(--vid-ink)"
                }}
              >
                42
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
