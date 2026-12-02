import type {
  BreakdownPlatform,
  BreakdownStructure,
  I18nText,
  VideoLayer,
  VideoPlatform,
  VideoPurpose
} from "./types";

/** Display order of the layers. */
export const VIDEO_LAYERS: readonly VideoLayer[] = ["film", "shot", "motion", "breakdown"];

export const VIDEO_LAYER_LABELS: Readonly<Record<VideoLayer, I18nText>> = {
  film: { zh: "剧本", en: "Film" },
  shot: { zh: "分镜", en: "Shot" },
  motion: { zh: "动效", en: "Motion" },
  breakdown: { zh: "拆解", en: "Breakdown" }
};

/** Platform of the analysed source film, as shown on breakdown cards. */
export const BREAKDOWN_PLATFORM_LABELS: Readonly<Record<BreakdownPlatform, string>> = {
  youtube: "YouTube",
  bilibili: "Bilibili",
  douyin: "Douyin",
  xiaohongshu: "Xiaohongshu",
  x: "X",
  vimeo: "Vimeo",
  website: "Website",
  other: "Web"
};

/** How the analysed film is built, as shown on breakdown cards and pages. */
export const BREAKDOWN_STRUCTURE_LABELS: Readonly<Record<BreakdownStructure, I18nText>> = {
  interface: { zh: "界面演示", en: "Interface-led" },
  "context-hook": { zh: "场景钩子", en: "Context hook" },
  "result-first": { zh: "结果先行", en: "Result first" },
  montage: { zh: "蒙太奇", en: "Montage" },
  "talking-head": { zh: "真人出镜", en: "Talking head" },
  tutorial: { zh: "教程", en: "Tutorial" },
  other: { zh: "其他", en: "Other" }
};

/** Purposes offered as filters ("any" is a wildcard on entries, never a filter). */
export const VIDEO_PURPOSES: readonly Exclude<VideoPurpose, "any">[] = [
  "launch",
  "feature",
  "changelog",
  "tutorial",
  "brand",
  "social-ad"
];

export const VIDEO_PURPOSE_LABELS: Readonly<Record<Exclude<VideoPurpose, "any">, I18nText>> = {
  launch: { zh: "发布片", en: "Launch" },
  feature: { zh: "功能介绍", en: "Feature" },
  changelog: { zh: "功能更新", en: "Changelog" },
  tutorial: { zh: "教程", en: "Tutorial" },
  brand: { zh: "品牌片", en: "Brand" },
  "social-ad": { zh: "信息流广告", en: "Social ad" }
};

export const VIDEO_PLATFORMS: readonly Exclude<VideoPlatform, "any">[] = [
  "bilibili",
  "douyin",
  "xiaohongshu",
  "wechat-channels",
  "youtube",
  "x",
  "linkedin",
  "producthunt",
  "website"
];

export const VIDEO_PLATFORM_LABELS: Readonly<Record<Exclude<VideoPlatform, "any">, I18nText>> = {
  bilibili: { zh: "B 站", en: "Bilibili" },
  douyin: { zh: "抖音", en: "Douyin" },
  xiaohongshu: { zh: "小红书", en: "Xiaohongshu" },
  "wechat-channels": { zh: "视频号", en: "WeChat Channels" },
  youtube: { zh: "YouTube", en: "YouTube" },
  x: { zh: "X", en: "X" },
  linkedin: { zh: "LinkedIn", en: "LinkedIn" },
  producthunt: { zh: "Product Hunt", en: "Product Hunt" },
  website: { zh: "官网", en: "Website" }
};

export function isVideoLayer(value: string | null | undefined): value is VideoLayer {
  return value === "film" || value === "shot" || value === "motion" || value === "breakdown";
}

export function isVideoPurpose(
  value: string | null | undefined
): value is Exclude<VideoPurpose, "any"> {
  return VIDEO_PURPOSES.some((p) => p === value);
}

export function isVideoPlatform(
  value: string | null | undefined
): value is Exclude<VideoPlatform, "any"> {
  return VIDEO_PLATFORMS.some((p) => p === value);
}
