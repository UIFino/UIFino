import { expoOut, power3In, power4Out } from "./cinema";
import { clamp } from "./motion";
import type {
  LightWipeState,
  MatchCutMorphState,
  RectGeometry,
  WhipPanDirection,
  WhipPanState,
  ZoomThroughState
} from "./types";

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Evaluates a 3-phase cinema whip-pan transition:
 * 1) Brief reverse anticipation (0..0.16)
 * 2) High-speed directional whip with bell-peaked SVG motion blur (0.16..0.62)
 * 3) Long-tail expoOut settle landing cleanly with 0px blur (0.62..1.0)
 */
export function evaluateWhipPan(
  progress: number,
  direction: WhipPanDirection = "left",
  maxBlurPx = 30,
  distancePx = 1480
): WhipPanState {
  const p = clamp(progress, 0, 1);
  const isHorizontal = direction === "left" || direction === "right";
  const sign = direction === "left" || direction === "up" ? -1 : 1;

  if (p <= 0) {
    return {
      offsetX: 0,
      offsetY: 0,
      incomingOffsetX: isHorizontal ? -sign * distancePx : 0,
      incomingOffsetY: isHorizontal ? 0 : -sign * distancePx,
      scale: 1,
      blurX: 0,
      blurY: 0,
      outgoingOpacity: 1,
      incomingOpacity: 0,
      phase: "idle"
    };
  }

  if (p >= 1) {
    return {
      offsetX: isHorizontal ? sign * distancePx : 0,
      offsetY: isHorizontal ? 0 : sign * distancePx,
      incomingOffsetX: 0,
      incomingOffsetY: 0,
      scale: 1,
      blurX: 0,
      blurY: 0,
      outgoingOpacity: 0,
      incomingOpacity: 1,
      phase: "idle"
    };
  }

  // Phase 1: reverse anticipation pullback
  if (p < 0.16) {
    const local = p / 0.16;
    const pullback = -sign * Math.sin(local * Math.PI * 0.5) * (distancePx * 0.055);
    const tinyBlur = Number((Math.sin(local * Math.PI) * maxBlurPx * 0.08).toFixed(2));
    return {
      offsetX: isHorizontal ? pullback : 0,
      offsetY: isHorizontal ? 0 : pullback,
      incomingOffsetX: isHorizontal ? -sign * distancePx : 0,
      incomingOffsetY: isHorizontal ? 0 : -sign * distancePx,
      scale: 1 + 0.008 * local,
      blurX: isHorizontal ? tinyBlur : 0,
      blurY: isHorizontal ? 0 : tinyBlur,
      outgoingOpacity: 1,
      incomingOpacity: 0,
      phase: "anticipate"
    };
  }

  // Phase 2: high-speed directional whip across frame
  if (p < 0.62) {
    const local = (p - 0.16) / (0.62 - 0.16);
    const blurEnvelope = Math.pow(Math.sin(local * Math.PI), 1.15);
    const peakBlur = Number((blurEnvelope * maxBlurPx).toFixed(2));
    const startOffset = -sign * (distancePx * 0.055);
    const outDisp = lerp(startOffset, sign * distancePx * 0.96, power3In(Math.min(1, local * 1.15)));
    const inStart = -sign * distancePx * 0.92;
    const inDisp = lerp(inStart, -sign * distancePx * 0.14, expoOut(clamp((local - 0.18) / 0.82, 0, 1)));

    const outgoingOpacity = clamp(1 - (local - 0.34) / 0.34, 0, 1);
    const incomingOpacity = clamp((local - 0.24) / 0.34, 0, 1);

    return {
      offsetX: isHorizontal ? outDisp : 0,
      offsetY: isHorizontal ? 0 : outDisp,
      incomingOffsetX: isHorizontal ? inDisp : 0,
      incomingOffsetY: isHorizontal ? 0 : inDisp,
      scale: 1 - 0.028 * blurEnvelope,
      blurX: isHorizontal ? peakBlur : 0,
      blurY: isHorizontal ? 0 : peakBlur,
      outgoingOpacity,
      incomingOpacity,
      phase: "whip"
    };
  }

  // Phase 3: silky expoOut deceleration into razor-sharp landing
  const local = (p - 0.62) / (1 - 0.62);
  const eased = expoOut(local);
  const inDisp = lerp(-sign * distancePx * 0.14, 0, eased);
  const tailBlur = local >= 0.86 ? 0 : Number(((1 - eased) * maxBlurPx * 0.42).toFixed(2));

  return {
    offsetX: isHorizontal ? sign * distancePx : 0,
    offsetY: isHorizontal ? 0 : sign * distancePx,
    incomingOffsetX: isHorizontal ? inDisp : 0,
    incomingOffsetY: isHorizontal ? 0 : inDisp,
    scale: lerp(0.985, 1, eased),
    blurX: isHorizontal ? tailBlur : 0,
    blurY: isHorizontal ? 0 : tailBlur,
    outgoingOpacity: 0,
    incomingOpacity: 1,
    phase: "settle"
  };
}

/**
 * Evaluates a continuous optical zoom-through punch-in transition connecting two scenes
 * without hard PPT cuts.
 */
export function evaluateZoomThrough(progress: number, maxBlurPx = 18): ZoomThroughState {
  const p = clamp(progress, 0, 1);
  const outEase = power3In(clamp(p / 0.68, 0, 1));
  const inEase = expoOut(clamp((p - 0.28) / 0.72, 0, 1));

  const outgoingScale = lerp(1, 2.15, outEase);
  const outgoingOpacity = clamp(1 - (p - 0.22) / 0.42, 0, 1);
  const outgoingBlur = Number((outEase * maxBlurPx).toFixed(2));

  const incomingScale = lerp(0.8, 1, inEase);
  const incomingOpacity = clamp((p - 0.26) / 0.4, 0, 1);
  const incomingBlur = p >= 0.95 ? 0 : Number(((1 - inEase) * maxBlurPx * 0.7).toFixed(2));

  const flashEnvelope = Math.exp(-Math.pow((p - 0.48) / 0.14, 2));
  const flashOpacity = Number((flashEnvelope * 0.18).toFixed(3));

  return {
    outgoingScale,
    outgoingOpacity,
    outgoingBlur,
    incomingScale,
    incomingOpacity,
    incomingBlur,
    flashOpacity
  };
}

/**
 * Smoothly morphs a persistent architectural container from `fromRect` into `toRect`
 * for match-cut continuity across beats.
 */
export function evaluateMatchCutMorph(
  progress: number,
  fromRect: RectGeometry,
  toRect: RectGeometry
): MatchCutMorphState {
  const p = clamp(progress, 0, 1);
  const t = power4Out(p);
  const contentReveal = p <= 0.36 ? 0 : expoOut((p - 0.36) / 0.64);
  const shadowElevation = Number(Math.sin(p * Math.PI).toFixed(3));

  return {
    x: lerp(fromRect.x, toRect.x, t),
    y: lerp(fromRect.y, toRect.y, t),
    width: lerp(fromRect.width, toRect.width, t),
    height: lerp(fromRect.height, toRect.height, t),
    radius: lerp(fromRect.radius, toRect.radius, t),
    shadowElevation,
    contentReveal
  };
}

/**
 * Evaluates a diagonal specular light-wipe mask sweeping cleanly across a layer.
 */
export function evaluateLightWipe(progress: number): LightWipeState {
  const p = clamp(progress, 0, 1);
  const eased = expoOut(p);
  const leadPct = Number((eased * 118).toFixed(2));
  const trailPct = Number(clamp(eased * 118 - 18, 0, 100).toFixed(2));
  const clipPath =
    p >= 0.999
      ? "inset(0 0 0 0)"
      : `polygon(0% 0%, ${Math.min(100, leadPct)}% 0%, ${Math.min(100, trailPct)}% 100%, 0% 100%)`;

  const sheenX = Number(lerp(-20, 120, eased).toFixed(2));
  const sheenOpacity = p <= 0 || p >= 1 ? 0 : Number((Math.sin(p * Math.PI) * 0.72).toFixed(3));

  return {
    progress: eased,
    clipPath,
    sheenX,
    sheenOpacity
  };
}
