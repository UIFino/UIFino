import { clamp } from "./motion";
import type { ActiveSceneMatch, VideoSceneTiming } from "./types";

/**
 * Safely clamps a frame index into `[0, totalFrames - 1]`.
 */
export function clampFrame(frame: number, totalFrames: number): number {
  const safeTotal = Math.max(1, Math.floor(totalFrames));
  if (!Number.isFinite(frame)) return 0;
  return clamp(Math.floor(frame), 0, safeTotal - 1);
}

/**
 * Finds the active storyboard scene for a global frame number and returns its local offset + `[0..1]` progress.
 */
export function findActiveScene<T extends VideoSceneTiming>(
  scenes: readonly T[],
  frame: number
): ActiveSceneMatch<T> | null {
  if (scenes.length === 0) return null;
  const safeFrame = Number.isFinite(frame) ? Math.max(0, Math.floor(frame)) : 0;

  for (let i = 0; i < scenes.length; i += 1) {
    const scene = scenes[i]!;
    const endFrame = scene.startFrame + scene.durationInFrames;
    const isLast = i === scenes.length - 1;
    if (safeFrame >= scene.startFrame && (safeFrame < endFrame || isLast)) {
      const localFrame = clamp(
        safeFrame - scene.startFrame,
        0,
        Math.max(0, scene.durationInFrames - 1)
      );
      const denom = Math.max(1, scene.durationInFrames - 1);
      return {
        scene,
        index: i,
        localFrame,
        progress: clamp(localFrame / denom, 0, 1)
      };
    }
  }

  const fallback = scenes[0]!;
  return {
    scene: fallback,
    index: 0,
    localFrame: 0,
    progress: 0
  };
}

/**
 * Computes `[0..1]` progress inside a scene range.
 */
export function getSceneProgress(
  frame: number,
  startFrame: number,
  durationInFrames: number
): number {
  if (durationInFrames <= 1) return frame >= startFrame ? 1 : 0;
  return clamp((frame - startFrame) / (durationInFrames - 1), 0, 1);
}

/**
 * Formats a frame number as `MM:SS.ff` (e.g. `00:06.15`) for tabular-nums display.
 */
export function formatTimecode(frame: number, fps: number): string {
  const safeFps = Math.max(1, Math.round(fps));
  const safeFrame = Math.max(0, Math.floor(Number.isFinite(frame) ? frame : 0));
  const totalSeconds = Math.floor(safeFrame / safeFps);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const remFrames = safeFrame % safeFps;

  const mm = String(minutes).padStart(2, "0");
  const ss = String(seconds).padStart(2, "0");
  const ff = String(remFrames).padStart(2, "0");
  return `${mm}:${ss}.${ff}`;
}

/**
 * Formats total duration cleanly as `18s` or `12.5s`.
 */
export function formatDurationSeconds(totalFrames: number, fps: number): string {
  const safeFps = Math.max(1, fps);
  const seconds = Math.max(0, totalFrames) / safeFps;
  const rounded = Math.round(seconds * 10) / 10;
  return Number.isInteger(rounded) ? `${rounded}s` : `${rounded.toFixed(1)}s`;
}
