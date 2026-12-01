export type VideoAspect = "16:9" | "9:16" | "1:1";

export interface SceneDescriptor {
  readonly id: "badge" | "reconcile" | "speedup" | "upgrade";
  readonly startFrame: number;
  readonly durationInFrames: number;
  readonly labelZh: string;
  readonly labelEn: string;
}

export const VIDEO_FPS = 60;
export const VIDEO_TOTAL_FRAMES = 720;
export const VIDEO_POSTER_FRAME = 310;

export const VIDEO_SCENES: readonly SceneDescriptor[] = [
  {
    id: "badge",
    startFrame: 0,
    durationInFrames: 160,
    labelZh: "版本亮相",
    labelEn: "Release"
  },
  {
    id: "reconcile",
    startFrame: 160,
    durationInFrames: 240,
    labelZh: "自动平账",
    labelEn: "Reconcile"
  },
  {
    id: "speedup",
    startFrame: 400,
    durationInFrames: 180,
    labelZh: "耗时对比",
    labelEn: "Speedup"
  },
  {
    id: "upgrade",
    startFrame: 580,
    durationInFrames: 140,
    labelZh: "升级落版",
    labelEn: "Upgrade"
  }
];

// UIFINO_SLOTS_START
export const DEFAULT_SLOTS_ZH: Readonly<Record<string, string>> = {
  brandName: "经纬财务",
  versionTag: "v3.4",
  releaseTitle: "多币种自动平账引擎上线",
  metricDelta: "4.6× 结账提速",
  changelogUrl: "meridian.finance/changelog"
};

export const DEFAULT_SLOTS_EN: Readonly<Record<string, string>> = {
  brandName: "Meridian",
  versionTag: "v3.4",
  releaseTitle: "Automated multi-currency ledger close",
  metricDelta: "4.6× Faster Close",
  changelogUrl: "meridian.finance/changelog"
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
