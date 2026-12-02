import { resolveCinemaEasing } from "./cinema";
import { clamp } from "./motion";
import type { CameraEvaluation, CameraKeyframe } from "./types";

interface RawCameraPose {
  readonly x: number;
  readonly y: number;
  readonly scale: number;
  readonly rotateX: number;
  readonly rotateY: number;
  readonly rotateZ: number;
  readonly perspective: number;
}

export interface CameraRigOptions {
  readonly blurMultiplier?: number;
  readonly maxBlurPx?: number;
  readonly deadzonePxPerFrame?: number;
}

const DEFAULT_POSE: RawCameraPose = {
  x: 0,
  y: 0,
  scale: 1,
  rotateX: 0,
  rotateY: 0,
  rotateZ: 0,
  perspective: 1400
};

function toPose(kf: CameraKeyframe): RawCameraPose {
  return {
    x: kf.x,
    y: kf.y,
    scale: kf.scale,
    rotateX: kf.rotateX ?? 0,
    rotateY: kf.rotateY ?? 0,
    rotateZ: kf.rotateZ ?? 0,
    perspective: kf.perspective ?? 1400
  };
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function sampleRawPose(frame: number, sorted: readonly CameraKeyframe[]): RawCameraPose {
  if (sorted.length === 0) return DEFAULT_POSE;
  const first = sorted[0]!;
  if (sorted.length === 1 || frame <= first.frame) {
    return toPose(first);
  }
  const last = sorted[sorted.length - 1]!;
  if (frame >= last.frame) {
    return toPose(last);
  }

  for (let i = 0; i < sorted.length - 1; i += 1) {
    const a = sorted[i]!;
    const b = sorted[i + 1]!;
    if (frame >= a.frame && frame <= b.frame) {
      const span = b.frame - a.frame;
      if (span <= 0) return toPose(b);
      const rawT = clamp((frame - a.frame) / span, 0, 1);
      const ease = resolveCinemaEasing(b.easing);
      const t = ease(rawT);
      const pa = toPose(a);
      const pb = toPose(b);
      return {
        x: lerp(pa.x, pb.x, t),
        y: lerp(pa.y, pb.y, t),
        scale: lerp(pa.scale, pb.scale, t),
        rotateX: lerp(pa.rotateX, pb.rotateX, t),
        rotateY: lerp(pa.rotateY, pb.rotateY, t),
        rotateZ: lerp(pa.rotateZ, pb.rotateZ, t),
        perspective: lerp(pa.perspective, pb.perspective, t)
      };
    }
  }

  return toPose(last);
}

/**
 * Evaluates a continuous 3D virtual camera rig at a deterministic frame index.
 * Derives instantaneous velocity via symmetric finite differences `(frame - 1, frame + 1)`
 * and computes directional SVG motion blur that automatically snaps to exact 0 on stationary frames.
 */
export function evaluateCameraRig(
  frame: number,
  keyframes: readonly CameraKeyframe[],
  options: CameraRigOptions = {}
): CameraEvaluation {
  const sorted =
    keyframes.length <= 1
      ? keyframes
      : [...keyframes].sort((a, b) => a.frame - b.frame);

  const blurMultiplier = options.blurMultiplier ?? 0.42;
  const maxBlurPx = options.maxBlurPx ?? 28;
  const deadzone = options.deadzonePxPerFrame ?? 0.85;

  const curr = sampleRawPose(frame, sorted);
  const prev = sampleRawPose(frame - 1, sorted);
  const next = sampleRawPose(frame + 1, sorted);

  const vx = (next.x - prev.x) / 2;
  const vy = (next.y - prev.y) / 2;
  const vScale = (next.scale - prev.scale) / 2;
  const speed = Math.hypot(vx, vy);

  const rawBlurX = Math.abs(vx) < deadzone ? 0 : (Math.abs(vx) - deadzone) * blurMultiplier;
  const rawBlurY = Math.abs(vy) < deadzone ? 0 : (Math.abs(vy) - deadzone) * blurMultiplier;
  const rawRadial =
    Math.abs(vScale) < 0.003 ? 0 : (Math.abs(vScale) - 0.003) * 260 * blurMultiplier;

  const blurX = Number(clamp(rawBlurX, 0, maxBlurPx).toFixed(2));
  const blurY = Number(clamp(rawBlurY, 0, maxBlurPx).toFixed(2));
  const radialBlur = Number(clamp(rawRadial, 0, maxBlurPx * 0.75).toFixed(2));
  const isMovingFast = blurX >= 1.5 || blurY >= 1.5 || radialBlur >= 1.5;

  const transform = `perspective(${curr.perspective.toFixed(0)}px) translate3d(${curr.x.toFixed(2)}px, ${curr.y.toFixed(2)}px, 0px) scale(${curr.scale.toFixed(4)}) rotateX(${curr.rotateX.toFixed(3)}deg) rotateY(${curr.rotateY.toFixed(3)}deg) rotateZ(${curr.rotateZ.toFixed(3)}deg)`;

  return {
    x: curr.x,
    y: curr.y,
    scale: curr.scale,
    rotateX: curr.rotateX,
    rotateY: curr.rotateY,
    rotateZ: curr.rotateZ,
    perspective: curr.perspective,
    transform,
    velocity: {
      vx,
      vy,
      vScale,
      speed
    },
    blur: {
      blurX,
      blurY,
      radialBlur,
      isMovingFast
    }
  };
}
