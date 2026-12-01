import { AnvilMark } from "../brand-mark";
import { readSlot } from "../config";
import { Easing, interpolate, spring } from "../motion";
import type { SceneCommonProps } from "./typein";

interface ConfigCodeLine {
  readonly num: number;
  readonly code: string;
  readonly group: 0 | 1 | 2 | -1;
}

const CONFIG_LINES: readonly ConfigCodeLine[] = [
  { num: 1, code: 'import { defineConfig } from "anvil";', group: -1 },
  { num: 2, code: "", group: -1 },
  { num: 3, code: "export default defineConfig({", group: -1 },
  { num: 4, code: '  inputs: ["src/**", "package.json"],', group: 0 },
  { num: 5, code: '  outputs: ["dist/**"],', group: 0 },
  { num: 6, code: '  cache: "content-hash",', group: 1 },
  { num: 7, code: '  verify: "sha256",', group: 1 },
  { num: 8, code: "  strictLockfile: true,", group: 1 },
  { num: 9, code: "  concurrency: 8,", group: 2 },
  { num: 10, code: "  failFast: true,", group: 2 },
  { num: 11, code: '  reporter: "compact"', group: 2 },
  { num: 12, code: "});", group: -1 }
];

interface PackageDigestRow {
  readonly pkg: string;
  readonly ms: string;
  readonly status: "HIT" | "BUILT";
  readonly hash: string;
}

const DIGEST_ROWS: readonly PackageDigestRow[] = [
  { pkg: "@acme/core", ms: "112ms", status: "HIT", hash: "8c4a…e91b" },
  { pkg: "@acme/ui", ms: "184ms", status: "HIT", hash: "4f21…7a0d" },
  { pkg: "@acme/schema", ms: "96ms", status: "HIT", hash: "b310…c44e" },
  { pkg: "@acme/web", ms: "620ms", status: "BUILT", hash: "91df…28a3" }
];

export function SpotlightScene({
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
  const isStacked = isVertical || isSquare;
  const padX = Math.round(width * 0.065);
  const padY = Math.round(height * 0.065);

  const toolName = readSlot(slots, "toolName", isZh);
  const speedStat = readSlot(slots, "speedStat", isZh);

  const enterP = spring({ frame: localFrame, fps, config: { damping: 20, stiffness: 185 } });
  const fadeOut = interpolate(
    localFrame,
    [durationInFrames - 20, durationInFrames - 2],
    [1, 0],
    { easing: Easing.easeOutCubic }
  );

  // 3-stage deterministic line-by-line spotlight sweep
  // Stage 0: [0..94] inputs/outputs | Stage 1: [95..195] cache/sha256 (active at posterFrame 635 -> localFrame 175!) | Stage 2: [196..300] concurrency
  const activeStage: 0 | 1 | 2 = localFrame < 95 ? 0 : localFrame < 196 ? 1 : 2;
  const stageLocalFrame =
    activeStage === 0 ? localFrame : activeStage === 1 ? localFrame - 95 : localFrame - 196;
  const panelP = spring({
    frame: stageLocalFrame,
    fps,
    config: { damping: 20, stiffness: 190 }
  });

  const stageTitle =
    activeStage === 0
      ? isZh
        ? "输入指纹扫描"
        : "Input Fingerprint Scan"
      : activeStage === 1
        ? isZh
          ? "内容缓存与 SHA-256 验签"
          : "Content-Hash Cache & SHA-256 Verify"
        : isZh
          ? "8 路并发任务调度"
          : "8-Worker Parallel Scheduler";

  const cacheHitPct = interpolate(localFrame, [95, 165], [52.0, 85.7], {
    easing: Easing.easeOutQuart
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
        justifyContent: "center",
        gap: isVertical ? 22 : 18,
        opacity: (0.42 + 0.58 * enterP) * fadeOut,
        boxSizing: "border-box"
      }}
    >
      {/* Top shot bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <AnvilMark size={isVertical ? 34 : 28} />
          <span
            style={{
              fontFamily: "var(--vid-font-mono)",
              fontSize: isVertical ? 22 : 18,
              fontWeight: 700,
              color: "var(--vid-ink)"
            }}
          >
            {toolName}
          </span>
          <span
            style={{
              fontSize: isVertical ? 17 : 15,
              color: "var(--vid-muted)"
            }}
          >
            · {isZh ? "配置逐行聚光灯与实时输出" : "Config Spotlight & Live Output"}
          </span>
        </div>

        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "6px 14px",
            borderRadius: "var(--vid-radius)",
            border: "1px solid var(--vid-border)",
            backgroundColor: "var(--vid-surface)",
            fontFamily: "var(--vid-font-mono)",
            fontSize: isVertical ? 16 : 13,
            color: "var(--vid-ok)",
            fontWeight: 700
          }}
        >
          <span>●</span>
          <span>{speedStat}</span>
        </div>
      </div>

      {/* Split Workspace: 16:9 Side-by-Side | 9:16 & 1:1 Vertical Top/Bottom Split */}
      <div
        style={{
          flex: 1,
          minHeight: 0,
          display: "grid",
          gridTemplateColumns: isStacked ? "1fr" : "1.14fr 1fr",
          gridTemplateRows: isStacked ? "1fr 1fr" : "1fr",
          gap: isVertical ? 22 : 20
        }}
      >
        {/* Left / Top Pane: anvil.config.ts Line-by-Line Spotlight */}
        <div
          style={{
            borderRadius: "var(--vid-radius)",
            border: "1px solid var(--vid-border)",
            backgroundColor: "var(--vid-surface)",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            boxSizing: "border-box"
          }}
        >
          <div
            style={{
              height: isVertical ? 54 : 48,
              flexShrink: 0,
              padding: "0 20px",
              borderBottom: "1px solid var(--vid-border)",
              backgroundColor: "var(--vid-elevated)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontFamily: "var(--vid-font-mono)",
              fontSize: isVertical ? 16 : 13
            }}
          >
            <span style={{ color: "var(--vid-ink)", fontWeight: 700 }}>anvil.config.ts</span>
            <span style={{ color: "var(--vid-muted)" }}>
              {isZh ? `聚焦块 0${activeStage + 1} / 03` : `FOCUS 0${activeStage + 1} / 03`}
            </span>
          </div>

          <div
            style={{
              flex: 1,
              padding: isVertical ? "18px 0" : isSquare ? "12px 0" : "22px 0",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: isSquare ? 2 : 4,
              fontFamily: "var(--vid-font-mono)",
              fontSize: isVertical ? 20 : isSquare ? 15 : 19,
              lineHeight: isSquare ? 1.4 : 1.55
            }}
          >
            {CONFIG_LINES.map((line) => {
              const isFocused = line.group === activeStage;
              return (
                <div
                  key={line.num}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 18,
                    padding: isSquare ? "2px 18px" : "4px 22px",
                    borderLeft: isFocused
                      ? "3px solid var(--vid-accent)"
                      : "3px solid transparent",
                    backgroundColor: isFocused ? "var(--vid-elevated)" : "transparent",
                    opacity: isFocused ? 1 : 0.34,
                    boxSizing: "border-box"
                  }}
                >
                  <span
                    style={{
                      width: 24,
                      textAlign: "right",
                      color: isFocused ? "var(--vid-accent-text)" : "var(--vid-muted)",
                      fontVariantNumeric: "tabular-nums",
                      flexShrink: 0,
                      fontSize: isVertical ? 16 : isSquare ? 13 : 15
                    }}
                  >
                    {line.num}
                  </span>
                  <span
                    style={{
                      color: isFocused ? "var(--vid-ink)" : "var(--vid-muted)",
                      fontWeight: isFocused ? 600 : 400,
                      whiteSpace: "pre"
                    }}
                  >
                    {line.code || " "}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right / Bottom Pane: Synchronized Structured Verification Output */}
        <div
          style={{
            borderRadius: "var(--vid-radius)",
            border: "1px solid var(--vid-border)",
            backgroundColor: "var(--vid-surface)",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            boxSizing: "border-box"
          }}
        >
          <div
            style={{
              height: isVertical ? 54 : 48,
              flexShrink: 0,
              padding: "0 20px",
              borderBottom: "1px solid var(--vid-border)",
              backgroundColor: "var(--vid-elevated)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontFamily: "var(--vid-font-mono)",
              fontSize: isVertical ? 16 : 13
            }}
          >
            <span style={{ color: "var(--vid-ink)", fontWeight: 700 }}>{stageTitle}</span>
            <span style={{ color: "var(--vid-ok)", fontWeight: 700 }}>PASS</span>
          </div>

          <div
            style={{
              flex: 1,
              padding: isVertical ? "22px 22px" : isSquare ? "14px 20px" : "24px 24px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: isSquare ? 10 : 14,
              opacity: 0.45 + 0.55 * panelP,
              transform: `translateY(${(1 - panelP) * 10}px)`,
              boxSizing: "border-box"
            }}
          >
            {/* Synchronized Telemetry Header Card */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 12
              }}
            >
              <div
                style={{
                  padding: isSquare ? "10px 14px" : "14px 16px",
                  borderRadius: "var(--vid-radius)",
                  border: "1px solid var(--vid-border)",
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
                  {isZh ? "内容缓存命中率" : "CACHE HIT RATE"}
                </div>
                <div
                  style={{
                    marginTop: 6,
                    fontFamily: "var(--vid-font-mono)",
                    fontSize: isVertical ? 36 : isSquare ? 28 : 38,
                    fontWeight: 800,
                    lineHeight: 1,
                    fontVariantNumeric: "tabular-nums",
                    color: "var(--vid-ok)"
                  }}
                >
                  {activeStage === 0 ? "14/14" : `${cacheHitPct.toFixed(1)}%`}
                </div>
              </div>

              <div
                style={{
                  padding: isSquare ? "10px 14px" : "14px 16px",
                  borderRadius: "var(--vid-radius)",
                  border: "1px solid var(--vid-border)",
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
                  {activeStage === 2
                    ? isZh
                      ? "并发线程峰值"
                      : "ACTIVE WORKERS"
                    : isZh
                      ? "签名校验状态"
                      : "DIGEST STATUS"}
                </div>
                <div
                  style={{
                    marginTop: 6,
                    fontFamily: "var(--vid-font-mono)",
                    fontSize: isVertical ? 32 : isSquare ? 26 : 32,
                    fontWeight: 800,
                    lineHeight: 1.1,
                    fontVariantNumeric: "tabular-nums",
                    color: "var(--vid-ink)"
                  }}
                >
                  {activeStage === 2 ? "8 / 8" : "SHA-256 ✓"}
                </div>
              </div>
            </div>

            {/* Package Execution Digest Table */}
            <div style={{ display: "flex", flexDirection: "column", gap: isSquare ? 6 : 10, flex: 1 }}>
              {DIGEST_ROWS.map((row, idx) => {
                const rowP = spring({
                  frame: localFrame,
                  fps,
                  delay: 10 + idx * 8,
                  config: { damping: 20, stiffness: 190 }
                });
                const isHit = row.status === "HIT";
                return (
                  <div
                    key={row.pkg}
                    style={{
                      flex: 1,
                      padding: isSquare ? "8px 14px" : "12px 16px",
                      borderRadius: "var(--vid-radius)",
                      border: "1px solid var(--vid-border)",
                      backgroundColor: "var(--vid-canvas)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 10,
                      fontFamily: "var(--vid-font-mono)",
                      fontSize: isVertical ? 17 : isSquare ? 14 : 15,
                      opacity: 0.4 + 0.6 * rowP,
                      boxSizing: "border-box"
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <span style={{ color: "var(--vid-ok)", fontWeight: 700 }}>✓</span>
                      <span style={{ color: "var(--vid-ink)", fontWeight: 600 }}>{row.pkg}</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <span style={{ color: "var(--vid-muted)", fontSize: isSquare ? 12 : 13 }}>
                        {row.hash}
                      </span>
                      <span
                        style={{
                          padding: "2px 8px",
                          borderRadius: "var(--vid-radius)",
                          border: `1px solid ${isHit ? "var(--vid-ok)" : "var(--vid-border)"}`,
                          color: isHit ? "var(--vid-ok)" : "var(--vid-ink)",
                          fontSize: isSquare ? 11 : 12,
                          fontWeight: 700
                        }}
                      >
                        {row.status}
                      </span>
                      <span
                        style={{
                          color: "var(--vid-ink)",
                          fontVariantNumeric: "tabular-nums",
                          minWidth: 52,
                          textAlign: "right"
                        }}
                      >
                        {row.ms}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Summary Footnote */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                paddingTop: 8,
                borderTop: "1px solid var(--vid-border)",
                fontFamily: "var(--vid-font-mono)",
                fontSize: isVertical ? 15 : 13,
                color: "var(--vid-muted)"
              }}
            >
              <span>{isZh ? "输出确定性：100% 字节一致" : "DETERMINISM: 100% BIT-EXACT"}</span>
              <span style={{ color: "var(--vid-ok)", fontWeight: 700 }}>EXIT 0</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
