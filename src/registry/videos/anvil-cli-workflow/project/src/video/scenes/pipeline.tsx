import { AnvilMark } from "../brand-mark";
import { readSlot } from "../config";
import { Easing, interpolate, spring } from "../motion";
import type { SceneCommonProps } from "./typein";

interface PipelineStage {
  readonly id: string;
  readonly labelZh: string;
  readonly labelEn: string;
  readonly detailZh: string;
  readonly detailEn: string;
  readonly start: number;
  readonly end: number;
  readonly durationSec: number;
}

const STAGES: readonly PipelineStage[] = [
  {
    id: "deps",
    labelZh: "依赖图拓扑校验",
    labelEn: "Dependency Graph",
    detailZh: "14/14 锁文件哈希一致",
    detailEn: "14/14 lockfile hashes verified",
    start: 8,
    end: 50,
    durationSec: 0.18
  },
  {
    id: "typecheck",
    labelZh: "静态类型严格检查",
    labelEn: "TypeScript Strict",
    detailZh: "0 类型错误 · 跳过 11 个未变包",
    detailEn: "0 errors · 11 unchanged packages skipped",
    start: 46,
    end: 96,
    durationSec: 0.41
  },
  {
    id: "bundle",
    labelZh: "多包增量编译打包",
    labelEn: "Incremental Bundle",
    detailZh: "12/14 命中内容缓存 · 仅重编 2 包",
    detailEn: "12/14 content-cache hits · 2 rebuilt",
    start: 90,
    end: 146,
    durationSec: 0.62
  },
  {
    id: "sign",
    labelZh: "产物校验和签名",
    labelEn: "Artifact SHA-256 Sign",
    detailZh: "生成确定性构建清单 manifest.json",
    detailEn: "Signed deterministic manifest.json",
    start: 140,
    end: 184,
    durationSec: 0.19
  }
];

export function PipelineScene({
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

  const toolName = readSlot(slots, "toolName", isZh);
  const speedStat = readSlot(slots, "speedStat", isZh);

  const enterP = spring({ frame: localFrame, fps, config: { damping: 20, stiffness: 185 } });
  const fadeOut = interpolate(
    localFrame,
    [durationInFrames - 18, durationInFrames - 2],
    [1, 0],
    { easing: Easing.easeOutCubic }
  );

  const allDone = localFrame >= 184;
  const totalElapsed = interpolate(localFrame, [8, 184], [0.04, 1.4], {
    easing: Easing.easeOutCubic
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
        gap: isVertical ? 24 : 20,
        opacity: (0.42 + 0.58 * enterP) * fadeOut,
        boxSizing: "border-box"
      }}
    >
      {/* Top concise command header */}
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
              fontFamily: "var(--vid-font-mono)",
              fontSize: isVertical ? 17 : 14,
              color: "var(--vid-muted)"
            }}
          >
            · $ anvil run build --verify
          </span>
        </div>

        <div
          style={{
            padding: "6px 14px",
            borderRadius: "var(--vid-radius)",
            border: `1px solid ${allDone ? "var(--vid-ok)" : "var(--vid-border)"}`,
            backgroundColor: "var(--vid-surface)",
            fontFamily: "var(--vid-font-mono)",
            fontSize: isVertical ? 18 : 15,
            fontWeight: 700,
            fontVariantNumeric: "tabular-nums",
            color: allDone ? "var(--vid-ok)" : "var(--vid-ink)"
          }}
        >
          {totalElapsed.toFixed(2)}s
        </div>
      </div>

      {/* Main Terminal Pipeline Frame */}
      <div
        style={{
          flex: 1,
          minHeight: 0,
          borderRadius: "var(--vid-radius)",
          border: "1px solid var(--vid-border)",
          backgroundColor: "var(--vid-surface)",
          padding: isVertical ? "28px 24px" : isSquare ? "24px 24px" : "30px 34px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: isVertical ? 20 : 16,
          boxSizing: "border-box"
        }}
      >
        {/* Stage List */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: isVertical ? 20 : 16,
            flex: 1,
            justifyContent: "space-between"
          }}
        >
          {STAGES.map((stage, idx) => {
            const pct = interpolate(localFrame, [stage.start, stage.end], [0, 1], {
              easing: Easing.easeOutQuart
            });
            const isStarted = localFrame >= stage.start;
            const isDone = localFrame >= stage.end;
            const sec = stage.durationSec * pct;

            return (
              <div
                key={stage.id}
                style={{
                  flex: 1,
                  padding: isVertical ? "20px 20px" : "18px 22px",
                  borderRadius: "var(--vid-radius)",
                  border: `1px solid ${
                    isDone ? "var(--vid-ok)" : isStarted ? "var(--vid-accent)" : "var(--vid-border)"
                  }`,
                  backgroundColor: "var(--vid-canvas)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: isVertical ? 14 : 11,
                  opacity: isStarted ? 1 : 0.45,
                  boxSizing: "border-box"
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 12
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span
                      style={{
                        width: 24,
                        height: 24,
                        borderRadius: "var(--vid-radius)",
                        border: isDone ? "1px solid var(--vid-ok)" : "1px solid transparent",
                        backgroundColor: isDone
                          ? "var(--vid-surface)"
                          : isStarted
                            ? "var(--vid-accent)"
                            : "var(--vid-elevated)",
                        color: isDone
                          ? "var(--vid-ok)"
                          : isStarted
                            ? "var(--vid-accent-fg)"
                            : "var(--vid-muted)",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: "var(--vid-font-mono)",
                        fontSize: 13,
                        fontWeight: 800,
                        flexShrink: 0,
                        boxSizing: "border-box"
                      }}
                    >
                      {isDone ? "✓" : `0${idx + 1}`}
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--vid-font-display)",
                        fontSize: isVertical ? 23 : 20,
                        fontWeight: 700,
                        color: "var(--vid-ink)"
                      }}
                    >
                      {isZh ? stage.labelZh : stage.labelEn}
                    </span>
                    {!isVertical ? (
                      <span
                        style={{
                          fontFamily: "var(--vid-font-mono)",
                          fontSize: 14,
                          color: "var(--vid-muted)"
                        }}
                      >
                        — {isZh ? stage.detailZh : stage.detailEn}
                      </span>
                    ) : null}
                  </div>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      fontFamily: "var(--vid-font-mono)",
                      fontSize: isVertical ? 18 : 15,
                      fontVariantNumeric: "tabular-nums"
                    }}
                  >
                    <span style={{ color: isDone ? "var(--vid-ok)" : "var(--vid-muted)", fontWeight: 700 }}>
                      {Math.round(pct * 100)}%
                    </span>
                    <span style={{ color: "var(--vid-ink)", minWidth: 56, textAlign: "right" }}>
                      {sec.toFixed(2)}s
                    </span>
                  </div>
                </div>

                {/* Progress Bar Track */}
                <div
                  style={{
                    width: "100%",
                    height: isVertical ? 9 : 8,
                    borderRadius: 999,
                    backgroundColor: "var(--vid-elevated)",
                    overflow: "hidden"
                  }}
                >
                  <div
                    style={{
                      width: `${Math.round(pct * 100)}%`,
                      height: "100%",
                      backgroundColor: isDone ? "var(--vid-ok)" : "var(--vid-accent)"
                    }}
                  />
                </div>

                {isVertical ? (
                  <div
                    style={{
                      fontFamily: "var(--vid-font-mono)",
                      fontSize: 15,
                      color: "var(--vid-muted)"
                    }}
                  >
                    {isZh ? stage.detailZh : stage.detailEn}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>

        {/* Bottom Completion Summary Banner */}
        <div
          style={{
            padding: isVertical ? "18px 20px" : "16px 22px",
            borderRadius: "var(--vid-radius)",
            border: `1px solid ${allDone ? "var(--vid-ok)" : "var(--vid-border)"}`,
            backgroundColor: "var(--vid-elevated)",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
            fontFamily: "var(--vid-font-mono)"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span
              style={{
                width: 9,
                height: 9,
                borderRadius: 999,
                backgroundColor: allDone ? "var(--vid-ok)" : "var(--vid-accent)"
              }}
            />
            <span
              style={{
                fontSize: isVertical ? 20 : 17,
                fontWeight: 700,
                color: allDone ? "var(--vid-ok)" : "var(--vid-ink)"
              }}
            >
              {allDone
                ? isZh
                  ? `✓ 全量构建通过 · ${speedStat}`
                  : `✓ Build Verified · ${speedStat}`
                : isZh
                  ? "正在并行编排 8 路工作线程…"
                  : "Orchestrating 8 parallel workers…"}
            </span>
          </div>

          <span
            style={{
              fontSize: isVertical ? 16 : 14,
              color: "var(--vid-muted)",
              fontVariantNumeric: "tabular-nums"
            }}
          >
            {isZh ? "缓存命中 85.7% · SHA-256 已校验" : "85.7% CACHE HIT · SHA-256 VERIFIED"}
          </span>
        </div>
      </div>
    </div>
  );
}
