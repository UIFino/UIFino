export interface SpringConfig {
  readonly damping?: number;
  readonly stiffness?: number;
  readonly mass?: number;
  readonly overshootClamping?: boolean;
}

export interface SpringParams {
  readonly frame: number;
  readonly fps: number;
  readonly config?: SpringConfig;
  readonly delay?: number;
}

export interface InterpolateOptions {
  readonly extrapolateLeft?: "clamp" | "extend";
  readonly extrapolateRight?: "clamp" | "extend";
  readonly easing?: (t: number) => number;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export const Easing = {
  linear: (t: number): number => t,
  easeOutCubic: (t: number): number => 1 - Math.pow(1 - t, 3),
  easeInOutCubic: (t: number): number =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
  easeOutQuart: (t: number): number => 1 - Math.pow(1 - t, 4),
  easeOutExpo: (t: number): number => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t))
} as const;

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

  let seg = 0;
  if (input <= firstIn) {
    if (extrapolateLeft === "clamp") return outputRange[0] ?? 0;
    seg = 0;
  } else if (input >= lastIn) {
    if (extrapolateRight === "clamp") return outputRange[len - 1] ?? 0;
    seg = len - 2;
  } else {
    for (let i = 0; i < len - 1; i += 1) {
      const a = inputRange[i] ?? 0;
      const b = inputRange[i + 1] ?? 0;
      if (input >= a && input <= b) {
        seg = i;
        break;
      }
    }
  }

  const inStart = inputRange[seg] ?? 0;
  const inEnd = inputRange[seg + 1] ?? inStart;
  const outStart = outputRange[seg] ?? 0;
  const outEnd = outputRange[seg + 1] ?? outStart;
  if (inEnd === inStart) return outEnd;

  const rawT = (input - inStart) / (inEnd - inStart);
  const easedT = rawT >= 0 && rawT <= 1 ? easing(rawT) : rawT;
  return outStart + easedT * (outEnd - outStart);
}

export function spring({ frame, fps, config = {}, delay = 0 }: SpringParams): number {
  const safeFps = fps > 0 ? fps : 60;
  const elapsed = frame - delay;
  if (elapsed <= 0) return 0;

  const damping = Math.max(0.1, config.damping ?? 20);
  const stiffness = Math.max(0.1, config.stiffness ?? 210);
  const mass = Math.max(0.1, config.mass ?? 1);
  const t = elapsed / safeFps;

  const omega0 = Math.sqrt(stiffness / mass);
  const zeta = damping / (2 * Math.sqrt(stiffness * mass));

  let displacement: number;
  if (zeta < 1) {
    const omegaD = omega0 * Math.sqrt(1 - zeta * zeta);
    displacement =
      Math.exp(-zeta * omega0 * t) *
      (Math.cos(omegaD * t) + ((zeta * omega0) / omegaD) * Math.sin(omegaD * t));
  } else if (Math.abs(zeta - 1) < 1e-6) {
    displacement = Math.exp(-omega0 * t) * (1 + omega0 * t);
  } else {
    const s = Math.sqrt(zeta * zeta - 1);
    const r1 = -omega0 * (zeta - s);
    const r2 = -omega0 * (zeta + s);
    displacement = (r2 / (r2 - r1)) * Math.exp(r1 * t) + (-r1 / (r2 - r1)) * Math.exp(r2 * t);
  }

  const value = 1 - displacement;
  const clamped = config.overshootClamping ? clamp(value, 0, 1) : value;
  if (Math.abs(1 - clamped) < 1e-4 && elapsed > safeFps * 0.25) return 1;
  return clamped;
}
