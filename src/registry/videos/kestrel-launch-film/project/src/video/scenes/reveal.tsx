import { KestrelMark } from "../brand-mark";
import { readSlot } from "../config";
import { Easing, interpolate, spring } from "../motion";
import type { SceneCommonProps } from "./hook";

export function RevealScene({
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

  const brandName = readSlot(slots, "brandName", isZh);
  const headline = readSlot(slots, "headline", isZh);

  const fadeOut = interpolate(
    localFrame,
    [durationInFrames - 20, durationInFrames - 2],
    [1, 0],
    { easing: Easing.easeOutCubic }
  );

  const crossScale = interpolate(localFrame, [0, 40], [0, 1], {
    easing: Easing.easeOutQuart
  });
  const markP = spring({
    frame: localFrame,
    fps,
    delay: 8,
    config: { damping: 18, stiffness: 175 }
  });
  const titleP = spring({
    frame: localFrame,
    fps,
    delay: 22,
    config: { damping: 19, stiffness: 165 }
  });
  const subP = spring({
    frame: localFrame,
    fps,
    delay: 42,
    config: { damping: 20, stiffness: 170 }
  });

  const titleFontSize = isVertical ? 78 : isSquare ? 66 : 92;
  const subFontSize = isVertical ? 28 : isSquare ? 23 : 26;

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        padding: `${padY}px ${padX}px`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        opacity: fadeOut
      }}
    >
      {/* Architectural 1px horizontal & vertical structural hairlines */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: padX,
          right: padX,
          top: "50%",
          height: 1,
          backgroundColor: "var(--vid-border)",
          opacity: 0.45,
          transform: `scaleX(${crossScale})`,
          transformOrigin: "center"
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: padY,
          bottom: padY,
          left: "50%",
          width: 1,
          backgroundColor: "var(--vid-border)",
          opacity: 0.35,
          transform: `scaleY(${crossScale})`,
          transformOrigin: "center"
        }}
      />

      {/* Center framed brand lockup */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: isVertical ? 34 : 26,
          padding: isVertical ? "60px 44px" : isSquare ? "48px 44px" : "56px 76px",
          backgroundColor: "var(--vid-canvas)",
          border: "1px solid var(--vid-border)",
          borderRadius: "var(--vid-radius)",
          maxWidth: isVertical ? "100%" : isSquare ? 900 : 1380,
          width: isVertical ? "100%" : "auto"
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 14,
            padding: "10px 20px",
            backgroundColor: "var(--vid-surface)",
            border: "1px solid var(--vid-border)",
            borderRadius: 999,
            opacity: 0.35 + 0.65 * markP,
            transform: `scale(${0.92 + markP * 0.08})`
          }}
        >
          <KestrelMark size={28} />
          <span
            style={{
              fontFamily: "var(--vid-font-mono)",
              fontSize: isVertical ? 22 : 19,
              fontWeight: 600,
              color: "var(--vid-ink)"
            }}
          >
            {brandName}
          </span>
          <span
            style={{
              padding: "3px 10px",
              borderRadius: 999,
              backgroundColor: "var(--vid-accent)",
              color: "var(--vid-accent-fg)",
              fontFamily: "var(--vid-font-mono)",
              fontSize: isVertical ? 16 : 14,
              fontWeight: 700
            }}
          >
            {isZh ? "正式发布" : "RELEASE"}
          </span>
        </div>

        {/* Masked display headline reveal */}
        <div style={{ overflow: "hidden", paddingBottom: 6 }}>
          <h1
            style={{
              margin: 0,
              fontFamily: "var(--vid-font-display)",
              fontSize: titleFontSize,
              fontWeight: 600,
              lineHeight: 1.06,
              letterSpacing: "-0.035em",
              color: "var(--vid-ink)",
              opacity: titleP,
              transform: `translateY(${(1 - titleP) * 52}px)`
            }}
          >
            {headline}
          </h1>
        </div>

        <p
          style={{
            margin: 0,
            fontFamily: "var(--vid-font-body)",
            fontSize: subFontSize,
            lineHeight: 1.5,
            color: "var(--vid-muted)",
            maxWidth: isVertical ? 780 : 1020,
            opacity: subP,
            transform: `translateY(${(1 - subP) * 18}px)`
          }}
        >
          {isZh
            ? "迭代规划 · 里程碑节拍 · 自动发版日志，收束于一块安静工作台。"
            : "Cycle planning, milestone burn-up, and automated changelogs in one quiet workspace."}
        </p>
      </div>
    </div>
  );
}
