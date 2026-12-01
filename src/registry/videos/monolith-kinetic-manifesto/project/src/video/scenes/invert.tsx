import { readSlot } from "../config";
import { Easing, interpolate, spring } from "../motion";
import type { SceneCommonProps } from "./opening";

export function InvertScene({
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

  const lineTwo = readSlot(slots, "lineTwo", isZh);

  const enterP = spring({ frame: localFrame, fps, config: { damping: 22, stiffness: 220 } });
  const fadeOut = interpolate(
    localFrame,
    [durationInFrames - 16, durationInFrames - 2],
    [1, 0],
    { easing: Easing.easeOutCubic }
  );

  const beats = isZh
    ? [
        { num: "01", word: "清晰", delay: 6 },
        { num: "02", word: "节制", delay: 34 },
        { num: "03", word: "恒久", delay: 62 }
      ]
    : [
        { num: "01", word: "CLARITY", delay: 6 },
        { num: "02", word: "RESTRAINT", delay: 34 },
        { num: "03", word: "PERMANENCE", delay: 62 }
      ];

  const quoteP = spring({
    frame: localFrame,
    fps,
    delay: 82,
    config: { damping: 20, stiffness: 200 }
  });

  // True high-contrast inversion using --vid-ink backdrop + --vid-canvas typography (AA+ in BOTH dark/light & all skins!)
  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        padding: `${padY}px ${padX}px`,
        backgroundColor: "var(--vid-ink)",
        color: "var(--vid-canvas)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        opacity: (0.45 + 0.55 * enterP) * fadeOut,
        boxSizing: "border-box"
      }}
    >
      {/* Top inverted header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          paddingBottom: 16,
          borderBottom: "2px solid var(--vid-canvas)",
          fontFamily: "var(--vid-font-mono)",
          fontSize: isVertical ? 17 : 14,
          fontWeight: 700,
          letterSpacing: "0.08em"
        }}
      >
        <span>{isZh ? "三项出版信条" : "THREE EDITORIAL PRINCIPLES"}</span>
        <span>03 / 04</span>
      </div>

      {/* Three Punchy Rhythmic Beat Words */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: isVertical ? "1fr" : "repeat(3, 1fr)",
          gap: isVertical ? 28 : 26
        }}
      >
        {beats.map((beat) => {
          const p = spring({
            frame: localFrame,
            fps,
            delay: beat.delay,
            config: { damping: 18, stiffness: 225 }
          });
          return (
            <div
              key={beat.num}
              style={{
                borderTop: "2px solid var(--vid-canvas)",
                paddingTop: isVertical ? 20 : 24,
                display: "flex",
                flexDirection: "column",
                gap: isVertical ? 14 : 18,
                opacity: 0.2 + 0.8 * p,
                transform: `translateY(${(1 - p) * 24}px)`
              }}
            >
              <span
                style={{
                  alignSelf: "flex-start",
                  padding: "4px 10px",
                  backgroundColor: "var(--vid-accent)",
                  color: "var(--vid-accent-fg)",
                  fontFamily: "var(--vid-font-mono)",
                  fontSize: isVertical ? 18 : 15,
                  fontWeight: 800
                }}
              >
                {beat.num}
              </span>
              <span
                style={{
                  fontFamily: "var(--vid-font-display)",
                  fontSize: isVertical ? 76 : isSquare ? 54 : 84,
                  fontWeight: 800,
                  lineHeight: 1.02,
                  letterSpacing: isZh ? "-0.02em" : "-0.04em",
                  color: "var(--vid-canvas)"
                }}
              >
                {beat.word}
              </span>
            </div>
          );
        })}
      </div>

      {/* Bottom Inverted Manifesto Line */}
      <div
        style={{
          paddingTop: 22,
          borderTop: "3px solid var(--vid-accent)",
          display: "flex",
          flexDirection: isVertical ? "column" : "row",
          alignItems: isVertical ? "flex-start" : "baseline",
          justifyContent: "space-between",
          gap: 16,
          opacity: 0.35 + 0.65 * quoteP,
          transform: `translateY(${(1 - quoteP) * 14}px)`
        }}
      >
        <div
          style={{
            fontFamily: "var(--vid-font-display)",
            fontSize: isVertical ? 42 : isSquare ? 36 : 48,
            fontWeight: 700,
            lineHeight: 1.15,
            letterSpacing: isZh ? "-0.02em" : "-0.03em",
            color: "var(--vid-canvas)"
          }}
        >
          {lineTwo}
        </div>
        <span
          style={{
            fontFamily: "var(--vid-font-mono)",
            fontSize: isVertical ? 16 : 14,
            opacity: 0.78,
            whiteSpace: "nowrap"
          }}
        >
          MONOLITH · NO. 14
        </span>
      </div>
    </div>
  );
}
