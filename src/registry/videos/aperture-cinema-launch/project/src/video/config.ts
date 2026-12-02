export const VIDEO_FPS = 60;
export const VIDEO_TOTAL_FRAMES = 1080;
export const DEFAULT_MEDIA_URL = "/catalog/linear/pages/home-desktop.jpg";

export interface SceneTiming {
  readonly id: string;
  readonly startFrame: number;
  readonly durationInFrames: number;
  readonly labelZh: string;
  readonly labelEn: string;
}

export const VIDEO_SCENES: readonly SceneTiming[] = [
  {
    id: "opening",
    startFrame: 0,
    durationInFrames: 156,
    labelZh: "光学柔焦开场",
    labelEn: "Optical Focus Opening"
  },
  {
    id: "establishing",
    startFrame: 156,
    durationInFrames: 204,
    labelZh: "2.5D 产品全景",
    labelEn: "2.5D Product Establishing"
  },
  {
    id: "push-in",
    startFrame: 360,
    durationInFrames: 276,
    labelZh: "推镜特写与实操",
    labelEn: "Camera Push-In & Click"
  },
  {
    id: "whip-impact",
    startFrame: 636,
    durationInFrames: 252,
    labelZh: "急摇甩镜与核心冲击",
    labelEn: "Whip-Pan & Impact"
  },
  {
    id: "outro",
    startFrame: 888,
    durationInFrames: 192,
    labelZh: "扫光收束落版",
    labelEn: "Specular End Card"
  }
];

// UIFINO_SLOTS_START
export const DEFAULT_SLOTS_ZH: Readonly<Record<string, string>> = {
  brandName: "光圈 Aperture 2.0",
  openingLine: "为精密工程而生的连续镜头发布大片",
  calloutTitle: "全局指令一触即发",
  heroMetric: "60fps",
  siteUrl: "aperture.studio"
};

export const DEFAULT_SLOTS_EN: Readonly<Record<string, string>> = {
  brandName: "Aperture 2.0",
  openingLine: "Continuous cinema built for precision teams",
  calloutTitle: "Instant command focus",
  heroMetric: "60fps",
  siteUrl: "aperture.studio"
};
// UIFINO_SLOTS_END

// UIFINO_PARAMS_START
export const DEFAULT_MOTION_PARAMS: Readonly<Record<string, number>> = {
  tiltDeg: 13,
  zoomScale: 2.05,
  blurStrength: 26,
  grainOpacity: 4.2
};
// UIFINO_PARAMS_END
