// Self-contained Cinema Engine v2.0 deterministic frame mathematics (zero external aliases)

export type CinemaEasingName =
  | "linear"
  | "expoOut"
  | "power4Out"
  | "power3In"
  | "power2InOut"
  | "anticipate";

export function clamp(value: number, min: number, max: number): number {
  if (min > max) return Math.min(min, Math.max(max, value));
  return Math.min(max, Math.max(min, value));
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function expoOut(t: number): number {
  const c = clamp(t, 0, 1);
  if (c <= 0) return 0;
  if (c >= 1) return 1;
  return (1 - Math.pow(2, -10 * c)) / (1 - Math.pow(2, -10));
}

export function power4Out(t: number): number {
  const c = clamp(t, 0, 1);
  return 1 - Math.pow(1 - c, 4);
}

export function power3In(t: number): number {
  const c = clamp(t, 0, 1);
  return c * c * c;
}

export function power2InOut(t: number): number {
  const c = clamp(t, 0, 1);
  return c < 0.5 ? 2 * c * c : 1 - Math.pow(-2 * c + 2, 2) / 2;
}

export function anticipate(t: number, tension = 1.7): number {
  const c = clamp(t, 0, 1);
  if (c <= 0) return 0;
  if (c >= 1) return 1;
  const c3 = tension + 1;
  return c3 * c * c * c - tension * c * c;
}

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

export function interpolate(
  input: number,
  inputRange: readonly number[],
  outputRange: readonly number[],
  easing: (t: number) => number = (t) => t
): number {
  const len = Math.min(inputRange.length, outputRange.length);
  if (len === 0) return 0;
  if (len === 1) return outputRange[0] ?? 0;

  const first = inputRange[0] ?? 0;
  const last = inputRange[len - 1] ?? 1;
  if (input <= first) return outputRange[0] ?? 0;
  if (input >= last) return outputRange[len - 1] ?? 0;

  let seg = 0;
  for (let i = 0; i < len - 1; i += 1) {
    const a = inputRange[i] ?? 0;
    const b = inputRange[i + 1] ?? 0;
    if (input >= a && input <= b) {
      seg = i;
      break;
    }
  }

  const inA = inputRange[seg] ?? 0;
  const inB = inputRange[seg + 1] ?? inA;
  const outA = outputRange[seg] ?? 0;
  const outB = outputRange[seg + 1] ?? outA;
  if (inB === inA) return outB;

  const t = clamp((input - inA) / (inB - inA), 0, 1);
  return lerp(outA, outB, easing(t));
}

export function cinematicSpring({
  frame,
  fps,
  delay = 0,
  mass = 1,
  stiffness = 210,
  damping = 24
}: {
  readonly frame: number;
  readonly fps: number;
  readonly delay?: number;
  readonly mass?: number;
  readonly stiffness?: number;
  readonly damping?: number;
}): number {
  const elapsed = frame - delay;
  if (elapsed <= 0) return 0;
  const t = elapsed / Math.max(1, fps);
  const omega0 = Math.sqrt(stiffness / mass);
  const zeta = damping / (2 * Math.sqrt(stiffness * mass));

  let disp: number;
  if (zeta < 1) {
    const omegaD = omega0 * Math.sqrt(1 - zeta * zeta);
    disp =
      Math.exp(-zeta * omega0 * t) *
      (Math.cos(omegaD * t) + ((zeta * omega0) / omegaD) * Math.sin(omegaD * t));
  } else {
    disp = Math.exp(-omega0 * t) * (1 + omega0 * t);
  }
  const value = 1 - disp;
  return Math.abs(1 - value) < 1e-4 && elapsed > fps * 0.25 ? 1 : value;
}

export interface CameraKeyframe {
  readonly frame: number;
  readonly x: number;
  readonly y: number;
  readonly scale: number;
  readonly rotateX?: number;
  readonly rotateY?: number;
  readonly rotateZ?: number;
  readonly perspective?: number;
  readonly easing?: CinemaEasingName | ((t: number) => number);
}

export interface CameraEvaluation {
  readonly x: number;
  readonly y: number;
  readonly scale: number;
  readonly rotateX: number;
  readonly rotateY: number;
  readonly rotateZ: number;
  readonly perspective: number;
  readonly transform: string;
  readonly blur: {
    readonly blurX: number;
    readonly blurY: number;
    readonly radialBlur: number;
    readonly isMovingFast: boolean;
  };
}

function samplePose(frame: number, sorted: readonly CameraKeyframe[]) {
  const first = sorted[0];
  if (!first) {
    return { x: 0, y: 0, scale: 1, rotateX: 0, rotateY: 0, rotateZ: 0, perspective: 1400 };
  }
  if (sorted.length === 1 || frame <= first.frame) {
    return {
      x: first.x,
      y: first.y,
      scale: first.scale,
      rotateX: first.rotateX ?? 0,
      rotateY: first.rotateY ?? 0,
      rotateZ: first.rotateZ ?? 0,
      perspective: first.perspective ?? 1400
    };
  }
  const last = sorted[sorted.length - 1]!;
  if (frame >= last.frame) {
    return {
      x: last.x,
      y: last.y,
      scale: last.scale,
      rotateX: last.rotateX ?? 0,
      rotateY: last.rotateY ?? 0,
      rotateZ: last.rotateZ ?? 0,
      perspective: last.perspective ?? 1400
    };
  }
  for (let i = 0; i < sorted.length - 1; i += 1) {
    const a = sorted[i]!;
    const b = sorted[i + 1]!;
    if (frame >= a.frame && frame <= b.frame) {
      const span = b.frame - a.frame;
      const t = span <= 0 ? 1 : resolveCinemaEasing(b.easing)(clamp((frame - a.frame) / span, 0, 1));
      return {
        x: lerp(a.x, b.x, t),
        y: lerp(a.y, b.y, t),
        scale: lerp(a.scale, b.scale, t),
        rotateX: lerp(a.rotateX ?? 0, b.rotateX ?? 0, t),
        rotateY: lerp(a.rotateY ?? 0, b.rotateY ?? 0, t),
        rotateZ: lerp(a.rotateZ ?? 0, b.rotateZ ?? 0, t),
        perspective: lerp(a.perspective ?? 1400, b.perspective ?? 1400, t)
      };
    }
  }
  return {
    x: last.x,
    y: last.y,
    scale: last.scale,
    rotateX: last.rotateX ?? 0,
    rotateY: last.rotateY ?? 0,
    rotateZ: last.rotateZ ?? 0,
    perspective: last.perspective ?? 1400
  };
}

export function evaluateCameraRig(
  frame: number,
  keyframes: readonly CameraKeyframe[],
  blurMultiplier = 0.42,
  maxBlurPx = 28
): CameraEvaluation {
  const sorted = keyframes.length <= 1 ? keyframes : [...keyframes].sort((a, b) => a.frame - b.frame);
  const curr = samplePose(frame, sorted);
  const prev = samplePose(frame - 1, sorted);
  const next = samplePose(frame + 1, sorted);

  const vx = (next.x - prev.x) / 2;
  const vy = (next.y - prev.y) / 2;
  const vScale = (next.scale - prev.scale) / 2;
  const deadzone = 0.85;

  const blurX = Number(
    clamp(Math.abs(vx) < deadzone ? 0 : (Math.abs(vx) - deadzone) * blurMultiplier, 0, maxBlurPx).toFixed(2)
  );
  const blurY = Number(
    clamp(Math.abs(vy) < deadzone ? 0 : (Math.abs(vy) - deadzone) * blurMultiplier, 0, maxBlurPx).toFixed(2)
  );
  const radialBlur = Number(
    clamp(
      Math.abs(vScale) < 0.003 ? 0 : (Math.abs(vScale) - 0.003) * 260 * blurMultiplier,
      0,
      maxBlurPx * 0.75
    ).toFixed(2)
  );

  const transform = `perspective(${curr.perspective.toFixed(0)}px) translate3d(${curr.x.toFixed(2)}px, ${curr.y.toFixed(2)}px, 0px) scale(${curr.scale.toFixed(4)}) rotateX(${curr.rotateX.toFixed(3)}deg) rotateY(${curr.rotateY.toFixed(3)}deg) rotateZ(${curr.rotateZ.toFixed(3)}deg)`;

  return {
    ...curr,
    transform,
    blur: {
      blurX,
      blurY,
      radialBlur,
      isMovingFast: blurX >= 1.5 || blurY >= 1.5 || radialBlur >= 1.5
    }
  };
}

export function evaluateWhipPan(
  progress: number,
  direction: "left" | "right" = "left",
  maxBlurPx = 28,
  distancePx = 1520
) {
  const p = clamp(progress, 0, 1);
  const sign = direction === "left" ? -1 : 1;

  if (p <= 0) {
    return {
      offsetX: 0,
      incomingOffsetX: -sign * distancePx,
      scale: 1,
      blurX: 0,
      outgoingOpacity: 1,
      incomingOpacity: 0
    };
  }
  if (p >= 1) {
    return {
      offsetX: sign * distancePx,
      incomingOffsetX: 0,
      scale: 1,
      blurX: 0,
      outgoingOpacity: 0,
      incomingOpacity: 1
    };
  }
  if (p < 0.16) {
    const local = p / 0.16;
    const pullback = -sign * Math.sin(local * Math.PI * 0.5) * (distancePx * 0.055);
    return {
      offsetX: pullback,
      incomingOffsetX: -sign * distancePx,
      scale: 1 + 0.008 * local,
      blurX: Number((Math.sin(local * Math.PI) * maxBlurPx * 0.08).toFixed(2)),
      outgoingOpacity: 1,
      incomingOpacity: 0
    };
  }
  if (p < 0.62) {
    const local = (p - 0.16) / 0.46;
    const env = Math.pow(Math.sin(local * Math.PI), 1.12);
    const outDisp = lerp(-sign * distancePx * 0.055, sign * distancePx * 0.96, power3In(Math.min(1, local * 1.15)));
    const inDisp = lerp(-sign * distancePx * 0.92, -sign * distancePx * 0.14, expoOut(clamp((local - 0.18) / 0.82, 0, 1)));
    return {
      offsetX: outDisp,
      incomingOffsetX: inDisp,
      scale: 1 - 0.028 * env,
      blurX: Number((env * maxBlurPx).toFixed(2)),
      outgoingOpacity: clamp(1 - (local - 0.34) / 0.34, 0, 1),
      incomingOpacity: clamp((local - 0.24) / 0.34, 0, 1)
    };
  }

  const local = (p - 0.62) / 0.38;
  const eased = expoOut(local);
  return {
    offsetX: sign * distancePx,
    incomingOffsetX: lerp(-sign * distancePx * 0.14, 0, eased),
    scale: lerp(0.985, 1, eased),
    blurX: local >= 0.86 ? 0 : Number(((1 - eased) * maxBlurPx * 0.42).toFixed(2)),
    outgoingOpacity: 0,
    incomingOpacity: 1
  };
}

export function evaluateZoomThrough(progress: number, maxBlurPx = 18) {
  const p = clamp(progress, 0, 1);
  const outEase = power3In(clamp(p / 0.68, 0, 1));
  const inEase = expoOut(clamp((p - 0.28) / 0.72, 0, 1));
  const flashEnv = Math.exp(-Math.pow((p - 0.48) / 0.14, 2));
  return {
    outgoingScale: lerp(1, 2.2, outEase),
    outgoingOpacity: clamp(1 - (p - 0.22) / 0.42, 0, 1),
    outgoingBlur: Number((outEase * maxBlurPx).toFixed(2)),
    incomingScale: lerp(0.8, 1, inEase),
    incomingOpacity: clamp((p - 0.26) / 0.4, 0, 1),
    incomingBlur: p >= 0.95 ? 0 : Number(((1 - inEase) * maxBlurPx * 0.7).toFixed(2)),
    flashOpacity: Number((flashEnv * 0.18).toFixed(3))
  };
}

export function evaluateMatchCutMorph(
  progress: number,
  from: { readonly x: number; readonly y: number; readonly width: number; readonly height: number; readonly radius: number },
  to: { readonly x: number; readonly y: number; readonly width: number; readonly height: number; readonly radius: number }
) {
  const p = clamp(progress, 0, 1);
  const t = power4Out(p);
  return {
    x: lerp(from.x, to.x, t),
    y: lerp(from.y, to.y, t),
    width: lerp(from.width, to.width, t),
    height: lerp(from.height, to.height, t),
    radius: lerp(from.radius, to.radius, t),
    contentReveal: p <= 0.34 ? 0 : expoOut((p - 0.34) / 0.66)
  };
}

export function evaluateLightWipe(progress: number) {
  const p = clamp(progress, 0, 1);
  const eased = expoOut(p);
  const lead = Number((eased * 118).toFixed(2));
  const trail = Number(clamp(eased * 118 - 18, 0, 100).toFixed(2));
  return {
    progress: eased,
    clipPath:
      p >= 0.999
        ? "inset(0 0 0 0)"
        : `polygon(0% 0%, ${Math.min(100, lead)}% 0%, ${Math.min(100, trail)}% 100%, 0% 100%)`,
    sheenX: Number(lerp(-20, 120, eased).toFixed(2)),
    sheenOpacity: p <= 0 || p >= 1 ? 0 : Number((Math.sin(p * Math.PI) * 0.72).toFixed(3))
  };
}
