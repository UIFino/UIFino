export type VideoAspectRatio = "16:9" | "9:16" | "1:1";

export type VideoExportFormat = "native" | "remotion";

export type ExtrapolateMode = "clamp" | "extend";

export interface SpringConfig {
  readonly damping?: number;
  readonly stiffness?: number;
  readonly mass?: number;
  readonly overshootClamping?: boolean;
}

export interface SpringInput {
  readonly frame: number;
  readonly fps: number;
  readonly config?: SpringConfig;
  readonly delay?: number;
  readonly durationInFrames?: number;
}

export interface InterpolateOptions {
  readonly extrapolateLeft?: ExtrapolateMode;
  readonly extrapolateRight?: ExtrapolateMode;
  readonly easing?: (t: number) => number;
}

export interface VideoAspectSpec {
  readonly aspect: VideoAspectRatio;
  readonly width: number;
  readonly height: number;
  readonly safeMarginX: number;
  readonly safeMarginY: number;
  readonly labelZh: string;
  readonly labelEn: string;
  readonly shortLabelZh: string;
  readonly shortLabelEn: string;
}

export interface SafeFrameRect {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  readonly marginX: number;
  readonly marginY: number;
  readonly marginPctX: number;
  readonly marginPctY: number;
}

export interface StageFitMetrics {
  readonly scale: number;
  readonly renderedWidth: number;
  readonly renderedHeight: number;
}

export interface VideoSceneTiming {
  readonly id: string;
  readonly startFrame: number;
  readonly durationInFrames: number;
  readonly labelZh?: string;
  readonly labelEn?: string;
}

export interface ActiveSceneMatch<T extends VideoSceneTiming> {
  readonly scene: T;
  readonly index: number;
  readonly localFrame: number;
  readonly progress: number;
}

export type SfxCueKind = "tap" | "whoosh" | "chime" | "impact" | "tick";

export interface SfxCue {
  readonly frame: number;
  readonly kind: SfxCueKind;
  readonly gain?: number;
  readonly freqHz?: number;
  readonly label?: string;
}
