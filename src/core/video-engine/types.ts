export type VideoAspectRatio = "16:9" | "9:16" | "1:1";

export type VideoExportFormat = "native" | "hyperframes" | "remotion";

export type ExtrapolateMode = "clamp" | "extend";

export type CinemaEasingName =
  | "linear"
  | "expoOut"
  | "power4Out"
  | "power3In"
  | "power2InOut"
  | "anticipate";

export interface CinematicSpringInput {
  readonly frame: number;
  readonly fps: number;
  readonly delay?: number;
  readonly mass?: number;
  readonly stiffness?: number;
  readonly damping?: number;
  readonly overshootClamping?: boolean;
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

export interface CameraVelocity {
  readonly vx: number;
  readonly vy: number;
  readonly vScale: number;
  readonly speed: number;
}

export interface MotionBlurVector {
  readonly blurX: number;
  readonly blurY: number;
  readonly radialBlur: number;
  readonly isMovingFast: boolean;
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
  readonly velocity: CameraVelocity;
  readonly blur: MotionBlurVector;
}

export type WhipPanDirection = "left" | "right" | "up" | "down";

export interface WhipPanState {
  readonly offsetX: number;
  readonly offsetY: number;
  readonly incomingOffsetX: number;
  readonly incomingOffsetY: number;
  readonly scale: number;
  readonly blurX: number;
  readonly blurY: number;
  readonly outgoingOpacity: number;
  readonly incomingOpacity: number;
  readonly phase: "idle" | "anticipate" | "whip" | "settle";
}

export interface ZoomThroughState {
  readonly outgoingScale: number;
  readonly outgoingOpacity: number;
  readonly outgoingBlur: number;
  readonly incomingScale: number;
  readonly incomingOpacity: number;
  readonly incomingBlur: number;
  readonly flashOpacity: number;
}

export interface RectGeometry {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  readonly radius: number;
}

export interface MatchCutMorphState extends RectGeometry {
  readonly shadowElevation: number;
  readonly contentReveal: number;
}

export interface LightWipeState {
  readonly progress: number;
  readonly clipPath: string;
  readonly sheenX: number;
  readonly sheenOpacity: number;
}

export interface VideoMotionParamSpec {
  readonly key: string;
  readonly labelZh: string;
  readonly labelEn: string;
  readonly min: number;
  readonly max: number;
  readonly step: number;
  readonly defaultValue: number;
  readonly unit?: string;
}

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
