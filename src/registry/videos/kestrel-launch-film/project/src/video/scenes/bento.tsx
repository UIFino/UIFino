import { readSlot } from "../config";
import { Easing, interpolate, spring } from "../motion";
import type { SceneCommonProps } from "./hook";

export function BentoScene({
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
  const padX = Math.round(width * 0.068);
  const padY = Math.round(height * 0.068);

  const metricHighlight = readSlot(slots, "metricHighlight", isZh);
  const brandName = readSlot(slots, "brandName", isZh);

  const fadeOut = interpolate(
    localFrame,
    [durationInFrames - 20, durationInFrames - 2],
    [1, 0],
    { easing: Easing.easeOutCubic }
  );

  const headerP = spring({ frame: localFrame, fps, config: { damping: 20, stiffness: 175 } });
  const c1 = spring({ frame: localFrame, fps, delay: 10, config: { damping: 18, stiffness: 170 } });
  const c2 = spring({ frame: localFrame, fps, delay: 24, config: { damping: 18, stiffness: 170 } });
  const c3 = spring({ frame: localFrame, fps, delay: 38, config: { damping: 18, stiffness: 170 } });

  const bars = [36, 48, 54, 68, 79, 92];
  const daysCounter = Math.round(interpolate(localFrame, [24, 68], [0, 14], { easing: Easing.easeOutQuart }));
  const notesSec = Math.round(interpolate(localFrame, [38, 84], [0, 38], { easing: Easing.easeOutQuart }));

  const cardBaseStyle = {
    backgroundColor: "var(--vid-surface)",
    border: "1px solid var(--vid-border)",
    borderRadius: "var(--vid-radius)",
    padding: isVertical ? "36px 34px" : isSquare ? "28px 28px" : "36px 34px",
    display: "flex",
    flexDirection: "column" as const,
    justifyContent: "space-between",
    gap: 20
  };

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
        gap: isVertical ? 32 : 28,
        opacity: fadeOut
      }}
    >
      {/* Header Lockup */}
      <div
        style={{
          display: "flex",
          flexDirection: isVertical ? "column" : "row",
          alignItems: isVertical ? "flex-start" : "flex-end",
          justifyContent: "space-between",
          gap: 14,
          opacity: 0.35 + 0.65 * headerP,
          transform: `translateY(${(1 - headerP) * 18}px)`
        }}
      >
        <div>
          <div
            style={{
              fontFamily: "var(--vid-font-mono)",
              fontSize: isVertical ? 20 : 16,
              color: "var(--vid-muted)",
              letterSpacing: "0.08em"
            }}
          >
            {brandName} · {isZh ? "三项核心能力" : "CORE CAPABILITIES"}
          </div>
          <h2
            style={{
              margin: "10px 0 0",
              fontFamily: "var(--vid-font-display)",
              fontSize: isVertical ? 58 : isSquare ? 46 : 56,
              fontWeight: 600,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: "var(--vid-ink)"
            }}
          >
            {isZh ? "可量化的团队交付节拍" : "Measurable shipping cadence"}
          </h2>
        </div>

        <span
          style={{
            fontFamily: "var(--vid-font-mono)",
            fontSize: isVertical ? 18 : 15,
            color: "var(--vid-muted)",
            fontVariantNumeric: "tabular-nums"
          }}
        >
          {isZh ? "无冗余流程 · 零手工同步" : "Zero ceremony · Zero manual sync"}
        </span>
      </div>

      {/* Native 3-Aspect Reflowing Bento Grid */}
      <div
        style={{
          flex: 1,
          display: "grid",
          gridTemplateColumns:
            aspect === "16:9"
              ? "1.18fr 1fr 1fr"
              : aspect === "9:16"
                ? "1fr"
                : "1fr 1fr",
          gridTemplateRows:
            aspect === "16:9"
              ? "1fr"
              : aspect === "9:16"
                ? "1.15fr 1fr 1fr"
                : "1.08fr 1fr",
          gap: isVertical ? 22 : 20,
          minHeight: 0
        }}
      >
        {/* Card 1: Featured Metric Highlight + Rising Histogram */}
        <div
          style={{
            ...cardBaseStyle,
            gridColumn: isSquare ? "1 / span 2" : "auto",
            opacity: c1,
            transform: `translateY(${(1 - c1) * 26}px)`
          }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
              <span
                style={{
                  padding: "5px 12px",
                  borderRadius: 999,
                  backgroundColor: "var(--vid-accent)",
                  color: "var(--vid-accent-fg)",
                  fontFamily: "var(--vid-font-mono)",
                  fontSize: isVertical ? 17 : 14,
                  fontWeight: 700
                }}
              >
                {isZh ? "周期准点交付" : "ON-TIME DELIVERY"}
              </span>
              <span
                style={{
                  fontFamily: "var(--vid-font-mono)",
                  fontSize: isVertical ? 18 : 14,
                  color: "var(--vid-ok)",
                  fontVariantNumeric: "tabular-nums"
                }}
              >
                +41% QoQ
              </span>
            </div>

            <div
              style={{
                marginTop: 22,
                fontFamily: "var(--vid-font-display)",
                fontSize: isVertical ? 58 : isSquare ? 48 : 54,
                fontWeight: 700,
                lineHeight: 1.08,
                letterSpacing: "-0.03em",
                color: "var(--vid-ink)",
                fontVariantNumeric: "tabular-nums"
              }}
            >
              {metricHighlight}
            </div>
            <p
              style={{
                margin: "12px 0 0",
                fontFamily: "var(--vid-font-body)",
                fontSize: isVertical ? 24 : 18,
                lineHeight: 1.5,
                color: "var(--vid-muted)"
              }}
            >
              {isZh
                ? "实时暴露延期风险项，在周期中段自动重平衡工作量。"
                : "Surface at-risk scope mid-cycle before release week slips."}
            </p>
          </div>

          {/* 6-bar rising cadence chart with cycle labels */}
          <div style={{ display: "grid", gap: 10 }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(6, 1fr)",
                alignItems: "end",
                gap: 12,
                height: isVertical ? 180 : isSquare ? 130 : 240,
                paddingTop: 12
              }}
            >
              {bars.map((val, idx) => {
                const barGrow = interpolate(localFrame, [22 + idx * 7, 56 + idx * 7], [0, val], {
                  easing: Easing.easeOutQuart
                });
                const isLatest = idx === bars.length - 1;
                return (
                  <div
                    key={`bar-${idx}`}
                    style={{
                      height: `${Math.max(8, barGrow)}%`,
                      backgroundColor: isLatest ? "var(--vid-accent)" : "var(--vid-elevated)",
                      border: "1px solid var(--vid-border)",
                      borderRadius: 4
                    }}
                  />
                );
              })}
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(6, 1fr)",
                gap: 12,
                textAlign: "center",
                fontFamily: "var(--vid-font-mono)",
                fontSize: isVertical ? 16 : 13,
                color: "var(--vid-muted)",
                fontVariantNumeric: "tabular-nums"
              }}
            >
              {["C19", "C20", "C21", "C22", "C23", "C24"].map((c, idx) => (
                <span
                  key={c}
                  style={{
                    color: idx === 5 ? "var(--vid-ink)" : "var(--vid-muted)",
                    fontWeight: idx === 5 ? 700 : 500
                  }}
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Card 2: Fixed 14-Day Cycle Engine */}
        <div
          style={{
            ...cardBaseStyle,
            opacity: c2,
            transform: `translateY(${(1 - c2) * 26}px)`
          }}
        >
          <div>
            <div
              style={{
                fontFamily: "var(--vid-font-mono)",
                fontSize: isVertical ? 18 : 14,
                color: "var(--vid-muted)",
                letterSpacing: "0.06em"
              }}
            >
              {isZh ? "固定双周节拍" : "FIXED CADENCE"}
            </div>
            <div
              style={{
                marginTop: 18,
                fontFamily: "var(--vid-font-display)",
                fontSize: isVertical ? 72 : isSquare ? 52 : 68,
                fontWeight: 700,
                lineHeight: 1,
                letterSpacing: "-0.04em",
                color: "var(--vid-ink)",
                fontVariantNumeric: "tabular-nums"
              }}
            >
              {daysCounter}
              <span
                style={{
                  marginLeft: 8,
                  fontSize: isVertical ? 30 : 24,
                  fontWeight: 500,
                  color: "var(--vid-muted)"
                }}
              >
                {isZh ? "天" : "Days"}
              </span>
            </div>
            <p
              style={{
                margin: "14px 0 0",
                fontFamily: "var(--vid-font-body)",
                fontSize: isVertical ? 23 : 18,
                lineHeight: 1.5,
                color: "var(--vid-muted)"
              }}
            >
              {isZh
                ? "未完任务自动顺延至下期，杜绝需求悄无声息堆积。"
                : "Unfinished issues roll forward automatically with clear scope accounting."}
            </p>
          </div>

          {/* 14-Day Sprint Cadence Matrix + Rollover Accounting */}
          <div style={{ display: "grid", gap: 14 }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 10
              }}
            >
              {(isZh
                ? [
                    { label: "周期闭环", value: "26 项" },
                    { label: "自动顺延", value: "2 项" }
                  ]
                : [
                    { label: "CLOSED", value: "26 items" },
                    { label: "ROLLED", value: "2 items" }
                  ]
              ).map((stat) => (
                <div
                  key={stat.label}
                  style={{
                    padding: isVertical ? "14px 16px" : "12px 14px",
                    border: "1px solid var(--vid-border)",
                    borderRadius: 6,
                    backgroundColor: "var(--vid-canvas)"
                  }}
                >
                  <div
                    style={{
                      fontFamily: "var(--vid-font-mono)",
                      fontSize: isVertical ? 14 : 12,
                      color: "var(--vid-muted)"
                    }}
                  >
                    {stat.label}
                  </div>
                  <div
                    style={{
                      marginTop: 4,
                      fontFamily: "var(--vid-font-mono)",
                      fontSize: isVertical ? 22 : 18,
                      fontWeight: 700,
                      color: "var(--vid-ink)",
                      fontVariantNumeric: "tabular-nums"
                    }}
                  >
                    {stat.value}
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                padding: isVertical ? "18px 20px" : "16px 18px",
                border: "1px solid var(--vid-border)",
                borderRadius: 6,
                backgroundColor: "var(--vid-canvas)",
                display: "grid",
                gap: 12
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontFamily: "var(--vid-font-mono)",
                  fontSize: isVertical ? 16 : 13,
                  color: "var(--vid-muted)",
                  fontVariantNumeric: "tabular-nums"
                }}
              >
                <span>{isZh ? "双周迭代日历" : "TWO-WEEK MATRIX"}</span>
                <span style={{ color: "var(--vid-ink)", fontWeight: 600 }}>Day 12 / 14</span>
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(7, 1fr)",
                  gap: 8
                }}
              >
                {Array.from({ length: 14 }).map((_, i) => (
                  <div
                    key={`day-${i}`}
                    style={{
                      height: isVertical ? 30 : isSquare ? 24 : 40,
                      borderRadius: 4,
                      border: "1px solid var(--vid-border)",
                      backgroundColor:
                        i < 12 ? "var(--vid-accent)" : "var(--vid-elevated)",
                      opacity: i < 12 ? (i === 11 ? 1 : 0.72) : 0.55
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Card 3: Instant Release Notes */}
        <div
          style={{
            ...cardBaseStyle,
            opacity: c3,
            transform: `translateY(${(1 - c3) * 26}px)`
          }}
        >
          <div>
            <div
              style={{
                fontFamily: "var(--vid-font-mono)",
                fontSize: isVertical ? 18 : 14,
                color: "var(--vid-muted)",
                letterSpacing: "0.06em"
              }}
            >
              {isZh ? "自动发版日志" : "INSTANT CHANGELOG"}
            </div>
            <div
              style={{
                marginTop: 18,
                fontFamily: "var(--vid-font-display)",
                fontSize: isVertical ? 72 : isSquare ? 52 : 68,
                fontWeight: 700,
                lineHeight: 1,
                letterSpacing: "-0.04em",
                color: "var(--vid-ink)",
                fontVariantNumeric: "tabular-nums"
              }}
            >
              {notesSec}
              <span
                style={{
                  marginLeft: 8,
                  fontSize: isVertical ? 30 : 24,
                  fontWeight: 500,
                  color: "var(--vid-muted)"
                }}
              >
                {isZh ? "秒" : "sec"}
              </span>
            </div>
            <p
              style={{
                margin: "14px 0 0",
                fontFamily: "var(--vid-font-body)",
                fontSize: isVertical ? 23 : 18,
                lineHeight: 1.5,
                color: "var(--vid-muted)"
              }}
            >
              {isZh
                ? "直接按已合并代码变更生成对外双语更新说明。"
                : "Compile customer-ready bilingual changelogs straight from merged work."}
            </p>
          </div>

          <div
            style={{
              padding: isVertical ? "18px 20px" : "18px 18px",
              border: "1px solid var(--vid-border)",
              borderRadius: 6,
              backgroundColor: "var(--vid-canvas)",
              display: "grid",
              gap: 12
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                paddingBottom: 10,
                borderBottom: "1px solid var(--vid-border)",
                fontFamily: "var(--vid-font-mono)",
                fontSize: isVertical ? 16 : 13,
                color: "var(--vid-muted)"
              }}
            >
              <span>v2.4.0 · Release Draft</span>
              <span style={{ color: "var(--vid-ok)", fontWeight: 600 }}>Ready</span>
            </div>
            {(isZh
              ? [
                  "新增：按迭代自动归组更新项",
                  "优化：指令面板检索响应提速",
                  "审计：权限变更前自动落盘快照",
                  "同步：一键分发文档与通知频道"
                ]
              : [
                  "Feat: Auto-group shipped cycle items",
                  "Perf: Faster scoped command lookup",
                  "Audit: Policy diff before role apply",
                  "Sync: Publish to docs & release feeds"
                ]
            ).map((line) => (
              <div
                key={line}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  fontFamily: "var(--vid-font-mono)",
                  fontSize: isVertical ? 17 : 13.5,
                  color: "var(--vid-ink)"
                }}
              >
                <span
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: 999,
                    backgroundColor: "var(--vid-ok)",
                    flexShrink: 0
                  }}
                />
                <span
                  style={{
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap"
                  }}
                >
                  {line}
                </span>
              </div>
            ))}
            <div
              style={{
                paddingTop: 10,
                borderTop: "1px solid var(--vid-border)",
                display: "flex",
                justifyContent: "space-between",
                fontFamily: "var(--vid-font-mono)",
                fontSize: isVertical ? 14 : 12,
                color: "var(--vid-muted)"
              }}
            >
              <span>{isZh ? "已同步通道" : "TARGETS"}</span>
              <span>Docs · Slack · RSS</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
