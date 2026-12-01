import type { VideoTemplateSpec } from "../_taxonomy";
import { SolsticeMetricsComposition } from "./composition";
import { filesSource } from "./source";

export const solsticeAnnualMetrics: VideoTemplateSpec = {
  id: "solstice-annual-metrics",
  category: "metrics",
  name: "Solstice Annual Metrics",
  nameZh: "至日能源年度里程碑战报",
  taglineEn: "Twelve-second warm editorial annual metrics film with tabular-nums counters and peak histogram",
  taglineZh: "12 秒温暖纸媒年度数据战报，含等宽里程碑滚数与月度峰值柱状趋势图",
  descEn:
    "Twelve-second deterministic 60fps annual metrics report crafted in Claude's warm parchment editorial aesthetic and Stripe's tabular-nums rigor: editorial report opening, three rolling milestone counters, monthly clean-energy histogram with August peak callout, and warm closing lockup.",
  descZh:
    "12 秒确定性 60 帧年度数据战报短片，融合 Claude 温润羊皮纸社论质感与 Stripe 等宽数字精度：年度眉标切入、三项核心里程碑数字平滑滚定、全年逐月发电趋势柱状图与 8 月峰值标注、温暖寄语与年报落版。",
  fps: 60,
  totalFrames: 720,
  posterFrame: 475,
  defaultAspect: "16:9",
  supportedAspects: ["16:9", "9:16", "1:1"],
  defaultMode: "light",
  skinId: "claude",
  skinLabel: "Claude",
  compatibleSkinIds: ["claude", "stripe", "clean-saas", "linear", "soft-tactile"],
  references: ["claude.ai", "stripe.com"],
  accent: "#C6613F",
  canvas: "#FAF9F5",
  surface: "#FFFFFF",
  border: "#D1CFC5",
  covers: {
    dark: "/videos/solstice-annual-metrics/cover-dark.jpg",
    light: "/videos/solstice-annual-metrics/cover-light.jpg",
    enDark: "/videos/solstice-annual-metrics/cover-en-dark.jpg",
    enLight: "/videos/solstice-annual-metrics/cover-en-light.jpg"
  },
  scenes: [
    {
      id: "eyebrow",
      startFrame: 0,
      durationInFrames: 150,
      previewFrame: 92,
      labelZh: "年度眉标",
      labelEn: "Opening",
      summaryZh: "温暖羊皮纸画布配细线标尺，2026 年度里程碑眉标与人文衬线主标题平稳切入。",
      summaryEn: "Warm parchment canvas with fine ruler lines introduces the 2026 Annual Report eyebrow and editorial serif headline.",
      motionNoteZh: "衬线标题底部遮罩平稳升入 + 三项运行基数卡 9 帧间隔依次落位",
      motionNoteEn: "Vertical masked serif reveal paired with 9-frame staggered operational anchor tiles",
      thumbDark: "/videos/solstice-annual-metrics/scene-eyebrow-dark.jpg",
      thumbLight: "/videos/solstice-annual-metrics/scene-eyebrow-light.jpg"
    },
    {
      id: "counters",
      startFrame: 150,
      durationInFrames: 190,
      previewFrame: 265,
      labelZh: "核心数字",
      labelEn: "Milestones",
      summaryZh: "48.6 GWh 绿电输出、31,200 t 减碳量与 164 座联网园区三项等宽核心数字三次缓出滚定并配同比绿标。",
      summaryEn: "Three tabular-nums milestone cards (48.6 GWh, 31,200 t CO₂, 164 sites) roll up smoothly with green YoY deltas.",
      motionNoteZh: "三卡 10 帧错位三次缓出滚数 + 底部四季度微分布柱同步生长",
      motionNoteEn: "Staggered cubic-out counter rollups paired with synchronized quarterly micro-bars",
      thumbDark: "/videos/solstice-annual-metrics/scene-counters-dark.jpg",
      thumbLight: "/videos/solstice-annual-metrics/scene-counters-light.jpg"
    },
    {
      id: "trend",
      startFrame: 340,
      durationInFrames: 220,
      previewFrame: 475,
      labelZh: "月度趋势",
      labelEn: "Monthly Peak",
      summaryZh: "全年 12 月柱状发电趋势依次丝滑生长，8 月 5.84 GWh 亮起赤陶实心峰值柱与高对比标注；竖屏自动汇聚为 6 柱零重叠。",
      summaryEn: "Monthly clean output histogram grows sequentially spotlighting the 5.84 GWh August peak; portrait mode reflows cleanly to 6 spacious columns.",
      motionNoteZh: "逐月 5 帧间隔四次方缓出柱体生长 + 峰值徽章弹簧定焦",
      motionNoteEn: "5-frame staggered quartic histogram growth with spring-anchored peak callout badge",
      thumbDark: "/videos/solstice-annual-metrics/scene-trend-dark.jpg",
      thumbLight: "/videos/solstice-annual-metrics/scene-trend-light.jpg"
    },
    {
      id: "closing",
      startFrame: 560,
      durationInFrames: 160,
      previewFrame: 645,
      labelZh: "年报落版",
      labelEn: "Closing",
      summaryZh: "年度寄语卡片、至日星芒标识与完整年报网址按钮温润收尾。",
      summaryEn: "Warm editorial closing card pairing the Solstice starburst mark, gratitude note, and annual report URL pill.",
      motionNoteZh: "三拍温润弹簧收束，完整保留 2.1 秒阅读寄语与年报入口",
      motionNoteEn: "Calm three-beat editorial lockup holding 2.1s for URL recall",
      thumbDark: "/videos/solstice-annual-metrics/scene-closing-dark.jpg",
      thumbLight: "/videos/solstice-annual-metrics/scene-closing-light.jpg"
    }
  ],
  textSlots: [
    {
      key: "brandName",
      labelZh: "品牌名称",
      labelEn: "Brand",
      defaultZh: "至日清洁能源",
      defaultEn: "Solstice Energy",
      maxLength: 28
    },
    {
      key: "reportBadge",
      labelZh: "年度眉标",
      labelEn: "Report Badge",
      defaultZh: "2026 年度里程碑",
      defaultEn: "2026 Annual Report",
      maxLength: 28
    },
    {
      key: "heroNumber",
      labelZh: "核心里程碑数字",
      labelEn: "Hero Metric",
      defaultZh: "48.6 GWh",
      defaultEn: "48.6 GWh",
      maxLength: 20
    },
    {
      key: "heroLabel",
      labelZh: "核心指标说明",
      labelEn: "Metric Label",
      defaultZh: "年度清洁绿电输出",
      defaultEn: "Clean Energy Delivered",
      maxLength: 32
    },
    {
      key: "reportUrl",
      labelZh: "年报网址",
      labelEn: "Report URL",
      defaultZh: "solstice.energy/2026",
      defaultEn: "solstice.energy/2026",
      maxLength: 36
    }
  ],
  sfxCues: [
    { frame: 10, kind: "tap", gain: 0.2, freqHz: 600, label: "eyebrow-enter" },
    { frame: 158, kind: "tick", gain: 0.2, freqHz: 1080, label: "counter-1" },
    { frame: 168, kind: "tick", gain: 0.2, freqHz: 1180, label: "counter-2" },
    { frame: 178, kind: "tick", gain: 0.2, freqHz: 1280, label: "counter-3" },
    { frame: 404, kind: "chime", gain: 0.26, freqHz: 784, label: "peak-month-callout" },
    { frame: 574, kind: "chime", gain: 0.24, freqHz: 523.25, label: "closing-resolve" }
  ],
  goodForZh: [
    "新能源、制造、气候科技与社区产品的年度里程碑数据战报",
    "投资人简报、年度回顾页与公众号视频号高质感数据短片",
    "拒绝刺眼霓虹柱图、追求温暖纸媒叙事的年度总结卡片"
  ],
  goodForEn: [
    "Annual milestone and impact recaps for energy, climate, and product teams",
    "Calm editorial data reports for investor decks and year-in-review pages",
    "Readable multi-aspect metric reels free of neon chart clutter"
  ],
  notForZh: [
    "毫秒级高频行情 K 线播报或电竞战绩展示",
    "超过 20 个并发维度的复杂多轴统计表"
  ],
  notForEn: [
    "High-frequency financial candlestick tickers or esports scoreboards",
    "Dense 20-series multi-axis BI spreadsheets"
  ],
  guardrailsZh: [
    "全片严格由 (frame, fps) 确定性数学驱动，严禁任何 CSS transition 或 @keyframes。",
    "所有发电量、同比增幅与月度数值必须开启 tabular-nums，避免滚数抖动。",
    "强调色文字一律使用 --vid-accent-text 或 --vid-ok，赤陶主色仅用于实心峰值柱与按钮并配 --vid-accent-fg。",
    "9:16 竖屏下月度柱图必须切换为 6 柱双月布局并附底卡汇总，杜绝横轴标签重叠。"
  ],
  guardrailsEn: [
    "Drive every counter rollup and histogram bar strictly from (frame, fps); never add CSS transitions or @keyframes.",
    "Apply tabular-nums across all energy figures, YoY badges, and monthly axes to eliminate jitter.",
    "Reserve --vid-accent strictly for solid peak bars and CTA pills paired with --vid-accent-fg; use --vid-accent-text for colored text.",
    "Aggregate portrait 9:16 histogram into 6 spacious columns with bottom summary tiles so x-axis labels never crowd."
  ],
  springPresetSummaryZh: "温润社论阻尼弹簧（damping: 20 / stiffness: 175 / mass: 1），平稳克制零躁动",
  springPresetSummaryEn:
    "Calm editorial damped spring (damping: 20, stiffness: 175, mass: 1) with poised settling",
  dependencies: [],
  filesSource,
  CompositionComponent: SolsticeMetricsComposition
};
