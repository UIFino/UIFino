export type VideoAspect = "16:9" | "9:16" | "1:1";

export interface SceneDescriptor {
  readonly id: "typein" | "pipeline" | "spotlight" | "install";
  readonly startFrame: number;
  readonly durationInFrames: number;
  readonly labelZh: string;
  readonly labelEn: string;
}

export const VIDEO_FPS = 60;
export const VIDEO_TOTAL_FRAMES = 960;
export const VIDEO_POSTER_FRAME = 635;

export const VIDEO_SCENES: readonly SceneDescriptor[] = [
  {
    id: "typein",
    startFrame: 0,
    durationInFrames: 220,
    labelZh: "命令敲入",
    labelEn: "Type-In"
  },
  {
    id: "pipeline",
    startFrame: 220,
    durationInFrames: 240,
    labelZh: "构建流水线",
    labelEn: "Pipeline"
  },
  {
    id: "spotlight",
    startFrame: 460,
    durationInFrames: 300,
    labelZh: "代码聚光灯",
    labelEn: "Spotlight"
  },
  {
    id: "install",
    startFrame: 760,
    durationInFrames: 200,
    labelZh: "开源落版",
    labelEn: "Install"
  }
];

// UIFINO_SLOTS_START
export const DEFAULT_SLOTS_ZH: Readonly<Record<string, string>> = {
  toolName: "铁砧构建器",
  installCmd: "pnpm dlx anvil@latest init",
  headline: "单仓库构建，快到像本地缓存",
  speedStat: "1.4s 冷启动构建",
  repoUrl: "anvil.sh/docs"
};

export const DEFAULT_SLOTS_EN: Readonly<Record<string, string>> = {
  toolName: "Anvil CLI",
  installCmd: "pnpm dlx anvil@latest init",
  headline: "Monorepo builds at local-cache speed",
  speedStat: "1.4s Cold Build",
  repoUrl: "anvil.sh/docs"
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
