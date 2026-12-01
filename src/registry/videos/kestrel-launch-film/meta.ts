import type { VideoTemplateSpec } from "../_taxonomy";
import { KestrelLaunchComposition } from "./composition";
import { filesSource } from "./source";

export const kestrelLaunchFilm: VideoTemplateSpec = {
  id: "kestrel-launch-film",
  category: "launch",
  name: "Kestrel 2.0 Launch",
  nameZh: "隼翼协作 2.0 发布大片",
  taglineEn: "Five-scene restrained product launch film with live cycle board interaction",
  taglineZh: "五分镜克制工程发布短片，内置迭代看板推镜特写与三画幅原生重排",
  descEn:
    "Eighteen-second deterministic 60fps product launch film crafted in Linear and Vercel's 1px hairline style: tension hook, brand reveal, interactive Cycle 24 workspace spotlight, 3-card capabilities bento, and clean URL end card.",
  descZh:
    "18 秒确定性 60 帧产品发布短片，融合 Linear 深色细线与 Vercel 网格克制质感：痛点提问开场、品牌破幕亮相、研发周期看板仿真点击推镜、三格核心能力快闪与极简官网落版。",
  fps: 60,
  totalFrames: 1080,
  posterFrame: 520,
  defaultAspect: "16:9",
  supportedAspects: ["16:9", "9:16", "1:1"],
  defaultMode: "dark",
  skinId: "linear",
  skinLabel: "Linear",
  compatibleSkinIds: ["linear", "vercel", "raycast", "monochrome-minimal", "clean-saas"],
  references: ["linear.app", "vercel.com"],
  accent: "#5E6AD2",
  canvas: "#08090A",
  surface: "#0F1013",
  border: "#24262E",
  covers: {
    dark: "/videos/kestrel-launch-film/cover-dark.jpg",
    light: "/videos/kestrel-launch-film/cover-light.jpg",
    enDark: "/videos/kestrel-launch-film/cover-en-dark.jpg",
    enLight: "/videos/kestrel-launch-film/cover-en-light.jpg"
  },
  scenes: [
    {
      id: "hook",
      startFrame: 0,
      durationInFrames: 180,
      previewFrame: 105,
      labelZh: "痛点切入",
      labelEn: "Hook",
      summaryZh: "高对比暗幕提问逐段弹簧弹入，辅以三项研发交付痛点胶囊定调。",
      summaryEn: "High-contrast tension question springs in cleanly over three friction chips.",
      motionNoteZh: "阻尼 18 / 刚度 175 逐块弹簧，顶部 1px 强调线平滑扫描",
      motionNoteEn: "Staggered spring (damping 18 / stiffness 175) with hairline accent sweep",
      thumbDark: "/videos/kestrel-launch-film/scene-hook-dark.jpg",
      thumbLight: "/videos/kestrel-launch-film/scene-hook-light.jpg"
    },
    {
      id: "reveal",
      startFrame: 180,
      durationInFrames: 180,
      previewFrame: 270,
      labelZh: "品牌亮相",
      labelEn: "Reveal",
      summaryZh: "十字 1px 结构光栅由中心展开，品牌标识与大字标语遮罩破幕亮相。",
      summaryEn: "Structural 1px crosshairs expand from center framing the brand emblem and display headline.",
      motionNoteZh: "结构线四次方缓出展开 + 主标题底部遮罩纯垂直切入",
      motionNoteEn: "Quartic-out hairline expansion paired with vertical masked title reveal",
      thumbDark: "/videos/kestrel-launch-film/scene-reveal-dark.jpg",
      thumbLight: "/videos/kestrel-launch-film/scene-reveal-light.jpg"
    },
    {
      id: "product",
      startFrame: 360,
      durationInFrames: 300,
      previewFrame: 520,
      labelZh: "看板推镜",
      labelEn: "Product",
      summaryZh: "隼翼 2.0 研发周期工作台推镜特写，仿真光标点击切换 Cycle 24 并驱动进度条与燃起曲线生长。",
      summaryEn: "Kestrel 2.0 cycle board push-in with deterministic cursor clicking Cycle 24 and live burn-up chart draw.",
      motionNoteZh: "镜头 0.95→1.02 缓推 + 118 帧点击波纹触发 61%→84% 等宽数字跳变",
      motionNoteEn: "0.95→1.02 push-in with frame-118 click ripple driving 61%→84% tabular-nums surge",
      thumbDark: "/videos/kestrel-launch-film/scene-product-dark.jpg",
      thumbLight: "/videos/kestrel-launch-film/scene-product-light.jpg"
    },
    {
      id: "bento",
      startFrame: 660,
      durationInFrames: 240,
      previewFrame: 785,
      labelZh: "能力便当",
      labelEn: "Capabilities",
      summaryZh: "三格核心能力便当卡错位入场，配等宽数字跳动与六柱节拍柱状图；竖屏自动转为纵排三卡。",
      summaryEn: "Three staggered hairline capability cards with tabular-nums counters and 6-bar cadence histogram.",
      motionNoteZh: "三卡 14 帧间隔错位弹簧，柱状图按四次方缓出依次生长",
      motionNoteEn: "14-frame staggered card springs with sequential quartic bar growth",
      thumbDark: "/videos/kestrel-launch-film/scene-bento-dark.jpg",
      thumbLight: "/videos/kestrel-launch-film/scene-bento-light.jpg"
    },
    {
      id: "outro",
      startFrame: 900,
      durationInFrames: 180,
      previewFrame: 990,
      labelZh: "品牌落版",
      labelEn: "End Card",
      summaryZh: "几何品牌标识、核心宣言与高对比官网胶囊按钮干净定格收尾。",
      summaryEn: "Geometric emblem, tagline lockup, and AA-verified high-contrast website pill end card.",
      motionNoteZh: "四段节拍居中落位，留足 2.2 秒清晰识别品牌与网址",
      motionNoteEn: "Four-beat centered lockup holding 2.2s for instant brand and URL recall",
      thumbDark: "/videos/kestrel-launch-film/scene-outro-dark.jpg",
      thumbLight: "/videos/kestrel-launch-film/scene-outro-light.jpg"
    }
  ],
  textSlots: [
    {
      key: "brandName",
      labelZh: "产品名称",
      labelEn: "Brand",
      defaultZh: "隼翼 2.0",
      defaultEn: "Kestrel 2.0",
      maxLength: 28
    },
    {
      key: "hookQuestion",
      labelZh: "开场提问",
      labelEn: "Hook Line",
      defaultZh: "为什么发版总在周五延期？",
      defaultEn: "Why do releases slip every Friday?",
      maxLength: 44
    },
    {
      key: "headline",
      labelZh: "核心标语",
      labelEn: "Headline",
      defaultZh: "让每次迭代按节拍准点交付",
      defaultEn: "Ship every cycle on quiet cadence",
      maxLength: 44
    },
    {
      key: "metricHighlight",
      labelZh: "核心战果",
      labelEn: "Key Metric",
      defaultZh: "2.4× 迭代准点率",
      defaultEn: "2.4× On-Time Cycles",
      maxLength: 28
    },
    {
      key: "siteUrl",
      labelZh: "官网网址",
      labelEn: "Website",
      defaultZh: "kestrel.build",
      defaultEn: "kestrel.build",
      maxLength: 36
    }
  ],
  sfxCues: [
    { frame: 14, kind: "whoosh", gain: 0.22, label: "hook-enter" },
    { frame: 184, kind: "impact", gain: 0.28, label: "reveal-crosshair" },
    { frame: 364, kind: "whoosh", gain: 0.2, label: "workspace-open" },
    { frame: 478, kind: "tap", gain: 0.3, freqHz: 940, label: "cycle24-click" },
    { frame: 668, kind: "tick", gain: 0.2, freqHz: 1180, label: "bento-card-1" },
    { frame: 682, kind: "tick", gain: 0.2, freqHz: 1280, label: "bento-card-2" },
    { frame: 696, kind: "tick", gain: 0.2, freqHz: 1380, label: "bento-card-3" },
    { frame: 912, kind: "chime", gain: 0.25, freqHz: 523.25, label: "outro-resolve" }
  ],
  goodForZh: [
    "开发工具与 B2B 软件大版本发布日宣发短片",
    "Product Hunt、X、小红书横竖双画幅首图与短视频",
    "官网首屏免录像、零画质压缩的纯代码活体演示片"
  ],
  goodForEn: [
    "Major release films for developer tools and B2B SaaS products",
    "Multi-aspect 16:9 / 9:16 / 1:1 launch videos for Product Hunt & X",
    "Crisp lossless code-driven product demos embedded on landing pages"
  ],
  notForZh: [
    "超过 1 分钟的多步骤功能操作教学录屏",
    "依赖真人实拍素材或复杂 3D 角色动画的广告片"
  ],
  notForEn: [
    "Long-form multi-minute feature walkthrough tutorials",
    "Live-action footage or character-driven 3D commercials"
  ],
  guardrailsZh: [
    "全片严格由 (frame, fps) 确定性数学驱动，严禁引入 CSS transition 或 @keyframes。",
    "保持 90% 以上中性画布与 1px 建筑细线，强调色仅用于状态点、进度条与主胶囊按钮。",
    "9:16 竖屏下必须将看板与三格便当卡原生纵排重排，四周留足 >= 6.5% 安全边距。",
    "所有百分比、交付件数与周期数字必须开启 tabular-nums，杜绝跳动抖动。"
  ],
  guardrailsEn: [
    "Drive every visual change deterministically from (frame, fps); never add CSS transitions or @keyframes.",
    "Maintain >= 90% neutral surfaces and 1px hairlines; reserve accent strictly for telemetry, progress fills, and CTA pills.",
    "Reflow workspace and 3-card bento vertically in 9:16 with >= 6.5% safe margins on every edge.",
    "Apply tabular-nums on all completion percentages, issue keys, and cycle metrics."
  ],
  springPresetSummaryZh: "统一物理阻尼弹簧（damping: 18 / stiffness: 175 / mass: 1），克制干脆零轻浮回弹",
  springPresetSummaryEn:
    "Unified damped spring (damping: 18, stiffness: 175, mass: 1) for crisp engineering stops",
  dependencies: [],
  filesSource,
  CompositionComponent: KestrelLaunchComposition
};
