export type FocalLengthId = "28mm" | "35mm" | "50mm";
export type ColorProfileId = "neutral" | "silver-mono" | "warm-chrome";

export interface FocalSpec {
  readonly id: FocalLengthId;
  readonly fov: string;
  readonly minFocus: string;
  readonly aperture: string;
  readonly labelZh: string;
  readonly labelEn: string;
}

export const FOCAL_SPECS: readonly FocalSpec[] = [
  {
    id: "28mm",
    fov: "75.4°",
    minFocus: "0.30 m",
    aperture: "f/2.0 APO",
    labelZh: "街头建筑广角框线",
    labelEn: "Wide Architecture"
  },
  {
    id: "35mm",
    fov: "63.4°",
    minFocus: "0.35 m",
    aperture: "f/1.4 ASPH",
    labelZh: "人文纪实黄金框线",
    labelEn: "Reportage Frame"
  },
  {
    id: "50mm",
    fov: "46.8°",
    minFocus: "0.45 m",
    aperture: "f/1.4 APO",
    labelZh: "标准视觉透视框线",
    labelEn: "Standard Portrait"
  }
];

export interface ColorProfileSpec {
  readonly id: ColorProfileId;
  readonly nameZh: string;
  readonly nameEn: string;
  readonly descZh: string;
  readonly descEn: string;
  readonly swatches: readonly string[];
}

export const COLOR_PROFILES: readonly ColorProfileSpec[] = [
  {
    id: "neutral",
    nameZh: "真彩还原",
    nameEn: "True Neutral",
    descZh: "零锐化痕迹的忠实肤色与建筑材质灰阶过渡，直出保留 15.4 档高光宽容度。",
    descEn: "Zero-haloing skin reproduction and smooth highlight roll-off across 15.4 stops.",
    swatches: ["#2E3440", "#5E81AC", "#88C0D0", "#D08770", "#ECEFF4"]
  },
  {
    id: "silver-mono",
    nameZh: "高反差银盐",
    nameEn: "Silver Halide",
    descZh: "模拟传统暗房高银量黑白相纸曲线，深邃暗部扎实不死黑，颗粒有机细腻。",
    descEn: "Modeled after darkroom silver-gelatin baryta paper with deep velvet shadows.",
    swatches: ["#141519", "#3B3F4A", "#757B8C", "#B8BEC9", "#F3F4F6"]
  },
  {
    id: "warm-chrome",
    nameZh: "正片琥珀",
    nameEn: "Slide Chrome",
    descZh: "复刻经典彩色反转片微暖青蓝暗部与通透金黄午后肤色，直出即成画册。",
    descEn: "Classic reversal-film cyan shadows paired with luminous golden-hour warmth.",
    swatches: ["#1E293B", "#0F766E", "#7C3AED", "#D97706", "#FEF3C7"]
  }
];

export interface SnapModule {
  readonly id: string;
  readonly nameZh: string;
  readonly nameEn: string;
  readonly specZh: string;
  readonly specEn: string;
  readonly grams: number;
  readonly priceCny: number;
  readonly priceUsd: number;
}

export const SNAP_MODULES: readonly SnapModule[] = [
  {
    id: "evf-tilt",
    nameZh: "EVF-02 可翻折取景器",
    nameEn: "EVF-02 Tilting OLED Finder",
    specZh: "576 万点 Micro-OLED · 90° 仰拍",
    specEn: "5.76M-dot Micro-OLED · 90° tilt",
    grams: 42,
    priceCny: 3200,
    priceUsd: 449
  },
  {
    id: "brass-grip",
    nameZh: "滚花黑漆黄铜指柄",
    nameEn: "Knurled Black-Brass Thumb Grip",
    specZh: "热靴冷插锁紧 · 单手稳持配重",
    specEn: "Hot-shoe slide lock · One-hand balance",
    grams: 28,
    priceCny: 980,
    priceUsd: 139
  },
  {
    id: "cfx-base",
    nameZh: "CFexpress 4.0 高速底盖",
    nameEn: "CFexpress 4.0 Baseplate",
    specZh: "扩展 1.7 GB/s 连拍写入与阿卡快装槽",
    specEn: "1.7 GB/s sustained RAW + Arca rail",
    grams: 65,
    priceCny: 2400,
    priceUsd: 339
  }
];
