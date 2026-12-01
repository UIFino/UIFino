import { KestrelMark } from "../brand-mark";
import { readSlot } from "../config";
import { spring } from "../motion";
import type { SceneCommonProps } from "./hook";

export function OutroScene({
  localFrame,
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
  const headline = readSlot(slots, "headline", isZh);
  const siteUrl = readSlot(slots, "siteUrl", isZh);

  const logoP = spring({ frame: localFrame, fps, delay: 4, config: { damping: 18, stiffness: 170 } });
  const titleP = spring({ frame: localFrame, fps, delay: 16, config: { damping: 18, stiffness: 165 } });
  const ctaP = spring({ frame: localFrame, fps, delay: 30, config: { damping: 19, stiffness: 175 } });
  const footP = spring({ frame: localFrame, fps, delay: 46, config: { damping: 20, stiffness: 160 } });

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
        textAlign: "center"
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: isVertical ? 36 : 28,
          maxWidth: isVertical ? 880 : 1240,
          padding: isVertical ? "68px 46px" : isSquare ? "52px 46px" : "60px 88px",
          backgroundColor: "var(--vid-surface)",
          border: "1px solid var(--vid-border)",
          borderRadius: "var(--vid-radius)"
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            opacity: 0.35 + 0.65 * logoP,
            transform: `scale(${0.9 + logoP * 0.1})`
          }}
        >
          <KestrelMark size={isVertical ? 56 : 48} />
          <span
            style={{
              fontFamily: "var(--vid-font-display)",
              fontSize: isVertical ? 60 : isSquare ? 50 : 58,
              fontWeight: 700,
              letterSpacing: "-0.035em",
              color: "var(--vid-ink)"
            }}
          >
            {brandName}
          </span>
        </div>

        <p
          style={{
            margin: 0,
            fontFamily: "var(--vid-font-body)",
            fontSize: isVertical ? 34 : isSquare ? 28 : 34,
            fontWeight: 500,
            lineHeight: 1.35,
            color: "var(--vid-muted)",
            opacity: titleP,
            transform: `translateY(${(1 - titleP) * 20}px)`
          }}
        >
          {headline}
        </p>

        {/* High-contrast accessible URL CTA Pill */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 14,
            padding: isVertical ? "22px 44px" : "18px 38px",
            borderRadius: 999,
            backgroundColor: "var(--vid-accent)",
            color: "var(--vid-accent-fg)",
            fontFamily: "var(--vid-font-mono)",
            fontSize: isVertical ? 30 : isSquare ? 24 : 26,
            fontWeight: 700,
            letterSpacing: "-0.01em",
            opacity: ctaP,
            transform: `translateY(${(1 - ctaP) * 18}px)`
          }}
        >
          <span>{siteUrl}</span>
          <span aria-hidden="true">→</span>
        </div>

        <div
          style={{
            fontFamily: "var(--vid-font-mono)",
            fontSize: isVertical ? 20 : 16,
            color: "var(--vid-muted)",
            opacity: footP
          }}
        >
          {isZh ? "现已面向产品与研发团队开放试用" : "Available today for product & engineering teams"}
        </div>
      </div>
    </div>
  );
}
