import type { VideoTemplateSpec } from "../_taxonomy";
import { MonolithManifestoComposition } from "./composition";
import { filesSource } from "./source";

export const monolithKineticManifesto: VideoTemplateSpec = {
  id: "monolith-kinetic-manifesto",
  category: "typography",
  name: "Monolith Kinetic Manifesto",
  nameZh: "巨石建筑出版节奏字效宣言",
  taglineEn: "Ten-second Swiss International kinetic typography reel with high-contrast invert cut",
  taglineZh: "10 秒瑞士国际主义节奏字效短片，含朱砂高亮条与高反差黑白反转切屏",
  descEn:
    "Ten-second deterministic 60fps kinetic typography manifesto inspired by Swiss International print posters: 2px ink grid opening, sweeping vermilion focus word highlight, full-bleed high-contrast inverted beat cut, and orthogonal publisher signoff.",
  descZh:
    "10 秒确定性 60 帧瑞士排版节奏字效短片：无酸纸底 2px 墨线网格开场、朱砂红焦点词扫描高亮定格、全屏高反差黑白反转三拍击打与正交直角出版物落版。",
  fps: 60,
  totalFrames: 600,
  posterFrame: 215,
  defaultAspect: "16:9",
  supportedAspects: ["16:9", "9:16", "1:1"],
  defaultMode: "light",
  skinId: "swiss-typographic",
  skinLabel: "Swiss",
  compatibleSkinIds: [
    "swiss-typographic",
    "monochrome-minimal",
    "hairline-grid",
    "editorial-serif",
    "neo-brutalism"
  ],
  references: ["vercel.com", "stripe.com"],
  accent: "#C82812",
  canvas: "#F5F3EC",
  surface: "#FFFFFF",
  border: "#C9C5B8",
  covers: {
    dark: "/videos/monolith-kinetic-manifesto/cover-dark.jpg",
    light: "/videos/monolith-kinetic-manifesto/cover-light.jpg",
    enDark: "/videos/monolith-kinetic-manifesto/cover-en-dark.jpg",
    enLight: "/videos/monolith-kinetic-manifesto/cover-en-light.jpg"
  },
  scenes: [
    {
      id: "opening",
      startFrame: 0,
      durationInFrames: 120,
      previewFrame: 72,
      labelZh: "网格开篇",
      labelEn: "Opening",
      summaryZh: "2px 瑞士墨线眉标展开，非对称左对齐巨字重开篇宣言干脆弹入。",
      summaryEn: "Bold 2px Swiss horizontal ink rules frame the Issue 14 masthead and tight-tracked opening statement.",
      motionNoteZh: "顶栏 2px 墨线四次方展开 + 巨字标题垂直遮罩切入零断字",
      motionNoteEn: "Quartic 2px rule sweep paired with crisp vertical masked headline entry",
      thumbDark: "/videos/monolith-kinetic-manifesto/scene-opening-dark.jpg",
      thumbLight: "/videos/monolith-kinetic-manifesto/scene-opening-light.jpg"
    },
    {
      id: "highlight",
      startFrame: 120,
      durationInFrames: 160,
      previewFrame: 215,
      labelZh: "焦点高亮",
      labelEn: "Highlight",
      summaryZh: "核心主张大字排印，关键词拉出醒目朱砂红高亮底条与出版工艺参数栏并列定格。",
      summaryEn: "Editorial thesis statement sweeps a vermilion solid highlight block behind the focus word beside print colophon specs.",
      motionNoteZh: "16–62 帧高亮底条由左向右平滑扫出，文字绑定 --vid-accent-fg 严保对比度",
      motionNoteEn: "Left-to-right quartic highlight sweep paired with AA-verified --vid-accent-fg lettering",
      thumbDark: "/videos/monolith-kinetic-manifesto/scene-highlight-dark.jpg",
      thumbLight: "/videos/monolith-kinetic-manifesto/scene-highlight-light.jpg"
    },
    {
      id: "invert",
      startFrame: 280,
      durationInFrames: 160,
      previewFrame: 375,
      labelZh: "黑白反转",
      labelEn: "Invert Beat",
      summaryZh: "全画布高反差反转切屏，三枚态度短词按清晰节拍依次击打定格并引出收官金句。",
      summaryEn: "Full-bleed ink/paper inversion punches three rhythmic typographic beats above the closing editorial line.",
      motionNoteZh: "使用 --vid-ink 作大底、--vid-canvas 作大字，三词每 28 帧硬朗节拍击打",
      motionNoteEn: "True --vid-ink / --vid-canvas inversion with crisp 28-frame staggered word beats",
      thumbDark: "/videos/monolith-kinetic-manifesto/scene-invert-dark.jpg",
      thumbLight: "/videos/monolith-kinetic-manifesto/scene-invert-light.jpg"
    },
    {
      id: "signoff",
      startFrame: 440,
      durationInFrames: 160,
      previewFrame: 525,
      labelZh: "刊物落版",
      labelEn: "Signoff",
      summaryZh: "回归无酸纸底，2px 正交直角画框居中呈现出版物字标、宣言与订阅网址。",
      summaryEn: "Returns to uncoated paper framing the publisher wordmark, manifesto line, and orthogonal URL button.",
      motionNoteZh: "正交画框稳健落位，留足 2.1 秒清晰识读刊号与订阅网址",
      motionNoteEn: "Orthogonal poster lockup holding 2.1s for crisp publisher and URL recall",
      thumbDark: "/videos/monolith-kinetic-manifesto/scene-signoff-dark.jpg",
      thumbLight: "/videos/monolith-kinetic-manifesto/scene-signoff-light.jpg"
    }
  ],
  textSlots: [
    {
      key: "brandName",
      labelZh: "出版物名称",
      labelEn: "Publisher",
      defaultZh: "巨石建筑出版",
      defaultEn: "Monolith Press",
      maxLength: 28
    },
    {
      key: "lineOne",
      labelZh: "开篇宣言",
      labelEn: "Opening Line",
      defaultZh: "少即结构，留白即秩序",
      defaultEn: "Less ornament, sharper structure",
      maxLength: 44
    },
    {
      key: "focusWord",
      labelZh: "高亮关键词",
      labelEn: "Focus Word",
      defaultZh: "比例与克制",
      defaultEn: "Proportion",
      maxLength: 24
    },
    {
      key: "lineTwo",
      labelZh: "反转金句",
      labelEn: "Closing Line",
      defaultZh: "用纸页定格恒久建筑形态",
      defaultEn: "Architecture printed to outlast trends",
      maxLength: 44
    },
    {
      key: "siteUrl",
      labelZh: "订阅网址",
      labelEn: "Website",
      defaultZh: "monolith.press",
      defaultEn: "monolith.press",
      maxLength: 36
    }
  ],
  sfxCues: [
    { frame: 8, kind: "impact", gain: 0.28, label: "opening-snap" },
    { frame: 136, kind: "whoosh", gain: 0.24, label: "highlight-sweep" },
    { frame: 286, kind: "tap", gain: 0.28, freqHz: 740, label: "invert-beat-1" },
    { frame: 314, kind: "tap", gain: 0.28, freqHz: 860, label: "invert-beat-2" },
    { frame: 342, kind: "tap", gain: 0.28, freqHz: 980, label: "invert-beat-3" },
    { frame: 454, kind: "chime", gain: 0.22, freqHz: 523.25, label: "signoff-resolve" }
  ],
  goodForZh: [
    "建筑、设计工作室、独立出版与文化展览十秒快剪宣言",
    "纯文字高反差节拍预告片与品牌主张视频",
    "无需截图素材、仅凭排印与配色即出片的高级社媒短视频"
  ],
  goodForEn: [
    "Ten-second manifesto teasers for architecture, design studios, and independent print",
    "High-contrast typographic launch stingers without needing UI recordings",
    "Bold editorial brand statement reels across 16:9, 9:16, and 1:1"
  ],
  notForZh: [
    "需要详细软件界面操作演示的产品功能教学",
    "多维度复杂折线图与财务明细展示"
  ],
  notForEn: [
    "Detailed software UI feature walkthroughs",
    "Dense financial tables or multi-series data dashboards"
  ],
  guardrailsZh: [
    "全片严格由 (frame, fps) 确定性数学驱动，严禁任何 CSS transition 或 @keyframes。",
    "保持 0px 正交直角与 2px 墨线分栏，严禁加入圆角胶囊或柔和弥散投影。",
    "黑白反转屏必须用 --vid-ink 作背景、--vid-canvas 作文字，保障所有皮肤均达 AA+ 高对比。",
    "中文巨字标题严禁拆字留间隙，所有标语以连续单串排版。"
  ],
  guardrailsEn: [
    "Drive all typographic motion strictly from (frame, fps); never add CSS transitions or @keyframes.",
    "Maintain 0px orthogonal sheet corners and 2px horizontal ink rules without blurred shadows.",
    "Construct the inverted cut strictly with --vid-ink background and --vid-canvas foreground for AA+ contrast.",
    "Keep Chinese display headlines unbroken with zero artificial word-spacing gaps."
  ],
  springPresetSummaryZh: "硬朗海报阻尼弹簧（damping: 20 / stiffness: 210 / mass: 1），卡点利落零余震",
  springPresetSummaryEn:
    "Crisp Swiss poster damped spring (damping: 20, stiffness: 210, mass: 1) for decisive typographic snaps",
  dependencies: [],
  filesSource,
  CompositionComponent: MonolithManifestoComposition
};
