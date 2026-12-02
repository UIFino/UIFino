import { clamp, spring } from "./motion";
import type { CinemaEasingName, CinematicSpringInput, VideoExportFormat } from "./types";

/**
 * Validates whether a raw query parameter matches one of the 3 supported open-source video formats.
 */
export function isVideoExportFormat(value: string | null | undefined): value is VideoExportFormat {
  return value === "native" || value === "hyperframes" || value === "remotion";
}

/**
 * Sharp cinema-grade exponential deceleration (explosive takeoff, silky zero-jerk landing).
 */
export function expoOut(t: number): number {
  const c = clamp(t, 0, 1);
  if (c <= 0) return 0;
  if (c >= 1) return 1;
  return (1 - Math.pow(2, -10 * c)) / (1 - Math.pow(2, -10));
}

/**
 * Quartic power deceleration for heavyweight hero product frames settling into focus.
 */
export function power4Out(t: number): number {
  const c = clamp(t, 0, 1);
  return 1 - Math.pow(1 - c, 4);
}

/**
 * Cubic power acceleration for punch-in / zoom-through exit launches.
 */
export function power3In(t: number): number {
  const c = clamp(t, 0, 1);
  return c * c * c;
}

/**
 * Symmetric quadratic ease-in-out tuned for smooth virtual camera dolly moves.
 */
export function power2InOut(t: number): number {
  const c = clamp(t, 0, 1);
  return c < 0.5 ? 2 * c * c : 1 - Math.pow(-2 * c + 2, 2) / 2;
}

/**
 * Disney/Cinema anticipation curve: pulls briefly backward (< 0) before launching cleanly to 1.
 */
export function anticipate(t: number, tension = 1.7): number {
  const c = clamp(t, 0, 1);
  if (c <= 0) return 0;
  if (c >= 1) return 1;
  const c3 = tension + 1;
  return c3 * c * c * c - tension * c * c;
}

/**
 * Cinema-calibrated analytical spring (default: authoritative studio glide without rubbery bounce).
 */
export function cinematicSpring({
  frame,
  fps,
  delay = 0,
  mass = 1,
  stiffness = 210,
  damping = 24,
  overshootClamping = false
}: CinematicSpringInput): number {
  return spring({
    frame,
    fps,
    delay,
    config: { mass, stiffness, damping, overshootClamping }
  });
}

/**
 * Resolves a named cinema easing curve or custom easing function.
 */
export function resolveCinemaEasing(
  easing?: CinemaEasingName | ((t: number) => number)
): (t: number) => number {
  if (typeof easing === "function") return easing;
  switch (easing) {
    case "linear":
      return (t) => clamp(t, 0, 1);
    case "expoOut":
      return expoOut;
    case "power4Out":
      return power4Out;
    case "power3In":
      return power3In;
    case "anticipate":
      return (t) => anticipate(t);
    case "power2InOut":
    default:
      return power2InOut;
  }
}
