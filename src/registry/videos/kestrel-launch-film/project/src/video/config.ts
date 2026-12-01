export type VideoAspect = "16:9" | "9:16" | "1:1";

export interface SceneDescriptor {
  readonly id: "hook" | "reveal" | "product" | "bento" | "outro";
  readonly startFrame: number;
  readonly durationInFrames: number;
  readonly labelZh: string;
  readonly labelEn: string;
}

export const VIDEO_FPS = 60;
export const VIDEO_TOTAL_FRAMES = 1080;
export const VIDEO_POSTER_FRAME = 520;

export const VIDEO_SCENES: readonly SceneDescriptor[] = [
  {
    id: "hook",
    startFrame: 0,
    durationInFrames: 180,
    labelZh: "痛点切入",
    labelEn: "Hook"
  },
  {
    id: "reveal",
    startFrame: 180,
    durationInFrames: 180,
    labelZh: "品牌亮相",
    labelEn: "Reveal"
  },
  {
    id: "product",
    startFrame: 360,
    durationInFrames: 300,
    labelZh: "看板推镜",
    labelEn: "Product"
  },
  {
    id: "bento",
    startFrame: 660,
    durationInFrames: 240,
    labelZh: "能力便当",
    labelEn: "Capabilities"
  },
  {
    id: "outro",
    startFrame: 900,
    durationInFrames: 180,
    labelZh: "品牌落版",
    labelEn: "End Card"
  }
];

// UIFINO_SLOTS_START
export const DEFAULT_SLOTS_ZH: Readonly<Record<string, string>> = {
  brandName: "隼翼 2.0",
  hookQuestion: "为什么发版总在周五延期？",
  headline: "让每次迭代按节拍准点交付",
  metricHighlight: "2.4× 迭代准点率",
  siteUrl: "kestrel.build"
};

export const DEFAULT_SLOTS_EN: Readonly<Record<string, string>> = {
  brandName: "Kestrel 2.0",
  hookQuestion: "Why do releases slip every Friday?",
  headline: "Ship every cycle on quiet cadence",
  metricHighlight: "2.4× On-Time Cycles",
  siteUrl: "kestrel.build"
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
