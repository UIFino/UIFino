import type { CatalogBrandSpec } from "@/core/design-md";
import { asciiFlowScrapedData } from "./scraped";
export const asciiFlowSpec: CatalogBrandSpec = {
  id: "asciiflow",
  slug: "asciiflow.com",
  siteUrl: "https://asciiflow.com/",
  name: "ASCIIFlow · Character diagram",
  kind: "website",
  defaultTheme: "light",
  category: "Design",
  platformLabel: "Web · Character-grid diagram",
  coverImg: "/catalog/asciiflow/cover.jpg",
  logoUrl: "/catalog/asciiflow/mark.png",
  tags: ["ASCII diagram", "Monospace canvas", "Native text", "Cell selection"],
  shortTagsZh: ["字符流程图", "等宽画布", "节点连接", "网格选区"],
  shortTagsEn: ["ASCII diagram", "Monospace canvas", "Node links", "Cell selection"],
  goodForZh: ["字符编辑器", "轻量流程图", "文本骨架图"],
  goodForEn: ["Character editors", "Lightweight flowcharts", "Text wireframes"],
  notForZh: ["复杂图库", "营销落地页", "商业素材库"],
  notForEn: ["Image galleries", "Marketing pages", "Stock art"],
  summaryZh:
    "ASCIIFlow 官方 MIT 本地字符绘图工具，同一公开网址两种真实状态。用原生 box、arrow、text 工具和键盘在桌面和390px手机上绘制两节点 INPUT→OUTPUT，再用 select 选中第一框。仅调用官方测试桥的只读查询，逐字符证实真实绘制；未打开文件、保存、分享、导出或外部媒体。手机三行工具完整，原始网址无横溢。来源：https://uifino.com/catalog/asciiflow/ATTRIBUTION.txt",
  summaryEn:
    "ASCIIFlow official MIT local character diagram editor, two real states on one public URL. Original box, arrow and text controls plus native keyboard create INPUT→OUTPUT on desktop and a true 390px phone; select highlights the first node. Read-only queries to the official test bridge confirm committed characters. No files, saves, sharing, exports or external media. Phone tools wrap to three complete rows without document overflow. Attribution: https://uifino.com/catalog/asciiflow/ATTRIBUTION.txt",
  fonts: {
    display: "Source Code Pro",
    body: "Source Code Pro",
    mono: "Source Code Pro",
    tracking: "normal",
    serif: false
  },
  openFontAlt: "IBM Plex Mono + Inter",
  radiusScale: ["0px"],
  defaultRadius: "0px",
  spacingScale: [2, 4, 8, 12, 24],
  archetype: "monospaced-grid-editor",
  ctaLabel: "box",
  light: {
    canvas: "#ECEFF4",
    surface: "#E5E9F0",
    elevated: "#D8DEE9",
    border: "#B0B8C8",
    ink: "#2E3440",
    muted: "#4C566A",
    accent: "#5E81AC",
    accentFg: "#ECEFF4"
  },
  dark: {
    canvas: "#2E3440",
    surface: "#3B4252",
    elevated: "#434C5E",
    border: "#4C566A",
    ink: "#D8DEE9",
    muted: "#7B88A1",
    accent: "#88C0D0",
    accentFg: "#2E3440"
  },
  rulesZh: [
    "用原生全视口画布及9×21px等宽格，而非把网格重画为卡片；工具条桌面顶部24px/高38px，手机4px/71px三行。",
    "Source Code Pro 15/15px，普通工具400、选中700，2/4/8/12/24px原色间距，工具和面板0圆角。",
    "浅色背景#ECEFF4与格线#D8DEE9，实际深色墨线#2E3440；激活盒工具青#2E8B8B、选择格#81A1C1。暗色来源为同一固定源主题令牌。",
    "框、字符箭头、文本和网格选区必须是真的原生指针手势；真实390px手机所有命令原生换行，不能用伪造桌面横裁。"
  ],
  rules: [
    "Use the original full viewport canvas and 9×21px cells, not a substitute card grid. Floating tool region is y24/h38 on desktop and y4/h71 in three phone rows.",
    "Source Code Pro 15/15px, weight 400 for normal tools and 700 for selected tool, source 2/4/8/12/24px spacing; square tool controls.",
    "Light grid #ECEFF4/#D8DEE9, text #2E3440, box tool cyan #2E8B8B and selection blue #81A1C1. Dark palette is from the actual fixed source tokens.",
    "Boxes, arrow, text and selection use genuine pointer/keyboard; a 390px phone wraps all commands without page overflow."
  ],
  antiAiRulesZh: [
    "禁止用卡片、海报或渐变替代单字符画布，保留网格和等宽文字。",
    "不要把合成流程图算成两个网站；两状态同一公开编辑器。",
    "禁止伪造后期箭头/选择框或打开分享、导出、文件与真实用户内容。",
    "不把下方原始空白网格判为渲染缺失，也不通过隐藏工具制造好看的手机截图。"
  ],
  antiAiRulesEn: [
    "Do not swap the single character grid for gradients or cards; preserve the sparse monospaced editor.",
    "Do not count two authentic local states as two websites.",
    "Never add a fake arrow or selection in postprocessing or activate sharing, exports, files or user content.",
    "Natural unused grid below the flow is not missing content; keep the actual mobile toolbar rather than hide controls."
  ],
  scraped: asciiFlowScrapedData
};
