import { ApertureMark } from "../brand-mark";
import { MotionBlurFilter } from "../cinema-layers";
import { clamp, evaluateZoomThrough, expoOut, interpolate } from "../motion";

export interface Beat01OpeningProps {
  readonly frame: number;
  readonly aspect: "16:9" | "9:16" | "1:1";
  readonly mode: "dark" | "light";
  readonly isZh: boolean;
  readonly brandName: string;
  readonly openingLine: string;
  readonly blurStrength: number;
}

function splitOpeningSegments(text: string, isZh: boolean): readonly string[] {
  const clean = text.trim();
  if (!clean) return [];
  if (!isZh) {
    return clean.split(/\s+/).filter(Boolean);
  }
  // Keep Chinese characters seamlessly intact by splitting into at most 2 natural phrases
  if (clean.length <= 9) return [clean];
  const mid = Math.ceil(clean.length / 2);
  return [clean.slice(0, mid), clean.slice(mid)];
}

export function Beat01Opening({
  frame,
  aspect,
  isZh,
  brandName,
  openingLine,
  blurStrength
}: Beat01OpeningProps) {
  if (frame > 180) return null;

  const isVertical = aspect === "9:16";
  const isSquare = aspect === "1:1";
  const zoomP = clamp((frame - 126) / 48, 0, 1);
  const zoom = evaluateZoomThrough(zoomP, Math.max(12, blurStrength * 0.85));

  const markReveal = expoOut(clamp(frame / 32, 0, 1));
  const bladeRotate = interpolate(frame, [0, 48], [-54, 0], expoOut);
  const eyebrowReveal = expoOut(clamp((frame - 8) / 26, 0, 1));

  const segments = splitOpeningSegments(openingLine, isZh);
  const fontSize = isVertical ? 68 : isSquare ? 64 : 84;
  const maxWidth = isVertical ? 880 : isSquare ? 880 : 1380;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 20,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: isVertical ? "10% 8%" : "8%",
        opacity: zoom.outgoingOpacity,
        pointerEvents: "none"
      }}
    >
      <MotionBlurFilter
        id="beat01-zoom"
        blurX={zoom.outgoingBlur}
        blurY={zoom.outgoingBlur}
        style={{
          width: "100%",
          maxWidth,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          transform: `scale(${zoom.outgoingScale.toFixed(4)})`
        }}
      >
        {/* Optical shutter emblem + minimal brand eyebrow */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 18,
            marginBottom: isVertical ? 36 : 30,
            opacity: markReveal,
            transform: `translate3d(0, ${((1 - markReveal) * 24).toFixed(2)}px, 0) scale(${(0.86 + markReveal * 0.14).toFixed(4)})`
          }}
        >
          <ApertureMark size={isVertical ? 64 : 58} bladeRotateDeg={bladeRotate} />
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "7px 18px",
              borderRadius: 999,
              border: "1px solid var(--vid-border)",
              background: "var(--vid-surface)",
              opacity: eyebrowReveal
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
                fontSize: isVertical ? 17 : 15,
                fontWeight: 600,
                letterSpacing: "0.08em",
                textTransform: "uppercase"
              }}
            >
              {brandName}
            </span>
          </div>
        </div>

        {/* Optical blur-to-focus typography emergence */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "baseline",
            columnGap: isZh ? 0 : Math.round(fontSize * 0.28),
            rowGap: Math.round(fontSize * 0.16),
            fontFamily: "var(--vid-font-display)",
            fontSize,
            fontWeight: 700,
            lineHeight: isZh ? 1.18 : 1.06,
            color: "var(--vid-ink)"
          }}
        >
          {segments.map((seg, idx) => {
            const startF = 12 + idx * (isZh ? 10 : 5);
            const t = expoOut(clamp((frame - startF) / 36, 0, 1));
            const focusBlur = t >= 0.96 ? 0 : (1 - t) * 18;
            const scale = 1.09 - t * 0.09;
            const ty = (1 - t) * 20;
            const tracking = isZh ? `${(0.06 - t * 0.075).toFixed(3)}em` : `${(0.05 - t * 0.085).toFixed(3)}em`;

            return (
              <span
                key={`${seg}-${idx}`}
                style={{
                  display: "inline-block",
                  opacity: t,
                  letterSpacing: tracking,
                  transform: `translate3d(0, ${ty.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`,
                  filter: focusBlur >= 0.15 ? `blur(${focusBlur.toFixed(2)}px)` : "none"
                }}
              >
                {seg}
              </span>
            );
          })}
        </div>

        {/* Minimal hairline optical focus rule */}
        <div
          style={{
            marginTop: isVertical ? 40 : 34,
            width: Math.round(interpolate(frame, [26, 66], [0, isVertical ? 180 : 220], expoOut)),
            height: 2,
            background:
              "linear-gradient(90deg, transparent 0%, var(--vid-accent) 50%, transparent 100%)",
            opacity: interpolate(frame, [26, 56], [0, 0.9], expoOut)
          }}
        />
      </MotionBlurFilter>

      {/* Subtle optical lens flash right at zoom-through handoff */}
      {zoom.flashOpacity > 0.005 ? (
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            background: `radial-gradient(56% 52% at 50% 50%, color-mix(in srgb, var(--vid-accent) 42%, white), transparent 72%)`,
            opacity: zoom.flashOpacity
          }}
        />
      ) : null}
    </div>
  );
}
