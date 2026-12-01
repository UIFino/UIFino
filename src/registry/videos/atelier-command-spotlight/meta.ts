import type { VideoTemplateSpec } from "../_taxonomy";
import { AtelierSpotlightComposition } from "./composition";
import { filesSource } from "./source";

export const atelierCommandSpotlight: VideoTemplateSpec = {
  id: "atelier-command-spotlight",
  category: "spotlight",
  name: "Atelier Command Spotlight",
  nameZh: "匠心设计系统指令面板特写",
  taglineEn: "Four-scene Screen Studio-style command palette zoom with calibrated cursor click",
  taglineZh: "四分镜快捷键指令面板特写，内置精准光标点按与局部放大令牌换肤",
  descEn:
    "Fourteen-second deterministic 60fps interaction close-up crafted in Raycast and Linear's dark obsidian style: calibrated cursor clicking ⌘K, typing theme query in the centered launcher, smooth zoom onto refreshed AA 12.4:1 token cards, and clean brand lockup.",
  descZh:
    "14 秒确定性 60 帧交互特写短片，融合 Raycast 曜黑斜光束与 Screen Studio 局部推镜镜头语言：仿真光标移入点击 ⌘K 呼出指令面板、逐字检索切换建筑网格主题、局部推镜放大核验 AA 12.4:1 令牌对比度并干净落版。",
  fps: 60,
  totalFrames: 840,
  posterFrame: 555,
  defaultAspect: "16:9",
  supportedAspects: ["16:9", "9:16", "1:1"],
  defaultMode: "dark",
  skinId: "raycast",
  skinLabel: "Raycast",
  compatibleSkinIds: ["raycast", "linear", "vercel", "claude", "clean-saas"],
  references: ["raycast.com", "linear.app"],
  accent: "#FF6363",
  canvas: "#07080A",
  surface: "#111214",
  border: "#2F3031",
  covers: {
    dark: "/videos/atelier-command-spotlight/cover-dark.jpg",
    light: "/videos/atelier-command-spotlight/cover-light.jpg",
    enDark: "/videos/atelier-command-spotlight/cover-en-dark.jpg",
    enLight: "/videos/atelier-command-spotlight/cover-en-light.jpg"
  },
  scenes: [
    {
      id: "workspace",
      startFrame: 0,
      durationInFrames: 180,
      previewFrame: 116,
      labelZh: "工作台呼出",
      labelEn: "Trigger",
      summaryZh: "设计令牌工作台入场，带阻尼缓动的仿真光标精准移至右上角 ⌘K 按钮并触发点击波纹。",
      summaryEn: "Design token workbench enters while a calibrated cursor glides to the top-right ⌘K button and clicks dead-center.",
      motionNoteZh: "三画幅像素几何锁定按钮中心，第 112 帧精准点击并扩散波纹",
      motionNoteEn: "Pixel-coupled cursor lands centered on ⌘K at frame 112 across all 3 aspects",
      thumbDark: "/videos/atelier-command-spotlight/scene-workspace-dark.jpg",
      thumbLight: "/videos/atelier-command-spotlight/scene-workspace-light.jpg"
    },
    {
      id: "palette",
      startFrame: 180,
      durationInFrames: 240,
      previewFrame: 345,
      labelZh: "指令检索",
      labelEn: "Palette",
      summaryZh: "居中指令面板弹出，按帧逐字敲入主题检索词，高亮落定「建筑网格主题」并一键切换 24 项令牌。",
      summaryEn: "Centered command launcher pops open, types the theme query character-by-character, and switches 24 global tokens.",
      motionNoteZh: "16–96 帧确定性敲入 + 帧驱动光标闪烁 + 第 158 帧全局切换确认",
      motionNoteEn: "Deterministic typing (F16–F96) with frame-driven caret and F158 live apply",
      thumbDark: "/videos/atelier-command-spotlight/scene-palette-dark.jpg",
      thumbLight: "/videos/atelier-command-spotlight/scene-palette-light.jpg"
    },
    {
      id: "zoom",
      startFrame: 420,
      durationInFrames: 240,
      previewFrame: 555,
      labelZh: "局部推镜",
      labelEn: "Zoom Focus",
      summaryZh: "镜头平滑局部放大聚焦焕新的建筑网格令牌卡片，实时刷新 10px→2px 圆角与 AA 12.4:1 绿灯。",
      summaryEn: "Smooth localized zoom spotlights the updated theme card as corner radius sharpens 10px→2px and contrast climbs to 12.4:1.",
      motionNoteZh: "镜头 0.96→1.03 四次方缓推 + 对比度等宽滚升与微抬光标聚焦",
      motionNoteEn: "0.96→1.03 quartic zoom paired with tabular-nums contrast climb and micro-lifting cursor",
      thumbDark: "/videos/atelier-command-spotlight/scene-zoom-dark.jpg",
      thumbLight: "/videos/atelier-command-spotlight/scene-zoom-light.jpg"
    },
    {
      id: "outro",
      startFrame: 660,
      durationInFrames: 180,
      previewFrame: 755,
      labelZh: "品牌落版",
      labelEn: "End Card",
      summaryZh: "几何品牌标、快捷键帽、核心标语与高对比官网按钮居中定格收尾。",
      summaryEn: "Geometric emblem, shortcut keycap, headline, and high-contrast website pill lockup.",
      motionNoteZh: "三拍轻盈弹簧定格，完整保留 2.3 秒清晰传达品牌与网址",
      motionNoteEn: "Three-beat damped spring lockup holding 2.3s for effortless brand recall",
      thumbDark: "/videos/atelier-command-spotlight/scene-outro-dark.jpg",
      thumbLight: "/videos/atelier-command-spotlight/scene-outro-light.jpg"
    }
  ],
  textSlots: [
    {
      key: "brandName",
      labelZh: "品牌名称",
      labelEn: "Brand",
      defaultZh: "匠心设计系统",
      defaultEn: "Atelier",
      maxLength: 28
    },
    {
      key: "shortcutHint",
      labelZh: "快捷键提示",
      labelEn: "Shortcut",
      defaultZh: "⌘K",
      defaultEn: "⌘K",
      maxLength: 12
    },
    {
      key: "searchQuery",
      labelZh: "面板检索词",
      labelEn: "Search Query",
      defaultZh: "建筑网格主题",
      defaultEn: "Hairline Grid Theme",
      maxLength: 32
    },
    {
      key: "headline",
      labelZh: "核心标语",
      labelEn: "Headline",
      defaultZh: "一键唤醒全站令牌与主题切换",
      defaultEn: "Switch tokens and themes at keystroke speed",
      maxLength: 44
    },
    {
      key: "siteUrl",
      labelZh: "官网网址",
      labelEn: "Website",
      defaultZh: "atelier.design",
      defaultEn: "atelier.design",
      maxLength: 36
    }
  ],
  sfxCues: [
    { frame: 112, kind: "tap", gain: 0.3, freqHz: 980, label: "cmdk-click" },
    { frame: 184, kind: "whoosh", gain: 0.22, label: "palette-open" },
    { frame: 204, kind: "tick", gain: 0.16, freqHz: 1400, label: "query-type" },
    { frame: 338, kind: "chime", gain: 0.26, freqHz: 784, label: "theme-applied" },
    { frame: 430, kind: "whoosh", gain: 0.2, label: "zoom-focus" },
    { frame: 676, kind: "chime", gain: 0.24, freqHz: 523.25, label: "outro-resolve" }
  ],
  goodForZh: [
    "设计工具、快捷键指令面板与桌面效率应用微交互展示",
    "替代传统录屏的高清 60fps 局部放大特写短片",
    "官网特性区块与社媒短评的轻巧产品交互切片"
  ],
  goodForEn: [
    "Micro-interaction showcases for launchers, command palettes, and design tools",
    "Crisp 60fps code-driven Screen Studio-style localized zoom demos",
    "Lossless feature highlight clips for product pages and social feeds"
  ],
  notForZh: [
    "依赖长篇语音解说或真人出镜的叙事宣传片",
    "多图表宏观财务报表类展示"
  ],
  notForEn: [
    "Voiceover-heavy brand documentaries or live-action commercials",
    "Macro financial statement presentations"
  ],
  guardrailsZh: [
    "全片严格由 (frame, fps) 确定性驱动，严禁 CSS transition、@keyframes 或随机抖动。",
    "所有强调色文字一律绑定 --vid-accent-text 或 --vid-ok，确保暗色曜黑底清晰可读。",
    "工作台顶部 ⌘K 按钮在 16:9 / 9:16 / 1:1 三画幅下保持精确像素坐标耦合，杜绝光标偏移。",
    "局部推镜缩放倍率严格克制在 0.96→1.03，保证边界完整无裁切。"
  ],
  guardrailsEn: [
    "Drive all cursor coordinates, typing, and zooms strictly from (frame, fps); never add CSS transitions or @keyframes.",
    "Use --vid-accent-text or --vid-ok for colored text on dark neutral surfaces for guaranteed WCAG AA legibility.",
    "Keep ⌘K button coordinates pixel-coupled across 16:9, 9:16, and 1:1 so cursor hits remain dead-center.",
    "Constrain zoom push-in between 0.96 and 1.03 to avoid edge clipping."
  ],
  springPresetSummaryZh: "敏捷效率器阻尼弹簧（damping: 19 / stiffness: 185 / mass: 1），跟手干脆零晃动",
  springPresetSummaryEn:
    "Responsive launcher damped spring (damping: 19, stiffness: 185, mass: 1) with crisp stops",
  dependencies: [],
  filesSource,
  CompositionComponent: AtelierSpotlightComposition
};
