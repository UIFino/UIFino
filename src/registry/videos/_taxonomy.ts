import type { ComponentType } from "react";
import type { ThemeMode } from "@/core/tokens";
import type { SfxCue, VideoAspectRatio, VideoSceneTiming } from "@/core/video-engine";

export type VideoCategory =
  | "launch"
  | "changelog"
  | "cli"
  | "spotlight"
  | "typography"
  | "metrics";

export type VideoCategoryFilter = "all" | VideoCategory;
export type VideoAspectFilter = "all" | VideoAspectRatio;

export const VIDEO_CATEGORIES_ORDER: readonly VideoCategory[] = [
  "launch",
  "changelog",
  "cli",
  "spotlight",
  "typography",
  "metrics"
];

export const VIDEO_CATEGORY_LABELS: Record<
  VideoCategoryFilter,
  { readonly zh: string; readonly en: string }
> = {
  all: { zh: "全部视频", en: "All" },
  launch: { zh: "新品发布", en: "Launch" },
  changelog: { zh: "更新日志", en: "Changelog" },
  cli: { zh: "终端实战", en: "Terminal" },
  spotlight: { zh: "交互特写", en: "Spotlight" },
  typography: { zh: "节奏字效", en: "Typography" },
  metrics: { zh: "数据战报", en: "Metrics" }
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
}

export interface VideoTemplateSpec {
  readonly id: string;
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
