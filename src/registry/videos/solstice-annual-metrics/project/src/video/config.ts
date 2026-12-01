export type VideoAspect = "16:9" | "9:16" | "1:1";

export interface SceneDescriptor {
  readonly id: "eyebrow" | "counters" | "trend" | "closing";
  readonly startFrame: number;
  readonly durationInFrames: number;
  readonly labelZh: string;
  readonly labelEn: string;
}

export const VIDEO_FPS = 60;
export const VIDEO_TOTAL_FRAMES = 720;
export const VIDEO_POSTER_FRAME = 475;

export const VIDEO_SCENES: readonly SceneDescriptor[] = [
  {
    id: "eyebrow",
    startFrame: 0,
    durationInFrames: 150,
    labelZh: "年度眉标",
    labelEn: "Opening"
  },
  {
    id: "counters",
    startFrame: 150,
    durationInFrames: 190,
    labelZh: "核心数字",
    labelEn: "Milestones"
  },
  {
    id: "trend",
    startFrame: 340,
    durationInFrames: 220,
    labelZh: "月度趋势",
    labelEn: "Monthly Peak"
  },
  {
    id: "closing",
    startFrame: 560,
    durationInFrames: 160,
    labelZh: "年报落版",
    labelEn: "Closing"
  }
];

// UIFINO_SLOTS_START
export const DEFAULT_SLOTS_ZH: Readonly<Record<string, string>> = {
  brandName: "至日清洁能源",
  reportBadge: "2026 年度里程碑",
  heroNumber: "48.6 GWh",
  heroLabel: "年度清洁绿电输出",
  reportUrl: "solstice.energy/2026"
};

export const DEFAULT_SLOTS_EN: Readonly<Record<string, string>> = {
  brandName: "Solstice Energy",
  reportBadge: "2026 Annual Report",
  heroNumber: "48.6 GWh",
  heroLabel: "Clean Energy Delivered",
  reportUrl: "solstice.energy/2026"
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
