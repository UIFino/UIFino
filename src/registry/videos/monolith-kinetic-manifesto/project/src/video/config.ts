export type VideoAspect = "16:9" | "9:16" | "1:1";

export interface SceneDescriptor {
  readonly id: "opening" | "highlight" | "invert" | "signoff";
  readonly startFrame: number;
  readonly durationInFrames: number;
  readonly labelZh: string;
  readonly labelEn: string;
}

export const VIDEO_FPS = 60;
export const VIDEO_TOTAL_FRAMES = 600;
export const VIDEO_POSTER_FRAME = 215;

export const VIDEO_SCENES: readonly SceneDescriptor[] = [
  {
    id: "opening",
    startFrame: 0,
    durationInFrames: 120,
    labelZh: "网格开篇",
    labelEn: "Opening"
  },
  {
    id: "highlight",
    startFrame: 120,
    durationInFrames: 160,
    labelZh: "焦点高亮",
    labelEn: "Highlight"
  },
  {
    id: "invert",
    startFrame: 280,
    durationInFrames: 160,
    labelZh: "黑白反转",
    labelEn: "Invert Beat"
  },
  {
    id: "signoff",
    startFrame: 440,
    durationInFrames: 160,
    labelZh: "刊物落版",
    labelEn: "Signoff"
  }
];

// UIFINO_SLOTS_START
export const DEFAULT_SLOTS_ZH: Readonly<Record<string, string>> = {
  brandName: "巨石建筑出版",
  lineOne: "少即结构，留白即秩序",
  focusWord: "比例与克制",
  lineTwo: "用纸页定格恒久建筑形态",
  siteUrl: "monolith.press"
};

export const DEFAULT_SLOTS_EN: Readonly<Record<string, string>> = {
  brandName: "Monolith Press",
  lineOne: "Less ornament, sharper structure",
  focusWord: "Proportion",
  lineTwo: "Architecture printed to outlast trends",
  siteUrl: "monolith.press"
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
