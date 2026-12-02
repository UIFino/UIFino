import type { CSSProperties, ReactNode } from "react";

export interface FilmGradeProps {
  readonly frame: number;
  readonly fps?: number;
  readonly mode: "dark" | "light";
  readonly grainOpacity?: number;
  readonly vignetteStrength?: number;
  readonly sheenProgress?: number;
  readonly scopeId?: string;
}

export function FilmGrade({
  frame,
  fps = 60,
  mode,
  grainOpacity,
  vignetteStrength,
  sheenProgress,
  scopeId = "aperture"
}: FilmGradeProps) {
  const safeFps = fps > 0 ? fps : 60;
  const tSec = frame / safeFps;
  const filterId = `uifino-grain-${scopeId.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  const glow1X = 24 + Math.sin(tSec * 0.42) * 10;
  const glow1Y = 20 + Math.cos(tSec * 0.34) * 8;
  const glow2X = 78 + Math.cos(tSec * 0.37) * 9;
  const glow2Y = 76 + Math.sin(tSec * 0.29) * 8;

  const clampedGrain = Math.max(0, Math.min(0.14, grainOpacity ?? (mode === "dark" ? 0.042 : 0.03)));
  const clampedVignette = Math.max(0, Math.min(0.85, vignetteStrength ?? (mode === "dark" ? 0.52 : 0.16)));
  const grainSeed = 1 + (Math.floor(Math.max(0, frame) / 2) % 24);

  const showSheen =
    typeof sheenProgress === "number" && sheenProgress > 0.005 && sheenProgress < 0.995;
  const sheenPosPct = showSheen ? -35 + sheenProgress * 170 : -50;
  const sheenAlpha = showSheen
    ? Math.sin(sheenProgress * Math.PI) * (mode === "dark" ? 0.24 : 0.3)
    : 0;

  const overlayBase: CSSProperties = {
    position: "absolute",
    inset: 0,
    pointerEvents: "none"
  };

  return (
    <>
      <div
        aria-hidden="true"
        style={{
          ...overlayBase,
          zIndex: 1,
          background: [
            `radial-gradient(62% 58% at ${glow1X.toFixed(1)}% ${glow1Y.toFixed(1)}%, color-mix(in srgb, var(--vid-accent) ${mode === "dark" ? 18 : 11}%, transparent), transparent 72%)`,
            `radial-gradient(54% 52% at ${glow2X.toFixed(1)}% ${glow2Y.toFixed(1)}%, color-mix(in srgb, var(--vid-accent-text) ${mode === "dark" ? 11 : 7}%, transparent), transparent 74%)`
          ].join(", ")
        }}
      />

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
        <div aria-hidden="true" style={{ ...overlayBase, zIndex: 37, overflow: "hidden" }}>
          <div
            style={{
              position: "absolute",
              top: "-30%",
              bottom: "-30%",
              left: `${sheenPosPct.toFixed(2)}%`,
              width: "26%",
              transform: "skewX(-24deg)",
              background: `linear-gradient(90deg, transparent 0%, rgba(255,255,255,${sheenAlpha.toFixed(3)}) 50%, transparent 100%)`
            }}
          />
        </div>
      ) : null}
    </>
  );
}

export function MotionBlurFilter({
  id,
  blurX,
  blurY,
  radialBlur = 0,
  children,
  style
}: {
  readonly id: string;
  readonly blurX: number;
  readonly blurY: number;
  readonly radialBlur?: number;
  readonly children: ReactNode;
  readonly style?: CSSProperties;
}) {
  const safeId = `uifino-mblur-${id.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const sx = Math.max(0, blurX + radialBlur * 0.65);
  const sy = Math.max(0, blurY + radialBlur * 0.65);
  const active = sx >= 0.15 || sy >= 0.15;

  return (
    <div
      style={{
        position: "relative",
        ...style,
        filter: active ? `url(#${safeId})` : "none"
      }}
    >
      {active ? (
        <svg
          aria-hidden="true"
          width="0"
          height="0"
          style={{ position: "absolute", width: 0, height: 0, pointerEvents: "none" }}
        >
          <defs>
            <filter id={safeId} x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur
                in="SourceGraphic"
                stdDeviation={`${sx.toFixed(2)} ${sy.toFixed(2)}`}
              />
            </filter>
          </defs>
        </svg>
      ) : null}
      {children}
    </div>
  );
}

export interface ProductSpotlightBox {
  readonly xPct: number;
  readonly yPct: number;
  readonly wPct: number;
  readonly hPct: number;
  readonly intensity: number;
}

export function ProductFrame3D({
  mediaUrl,
  alt = "Real product interface",
  mode,
  width,
  height,
  radius = 16,
  chromeTitle = "aperture.studio",
  showChrome = true,
  scrollY = 0,
  sheenProgress = 0,
  spotlight,
  style,
  children
}: {
  readonly mediaUrl: string;
  readonly alt?: string;
  readonly mode: "dark" | "light";
  readonly width: number;
  readonly height: number;
  readonly radius?: number;
  readonly chromeTitle?: string;
  readonly showChrome?: boolean;
  readonly scrollY?: number;
  readonly sheenProgress?: number;
  readonly spotlight?: ProductSpotlightBox;
  readonly style?: CSSProperties;
  readonly children?: ReactNode;
}) {
  const chromeHeight = showChrome ? 36 : 0;
  const clampedSheen = Math.max(0, Math.min(1, sheenProgress));
  const showSheen = clampedSheen > 0.01 && clampedSheen < 0.99;
  const sheenLeft = -42 + clampedSheen * 184;
  const sheenOpacity = showSheen ? Math.sin(clampedSheen * Math.PI) * (mode === "dark" ? 0.34 : 0.44) : 0;

  const boxShadow =
    mode === "dark"
      ? [
          "0 0 0 1px color-mix(in srgb, var(--vid-border) 90%, rgba(255,255,255,0.14))",
          "0 14px 36px rgba(0, 0, 0, 0.44)",
          "0 44px 110px rgba(0, 0, 0, 0.62)",
          "0 0 80px color-mix(in srgb, var(--vid-accent) 16%, transparent)"
        ].join(", ")
      : [
          "0 0 0 1px color-mix(in srgb, var(--vid-border) 92%, rgba(15,23,42,0.08))",
          "0 12px 32px rgba(15, 23, 42, 0.12)",
          "0 36px 88px rgba(15, 23, 42, 0.16)",
          "0 0 60px color-mix(in srgb, var(--vid-accent) 10%, transparent)"
        ].join(", ");

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        borderRadius: radius,
        overflow: "hidden",
        background: "var(--vid-surface)",
        boxShadow,
        ...style
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 1.5,
          zIndex: 20,
          pointerEvents: "none",
          background:
            mode === "dark"
              ? "linear-gradient(90deg, transparent 6%, rgba(255,255,255,0.48) 50%, transparent 94%)"
              : "linear-gradient(90deg, transparent 6%, rgba(255,255,255,0.92) 50%, transparent 94%)"
        }}
      />

      {showChrome ? (
        <div
          style={{
            height: chromeHeight,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 16px",
            background: "var(--vid-elevated)",
            borderBottom: "1px solid var(--vid-border)",
            position: "relative",
            zIndex: 12
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
            {[0, 1, 2].map((dot) => (
              <span
                key={dot}
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: 999,
                  background: "var(--vid-border)",
                  display: "block"
                }}
              />
            ))}
          </div>
          <div
            style={{
              padding: "3px 14px",
              borderRadius: 999,
              border: "1px solid var(--vid-border)",
              background: "var(--vid-surface)",
              color: "var(--vid-muted)",
              fontFamily: "var(--vid-font-mono)",
              fontSize: 11,
              letterSpacing: "0.02em"
            }}
          >
            {chromeTitle}
          </div>
          <div style={{ width: 42 }} />
        </div>
      ) : null}

      <div
        style={{
          position: "relative",
          width: "100%",
          height: height - chromeHeight,
          overflow: "hidden",
          background: "var(--vid-canvas)"
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={mediaUrl}
          alt={alt}
          style={{
            display: "block",
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "top center",
            transform: scrollY !== 0 ? `translate3d(0, ${(-scrollY).toFixed(2)}px, 0)` : "none"
          }}
        />

        {spotlight && spotlight.intensity > 0.01 ? (
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              zIndex: 14
            }}
          >
            <div
              style={{
                position: "absolute",
                left: `${spotlight.xPct}%`,
                top: `${spotlight.yPct}%`,
                width: `${spotlight.wPct}%`,
                height: `${spotlight.hPct}%`,
                borderRadius: 12,
                border: `1.5px solid color-mix(in srgb, var(--vid-accent) ${Math.round(85 * spotlight.intensity)}%, transparent)`,
                boxShadow: `0 0 0 9999px rgba(0, 0, 0, ${(0.56 * spotlight.intensity).toFixed(3)}), 0 0 36px color-mix(in srgb, var(--vid-accent) ${Math.round(40 * spotlight.intensity)}%, transparent)`
              }}
            />
          </div>
        ) : null}

        {children}
      </div>

      {showSheen ? (
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 19,
            pointerEvents: "none",
            overflow: "hidden"
          }}
        >
          <div
            style={{
              position: "absolute",
              top: "-40%",
              bottom: "-40%",
              left: `${sheenLeft.toFixed(2)}%`,
              width: "28%",
              transform: "skewX(-28deg)",
              background: `linear-gradient(90deg, transparent 0%, rgba(255,255,255,${sheenOpacity.toFixed(3)}) 50%, transparent 100%)`
            }}
          />
        </div>
      ) : null}
    </div>
  );
}
