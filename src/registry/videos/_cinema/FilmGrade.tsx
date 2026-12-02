import type { CSSProperties } from "react";

export interface FilmGradeProps {
  readonly frame: number;
  readonly fps?: number;
  readonly mode: "dark" | "light";
  readonly grainOpacity?: number;
  readonly vignetteStrength?: number;
  readonly ambientIntensity?: number;
  readonly sheenProgress?: number;
  readonly scopeId?: string;
}

/**
 * Three-layer deterministic cinema film grade overlay:
 * 1) Slow-drifting studio radial ambient light field bound to `--vid-accent`
 * 2) Frame-stepped deterministic SVG film grain (subtle 3%-5% celluloid texture)
 * 3) Optical edge vignette + optional 45-degree diagonal specular light sweep
 */
export function FilmGrade({
  frame,
  fps = 60,
  mode,
  grainOpacity,
  vignetteStrength,
  ambientIntensity = 1,
  sheenProgress,
  scopeId = "cinema"
}: FilmGradeProps) {
  const safeFps = fps > 0 ? fps : 60;
  const tSec = frame / safeFps;
  const safeScope = scopeId.replace(/[^a-zA-Z0-9_-]/g, "");
  const filterId = `uifino-film-grain-${safeScope}`;

  // Gentle organic drift across studio backdrop
  const glow1X = 24 + Math.sin(tSec * 0.42) * 10;
  const glow1Y = 20 + Math.cos(tSec * 0.34) * 8;
  const glow2X = 78 + Math.cos(tSec * 0.37) * 9;
  const glow2Y = 76 + Math.sin(tSec * 0.29) * 8;

  const baseGrain = grainOpacity ?? (mode === "dark" ? 0.042 : 0.03);
  const clampedGrain = Math.max(0, Math.min(0.14, baseGrain));
  const baseVignette = vignetteStrength ?? (mode === "dark" ? 0.52 : 0.16);
  const clampedVignette = Math.max(0, Math.min(0.85, baseVignette));
  const clampedAmbient = Math.max(0, Math.min(1.8, ambientIntensity));

  // Step grain seed every 2 frames (30fps organic film cadence) deterministically
  const grainSeed = 1 + (Math.floor(Math.max(0, frame) / 2) % 24);

  const showSheen =
    typeof sheenProgress === "number" && sheenProgress > 0.005 && sheenProgress < 0.995;
  const sheenPosPct = showSheen ? -35 + sheenProgress * 170 : -50;
  const sheenAlpha = showSheen
    ? Math.sin(sheenProgress * Math.PI) * (mode === "dark" ? 0.22 : 0.28)
    : 0;

  const ambientPct1 = Math.round((mode === "dark" ? 18 : 11) * clampedAmbient);
  const ambientPct2 = Math.round((mode === "dark" ? 11 : 7) * clampedAmbient);

  const overlayBase: CSSProperties = {
    position: "absolute",
    inset: 0,
    pointerEvents: "none"
  };

  return (
    <>
      {/* Layer 1: Slow-drifting studio radial ambient light field */}
      <div
        aria-hidden="true"
        style={{
          ...overlayBase,
          zIndex: 1,
          background: [
            `radial-gradient(62% 58% at ${glow1X.toFixed(1)}% ${glow1Y.toFixed(1)}%, color-mix(in srgb, var(--vid-accent) ${ambientPct1}%, transparent), transparent 72%)`,
            `radial-gradient(54% 52% at ${glow2X.toFixed(1)}% ${glow2Y.toFixed(1)}%, color-mix(in srgb, var(--vid-accent-text) ${ambientPct2}%, transparent), transparent 74%)`
          ].join(", ")
        }}
      />

      {/* Layer 2: Deterministic subtle film grain */}
      {clampedGrain > 0.002 ? (
        <svg
          aria-hidden="true"
          width="100%"
          height="100%"
          style={{
            ...overlayBase,
            zIndex: 35,
            opacity: clampedGrain,
            mixBlendMode: mode === "dark" ? "overlay" : "multiply"
          }}
        >
          <defs>
            <filter id={filterId} x="0%" y="0%" width="100%" height="100%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.78"
                numOctaves={2}
                seed={grainSeed}
                stitchTiles="stitch"
              />
              <feColorMatrix type="saturate" values="0" />
            </filter>
          </defs>
          <rect width="100%" height="100%" filter={`url(#${filterId})`} />
        </svg>
      ) : null}

      {/* Layer 3: Optical edge vignette + optional 45-degree specular light sweep */}
      <div
        aria-hidden="true"
        style={{
          ...overlayBase,
          zIndex: 36,
          background:
            mode === "dark"
              ? `radial-gradient(88% 82% at 50% 48%, transparent 56%, rgba(0, 0, 0, ${clampedVignette.toFixed(3)}) 100%)`
              : `radial-gradient(90% 84% at 50% 48%, transparent 64%, rgba(15, 23, 42, ${clampedVignette.toFixed(3)}) 100%)`
        }}
      />

      {showSheen ? (
        <div
          aria-hidden="true"
          style={{
            ...overlayBase,
            zIndex: 37,
            overflow: "hidden"
          }}
        >
          <div
            style={{
              position: "absolute",
              top: "-30%",
              bottom: "-30%",
              left: `${sheenPosPct.toFixed(2)}%`,
              width: "26%",
              transform: "skewX(-24deg)",
              background:
                mode === "dark"
                  ? `linear-gradient(90deg, transparent 0%, rgba(255,255,255,${sheenAlpha.toFixed(3)}) 50%, transparent 100%)`
                  : `linear-gradient(90deg, transparent 0%, rgba(255,255,255,${(sheenAlpha * 1.4).toFixed(3)}) 50%, transparent 100%)`
            }}
          />
        </div>
      ) : null}
    </>
  );
}
