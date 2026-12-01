import type { SafeFrameRect, StageFitMetrics, VideoAspectRatio, VideoAspectSpec } from "./types";

/**
 * Canonical production dimensions & >= 6% safe margins for all three native layouts.
 */
export const VIDEO_ASPECT_SPECS: Record<VideoAspectRatio, VideoAspectSpec> = {
  "16:9": {
    aspect: "16:9",
    width: 1920,
    height: 1080,
    safeMarginX: 120,
    safeMarginY: 68,
    labelZh: "16:9 横屏",
    labelEn: "16:9 Wide",
    shortLabelZh: "横屏",
    shortLabelEn: "Wide"
  },
  "9:16": {
    aspect: "9:16",
    width: 1080,
    height: 1920,
    safeMarginX: 68,
    safeMarginY: 120,
    labelZh: "9:16 竖屏",
    labelEn: "9:16 Vertical",
    shortLabelZh: "竖屏",
    shortLabelEn: "Vertical"
  },
  "1:1": {
    aspect: "1:1",
    width: 1080,
    height: 1080,
    safeMarginX: 68,
    safeMarginY: 68,
    labelZh: "1:1 方屏",
    labelEn: "1:1 Square",
    shortLabelZh: "方屏",
    shortLabelEn: "Square"
  }
};

export const ALL_VIDEO_ASPECTS: readonly VideoAspectRatio[] = ["16:9", "9:16", "1:1"];

export function isVideoAspectRatio(value: string | null | undefined): value is VideoAspectRatio {
  return value === "16:9" || value === "9:16" || value === "1:1";
}

export function getVideoGeometry(aspect: VideoAspectRatio): VideoAspectSpec {
  return VIDEO_ASPECT_SPECS[aspect];
}

/**
 * Computes inner safe-zone rectangle guaranteeing >= 6% padding on every edge.
 */
export function computeSafeFrameRect(aspect: VideoAspectRatio): SafeFrameRect {
  const spec = getVideoGeometry(aspect);
  const marginX = Math.max(spec.safeMarginX, Math.ceil(spec.width * 0.06));
  const marginY = Math.max(spec.safeMarginY, Math.ceil(spec.height * 0.06));
  return {
    x: marginX,
    y: marginY,
    width: spec.width - marginX * 2,
    height: spec.height - marginY * 2,
    marginX,
    marginY,
    marginPctX: Number(((marginX / spec.width) * 100).toFixed(2)),
    marginPctY: Number(((marginY / spec.height) * 100).toFixed(2))
  };
}

/**
 * Fits a canonical video composition proportionally inside any viewport box
 * without clipping or stretching.
 */
export function computeStageFitScale(
  containerWidth: number,
  containerHeight: number,
  aspect: VideoAspectRatio
): StageFitMetrics {
  const spec = getVideoGeometry(aspect);
  if (containerWidth <= 0 || containerHeight <= 0) {
    return { scale: 0, renderedWidth: 0, renderedHeight: 0 };
  }
  const scale = Math.min(containerWidth / spec.width, containerHeight / spec.height);
  return {
    scale,
    renderedWidth: Math.round(spec.width * scale),
    renderedHeight: Math.round(spec.height * scale)
  };
}
