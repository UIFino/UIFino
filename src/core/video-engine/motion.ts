import type { InterpolateOptions, SpringInput } from "./types";

/**
 * Clamps a numeric value into `[min, max]`.
 */
export function clamp(value: number, min: number, max: number): number {
  if (min > max) {
    return Math.min(min, Math.max(max, value));
  }
  return Math.min(max, Math.max(min, value));
}

/**
 * Deterministic easing curves (pure mathematical functions, zero wall-clock state).
 */
export const Easing = {
  linear: (t: number): number => t,
  easeInQuad: (t: number): number => t * t,
  easeOutQuad: (t: number): number => 1 - (1 - t) * (1 - t),
  easeInOutQuad: (t: number): number => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2),
  easeInCubic: (t: number): number => t * t * t,
  easeOutCubic: (t: number): number => 1 - Math.pow(1 - t, 3),
  easeInOutCubic: (t: number): number =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
  easeOutQuart: (t: number): number => 1 - Math.pow(1 - t, 4),
  easeInOutQuint: (t: number): number =>
    t < 0.5 ? 16 * t * t * t * t * t : 1 - Math.pow(-2 * t + 2, 5) / 2,
  easeOutExpo: (t: number): number => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t)),
  easeInOutSine: (t: number): number => -(Math.cos(Math.PI * t) - 1) / 2
} as const;

/**
 * Maps `input` from a monotonically increasing `inputRange` onto `outputRange`.
 * Supports multi-stop ranges, optional easing, and clamp/extend extrapolation.
 */
export function interpolate(
  input: number,
  inputRange: readonly number[],
  outputRange: readonly number[],
  options: InterpolateOptions = {}
): number {
  const len = Math.min(inputRange.length, outputRange.length);
  if (len === 0) return 0;
  if (len === 1) return outputRange[0] ?? 0;

  const extrapolateLeft = options.extrapolateLeft ?? "clamp";
  const extrapolateRight = options.extrapolateRight ?? "clamp";
  const easing = options.easing ?? Easing.linear;

  const firstIn = inputRange[0] ?? 0;
  const lastIn = inputRange[len - 1] ?? 1;

  let segIndex = 0;
  if (input <= firstIn) {
    if (extrapolateLeft === "clamp") {
      return outputRange[0] ?? 0;
    }
    segIndex = 0;
  } else if (input >= lastIn) {
    if (extrapolateRight === "clamp") {
      return outputRange[len - 1] ?? 0;
    }
    segIndex = len - 2;
  } else {
    for (let i = 0; i < len - 1; i += 1) {
      const a = inputRange[i] ?? 0;
      const b = inputRange[i + 1] ?? 0;
      if (input >= a && input <= b) {
        segIndex = i;
        break;
      }
    }
  }

  const inStart = inputRange[segIndex] ?? 0;
  const inEnd = inputRange[segIndex + 1] ?? inStart;
  const outStart = outputRange[segIndex] ?? 0;
  const outEnd = outputRange[segIndex + 1] ?? outStart;

  if (inEnd === inStart) {
    return outEnd;
  }

  const rawT = (input - inStart) / (inEnd - inStart);
  const easedT = rawT >= 0 && rawT <= 1 ? easing(rawT) : rawT;
  return outStart + easedT * (outEnd - outStart);
}

/**
 * Closed-form analytical damped harmonic oscillator spring.
 * Deterministic for any `(frame, fps)` without wall-clock timers or accumulation drift.
 * Transitions smoothly from 0 at `frame <= delay` to 1 at rest.
 */
export function spring({
  frame,
  fps,
  config = {},
  delay = 0,
  durationInFrames
}: SpringInput): number {
  const safeFps = fps > 0 ? fps : 60;
  const elapsedFrames = frame - delay;
  if (elapsedFrames <= 0) return 0;

  const damping = Math.max(0.1, config.damping ?? 18);
  const stiffness = Math.max(0.1, config.stiffness ?? 180);
  const mass = Math.max(0.1, config.mass ?? 1);
  const overshootClamping = config.overshootClamping ?? false;

  const evalAt = (tSec: number): number => {
    if (tSec <= 0) return 0;
    const omega0 = Math.sqrt(stiffness / mass);
    const zeta = damping / (2 * Math.sqrt(stiffness * mass));

    let displacement: number;
    if (zeta < 1) {
      // Underdamped
      const omegaD = omega0 * Math.sqrt(1 - zeta * zeta);
      const env = Math.exp(-zeta * omega0 * tSec);
      displacement =
        env * (Math.cos(omegaD * tSec) + ((zeta * omega0) / omegaD) * Math.sin(omegaD * tSec));
    } else if (Math.abs(zeta - 1) < 1e-6) {
      // Critically damped
      displacement = Math.exp(-omega0 * tSec) * (1 + omega0 * tSec);
    } else {
      // Overdamped
      const s = Math.sqrt(zeta * zeta - 1);
      const r1 = -omega0 * (zeta - s);
      const r2 = -omega0 * (zeta + s);
      const c1 = r2 / (r2 - r1);
      const c2 = -r1 / (r2 - r1);
      displacement = c1 * Math.exp(r1 * tSec) + c2 * Math.exp(r2 * tSec);
    }

    const value = 1 - displacement;
    return overshootClamping ? clamp(value, 0, 1) : value;
  };

  let t = elapsedFrames / safeFps;
  if (durationInFrames !== undefined && durationInFrames > 0) {
    if (elapsedFrames >= durationInFrames) return 1;
    // Scale physical time so the spring settles cleanly across `durationInFrames`
    const targetDurationSec = durationInFrames / safeFps;
    const referenceSettleSec = Math.max(0.35, (6.5 * mass) / Math.max(1, damping / 2));
    t = (elapsedFrames / durationInFrames) * Math.max(targetDurationSec, referenceSettleSec);
  }

  const result = evalAt(t);
  if (Math.abs(1 - result) < 1e-4 && elapsedFrames > safeFps * 0.25) {
    return 1;
  }
  return result;
}
