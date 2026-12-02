import { MotionBlurFilter, ProductFrame3D } from "../cinema-layers";
import {
  clamp,
  cinematicSpring,
  evaluateCameraRig,
  evaluateWhipPan,
  evaluateZoomThrough,
  expoOut,
  interpolate,
  type CameraKeyframe
} from "../motion";

export interface Beat0203WorldProps {
  readonly frame: number;
  readonly fps: number;
  readonly width: number;
  readonly height: number;
  readonly aspect: "16:9" | "9:16" | "1:1";
  readonly mode: "dark" | "light";
  readonly isZh: boolean;
  readonly mediaUrl: string;
  readonly siteUrl: string;
  readonly calloutTitle: string;
  readonly tiltDeg: number;
  readonly zoomScale: number;
  readonly blurStrength: number;
}

/**
 * Continuous single-world 3D product showcase spanning Beat 02 (2.5D Establishing)
 * directly into Beat 03 (Virtual Camera Push-In, Spotlight & Studio Cursor Click)
 * with zero hard cuts — exiting smoothly via horizontal whip-pan blur into Beat 04.
 */
export function Beat0203World({
  frame,
  fps,
  width,
  height,
  aspect,
  mode,
  isZh,
  mediaUrl,
  siteUrl,
  calloutTitle,
  tiltDeg,
  zoomScale,
  blurStrength
}: Beat0203WorldProps) {
  if (frame < 136 || frame > 676) return null;

  const isVertical = aspect === "9:16";
  const isSquare = aspect === "1:1";

  // Seamless zoom-through entrance synced with Beat 01 exit (F126..F174)
  const enterZoom = evaluateZoomThrough(clamp((frame - 126) / 48, 0, 1), Math.max(10, blurStrength * 0.7));

  // Whip-pan horizontal exit into Beat 04 (F636..F678)
  const whipOut = evaluateWhipPan(
    clamp((frame - 636) / 42, 0, 1),
    "left",
    Math.max(12, blurStrength * 1.18),
    Math.round(width * 0.82)
  );

  // Proportional architectural product frame geometry per aspect ratio
  const frameW = isVertical ? Math.round(width * 0.88) : isSquare ? Math.round(width * 0.84) : 1380;
  const frameH = isVertical ? Math.round(height * 0.44) : isSquare ? Math.round(height * 0.62) : 820;

  // Target focal zoom scale and coordinates for Beat 03 push-in onto the interactive workspace UI
  const establishScale = isVertical ? 0.94 : isSquare ? 0.9 : 0.88;
  const focusScale = isVertical
    ? Math.min(1.48, establishScale * Math.max(1.22, zoomScale * 0.72))
    : isSquare
      ? Math.min(1.62, establishScale * Math.max(1.26, zoomScale * 0.78))
      : Math.min(1.88, establishScale * (zoomScale * 0.96));

  const focusOffsetX = 0;
  const focusOffsetY = isVertical
    ? -Math.round(frameH * 0.16)
    : isSquare
      ? -Math.round(frameH * 0.19)
      : -Math.round(frameH * 0.24);

  const cameraKeyframes: readonly CameraKeyframe[] = [
    {
      frame: 140,
      x: 0,
      y: 120,
      scale: establishScale * 0.82,
      rotateX: tiltDeg + 9,
      rotateY: -(tiltDeg * 1.15),
      rotateZ: -1.4,
      perspective: 1450,
      easing: "power4Out"
    },
    {
      frame: 214,
      x: 0,
      y: isVertical ? -16 : 16,
      scale: establishScale,
      rotateX: tiltDeg,
      rotateY: -(tiltDeg * 0.82),
      rotateZ: 0,
      perspective: 1450,
      easing: "power4Out"
    },
    // Hold breathing establishing shot (F214..F360) -> exact 0 velocity, 0px blur
    {
      frame: 360,
      x: 0,
      y: isVertical ? -16 : 16,
      scale: establishScale,
      rotateX: tiltDeg,
      rotateY: -(tiltDeg * 0.82),
      rotateZ: 0,
      perspective: 1450,
      easing: "linear"
    },
    // Continuous 3D camera push-in diving smoothly onto focal product region (F360..F442)
    {
      frame: 442,
      x: focusOffsetX,
      y: focusOffsetY,
      scale: focusScale,
      rotateX: 0,
      rotateY: 0,
      rotateZ: 0,
      perspective: 1450,
      easing: "power2InOut"
    },
    // Landed tight close-up hold (F442..F636) -> exact 0 velocity, 0px blur!
    {
      frame: 636,
      x: focusOffsetX,
      y: focusOffsetY,
      scale: focusScale,
      rotateX: 0,
      rotateY: 0,
      rotateZ: 0,
      perspective: 1450,
      easing: "linear"
    }
  ];

  const blurFactor = blurStrength / 26;
  const cam = evaluateCameraRig(frame, cameraKeyframes, 0.48 * blurFactor, Math.max(12, blurStrength));

  // Subtle internal screenshot scroll during Beat 02 establishing hold
  const scrollY = interpolate(frame, [240, 345], [0, 26], expoOut);
  // Diagonal 45-degree glass specular sheen across Beat 02
  const sheenP = clamp((frame - 228) / 86, 0, 1);

  // Beat 03 spotlight, damped studio cursor & single floating callout pill
  const spotlightIntensity =
    frame < 438
      ? 0
      : interpolate(frame, [438, 474], [0, 1], expoOut) *
        interpolate(frame, [628, 646], [1, 0], expoOut);

  // Cursor path inside product viewport coordinates (% of product viewport)
  const cursorMoveT = expoOut(clamp((frame - 450) / 44, 0, 1));
  const cursorOpacity =
    frame < 448
      ? 0
      : interpolate(frame, [448, 464], [0, 1], expoOut) *
        interpolate(frame, [626, 642], [1, 0], expoOut);

  // Quadratic Bezier glide from bottom-right into interactive workspace focal target (45%, 69%)
  const p0x = 78;
  const p0y = 88;
  const cpx = 66;
  const cpy = 60;
  const p1x = 45;
  const p1y = 69;
  const inv = 1 - cursorMoveT;
  const cursorXPct = inv * inv * p0x + 2 * inv * cursorMoveT * cpx + cursorMoveT * cursorMoveT * p1x;
  const cursorYPct = inv * inv * p0y + 2 * inv * cursorMoveT * cpy + cursorMoveT * cursorMoveT * p1y;

  // Crisp cursor click compression + concentric ripple right at F496..F540
  const clickDip =
    frame >= 494 && frame <= 510
      ? 1 - 0.16 * Math.sin(((frame - 494) / 16) * Math.PI)
      : 1;
  const rippleT = clamp((frame - 496) / 38, 0, 1);
  const rippleOpacity = frame >= 496 && frame <= 540 ? (1 - rippleT) * 0.85 : 0;

  // Floating high-contrast callout pill anchored beside focal click (visible on Poster Frame F518!)
  const calloutSpring =
    frame >= 498 ? cinematicSpring({ frame, fps, delay: 498, stiffness: 220, damping: 24 }) : 0;
  const calloutOpacity =
    clamp(calloutSpring, 0, 1) * interpolate(frame, [624, 640], [1, 0], expoOut);

  // Minimal corner stage caption during Beat 02 only (fades out cleanly before camera dives)
  const captionOpacity =
    interpolate(frame, [196, 226], [0, 1], expoOut) *
    interpolate(frame, [342, 366], [1, 0], expoOut);

  const combinedOpacity = enterZoom.incomingOpacity * whipOut.outgoingOpacity;
  const combinedBlurX = Math.max(enterZoom.incomingBlur, cam.blur.blurX, whipOut.blurX);
  const combinedBlurY = Math.max(enterZoom.incomingBlur, cam.blur.blurY);
  const combinedRadial = cam.blur.radialBlur;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 15,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: combinedOpacity,
        pointerEvents: "none"
      }}
    >
      {/* Subtle Beat 02 establishing label in top-left safe zone */}
      {captionOpacity > 0.01 ? (
        <div
          style={{
            position: "absolute",
            top: isVertical ? "6.5%" : "6.5%",
            left: isVertical ? "7%" : "6.5%",
            zIndex: 24,
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "8px 16px",
            borderRadius: 999,
            border: "1px solid var(--vid-border)",
            background: "var(--vid-surface)",
            opacity: captionOpacity,
            transform: `translate3d(0, ${((1 - captionOpacity) * 10).toFixed(2)}px, 0)`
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
              color: "var(--vid-ink)",
              fontFamily: "var(--vid-font-mono)",
              fontSize: isVertical ? 14 : 13,
              fontWeight: 600,
              letterSpacing: "0.05em"
            }}
          >
            {isZh ? "真实产品 2.5D 全景舞台" : "REAL PRODUCT 2.5D STAGE"}
          </span>
        </div>
      ) : null}

      <MotionBlurFilter
        id="beat0203-camera"
        blurX={combinedBlurX}
        blurY={combinedBlurY}
        radialBlur={combinedRadial}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `translate3d(${whipOut.offsetX.toFixed(2)}px, 0, 0) scale(${(enterZoom.incomingScale * whipOut.scale).toFixed(4)})`
        }}
      >
        <div
          style={{
            transform: cam.transform,
            transformStyle: "preserve-3d",
            willChange: "transform"
          }}
        >
          <ProductFrame3D
            mediaUrl={mediaUrl}
            alt={isZh ? "真实产品高清界面" : "Real high-resolution product interface"}
            mode={mode}
            width={frameW}
            height={frameH}
            radius={18}
            chromeTitle={siteUrl}
            scrollY={scrollY}
            sheenProgress={sheenP}
            spotlight={
              spotlightIntensity > 0.01
                ? {
                    xPct: 16,
                    yPct: 54,
                    wPct: 68,
                    hPct: 38,
                    intensity: spotlightIntensity
                  }
                : undefined
            }
          >
            {/* Concentric click ripple inside focused region */}
            {rippleOpacity > 0.01 ? (
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  left: `${p1x}%`,
                  top: `${p1y}%`,
                  width: 18 + rippleT * 76,
                  height: 18 + rippleT * 76,
                  marginLeft: -(18 + rippleT * 76) / 2,
                  marginTop: -(18 + rippleT * 76) / 2,
                  borderRadius: 999,
                  border: "2px solid var(--vid-accent-text)",
                  boxShadow: "0 0 24px color-mix(in srgb, var(--vid-accent) 45%, transparent)",
                  opacity: rippleOpacity,
                  zIndex: 17
                }}
              />
            ) : null}

            {/* Single sharp high-contrast focal callout pill */}
            {calloutOpacity > 0.01 ? (
              <div
                style={{
                  position: "absolute",
                  left: "48%",
                  top: "61%",
                  zIndex: 18,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  padding: isVertical ? "10px 16px" : "9px 15px",
                  borderRadius: 12,
                  border: "1px solid var(--vid-border)",
                  background: "var(--vid-surface)",
                  boxShadow: "0 18px 42px rgba(0, 0, 0, 0.42)",
                  opacity: calloutOpacity,
                  transform: `translate3d(0, ${((1 - calloutSpring) * 14).toFixed(2)}px, 0) scale(${(0.92 + calloutSpring * 0.08).toFixed(4)})`
                }}
              >
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: 999,
                    background: "var(--vid-ok)",
                    flexShrink: 0
                  }}
                />
                <span
                  style={{
                    color: "var(--vid-ink)",
                    fontFamily: "var(--vid-font-body)",
                    fontSize: isVertical ? 14 : 13,
                    fontWeight: 600,
                    whiteSpace: "nowrap"
                  }}
                >
                  {calloutTitle}
                </span>
                <span
                  style={{
                    padding: "2px 7px",
                    borderRadius: 6,
                    background: "var(--vid-accent)",
                    color: "var(--vid-accent-fg)",
                    fontFamily: "var(--vid-font-mono)",
                    fontSize: 10.5,
                    fontWeight: 700,
                    letterSpacing: "0.02em"
                  }}
                >
                  ⌘K
                </span>
              </div>
            ) : null}

            {/* Calibrated damped studio cursor */}
            {cursorOpacity > 0.01 ? (
              <svg
                aria-hidden="true"
                width="28"
                height="28"
                viewBox="0 0 28 28"
                style={{
                  position: "absolute",
                  left: `${cursorXPct.toFixed(2)}%`,
                  top: `${cursorYPct.toFixed(2)}%`,
                  zIndex: 19,
                  opacity: cursorOpacity,
                  transform: `translate3d(-3px, -3px, 0) scale(${clickDip.toFixed(3)})`,
                  filter: "drop-shadow(0 6px 12px rgba(0,0,0,0.45))"
                }}
              >
                <path
                  d="M4 3L22 12.2L13.6 14.5L10.4 23L4 3Z"
                  fill="var(--vid-accent-fg)"
                  stroke="var(--vid-canvas)"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              </svg>
            ) : null}
          </ProductFrame3D>
        </div>
      </MotionBlurFilter>
    </div>
  );
}
