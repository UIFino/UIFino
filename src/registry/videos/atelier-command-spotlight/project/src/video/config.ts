export type VideoAspect = "16:9" | "9:16" | "1:1";

export interface SceneDescriptor {
  readonly id: "workspace" | "palette" | "zoom" | "outro";
  readonly startFrame: number;
  readonly durationInFrames: number;
  readonly labelZh: string;
  readonly labelEn: string;
}

export const VIDEO_FPS = 60;
export const VIDEO_TOTAL_FRAMES = 840;
export const VIDEO_POSTER_FRAME = 555;

export const VIDEO_SCENES: readonly SceneDescriptor[] = [
  {
    id: "workspace",
    startFrame: 0,
    durationInFrames: 180,
    labelZh: "工作台呼出",
    labelEn: "Trigger"
  },
  {
    id: "palette",
    startFrame: 180,
    durationInFrames: 240,
    labelZh: "指令检索",
    labelEn: "Palette"
  },
  {
    id: "zoom",
    startFrame: 420,
    durationInFrames: 240,
    labelZh: "局部推镜",
    labelEn: "Zoom Focus"
  },
  {
    id: "outro",
    startFrame: 660,
    durationInFrames: 180,
    labelZh: "品牌落版",
    labelEn: "End Card"
  }
];

// UIFINO_SLOTS_START
export const DEFAULT_SLOTS_ZH: Readonly<Record<string, string>> = {
  brandName: "匠心设计系统",
  shortcutHint: "⌘K",
  searchQuery: "建筑网格主题",
  headline: "一键唤醒全站令牌与主题切换",
  siteUrl: "atelier.design"
};

export const DEFAULT_SLOTS_EN: Readonly<Record<string, string>> = {
  brandName: "Atelier",
  shortcutHint: "⌘K",
  searchQuery: "Hairline Grid Theme",
  headline: "Switch tokens and themes at keystroke speed",
  siteUrl: "atelier.design"
};
// UIFINO_SLOTS_END

export function readSlot(
  slots: Readonly<Record<string, string>>,
  key: string,
  isZh: boolean
): string {
  const custom = slots[key]?.trim();
  if (custom) return custom;
  return (isZh ? DEFAULT_SLOTS_ZH[key] : DEFAULT_SLOTS_EN[key]) ?? "";
}
