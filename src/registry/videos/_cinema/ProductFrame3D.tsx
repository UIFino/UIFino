import type { CSSProperties, ReactNode } from "react";

export interface ProductSpotlightBox {
  readonly xPct: number;
  readonly yPct: number;
  readonly wPct: number;
  readonly hPct: number;
  readonly intensity: number;
}

export interface ProductFrame3DProps {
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
}

/**
 * 2.5D architectural product showcase bezel displaying a real high-resolution product screenshot
 * with 1px top glass specular rim, 3-layer studio drop shadow, deterministic scroll & sheen sweep,
 * and optional focal spotlight dimming.
 */
export function ProductFrame3D({
  mediaUrl,
  alt = "Product interface preview",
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
}: ProductFrame3DProps) {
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
      {/* Top 1px specular glass rim highlight */}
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

      {/* Minimal architectural window header */}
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

      {/* Real product screenshot viewport */}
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

        {/* Subtle theme harmonization tint so light/dark modes frame screenshots effortlessly */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            background:
              mode === "dark"
                ? "linear-gradient(180deg, rgba(0,0,0,0.04) 0%, rgba(0,0,0,0.14) 100%)"
                : "linear-gradient(180deg, rgba(255,255,255,0.02) 0%, rgba(15,23,42,0.06) 100%)"
          }}
        />

        {/* Optional focal spotlight dimming surrounding UI cleanly */}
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

        {/* Optional interactive overlays anchored inside screenshot viewport */}
        {children}
      </div>

      {/* 45-degree specular glass sheen sweep */}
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
