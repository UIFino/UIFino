import { MonolithMark } from "../brand-mark";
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

export function OpeningScene({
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
  const lineOne = readSlot(slots, "lineOne", isZh);

  const enterP = spring({ frame: localFrame, fps, config: { damping: 20, stiffness: 210 } });
  const ruleW = interpolate(localFrame, [0, 32], [0, 1], { easing: Easing.easeOutQuart });
  const titleP = spring({
    frame: localFrame,
    fps,
    delay: 8,
    config: { damping: 19, stiffness: 205 }
  });
  const subP = spring({
    frame: localFrame,
    fps,
    delay: 20,
    config: { damping: 20, stiffness: 195 }
  });
  const fadeOut = interpolate(
    localFrame,
    [durationInFrames - 16, durationInFrames - 2],
    [1, 0],
    { easing: Easing.easeOutCubic }
  );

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
        opacity: (0.45 + 0.55 * enterP) * fadeOut,
        boxSizing: "border-box"
      }}
    >
      {/* Swiss 2px Top Ink Masthead */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div
          style={{
            width: `${Math.round(ruleW * 100)}%`,
            height: 2,
            backgroundColor: "var(--vid-ink)"
          }}
        />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <MonolithMark size={isVertical ? 36 : 32} />
            <span
              style={{
                fontFamily: "var(--vid-font-display)",
                fontSize: isVertical ? 24 : 20,
                fontWeight: 800,
                letterSpacing: "-0.02em",
                color: "var(--vid-ink)"
              }}
            >
              {brandName}
            </span>
          </div>

          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              fontFamily: "var(--vid-font-mono)",
              fontSize: isVertical ? 17 : 14,
              fontWeight: 700,
              letterSpacing: "0.06em",
              color: "var(--vid-ink)"
            }}
          >
            <span
              style={{
                width: 10,
                height: 10,
                backgroundColor: "var(--vid-accent)"
              }}
            />
            <span>{isZh ? "第 14 期 · 冬季特辑" : "ISSUE 14 · WINTER"}</span>
          </div>
        </div>
      </div>

      {/* Asymmetric Giant Editorial Manifesto */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: isVertical || isSquare ? "1fr" : "2.4fr 1fr",
          alignItems: "end",
          gap: isVertical ? 36 : 32
        }}
      >
        <div style={{ overflow: "hidden" }}>
          <div
            style={{
              fontFamily: "var(--vid-font-mono)",
              fontSize: isVertical ? 18 : 14,
              fontWeight: 700,
              letterSpacing: "0.08em",
              color: "var(--vid-accent-text)",
              marginBottom: 18
            }}
          >
            {isZh ? "建筑与工业排印季刊" : "ARCHITECTURE & INDUSTRIAL QUARTERLY"}
          </div>
          <h1
            style={{
              margin: 0,
              fontFamily: "var(--vid-font-display)",
              fontSize: isVertical ? 84 : isSquare ? 78 : 112,
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: isZh ? "-0.03em" : "-0.045em",
              color: "var(--vid-ink)",
              transform: `translateY(${(1 - titleP) * 58}px)`,
              opacity: 0.35 + 0.65 * titleP
            }}
          >
            {lineOne}
          </h1>
        </div>

        {/* Asymmetric Right Print Colophon */}
        <div
          style={{
            borderTop: "2px solid var(--vid-ink)",
            paddingTop: 18,
            display: "flex",
            flexDirection: "column",
            gap: 10,
            opacity: 0.4 + 0.6 * subP,
            transform: `translateY(${(1 - subP) * 14}px)`
          }}
        >
          <div
            style={{
              fontFamily: "var(--vid-font-mono)",
              fontSize: isVertical ? 17 : 14,
              fontWeight: 700,
              color: "var(--vid-ink)"
            }}
          >
            {isZh ? "编辑部序言" : "EDITORIAL NOTE"}
          </div>
          <p
            style={{
              margin: 0,
              fontSize: isVertical ? 21 : 17,
              lineHeight: 1.5,
              color: "var(--vid-muted)"
            }}
          >
            {isZh
              ? "摒弃多余装饰，用严谨网格、真实纸张与比例关系记录当代空间与器物。"
              : "Stripping away ornament to document contemporary space and objects through pure grid and proportion."}
          </p>
        </div>
      </div>

      {/* Bottom Swiss 2px Colophon Strip */}
      <div
        style={{
          paddingTop: 18,
          borderTop: "2px solid var(--vid-ink)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontFamily: "var(--vid-font-mono)",
          fontSize: isVertical ? 16 : 14,
          color: "var(--vid-muted)",
          letterSpacing: "0.05em"
        }}
      >
        <span>ZÜRICH · BASEL · TOKYO</span>
        <span>240 PP · 130 GSM UNCOATED</span>
      </div>
    </div>
  );
}
