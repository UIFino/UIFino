import { KestrelMark } from "../brand-mark";
import { readSlot } from "../config";
import { Easing, interpolate, spring } from "../motion";
import type { SceneCommonProps } from "./hook";

interface CycleIssueRow {
  readonly key: string;
  readonly titleZh: string;
  readonly titleEn: string;
  readonly statusZh: string;
  readonly statusEn: string;
  readonly state: "done" | "review" | "active" | "queued";
  readonly owner: string;
}

const CYCLE_23_ISSUES: readonly CycleIssueRow[] = [
  {
    key: "KST-391",
    titleZh: "快捷键检索栏索引预热优化",
    titleEn: "Pre-warm command bar search index",
    statusZh: "已完成",
    statusEn: "Shipped",
    state: "done",
    owner: "LY"
  },
  {
    key: "KST-394",
    titleZh: "周报摘要支持按团队分组导出",
    titleEn: "Group weekly digests by squad",
    statusZh: "已完成",
    statusEn: "Shipped",
    state: "done",
    owner: "MC"
  },
  {
    key: "KST-402",
    titleZh: "历史里程碑对比折线图刻度校准",
    titleEn: "Calibrate historical milestone ticks",
    statusZh: "评审中",
    statusEn: "In Review",
    state: "review",
    owner: "AK"
  },
  {
    key: "KST-405",
    titleZh: "移动端收件箱离线草稿同步",
    titleEn: "Offline draft sync for mobile triage",
    statusZh: "已排期",
    statusEn: "Queued",
    state: "queued",
    owner: "ZT"
  }
];

const CYCLE_24_ISSUES: readonly CycleIssueRow[] = [
  {
    key: "KST-412",
    titleZh: "导出引擎离线缓存完整性校验",
    titleEn: "Offline cache checksum for export worker",
    statusZh: "已完成",
    statusEn: "Shipped",
    state: "done",
    owner: "LY"
  },
  {
    key: "KST-418",
    titleZh: "指令面板支持按当前里程碑筛选",
    titleEn: "Scoped milestone filter in command bar",
    statusZh: "已完成",
    statusEn: "Shipped",
    state: "done",
    owner: "AK"
  },
  {
    key: "KST-423",
    titleZh: "角色权限变更前自动生成审计快照",
    titleEn: "Policy diff snapshot before role apply",
    statusZh: "评审中",
    statusEn: "In Review",
    state: "review",
    owner: "MC"
  },
  {
    key: "KST-429",
    titleZh: "合并改动一键生成双语发版说明",
    titleEn: "Draft bilingual release notes from merged PRs",
    statusZh: "进行中",
    statusEn: "In Progress",
    state: "active",
    owner: "ZT"
  },
  {
    key: "KST-431",
    titleZh: "发布窗口前自动校验配置快照差异",
    titleEn: "Verify config diff snapshot before release cut",
    statusZh: "已排期",
    statusEn: "Queued",
    state: "queued",
    owner: "JW"
  }
];

function getStatusColor(state: CycleIssueRow["state"]): string {
  if (state === "done") return "var(--vid-ok)";
  if (state === "review") return "var(--vid-warn)";
  if (state === "active") return "var(--vid-accent)";
  return "var(--vid-muted)";
}

export function ProductScene({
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
  const padY = Math.round(height * 0.065);

  const brandName = readSlot(slots, "brandName", isZh);

  const enterP = spring({ frame: localFrame, fps, config: { damping: 20, stiffness: 165 } });
  const fadeOut = interpolate(
    localFrame,
    [durationInFrames - 22, durationInFrames - 2],
    [1, 0],
    { easing: Easing.easeOutCubic }
  );

  // Subtle studio camera push-in (0.95 -> 1.02)
  const cameraScale = interpolate(localFrame, [0, durationInFrames - 20], [0.95, 1.02], {
    easing: Easing.easeOutCubic
  });

  // Deterministic simulated cursor moves to Cycle 24 tab and clicks at localFrame 118
  const clickFrame = 118;
  const isCycle24 = localFrame >= clickFrame;
  const activeIssues = isCycle24 ? CYCLE_24_ISSUES : CYCLE_23_ISSUES;

  const progressPct = isCycle24
    ? Math.round(interpolate(localFrame, [clickFrame, clickFrame + 40], [61, 84], { easing: Easing.easeOutQuart }))
    : Math.round(interpolate(localFrame, [10, 60], [42, 61], { easing: Easing.easeOutCubic }));

  const shippedCount = isCycle24
    ? Math.round(interpolate(localFrame, [clickFrame, clickFrame + 32], [17, 26], { easing: Easing.easeOutCubic }))
    : 17;

  const sparkDraw = interpolate(
    localFrame,
    [isCycle24 ? clickFrame : 12, isCycle24 ? clickFrame + 48 : 78],
    [0, 1],
    { easing: Easing.easeOutQuart }
  );

  // Exact geometric coordinates of Cycle 24 button inside the framed Product UI window
  const windowInnerW = width - padX * 2 - 2;
  const chromeH = isVertical ? 80 : 66;
  const tabW = isVertical ? 116 : 104;
  const tabH = isVertical ? 40 : 34;
  const tabGap = 8;

  const targetTabX = windowInnerW - 24 - tabW - tabGap - tabW / 2;
  const targetTabY = chromeH / 2;
  const startCursorX = Math.round(windowInnerW * 0.72);
  const startCursorY = Math.round((height - padY * 2) * 0.56);
  const restCursorX = Math.round(windowInnerW * 0.64);
  const restCursorY = Math.round((height - padY * 2) * 0.44);

  // Cursor path in exact pixels relative to framed window top-left
  const cursorT = interpolate(localFrame, [42, clickFrame - 4], [0, 1], {
    easing: Easing.easeInOutCubic
  });
  const cursorDriftOut = interpolate(localFrame, [clickFrame + 28, clickFrame + 82], [0, 1], {
    easing: Easing.easeOutCubic
  });

  const cursorX =
    localFrame < clickFrame + 28
      ? interpolate(cursorT, [0, 1], [startCursorX, targetTabX])
      : interpolate(cursorDriftOut, [0, 1], [targetTabX, restCursorX]);
  const cursorY =
    localFrame < clickFrame + 28
      ? interpolate(cursorT, [0, 1], [startCursorY, targetTabY])
      : interpolate(cursorDriftOut, [0, 1], [targetTabY, restCursorY]);
  const cursorOpacity =
    interpolate(localFrame, [32, 48], [0, 1]) *
    interpolate(localFrame, [durationInFrames - 40, durationInFrames - 18], [1, 0]);
  const clickRipple = interpolate(localFrame, [clickFrame, clickFrame + 26], [0, 1]);
  const clickPressScale =
    localFrame >= clickFrame - 3 && localFrame <= clickFrame + 6 ? 0.88 : 1;

  const navItems = isZh
    ? ["收件箱", "当前迭代", "路线图", "发版日志"]
    : ["Triage", "Cycles", "Roadmap", "Releases"];

  const tabs = [
    { id: "c23", label: "Cycle 23", active: !isCycle24 },
    { id: "c24", label: "Cycle 24", active: isCycle24 },
    { id: "c25", label: "Cycle 25", active: false }
  ];

  const sparkPath = isCycle24
    ? "M 10 112 L 62 94 L 114 82 L 166 56 L 218 36 L 270 18"
    : "M 10 112 L 62 102 L 114 90 L 166 78 L 218 68 L 270 54";
  const pathLength = 340;

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        padding: `${padY}px ${padX}px`,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: isVertical ? 28 : 20,
        opacity: (0.35 + 0.65 * enterP) * fadeOut
      }}
    >
      {/* Top concise shot caption */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          transform: `translateY(${(1 - enterP) * 16}px)`
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <KestrelMark size={26} />
          <span
            style={{
              fontFamily: "var(--vid-font-display)",
              fontSize: isVertical ? 28 : 22,
              fontWeight: 600,
              color: "var(--vid-ink)",
              letterSpacing: "-0.02em"
            }}
          >
            {brandName}
          </span>
          <span
            style={{
              fontFamily: "var(--vid-font-mono)",
              fontSize: isVertical ? 18 : 15,
              color: "var(--vid-muted)"
            }}
          >
            · {isZh ? "实时迭代工作台" : "Live Cycle Workspace"}
          </span>
        </div>

        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "6px 14px",
            borderRadius: 999,
            backgroundColor: "var(--vid-accent-soft)",
            border: "1px solid var(--vid-border)",
            fontFamily: "var(--vid-font-mono)",
            fontSize: isVertical ? 17 : 14,
            color: "var(--vid-ink)",
            fontVariantNumeric: "tabular-nums"
          }}
        >
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: 999,
              backgroundColor: "var(--vid-accent)"
            }}
          />
          <span>{isCycle24 ? (isZh ? "已切至 Cycle 24" : "Cycle 24 Active") : "Cycle 23"}</span>
        </div>
      </div>

      {/* Framed Product UI Window */}
      <div
        style={{
          position: "relative",
          flex: 1,
          minHeight: 0,
          backgroundColor: "var(--vid-surface)",
          border: "1px solid var(--vid-border)",
          borderRadius: "var(--vid-radius)",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          transform: `scale(${cameraScale})`,
          transformOrigin: "center center"
        }}
      >
        {/* Window Top Chrome (exact height chromeH for deterministic cursor calibration) */}
        <div
          style={{
            height: chromeH,
            flexShrink: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 24px",
            borderBottom: "1px solid var(--vid-border)",
            backgroundColor: "var(--vid-elevated)"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ width: 10, height: 10, borderRadius: 999, backgroundColor: "var(--vid-border)" }} />
            <span style={{ width: 10, height: 10, borderRadius: 999, backgroundColor: "var(--vid-border)" }} />
            <span style={{ width: 10, height: 10, borderRadius: 999, backgroundColor: "var(--vid-border)" }} />
            <span
              style={{
                marginLeft: 10,
                fontFamily: "var(--vid-font-mono)",
                fontSize: isVertical ? 18 : 15,
                color: "var(--vid-muted)"
              }}
            >
              {isZh ? "核心主干 · 交付看板" : "Core Track · Cycle Board"}
            </span>
          </div>

          {/* Interactive Cycle Tabs (exact fixed width/height for pixel-accurate click targeting) */}
          <div style={{ display: "flex", alignItems: "center", gap: tabGap }}>
            {tabs.map((tab) => (
              <div
                key={tab.id}
                style={{
                  width: tabW,
                  height: tabH,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: 6,
                  fontFamily: "var(--vid-font-mono)",
                  fontSize: isVertical ? 18 : 15,
                  fontWeight: tab.active ? 700 : 500,
                  backgroundColor: tab.active ? "var(--vid-accent)" : "var(--vid-surface)",
                  color: tab.active ? "var(--vid-accent-fg)" : "var(--vid-muted)",
                  border: tab.active ? "1px solid var(--vid-accent)" : "1px solid var(--vid-border)"
                }}
              >
                {tab.label}
              </div>
            ))}
          </div>
        </div>

        {/* Workspace Main Body: 3-column in 16:9, Stacked in 9:16 & 1:1 */}
        <div
          style={{
            flex: 1,
            display: "grid",
            gridTemplateColumns:
              aspect === "16:9" ? "240px minmax(0, 1fr) 360px" : "minmax(0, 1fr)",
            gridTemplateRows: aspect === "16:9" ? "1fr" : "auto 1fr",
            minHeight: 0
          }}
        >
          {/* Left Workspace Rail (16:9 only) */}
          {aspect === "16:9" ? (
            <div
              style={{
                borderRight: "1px solid var(--vid-border)",
                padding: "24px 18px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                backgroundColor: "var(--vid-canvas)"
              }}
            >
              <div style={{ display: "grid", gap: 8 }}>
                {navItems.map((nav, i) => {
                  const active = i === 1;
                  return (
                    <div
                      key={nav}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "12px 14px",
                        borderRadius: 6,
                        backgroundColor: active ? "var(--vid-elevated)" : "transparent",
                        border: active ? "1px solid var(--vid-border)" : "1px solid transparent",
                        color: active ? "var(--vid-ink)" : "var(--vid-muted)",
                        fontSize: 17,
                        fontWeight: active ? 600 : 500
                      }}
                    >
                      <span>{nav}</span>
                      {active ? (
                        <span
                          style={{
                            width: 8,
                            height: 8,
                            borderRadius: 999,
                            backgroundColor: "var(--vid-accent)"
                          }}
                        />
                      ) : null}
                    </div>
                  );
                })}
              </div>

              <div
                style={{
                  padding: "14px 14px",
                  border: "1px solid var(--vid-border)",
                  borderRadius: 6,
                  backgroundColor: "var(--vid-surface)"
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--vid-font-mono)",
                    fontSize: 13,
                    color: "var(--vid-muted)"
                  }}
                >
                  {isZh ? "下一次发版窗口" : "NEXT RELEASE WINDOW"}
                </div>
                <div
                  style={{
                    marginTop: 6,
                    fontFamily: "var(--vid-font-mono)",
                    fontSize: 17,
                    fontWeight: 600,
                    color: "var(--vid-ink)",
                    fontVariantNumeric: "tabular-nums"
                  }}
                >
                  {isZh ? "周四 16:00" : "Thu 16:00"}
                </div>
              </div>
            </div>
          ) : null}

          {/* Right/Top Telemetry Summary (renders FIRST in 9:16 & 1:1, THIRD in 16:9) */}
          <div
            style={{
              order: aspect === "16:9" ? 3 : 1,
              borderLeft: aspect === "16:9" ? "1px solid var(--vid-border)" : "none",
              borderBottom: aspect === "16:9" ? "none" : "1px solid var(--vid-border)",
              padding: isVertical ? "28px 28px" : isSquare ? "20px 24px" : "28px 26px",
              display: "grid",
              gridTemplateColumns: isSquare ? "1fr 1fr" : "1fr",
              gap: isVertical ? 22 : 18,
              alignContent: "start",
              backgroundColor: "var(--vid-canvas)"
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
                {isZh ? "里程碑完成度" : "CYCLE COMPLETION"}
              </div>
              <div
                style={{
                  marginTop: 8,
                  display: "flex",
                  alignItems: "baseline",
                  gap: 14
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--vid-font-display)",
                    fontSize: isVertical ? 76 : isSquare ? 54 : 64,
                    fontWeight: 700,
                    lineHeight: 1,
                    letterSpacing: "-0.04em",
                    color: "var(--vid-ink)",
                    fontVariantNumeric: "tabular-nums"
                  }}
                >
                  {progressPct}%
                </span>
                <span
                  style={{
                    fontFamily: "var(--vid-font-mono)",
                    fontSize: isVertical ? 20 : 15,
                    color: "var(--vid-ok)",
                    fontWeight: 600,
                    fontVariantNumeric: "tabular-nums"
                  }}
                >
                  {shippedCount}/31 {isZh ? "项已交付" : "shipped"}
                </span>
              </div>

              {/* Progress track */}
              <div
                style={{
                  marginTop: 16,
                  height: 10,
                  width: "100%",
                  borderRadius: 999,
                  backgroundColor: "var(--vid-elevated)",
                  border: "1px solid var(--vid-border)",
                  overflow: "hidden"
                }}
              >
                <div
                  style={{
                    width: `${progressPct}%`,
                    height: "100%",
                    backgroundColor: "var(--vid-accent)"
                  }}
                />
              </div>
            </div>

            {/* Burn-up Trajectory SVG */}
            <div
              style={{
                padding: isVertical ? "18px 20px" : "14px 16px",
                border: "1px solid var(--vid-border)",
                borderRadius: 6,
                backgroundColor: "var(--vid-surface)"
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontFamily: "var(--vid-font-mono)",
                  fontSize: isVertical ? 16 : 13,
                  color: "var(--vid-muted)",
                  marginBottom: 8
                }}
              >
                <span>{isZh ? "燃起趋势" : "BURN-UP CURVE"}</span>
                <span>{isCycle24 ? "+23%" : "+12%"}</span>
              </div>
              <svg
                viewBox="0 0 280 124"
                style={{ width: "100%", height: isVertical ? 140 : isSquare ? 96 : 130, display: "block" }}
              >
                <line x1="10" y1="30" x2="270" y2="30" stroke="var(--vid-border)" strokeDasharray="4 4" />
                <line x1="10" y1="72" x2="270" y2="72" stroke="var(--vid-border)" strokeDasharray="4 4" />
                <line x1="10" y1="112" x2="270" y2="112" stroke="var(--vid-border)" />
                <path
                  d={sparkPath}
                  fill="none"
                  stroke="var(--vid-accent)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray={pathLength}
                  strokeDashoffset={pathLength * (1 - sparkDraw)}
                />
                <circle
                  cx="270"
                  cy={isCycle24 ? 18 : 54}
                  r="6"
                  fill="var(--vid-accent)"
                  opacity={sparkDraw > 0.85 ? 1 : 0}
                />
              </svg>
            </div>
          </div>

          {/* Main Issue Stream */}
          <div
            style={{
              order: 2,
              padding: isVertical ? "26px 28px" : isSquare ? "20px 24px" : "28px 30px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: isVertical ? 16 : 12
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                paddingBottom: 12,
                borderBottom: "1px solid var(--vid-border)"
              }}
            >
              <span
                style={{
                  fontFamily: "var(--vid-font-display)",
                  fontSize: isVertical ? 30 : 24,
                  fontWeight: 600,
                  color: "var(--vid-ink)"
                }}
              >
                {isCycle24
                  ? isZh
                    ? "Cycle 24 · 秋季主干冲刺"
                    : "Cycle 24 · Autumn Core"
                  : isZh
                    ? "Cycle 23 · 基础设施加固"
                    : "Cycle 23 · Foundations"}
              </span>
              <span
                style={{
                  fontFamily: "var(--vid-font-mono)",
                  fontSize: isVertical ? 18 : 15,
                  color: "var(--vid-muted)",
                  fontVariantNumeric: "tabular-nums"
                }}
              >
                {isCycle24 ? (isZh ? "剩余 2 天" : "2 days left") : isZh ? "已归档" : "Closed"}
              </span>
            </div>

            {/* Compact 3-Metric Cycle Summary Strip */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: isVertical ? 14 : 12
              }}
            >
              {(isZh
                ? [
                    { label: "已交付项", value: `${shippedCount} / 31` },
                    { label: "进行中", value: isCycle24 ? "5 项" : "3 项" },
                    { label: "准点预测", value: isCycle24 ? "94%" : "81%" }
                  ]
                : [
                    { label: "SHIPPED", value: `${shippedCount} / 31` },
                    { label: "ACTIVE", value: isCycle24 ? "5 items" : "3 items" },
                    { label: "ON-TRACK", value: isCycle24 ? "94%" : "81%" }
                  ]
              ).map((stat) => (
                <div
                  key={stat.label}
                  style={{
                    padding: isVertical ? "14px 16px" : "12px 16px",
                    backgroundColor: "var(--vid-canvas)",
                    border: "1px solid var(--vid-border)",
                    borderRadius: 6
                  }}
                >
                  <div
                    style={{
                      fontFamily: "var(--vid-font-mono)",
                      fontSize: isVertical ? 15 : 12.5,
                      color: "var(--vid-muted)"
                    }}
                  >
                    {stat.label}
                  </div>
                  <div
                    style={{
                      marginTop: 4,
                      fontFamily: "var(--vid-font-mono)",
                      fontSize: isVertical ? 26 : 21,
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

            <div style={{ display: "grid", gap: isVertical ? 14 : 11, flex: 1, alignContent: "start" }}>
              {activeIssues.map((issue, idx) => {
                const rowP = spring({
                  frame: localFrame,
                  fps,
                  delay: (isCycle24 ? clickFrame : 10) + idx * 6,
                  config: { damping: 20, stiffness: 190 }
                });
                return (
                  <div
                    key={`${isCycle24 ? "24" : "23"}-${issue.key}`}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 16,
                      padding: isVertical ? "22px 22px" : isSquare ? "14px 18px" : "18px 20px",
                      backgroundColor: idx === 0 && isCycle24 ? "var(--vid-elevated)" : "var(--vid-canvas)",
                      border: "1px solid var(--vid-border)",
                      borderRadius: 6,
                      opacity: rowP,
                      transform: `translateY(${(1 - rowP) * 14}px)`
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 14, minWidth: 0 }}>
                      <span
                        style={{
                          width: 11,
                          height: 11,
                          borderRadius: 999,
                          backgroundColor: getStatusColor(issue.state),
                          flexShrink: 0
                        }}
                      />
                      <span
                        style={{
                          fontFamily: "var(--vid-font-mono)",
                          fontSize: isVertical ? 19 : 15,
                          color: "var(--vid-muted)",
                          fontVariantNumeric: "tabular-nums",
                          flexShrink: 0
                        }}
                      >
                        {issue.key}
                      </span>
                      <span
                        style={{
                          fontFamily: "var(--vid-font-body)",
                          fontSize: isVertical ? 23 : isSquare ? 18 : 20,
                          fontWeight: 500,
                          color: "var(--vid-ink)",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap"
                        }}
                      >
                        {isZh ? issue.titleZh : issue.titleEn}
                      </span>
                    </div>

                    <div style={{ display: "flex", alignItems: "center", gap: 12, flexShrink: 0 }}>
                      <span
                        style={{
                          padding: "4px 10px",
                          borderRadius: 4,
                          border: "1px solid var(--vid-border)",
                          backgroundColor: "var(--vid-surface)",
                          fontFamily: "var(--vid-font-mono)",
                          fontSize: isVertical ? 16 : 13,
                          color: "var(--vid-ink)"
                        }}
                      >
                        {isZh ? issue.statusZh : issue.statusEn}
                      </span>
                      <span
                        style={{
                          width: 30,
                          height: 30,
                          borderRadius: 999,
                          border: "1px solid var(--vid-border)",
                          backgroundColor: "var(--vid-elevated)",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontFamily: "var(--vid-font-mono)",
                          fontSize: 12,
                          fontWeight: 600,
                          color: "var(--vid-muted)"
                        }}
                      >
                        {issue.owner}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Deterministic Simulated Precision Cursor + Click Ripple (Exact Pixel Coordinates) */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            left: cursorX,
            top: cursorY,
            opacity: cursorOpacity,
            pointerEvents: "none",
            zIndex: 10,
            transform: `scale(${clickPressScale})`,
            transformOrigin: "0 0"
          }}
        >
          {clickRipple > 0 && clickRipple < 1 ? (
            <div
              style={{
                position: "absolute",
                left: -22,
                top: -22,
                width: 44,
                height: 44,
                borderRadius: 999,
                border: "2px solid var(--vid-accent)",
                opacity: 1 - clickRipple,
                transform: `scale(${0.45 + clickRipple * 1.45})`
              }}
            />
          ) : null}
          <svg
            width="30"
            height="30"
            viewBox="0 0 28 28"
            fill="none"
            style={{ position: "absolute", left: -5, top: -3 }}
          >
            <path
              d="M5 3L22 13.5L14.2 15.6L10.8 23L5 3Z"
              fill="var(--vid-ink)"
              stroke="var(--vid-canvas)"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
