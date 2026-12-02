import { MotionBlurFilter, ProductFrame3D } from "../cinema-layers";
import {
  clamp,
  evaluateMatchCutMorph,
  evaluateWhipPan,
  expoOut,
  interpolate
} from "../motion";

export interface Beat04WhipMorphProps {
  readonly frame: number;
  readonly width: number;
  readonly height: number;
  readonly aspect: "16:9" | "9:16" | "1:1";
  readonly mode: "dark" | "light";
  readonly isZh: boolean;
  readonly mediaUrl: string;
  readonly siteUrl: string;
  readonly heroMetric: string;
  readonly calloutTitle: string;
  readonly brandName: string;
  readonly blurStrength: number;
}

/**
 * Beat 04: Enters directly on the horizontal directional motion-blur whip-pan from Beat 03,
 * morphs the persistent product frame into sculptural side framing, and slams ONE bold
 * masked kinetic hero metric + takeaway (strict single visual focus, zero PPT card wall).
 */
export function Beat04WhipMorph({
  frame,
  width,
  height,
  aspect,
  mode,
  isZh,
  mediaUrl,
  siteUrl,
  heroMetric,
  calloutTitle,
  brandName,
  blurStrength
}: Beat04WhipMorphProps) {
  if (frame < 642 || frame > 916) return null;

  const isVertical = aspect === "9:16";
  const isSquare = aspect === "1:1";

  // Synchronized horizontal whip-pan landing (F636..F678, peak blur right at F655!)
  const whipIn = evaluateWhipPan(
    clamp((frame - 636) / 42, 0, 1),
    "left",
    Math.max(12, blurStrength * 1.18),
    Math.round(width * 0.82)
  );

  // Subtle pullback exit as Beat 05 light-wipe sweeps across (F880..F914)
  const exitT = clamp((frame - 880) / 34, 0, 1);
  const exitOpacity = 1 - expoOut(exitT);
  const exitScale = 1 - exitT * 0.06;

  // Match-cut container morph settling smoothly after whip arrives (F662..F706)
  const morphP = clamp((frame - 660) / 46, 0, 1);
  const cardFrom = isVertical
    ? { x: 0, y: 80, width: Math.round(width * 0.88), height: Math.round(height * 0.38), radius: 22 }
    : isSquare
      ? { x: 0, y: 40, width: Math.round(width * 0.82), height: Math.round(height * 0.48), radius: 20 }
      : { x: 0, y: 0, width: 960, height: 640, radius: 20 };

  const cardTo = isVertical
    ? { x: 0, y: 0, width: Math.round(width * 0.86), height: Math.round(height * 0.36), radius: 18 }
    : isSquare
      ? { x: 0, y: 0, width: Math.round(width * 0.82), height: Math.round(height * 0.44), radius: 18 }
      : { x: 0, y: 0, width: 820, height: 540, radius: 18 };

  const morphed = evaluateMatchCutMorph(morphP, cardFrom, cardTo);

  // Kinetic masked typography slam (type-mask-slam) staggered cleanly after whip stabilizes
  const slamMetric = expoOut(clamp((frame - 674) / 32, 0, 1));
  const slamSub = expoOut(clamp((frame - 684) / 30, 0, 1));
  const barWidthPct = interpolate(frame, [690, 742], [0, 100], expoOut);

  const combinedOpacity = whipIn.incomingOpacity * exitOpacity;
  const metricSize = isVertical ? 116 : isSquare ? 104 : 138;
  const titleSize = isVertical ? 40 : isSquare ? 36 : 44;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 16,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: isVertical ? "8% 7%" : isSquare ? "7%" : "7% 6.5%",
        opacity: combinedOpacity,
        pointerEvents: "none"
      }}
    >
      <MotionBlurFilter
        id="beat04-whip-in"
        blurX={whipIn.blurX}
        blurY={0}
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: isVertical || isSquare ? "column" : "row",
          alignItems: "center",
          justifyContent: "center",
          gap: isVertical ? 64 : isSquare ? 42 : 76,
          transform: `translate3d(${whipIn.incomingOffsetX.toFixed(2)}px, 0, 0) scale(${(whipIn.scale * exitScale).toFixed(4)})`
        }}
      >
        {/* Continuous real product frame morphed into sculptural left/top 3D card */}
        <div
          style={{
            flexShrink: 0,
            transform: isVertical || isSquare
              ? "perspective(1350px) rotateX(6deg)"
              : "perspective(1350px) rotateY(10deg) rotateX(3deg)"
          }}
        >
          <ProductFrame3D
            mediaUrl={mediaUrl}
            alt={isZh ? "连续分镜产品界面" : "Continuous product showcase frame"}
            mode={mode}
            width={Math.round(morphed.width)}
            height={Math.round(morphed.height)}
            radius={Math.round(morphed.radius)}
            chromeTitle={siteUrl}
            scrollY={28}
            sheenProgress={clamp((frame - 715) / 72, 0, 1)}
          />
        </div>

        {/* Single bold kinetic impact statement — zero cluttered multi-card dashboard */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: isVertical || isSquare ? "center" : "flex-start",
            textAlign: isVertical || isSquare ? "center" : "left",
            minWidth: 0,
            maxWidth: isVertical ? 880 : isSquare ? 820 : 660
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "6px 14px",
              borderRadius: 999,
              border: "1px solid var(--vid-border)",
              background: "var(--vid-surface)",
              marginBottom: 22,
              opacity: slamSub
            }}
          >
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: 999,
                background: "var(--vid-accent)"
              }}
            />
            <span
              style={{
                color: "var(--vid-accent-text)",
                fontFamily: "var(--vid-font-mono)",
                fontSize: 15,
                fontWeight: 600,
                letterSpacing: "0.06em",
                textTransform: "uppercase"
              }}
            >
              {brandName}
            </span>
          </div>

          {/* Masked baseline slam metric */}
          <div style={{ overflow: "hidden", paddingBottom: 6 }}>
            <div
              style={{
                fontFamily: "var(--vid-font-display)",
                fontSize: metricSize,
                fontWeight: 800,
                lineHeight: 0.96,
                letterSpacing: `${(-0.045 + (1 - slamMetric) * 0.04).toFixed(3)}em`,
                fontVariantNumeric: "tabular-nums",
                color: "var(--vid-ink)",
                transform: `translate3d(0, ${((1 - slamMetric) * 112).toFixed(2)}%, 0)`
              }}
            >
              {heroMetric}
            </div>
          </div>

          {/* Staggered masked impact line */}
          <div style={{ overflow: "hidden", marginTop: 18 }}>
            <div
              style={{
                fontFamily: "var(--vid-font-display)",
                fontSize: titleSize,
                fontWeight: 600,
                lineHeight: 1.2,
                letterSpacing: "-0.02em",
                color: "var(--vid-muted)",
                transform: `translate3d(0, ${((1 - slamSub) * 105).toFixed(2)}%, 0)`
              }}
            >
              {calloutTitle}
            </div>
          </div>

          {/* Crisp calibrated horizon accent bar */}
          <div
            style={{
              marginTop: 32,
              width: isVertical || isSquare ? 260 : 320,
              height: 3,
              background: "var(--vid-border)",
              borderRadius: 999,
              overflow: "hidden"
            }}
          >
            <div
              style={{
                width: `${barWidthPct.toFixed(2)}%`,
                height: "100%",
                background: "var(--vid-accent)"
              }}
            />
          </div>

          <div
            style={{
              marginTop: 14,
              color: "var(--vid-muted)",
              fontFamily: "var(--vid-font-mono)",
              fontSize: 15.5,
              letterSpacing: "0.04em",
              opacity: slamSub
            }}
          >
            {isZh
              ? "纯代码确定性渲染 · 零版权商业限制"
              : "DETERMINISTIC CODE CINEMA · ZERO LICENSE LOCK"}
          </div>
        </div>
      </MotionBlurFilter>
    </div>
  );
}
