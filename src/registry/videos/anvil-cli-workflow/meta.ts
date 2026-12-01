import type { VideoTemplateSpec } from "../_taxonomy";
import { AnvilCliComposition } from "./composition";
import { filesSource } from "./source";

export const anvilCliWorkflow: VideoTemplateSpec = {
  id: "anvil-cli-workflow",
  category: "cli",
  name: "Anvil CLI Workflow",
  nameZh: "铁砧构建工具命令行实战",
  taglineEn: "Four-scene dark monochrome CLI demo with code spotlight and SHA-256 cache telemetry",
  taglineZh: "四分镜极简暗色终端实战短片，含逐字敲入、四段构建流与代码逐行聚光灯",
  descEn:
    "Sixteen-second deterministic 60fps developer CLI showcase crafted in Vercel and Raycast's stark monochrome style: character-by-character terminal init, 4-stage green pipeline, split-screen config spotlight with live digest output, and copyable install end card.",
  descZh:
    "16 秒确定性 60 帧终端实战短片，融合 Vercel 极简黑白细框与 Raycast 开发者质感：仿真终端逐字敲击命令、四阶段任务流水线依次翻绿、配置文件逐行聚光灯联动右侧校验输出与开源落版。",
  fps: 60,
  totalFrames: 960,
  posterFrame: 635,
  defaultAspect: "16:9",
  supportedAspects: ["16:9", "9:16", "1:1"],
  defaultMode: "dark",
  skinId: "vercel",
  skinLabel: "Vercel",
  compatibleSkinIds: ["vercel", "linear", "raycast", "hairline-grid", "monochrome-minimal"],
  references: ["vercel.com", "raycast.com"],
  accent: "#EDEDED",
  canvas: "#000000",
  surface: "#0A0A0A",
  border: "#242424",
  covers: {
    dark: "/videos/anvil-cli-workflow/cover-dark.jpg",
    light: "/videos/anvil-cli-workflow/cover-light.jpg",
    enDark: "/videos/anvil-cli-workflow/cover-en-dark.jpg",
    enLight: "/videos/anvil-cli-workflow/cover-en-light.jpg"
  },
  scenes: [
    {
      id: "typein",
      startFrame: 0,
      durationInFrames: 220,
      previewFrame: 155,
      labelZh: "命令敲入",
      labelEn: "Type-In",
      summaryZh: "仿真终端入场，按确定性帧序逐字敲入安装初始化指令并配帧驱动闪烁光标，回车后输出三步工作区检测。",
      summaryEn: "Framed terminal types the init command character-by-character with a deterministic block cursor before streaming workspace setup.",
      motionNoteZh: "16–102 帧等速敲入 + 帧驱动方框光标闪烁 + 第 114 帧 Enter 触发三行弹簧输出",
      motionNoteEn: "Frame-locked character typing (F16–F102) with deterministic cursor blink and F114 Enter trigger",
      thumbDark: "/videos/anvil-cli-workflow/scene-typein-dark.jpg",
      thumbLight: "/videos/anvil-cli-workflow/scene-typein-light.jpg"
    },
    {
      id: "pipeline",
      startFrame: 220,
      durationInFrames: 240,
      previewFrame: 420,
      labelZh: "构建流水线",
      labelEn: "Pipeline",
      summaryZh: "依赖图校验、严格类型检查、多包增量打包与产物 SHA-256 签名四阶段平滑推满并依次翻绿。",
      summaryEn: "Four sequential monorepo stages—deps, typecheck, incremental bundle, and SHA-256 signing—fill and verify green.",
      motionNoteZh: "四段四次方缓出进度条接力推进，末尾触发全绿总耗时与 85.7% 缓存命中横幅",
      motionNoteEn: "Four staggered quartic progress tracks culminating in a verified 1.40s cache-hit summary bar",
      thumbDark: "/videos/anvil-cli-workflow/scene-pipeline-dark.jpg",
      thumbLight: "/videos/anvil-cli-workflow/scene-pipeline-light.jpg"
    },
    {
      id: "spotlight",
      startFrame: 460,
      durationInFrames: 300,
      previewFrame: 635,
      labelZh: "代码聚光灯",
      labelEn: "Spotlight",
      summaryZh: "左侧 anvil.config.ts 三段逐行聚光灯扫过（非聚焦行降至 0.34 不透明度），右侧同步联动包级缓存命中与 SHA-256 摘要；竖屏自动切上下分屏。",
      summaryEn: "Three-stage line spotlight sweeps across anvil.config.ts while the paired output pane updates live package digests; reflows vertically on 9:16.",
      motionNoteZh: "95/196 帧三段聚光灯切换 + 右侧缓存命中率等宽数字跃升至 85.7%",
      motionNoteEn: "Three-block code spotlight (F0/F95/F196) synchronized with tabular-nums cache hit telemetry",
      thumbDark: "/videos/anvil-cli-workflow/scene-spotlight-dark.jpg",
      thumbLight: "/videos/anvil-cli-workflow/scene-spotlight-light.jpg"
    },
    {
      id: "install",
      startFrame: 760,
      durationInFrames: 200,
      previewFrame: 875,
      labelZh: "开源落版",
      labelEn: "Install",
      summaryZh: "开源协议徽标、核心标语、一行安装命令胶囊与高对比文档按钮极简收尾。",
      summaryEn: "Minimalist MIT brand lockup paired with copy-ready install capsule and high-contrast docs CTA.",
      motionNoteZh: "三段克制弹簧落位，完整保留 2.3 秒便于读者抄录安装指令",
      motionNoteEn: "Three-beat crisp spring lockup holding 2.3s for effortless CLI command capture",
      thumbDark: "/videos/anvil-cli-workflow/scene-install-dark.jpg",
      thumbLight: "/videos/anvil-cli-workflow/scene-install-light.jpg"
    }
  ],
  textSlots: [
    {
      key: "toolName",
      labelZh: "工具名称",
      labelEn: "Tool Name",
      defaultZh: "铁砧构建器",
      defaultEn: "Anvil CLI",
      maxLength: 28
    },
    {
      key: "installCmd",
      labelZh: "安装命令",
      labelEn: "Install Command",
      defaultZh: "pnpm dlx anvil@latest init",
      defaultEn: "pnpm dlx anvil@latest init",
      maxLength: 44
    },
    {
      key: "headline",
      labelZh: "核心标语",
      labelEn: "Headline",
      defaultZh: "单仓库构建，快到像本地缓存",
      defaultEn: "Monorepo builds at local-cache speed",
      maxLength: 44
    },
    {
      key: "speedStat",
      labelZh: "构建速度战果",
      labelEn: "Speed Stat",
      defaultZh: "1.4s 冷启动构建",
      defaultEn: "1.4s Cold Build",
      maxLength: 28
    },
    {
      key: "repoUrl",
      labelZh: "文档网址",
      labelEn: "Docs URL",
      defaultZh: "anvil.sh/docs",
      defaultEn: "anvil.sh/docs",
      maxLength: 36
    }
  ],
  sfxCues: [
    { frame: 20, kind: "tick", gain: 0.16, freqHz: 1420, label: "keystroke-start" },
    { frame: 114, kind: "tap", gain: 0.28, freqHz: 880, label: "enter-execute" },
    { frame: 270, kind: "tick", gain: 0.2, freqHz: 1120, label: "stage-deps-done" },
    { frame: 316, kind: "tick", gain: 0.2, freqHz: 1220, label: "stage-typecheck-done" },
    { frame: 366, kind: "tick", gain: 0.2, freqHz: 1340, label: "stage-bundle-done" },
    { frame: 404, kind: "chime", gain: 0.25, freqHz: 659.25, label: "pipeline-verified" },
    { frame: 555, kind: "tap", gain: 0.2, freqHz: 760, label: "spotlight-cache-block" },
    { frame: 774, kind: "chime", gain: 0.24, freqHz: 523.25, label: "install-resolve" }
  ],
  goodForZh: [
    "开源命令行工具、脚手架与构建器发布宣发短片",
    "GitHub README / 文档首屏高清无损终端实战演示",
    "强调配置文件简洁性与缓存构建速度的开发者推广视频"
  ],
  goodForEn: [
    "Open-source CLI, bundler, and developer tool release films",
    "Lossless terminal demos embedded in docs and GitHub READMEs",
    "Config-to-output spotlight showcases for X and developer launches"
  ],
  notForZh: [
    "非技术类消费品展示或强摄影背景生活方式广告",
    "需要大量复杂图表与多页表单交互的企业 ERP 演示"
  ],
  notForEn: [
    "Consumer lifestyle ads relying on photography or motion graphics",
    "Multi-page enterprise ERP form workflows"
  ],
  guardrailsZh: [
    "深色默认维持极简黑白建筑网格与 1px 细框，绿色仅用于通过态、缓存命中与校验签章。",
    "所有打字机字符与光标闪烁必须由 frame 纯数学计算，严禁 CSS animation 或 setInterval。",
    "代码聚光灯分镜在 9:16 与 1:1 下必须切为上下分屏，确保代码行与输出摘要均无横向截断。",
    "耗时、百分比与字节校验值全部开启 tabular-nums，保证数字推进零抖动。"
  ],
  guardrailsEn: [
    "Keep stark monochrome surfaces and 1px frames in dark default; reserve green strictly for pass checks and cache hits.",
    "Drive character typing and cursor blinks purely from frame math; never use CSS animations or timers.",
    "Reflow the code spotlight into a top/bottom split on 9:16 and 1:1 so code lines never clip horizontally.",
    "Apply tabular-nums on all build durations, cache hit ratios, and worker counters."
  ],
  springPresetSummaryZh: "利落工程阻尼弹簧（damping: 20 / stiffness: 190 / mass: 1），干脆精准零拖泥带水",
  springPresetSummaryEn:
    "Crisp engineering damped spring (damping: 20, stiffness: 190, mass: 1) with tight zero-bounce stops",
  dependencies: [],
  filesSource,
  CompositionComponent: AnvilCliComposition
};
