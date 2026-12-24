import type { CatalogBrandSpec } from "@/core/design-md";
import { graphisualScrapedData } from "./scraped";
export const graphisualSpec: CatalogBrandSpec = {
  id: "graphisual",
  slug: "graphisual.app",
  name: "Graphisual",
  kind: "website",
  defaultTheme: "dark",
  siteUrl: "https://graphisual.app/",
  coverImg: "/catalog/graphisual/cover.jpg",
  logoUrl: "/catalog/graphisual/graphisual-mark.png",
  platformLabel: "Web · Graph algorithm visualizer",
  category: "Education",
  tags: [
    "Algorithm visualization",
    "Graph editor",
    "Breadth-first search",
    "Tactile controls",
    "Interactive education"
  ],
  shortTagsZh: [
    "算法教学",
    "关系画布",
    "逐步演示",
    "实体键感"
  ],
  shortTagsEn: [
    "Algorithms",
    "Graph canvas",
    "Stepwise learning",
    "Tactile controls"
  ],
  goodForZh: [
    "图编辑器",
    "教学工具",
    "流程演示",
    "节点操作"
  ],
  goodForEn: [
    "Graph editors",
    "Learning tools",
    "Process demos",
    "Node controls"
  ],
  notForZh: [
    "营销首页",
    "商品结算",
    "多栏报表"
  ],
  notForEn: [
    "Marketing sites",
    "Checkout",
    "Complex reports"
  ],
  summaryZh: "深石墨网格上浮起机械键帽工具条，原生树模板与算法逐步执行共享一张画布。正式双端主图是本地内置15节点树，从1号节点执行BFS至第4/31步，手机原生69%自动适配且提示抽屉收起，桌面100%且右侧360px代码面板可见；封面为真实150%原生放大状态。初始树与运行态均实测，非第二个URL或合成画面。长滚动固定画布教学页未采。MIT许可、原标与来源：https://uifino.com/catalog/graphisual/ATTRIBUTION.txt",
  summaryEn: "A graphite graph workspace with tactile floating keycaps and real local stepwise execution. The primary pair shows the built-in 15-node tree at BFS step 4/31 from node 1. The phone fits natively at 69% with its caption drawer collapsed, while desktop uses 100% and a 360px code dock. The cover is the real native 150% zoom state. The initial tree and running state were observed independently, not invented routes or composites. The scroll-pinned tutorial is excluded. MIT, original mark and sources: https://uifino.com/catalog/graphisual/ATTRIBUTION.txt",
  openFontAlt: "Outfit + JetBrains Mono",
  fonts: {
    display: "Outfit (loaded 400–700)",
    body: "Outfit, system-ui, sans-serif (loaded 400–700)",
    mono: "ui-monospace, SF Mono, Menlo, Consolas, Liberation Mono, monospace",
    tracking: "Compact uppercase legends; source mono controls and centered SVG labels",
    serif: false
  },
  radiusScale: [
    "0px",
    "5px",
    "6px",
    "7px",
    "9px"
  ],
  defaultRadius: "7px",
  spacingScale: [
    4,
    6,
    8,
    10,
    12,
    14,
    16,
    20,
    24,
    28,
    30,
    32,
    44,
    55
  ],
  archetype: "graph-canvas-tactile-controls",
  ctaLabel: "Select algorithm",
  light: {
    canvas: "#E5E0D8",
    surface: "#F1EEE9",
    elevated: "#F8F6F2",
    border: "#8A847A",
    ink: "#2A2520",
    muted: "#5A544C",
    accent: "#4AAA4A",
    accentFg: "#1B1C1F"
  },
  dark: {
    canvas: "#1B1C1F",
    surface: "#2A2C30",
    elevated: "#34373C",
    border: "#8A8F99",
    ink: "#EBE8E1",
    muted: "#9C9991",
    accent: "#F2A33A",
    accentFg: "#1B1C1F"
  },
  rulesZh: [
    "工作区为#1B1C1F原生网格全视口，1440×900与390×844双端不包进站点导航或营销卡片。桌面浮条x334.28、y20、771.44×55px；手机运行态步进条居顶部，保持实测20px键帽起始线。",
    "默认源Tree模板为深度4、15节点和14条无向树边。桌面100%与手机自动69%均呈现1–15全部节点；封面是1440×1920原生视口点击两次Zoom in至150%，真实面板避让，不能裁桌面或拼贴。",
    "深色键帽圆角7px、基础图标32×32px；Generate桌面110×32px，STEP段45.72×28px且圆角6px。边框与光泽来自实际伪元素渐变和层叠阴影，避免把透明按钮属性误称为无背景。",
    "运行第4/31步桌面右栏360×736px、x1064、y88，内部372? 不虚写；实际代码页332×439.61px，选中第6行与琥珀色当前分支同步，节点1为绿、2和3为待处理虚线圈。手机底部提示实际735px抽屉把手起始，仍保留完整15节点。",
    "字体保持已加载Outfit和单一等宽栈，桌面节点12px/700、手机14px/700的源SVG标签在真实相机缩放下显示；顶部等宽9.6px/500、百分比12px/500。色板保留暗背景、状态绿与琥珀提示，不把浅色源主题令牌当实际本次截图。"
  ],
  rules: [
    "Use the actual #1B1C1F ruled full-viewport workspace at 1440×900 and 390×844, not a marketing wrapper. The desktop floating toolbar is at x334.28/y20, 771.44×55px; the phone running toolbar begins its keycaps at y20.",
    "The built-in Tree template has depth 4, 15 nodes and 14 undirected tree edges. The desktop 100% and automatic phone 69% states show all 1–15 labels; the 1440×1920 native cover uses two Zoom in presses to 150% and actual dock-aware placement. No crop or composite.",
    "Dark tactile keys have 7px radius and 32×32px icons; Generate is 110×32px on desktop, STEP is 45.72×28px with 6px radius. Their actual pseudo-element gradients and stacked shadows make the raised face, not a transparent background.",
    "At 4/31 the desktop dock is 360×736px at x1064/y88, with a 332×439.61px code page and highlighted line 6. The new amber branch and green visited state are synchronized; waiting nodes have dashed rings. Phone caption drawer handle starts at y735; all 15 nodes stay visible.",
    "Keep loaded Outfit and a mono stack; source SVG labels are desktop 12px/700 and phone 14px/700 under actual camera scaling. Top control legends are 9.6px/500 and the percentage is 12px/500. Keep graphite, green and amber meaning; the light palette is a source-inspired adaptation, not an observed capture."
  ],
  antiAiRulesZh: [
    "禁止营销大标题、玻璃拟态或品牌插画覆盖工作区；深网格和浮条本身即视觉主体。",
    "禁止伪造节点或BFS输出、裁切放大桌面冒充手机。本地官方Tree和实际第4/31步是同一URL的不同真实状态。",
    "禁止简化成均质圆角卡片或随意发光；键帽渐变、下沿与琥珀状态灯必须来自实测，禁把运行时禁用灰键做成可用主按钮。",
    "禁止将手机收起的代码状态面板画成伪桌面右栏或人工补文字；只记录真实当前槽位、提示与原生响应位置。",
    "禁止将长滚动教程的640vh粘滞叙事拼成虚假整页、分发字体/外部社交图或触发音效、分享、导出。标志只使用原版48px favicon。"
  ],
  antiAiRulesEn: [
    "No marketing headline, glassmorphism or brand illustration over the workspace: the ruled grid and floating control deck are the visual subject.",
    "Do not invent nodes or BFS results or crop desktop into a phone. The official Tree and actual step 4/31 are genuine states of the same URL.",
    "Do not flatten the tactile caps into uniform cards or arbitrary glow. Use measured cap gradient, cast edge and amber indicator; keep disabled controls honest during execution.",
    "Do not replace the phone collapsed code drawer with a fictitious desktop side panel or fabricated text. Record the real caption and responsive control position.",
    "No fake long-page stitch of the 640vh scroll-pinned tutorial, no redistribution of website fonts or external social images, and no sound, share or export action. Use its exact original 48px favicon."
  ]
,
  scraped: graphisualScrapedData
};
