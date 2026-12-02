import { ApertureMark } from "../brand-mark";
import { clamp, evaluateLightWipe, expoOut, interpolate } from "../motion";

export interface Beat05OutroProps {
  readonly frame: number;
  readonly aspect: "16:9" | "9:16" | "1:1";
  readonly isZh: boolean;
  readonly brandName: string;
  readonly openingLine: string;
  readonly siteUrl: string;
}

/**
 * Beat 05: Diagonal specular light-wipe reveal, optical shutter aperture settling,
 * crisp brandName lockup (first copy slot), and solid-accent URL CTA pill with 2.0s hold.
 */
export function Beat05Outro({
  frame,
  aspect,
  isZh,
  brandName,
  openingLine,
  siteUrl
}: Beat05OutroProps) {
  if (frame < 880) return null;

  const isVertical = aspect === "9:16";
  const isSquare = aspect === "1:1";

  const wipe = evaluateLightWipe(clamp((frame - 884) / 36, 0, 1));
  const settle = expoOut(clamp((frame - 892) / 38, 0, 1));
  const ctaSettle = expoOut(clamp((frame - 906) / 34, 0, 1));
  const bladeRotate = interpolate(frame, [888, 948], [38, 0], expoOut);
  const pullbackScale = 1.07 - settle * 0.07;

  const titleSize = isVertical ? 76 : isSquare ? 72 : 96;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 25,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: isVertical ? "10% 8%" : "8%",
        clipPath: wipe.clipPath,
        pointerEvents: "none"
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          maxWidth: isVertical ? 880 : 1240,
          transform: `scale(${pullbackScale.toFixed(4)})`
        }}
      >
        <div
          style={{
            marginBottom: 28,
            opacity: settle,
            transform: `translate3d(0, ${((1 - settle) * 20).toFixed(2)}px, 0)`
          }}
        >
          <ApertureMark size={isVertical ? 80 : 76} bladeRotateDeg={bladeRotate} />
        </div>

        {/* Masked Brand Lockup (First Slot — always verified on Outro preview frame) */}
        <div style={{ overflow: "hidden", paddingBottom: 8 }}>
          <h2
            style={{
              margin: 0,
              fontFamily: "var(--vid-font-display)",
              fontSize: titleSize,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.032em",
              color: "var(--vid-ink)",
              transform: `translate3d(0, ${((1 - settle) * 105).toFixed(2)}%, 0)`
            }}
          >
            {brandName}
          </h2>
        </div>

        <p
          style={{
            margin: "20px 0 0",
            maxWidth: isVertical ? 760 : 840,
            fontFamily: "var(--vid-font-body)",
            fontSize: isVertical ? 26 : 24,
            lineHeight: 1.45,
            color: "var(--vid-muted)",
            opacity: ctaSettle,
            transform: `translate3d(0, ${((1 - ctaSettle) * 16).toFixed(2)}px, 0)`
          }}
        >
          {openingLine}
        </p>

        {/* High-contrast solid-accent URL CTA pill */}
        <div
          style={{
            marginTop: 40,
            display: "inline-flex",
            alignItems: "center",
            gap: 14,
            padding: isVertical ? "16px 34px" : "15px 32px",
            borderRadius: 999,
            background: "var(--vid-accent)",
            color: "var(--vid-accent-fg)",
            fontFamily: "var(--vid-font-mono)",
            fontSize: isVertical ? 22 : 20,
            fontWeight: 700,
            letterSpacing: "0.02em",
            boxShadow: "0 20px 54px color-mix(in srgb, var(--vid-accent) 36%, transparent)",
            opacity: ctaSettle,
            transform: `translate3d(0, ${((1 - ctaSettle) * 18).toFixed(2)}px, 0)`
          }}
        >
          <span>{siteUrl}</span>
          <span aria-hidden="true">→</span>
        </div>

        <div
          style={{
            marginTop: 22,
            color: "var(--vid-accent-text)",
            fontFamily: "var(--vid-font-mono)",
            fontSize: 13.5,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            opacity: ctaSettle * 0.9
          }}
        >
          {isZh ? "原生 MIT · HyperFrames · Remotion" : "NATIVE MIT · HYPERFRAMES · REMOTION"}
        </div>
      </div>

      {/* Diagonal optical wipe beam */}
      {wipe.sheenOpacity > 0.01 ? (
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            top: "-25%",
            bottom: "-25%",
            left: `${wipe.sheenX.toFixed(2)}%`,
            width: "14%",
            transform: "skewX(-18deg)",
            background: `linear-gradient(90deg, transparent 0%, rgba(255,255,255,${(wipe.sheenOpacity * 0.42).toFixed(3)}) 50%, transparent 100%)`
          }}
        />
      ) : null}
    </div>
  );
}
