import type { VideoTemplateSpec } from "../_taxonomy";
import { MeridianChangelogComposition } from "./composition";
import { filesSource } from "./source";

export const meridianV3Changelog: VideoTemplateSpec = {
  id: "meridian-v3-changelog",
  category: "changelog",
  name: "Meridian v3.4 Changelog",
  nameZh: "经纬财务 v3.4 发版快报",
  taglineEn: "Four-scene light-first financial changelog with automated FX reconciliation spotlight",
  taglineZh: "四分镜浅色金融更新快报，含多币种自动平账特写与结账提速对比",
  descEn:
    "Twelve-second deterministic 60fps release changelog crafted in Stripe and Linear's crisp light architectural style: springing v3.4 badge, interactive multi-currency reconciliation diff clear, before-vs-after close speedup bars, and upgrade end card.",
  descZh:
    "12 秒确定性 60 帧版本更新快报，融合 Stripe 浅色精密网格与 Linear 锐利细线质感：版本号徽章弹簧入场、多币种对账差异一键自动平账特写、新旧月结耗时对比滚动与升级落版。",
  fps: 60,
  totalFrames: 720,
  posterFrame: 310,
  defaultAspect: "16:9",
  supportedAspects: ["16:9", "9:16", "1:1"],
  defaultMode: "light",
  skinId: "stripe",
  skinLabel: "Stripe",
  compatibleSkinIds: ["stripe", "claude", "clean-saas", "monochrome-minimal", "linear"],
  references: ["stripe.com", "linear.app"],
  accent: "#533AFD",
  canvas: "#FFFFFF",
  surface: "#F8FAFD",
  border: "#E5EDF5",
  covers: {
    dark: "/videos/meridian-v3-changelog/cover-dark.jpg",
    light: "/videos/meridian-v3-changelog/cover-light.jpg",
    enDark: "/videos/meridian-v3-changelog/cover-en-dark.jpg",
    enLight: "/videos/meridian-v3-changelog/cover-en-light.jpg"
  },
  scenes: [
    {
      id: "badge",
      startFrame: 0,
      durationInFrames: 160,
      previewFrame: 95,
      labelZh: "版本亮相",
      labelEn: "Release",
      summaryZh: "浅色建筑网格画布上 v3.4 版本胶囊弹簧落位，引出版本主标题与三项核心能力标签。",
      summaryEn: "Version v3.4 badge springs over light architectural hairlines introducing the headline and three feature pills.",
      motionNoteZh: "阻尼 18 / 刚度 195 胶囊入场，主标题垂直遮罩切入与 2px 强调线展开",
      motionNoteEn: "Damped spring (18/195) pill entry paired with masked headline reveal and expanding accent rule",
      thumbDark: "/videos/meridian-v3-changelog/scene-badge-dark.jpg",
      thumbLight: "/videos/meridian-v3-changelog/scene-badge-light.jpg"
    },
    {
      id: "reconcile",
      startFrame: 160,
      durationInFrames: 240,
      previewFrame: 310,
      labelZh: "自动平账",
      labelEn: "Reconcile",
      summaryZh: "多币种清算对账单逐行展开，仿真光标精准点击「一键自动平账」消除 -$412.60 汇差并将匹配率推升至 100.0%。",
      summaryEn: "Multi-currency ledger entries populate while a calibrated cursor clicks Auto-Reconcile to zero out -$412.60 FX drift to 100.0%.",
      motionNoteZh: "镜头 0.96→1.015 缓推 + 第 104 帧精准点击波纹触发 75.0%→100.0% 等宽数字滚动",
      motionNoteEn: "0.96→1.015 push-in with frame-104 click ripple driving 75.0%→100.0% tabular-nums rollup",
      thumbDark: "/videos/meridian-v3-changelog/scene-reconcile-dark.jpg",
      thumbLight: "/videos/meridian-v3-changelog/scene-reconcile-light.jpg"
    },
    {
      id: "speedup",
      startFrame: 400,
      durationInFrames: 180,
      previewFrame: 505,
      labelZh: "耗时对比",
      labelEn: "Speedup",
      summaryZh: "旧版手工表 18.4 小时与 v3.4 自动清分 4.0 小时横向对比条平滑拉展，辅以等宽大数字滚定 4.6× 结账提速。",
      summaryEn: "Before/after horizontal timing bars race from 18.4h manual close down to 4.0h alongside a bold tabular-nums rollup.",
      motionNoteZh: "四次方缓出双对比条错位推进 + 等宽数字平滑滚动定格 -78.3%",
      motionNoteEn: "Staggered quartic timing bars paired with smooth tabular-nums countdown to -78.3%",
      thumbDark: "/videos/meridian-v3-changelog/scene-speedup-dark.jpg",
      thumbLight: "/videos/meridian-v3-changelog/scene-speedup-light.jpg"
    },
    {
      id: "upgrade",
      startFrame: 580,
      durationInFrames: 140,
      previewFrame: 660,
      labelZh: "升级落版",
      labelEn: "Upgrade",
      summaryZh: "品牌标识、升级命令行提示与高对比 4px 更新日志网址按钮居中收尾。",
      summaryEn: "Centered brand lockup, CLI upgrade snippet, and sharp 4px high-contrast changelog URL button.",
      motionNoteZh: "三段轻盈弹簧依次落位，留足 1.8 秒清晰阅读升级指令与网址",
      motionNoteEn: "Three-beat damped spring lockup holding 1.8s for clear CLI and URL recall",
      thumbDark: "/videos/meridian-v3-changelog/scene-upgrade-dark.jpg",
      thumbLight: "/videos/meridian-v3-changelog/scene-upgrade-light.jpg"
    }
  ],
  textSlots: [
    {
      key: "brandName",
      labelZh: "品牌名称",
      labelEn: "Brand",
      defaultZh: "经纬财务",
      defaultEn: "Meridian",
      maxLength: 28
    },
    {
      key: "versionTag",
      labelZh: "版本号",
      labelEn: "Version",
      defaultZh: "v3.4",
      defaultEn: "v3.4",
      maxLength: 16
    },
    {
      key: "releaseTitle",
      labelZh: "发版主标题",
      labelEn: "Release Title",
      defaultZh: "多币种自动平账引擎上线",
      defaultEn: "Automated multi-currency ledger close",
      maxLength: 44
    },
    {
      key: "metricDelta",
      labelZh: "核心提速指标",
      labelEn: "Speedup Stat",
      defaultZh: "4.6× 结账提速",
      defaultEn: "4.6× Faster Close",
      maxLength: 28
    },
    {
      key: "changelogUrl",
      labelZh: "更新日志网址",
      labelEn: "Changelog URL",
      defaultZh: "meridian.finance/changelog",
      defaultEn: "meridian.finance/changelog",
      maxLength: 36
    }
  ],
  sfxCues: [
    { frame: 10, kind: "tap", gain: 0.24, freqHz: 620, label: "badge-drop" },
    { frame: 164, kind: "whoosh", gain: 0.2, label: "reconcile-open" },
    { frame: 264, kind: "tap", gain: 0.3, freqHz: 960, label: "reconcile-click" },
    { frame: 274, kind: "chime", gain: 0.22, freqHz: 784, label: "diff-cleared" },
    { frame: 410, kind: "tick", gain: 0.2, freqHz: 1120, label: "speedup-bars" },
    { frame: 590, kind: "chime", gain: 0.24, freqHz: 523.25, label: "upgrade-resolve" }
  ],
  goodForZh: [
    "SaaS 与企业金融产品月度/季度发版快报短视频",
    "更新日志页面首屏置顶的新特性活体演示短片",
    "强调前后端效率对比与数据一致性的 B2B 社媒卡片"
  ],
  goodForEn: [
    "Monthly or quarterly SaaS and fintech product changelog videos",
    "Live lossless feature demos pinned atop public release notes",
    "Before-and-after efficiency benchmarks for LinkedIn, X, and decks"
  ],
  notForZh: [
    "重视觉暗黑游戏或高饱和潮流促销海报",
    "超过 15 条碎项的冗长更新列表逐条朗读"
  ],
  notForEn: [
    "Neon gaming promos or high-saturation retail flash sales",
    "Exhaustive 15-bullet release notes read verbatim"
  ],
  guardrailsZh: [
    "浅色默认优先保持纯白画布与 1px 冰灰结构细线，所有金额与百分比强制 tabular-nums。",
    "全片由 (frame, fps) 纯数学驱动，严禁任何 CSS transition 或 @keyframes。",
    "按钮保持 Stripe 风格的利落 4px 圆角与 AA 高对比前景色，杜绝渐变溢色。",
    "9:16 与 1:1 画幅下自动将对账摘要与对比卡重排为纵向堆叠，四周留白 >= 6.5%。"
  ],
  guardrailsEn: [
    "Preserve light-first crisp white surfaces and 1px hairline grids; apply tabular-nums to every currency and percentage.",
    "Drive every motion strictly from (frame, fps); never introduce CSS transitions or @keyframes.",
    "Keep sharp 4px architectural radii and WCAG AA foreground contrast across all buttons and pills.",
    "Stack KPI summaries and timing comparisons vertically on 9:16 and 1:1 with >= 6.5% safe padding."
  ],
  springPresetSummaryZh: "金融级稳健阻尼弹簧（damping: 20 / stiffness: 185 / mass: 1），精准收停零晃动",
  springPresetSummaryEn:
    "Precision fintech damped spring (damping: 20, stiffness: 185, mass: 1) with crisp overshoot-free stops",
  dependencies: [],
  filesSource,
  CompositionComponent: MeridianChangelogComposition
};
