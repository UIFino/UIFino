import { AnvilMark } from "../brand-mark";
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

export function TypeInScene({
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
  const installCmd = readSlot(slots, "installCmd", isZh);
  const headline = readSlot(slots, "headline", isZh);

  const enterP = spring({ frame: localFrame, fps, config: { damping: 20, stiffness: 185 } });
  const fadeOut = interpolate(
    localFrame,
    [durationInFrames - 20, durationInFrames - 2],
    [1, 0],
    { easing: Easing.easeOutCubic }
  );

  // Deterministic character-by-character typing + frame-driven cursor blink (zero CSS animation)
  const enterFrame = 114;
  const typedLen = Math.floor(
    interpolate(localFrame, [16, 102], [0, installCmd.length], { easing: Easing.linear })
  );
  const visibleCmd = installCmd.slice(0, typedLen);
  const cursorBlinkOpacity = Math.floor(localFrame / 16) % 2 === 0 ? 1 : 0.14;
  const enterHitActive = localFrame >= enterFrame - 4 && localFrame <= enterFrame + 18;
  const hasExecuted = localFrame >= enterFrame;

  const initLines = isZh
    ? [
        { tag: "[1/3]", text: "识别 14 个工作区子包（pnpm-workspace.yaml）", meta: "18ms" },
        { tag: "[2/3]", text: "挂载本地内容寻址缓存目录（.anvil/store）", meta: "24ms" },
        { tag: "[3/3]", text: "生成 anvil.config.ts 并启用 SHA-256 校验", meta: "11ms" }
      ]
    : [
        { tag: "[1/3]", text: "Detected 14 workspace packages (pnpm-workspace.yaml)", meta: "18ms" },
        { tag: "[2/3]", text: "Mounted content-addressable cache (.anvil/store)", meta: "24ms" },
        { tag: "[3/3]", text: "Generated anvil.config.ts with SHA-256 verify", meta: "11ms" }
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
        justifyContent: "center",
        gap: isVertical ? 36 : 28,
        opacity: (0.42 + 0.58 * enterP) * fadeOut,
        boxSizing: "border-box"
      }}
    >
      {/* Top minimal masthead & single-string headline */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: isVertical ? 18 : 14
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "6px 14px",
            borderRadius: "var(--vid-radius)",
            border: "1px solid var(--vid-border)",
            backgroundColor: "var(--vid-surface)"
          }}
        >
          <AnvilMark size={24} />
          <span
            style={{
              fontFamily: "var(--vid-font-mono)",
              fontSize: isVertical ? 18 : 15,
              fontWeight: 700,
              color: "var(--vid-ink)"
            }}
          >
            {toolName}
          </span>
          <span style={{ color: "var(--vid-border)" }}>|</span>
          <span
            style={{
              fontFamily: "var(--vid-font-mono)",
              fontSize: isVertical ? 16 : 13,
              color: "var(--vid-muted)"
            }}
          >
            v2.1 · MIT
          </span>
        </div>

        <h1
          style={{
            margin: 0,
            fontFamily: "var(--vid-font-display)",
            fontSize: isVertical ? 54 : isSquare ? 50 : 62,
            fontWeight: 700,
            lineHeight: 1.12,
            letterSpacing: isZh ? "-0.02em" : "-0.04em",
            color: "var(--vid-ink)"
          }}
        >
          {headline}
        </h1>
      </div>

      {/* High-craft Monochrome Terminal Window */}
      <div
        style={{
          width: isVertical ? "100%" : isSquare ? "100%" : 1240,
          margin: "0 auto",
          borderRadius: "var(--vid-radius)",
          border: "1px solid var(--vid-border)",
          backgroundColor: "var(--vid-surface)",
          overflow: "hidden",
          transform: `translateY(${(1 - enterP) * 20}px)`,
          boxSizing: "border-box"
        }}
      >
        {/* Terminal Chrome */}
        <div
          style={{
            height: isVertical ? 60 : 52,
            padding: "0 20px",
            borderBottom: "1px solid var(--vid-border)",
            backgroundColor: "var(--vid-elevated)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            boxSizing: "border-box"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ width: 10, height: 10, borderRadius: 999, backgroundColor: "var(--vid-border)" }} />
            <span style={{ width: 10, height: 10, borderRadius: 999, backgroundColor: "var(--vid-border)" }} />
            <span style={{ width: 10, height: 10, borderRadius: 999, backgroundColor: "var(--vid-border)" }} />
            <span
              style={{
                marginLeft: 10,
                fontFamily: "var(--vid-font-mono)",
                fontSize: isVertical ? 16 : 13,
                color: "var(--vid-muted)"
              }}
            >
              ~/acme-monorepo — zsh
            </span>
          </div>

          <div
            style={{
              padding: "4px 10px",
              borderRadius: "var(--vid-radius)",
              border: "1px solid var(--vid-border)",
              backgroundColor: enterHitActive ? "var(--vid-accent)" : "var(--vid-surface)",
              color: enterHitActive ? "var(--vid-accent-fg)" : "var(--vid-muted)",
              fontFamily: "var(--vid-font-mono)",
              fontSize: isVertical ? 14 : 12,
              fontWeight: 700
            }}
          >
            ↵ Enter
          </div>
        </div>

        {/* Terminal Body */}
        <div
          style={{
            padding: isVertical ? "32px 26px" : "34px 32px",
            minHeight: isVertical ? 480 : isSquare ? 360 : 390,
            display: "flex",
            flexDirection: "column",
            gap: isVertical ? 22 : 18,
            fontFamily: "var(--vid-font-mono)",
            boxSizing: "border-box"
          }}
        >
          {/* Command Prompt Line */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 10,
              fontSize: isVertical ? 25 : isSquare ? 24 : 28,
              fontWeight: 600,
              lineHeight: 1.4
            }}
          >
            <span style={{ color: "var(--vid-ok)" }}>❯</span>
            <span style={{ color: "var(--vid-ink)" }}>{visibleCmd}</span>
            {!hasExecuted ? (
              <span
                style={{
                  display: "inline-block",
                  width: isVertical ? 13 : 14,
                  height: isVertical ? 28 : 30,
                  backgroundColor: "var(--vid-accent)",
                  opacity: cursorBlinkOpacity,
                  verticalAlign: "middle"
                }}
              />
            ) : null}
          </div>

          {/* Structured Init Output after Enter */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: isVertical ? 18 : 14,
              paddingTop: 12,
              borderTop: hasExecuted ? "1px solid var(--vid-border)" : "1px solid transparent"
            }}
          >
            {initLines.map((line, idx) => {
              const lineStart = enterFrame + 6 + idx * 14;
              const lineP = spring({
                frame: localFrame,
                fps,
                delay: lineStart,
                config: { damping: 22, stiffness: 210 }
              });
              const isVisible = localFrame >= lineStart;
              return (
                <div
                  key={line.tag}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 14,
                    fontSize: isVertical ? 19 : 17,
                    opacity: isVisible ? lineP : 0,
                    transform: `translateY(${(1 - lineP) * 8}px)`
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span style={{ color: "var(--vid-ok)", fontWeight: 700 }}>✓</span>
                    <span style={{ color: "var(--vid-muted)" }}>{line.tag}</span>
                    <span style={{ color: "var(--vid-ink)" }}>{line.text}</span>
                  </div>
                  <span
                    style={{
                      color: "var(--vid-muted)",
                      fontSize: isVertical ? 16 : 14,
                      fontVariantNumeric: "tabular-nums",
                      flexShrink: 0
                    }}
                  >
                    {line.meta}
                  </span>
                </div>
              );
            })}

            {/* Final Ready Strip */}
            {localFrame >= enterFrame + 50 ? (
              <div
                style={{
                  marginTop: 10,
                  padding: isVertical ? "14px 18px" : "12px 16px",
                  borderRadius: "var(--vid-radius)",
                  border: "1px solid var(--vid-ok)",
                  backgroundColor: "var(--vid-elevated)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 12,
                  fontSize: isVertical ? 18 : 15,
                  opacity: spring({
                    frame: localFrame,
                    fps,
                    delay: enterFrame + 50,
                    config: { damping: 20, stiffness: 190 }
                  })
                }}
              >
                <span style={{ color: "var(--vid-ok)", fontWeight: 700 }}>
                  {isZh ? "✓ 初始化完成，准备编排任务图" : "✓ Workspace initialized — graph ready"}
                </span>
                <span style={{ color: "var(--vid-muted)", fontVariantNumeric: "tabular-nums" }}>
                  53ms
                </span>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
