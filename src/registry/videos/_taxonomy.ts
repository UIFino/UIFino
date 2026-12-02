import type { ComponentType } from "react";
import type { ThemeMode } from "@/core/tokens";
import type {
  SfxCue,
  VideoAspectRatio,
  VideoMotionParamSpec,
  VideoSceneTiming
} from "@/core/video-engine";

export type VideoAssetKind = "film" | "primitive";
export type VideoAssetKindFilter = "all" | VideoAssetKind;

export type VideoCategory = "film" | "camera" | "transition" | "kinetic" | "stage";

export type VideoCategoryFilter = "all" | VideoCategory;
export type VideoAspectFilter = "all" | VideoAspectRatio;

export const VIDEO_CATEGORIES_ORDER: readonly VideoCategory[] = [
  "film",
  "camera",
  "transition",
  "kinetic",
  "stage"
];

export const VIDEO_CATEGORY_LABELS: Record<
  VideoCategoryFilter,
  { readonly zh: string; readonly en: string }
> = {
  all: { zh: "全部资产", en: "All" },
  film: { zh: "标杆大片", en: "Cinema Films" },
  camera: { zh: "摄像机运镜", en: "Camera" },
  transition: { zh: "镜头转场", en: "Transitions" },
  kinetic: { zh: "电影字效", en: "Kinetic Type" },
  stage: { zh: "产品舞台", en: "Stage & Grade" }
};

export const VIDEO_ASSET_KIND_LABELS: Record<
  VideoAssetKindFilter,
  { readonly zh: string; readonly en: string }
> = {
  all: { zh: "全部", en: "All" },
  film: { zh: "标杆大片", en: "Cinema Films" },
  primitive: { zh: "动作原语", en: "Motion Primitives" }
};

export interface VideoCoverSet {
  readonly dark: string;
  readonly light: string;
  readonly enDark?: string;
  readonly enLight?: string;
}

export interface VideoTextSlotSpec {
  readonly key: string;
  readonly labelZh: string;
  readonly labelEn: string;
  readonly defaultZh: string;
  readonly defaultEn: string;
  readonly maxLength: number;
}

export interface VideoMotionPeakSpec {
  readonly id: string;
  readonly frame: number;
  readonly labelZh: string;
  readonly labelEn: string;
}

export interface VideoSceneSpec extends VideoSceneTiming {
  readonly id: string;
  readonly startFrame: number;
  readonly durationInFrames: number;
  readonly previewFrame: number;
  readonly labelZh: string;
  readonly labelEn: string;
  readonly summaryZh: string;
  readonly summaryEn: string;
  readonly motionNoteZh?: string;
  readonly motionNoteEn?: string;
  readonly shotScaleZh?: string;
  readonly shotScaleEn?: string;
  readonly cameraPathZh?: string;
  readonly cameraPathEn?: string;
  readonly transitionZh?: string;
  readonly transitionEn?: string;
  readonly primitiveRef?: string;
  readonly pauseSec?: number;
  readonly thumbDark?: string;
  readonly thumbLight?: string;
}

export interface VideoCompositionProps {
  readonly frame: number;
  readonly fps: number;
  readonly width: number;
  readonly height: number;
  readonly aspect: VideoAspectRatio;
  readonly mode: ThemeMode;
  readonly isZh: boolean;
  readonly slots: Readonly<Record<string, string>>;
  readonly params?: Readonly<Record<string, number>>;
  readonly userMediaUrl?: string;
}

export interface VideoTemplateSpec {
  readonly id: string;
  readonly assetKind: VideoAssetKind;
  readonly category: VideoCategory;
  readonly name: string;
  readonly nameZh: string;
  readonly taglineEn: string;
  readonly taglineZh: string;
  readonly descEn: string;
  readonly descZh: string;
  readonly fps: number;
  readonly totalFrames: number;
  readonly posterFrame: number;
  readonly defaultAspect: VideoAspectRatio;
  readonly supportedAspects: readonly VideoAspectRatio[];
  readonly defaultMode: ThemeMode;
  readonly skinId: string;
  readonly skinLabel: string;
  readonly compatibleSkinIds: readonly string[];
  readonly references: readonly string[];
  readonly accent: string;
  readonly canvas: string;
  readonly surface: string;
  readonly border: string;
  readonly supportsUserMedia?: boolean;
  readonly defaultMediaUrl?: string;
  readonly motionParams?: readonly VideoMotionParamSpec[];
  readonly motionPeakFrames?: readonly VideoMotionPeakSpec[];
  readonly covers: VideoCoverSet;
  readonly scenes: readonly VideoSceneSpec[];
  readonly textSlots: readonly VideoTextSlotSpec[];
  readonly sfxCues: readonly SfxCue[];
  readonly goodForZh: readonly string[];
  readonly goodForEn: readonly string[];
  readonly notForZh: readonly string[];
  readonly notForEn: readonly string[];
  readonly guardrailsZh: readonly string[];
  readonly guardrailsEn: readonly string[];
  readonly springPresetSummaryZh: string;
  readonly springPresetSummaryEn: string;
  readonly dependencies: readonly string[];
  readonly filesSource: Readonly<Record<string, string>>;
  readonly CompositionComponent: ComponentType<VideoCompositionProps>;
}

export function getActiveVideoCategories(
  items: readonly VideoTemplateSpec[]
): readonly VideoCategoryFilter[] {
  const present = new Set<VideoCategory>(items.map((item) => item.category));
  return ["all", ...VIDEO_CATEGORIES_ORDER.filter((cat) => present.has(cat))];
}
