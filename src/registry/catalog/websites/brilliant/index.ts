import type { CatalogBrandSpec } from "@/core/design-md";
import { brilliantScrapedData } from "./scraped";

export const brilliantSpec: CatalogBrandSpec = {
  id: "brilliant",
  slug: "brilliant.org",
  siteUrl: "https://brilliant.org",
  name: "Brilliant",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/brilliant/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="18" stroke="currentColor" stroke-width="2.8"/><path d="M24 10 35 24 24 38 13 24Z" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><circle cx="24" cy="24" r="3.5" fill="currentColor"/></svg>',
  platformLabel: "Web · Education",
  category: "Education",
  tags: ["light", "education", "interactive-stem", "tactile-pills", "geometric-illustrations", "problem-solving"],
  shortTagsZh: ["桌面网站", "教育科研", "积木闯关风", "立体厚边钮"],
  shortTagsEn: ["Website", "Education", "Interactive STEM", "Tactile Geometry"],
  goodForZh: ["数理闯关课", "互动编程站", "逻辑思维营", "科学实验台"],
  goodForEn: ["Interactive STEM", "Coding Sandboxes", "Math & Logic Apps", "EdTech Platforms"],
  notForZh: ["重工监控端", "墓园纪念网", "大宗贸易台"],
  notForEn: ["SCADA Plant Consoles", "Memorial Directories", "Bulk Freight Portals"],
  summaryZh:
    "在通透的 #FFFFFF 纯白与 #F5F3F1 暖粉笔灰画布上，以高饱和几何积木互动题卡、圆润清新的 CoFo Robert 标题字、学科胶囊筛选条与带 4px 物理按压厚边的立体胶囊按钮，树立全球互动数理逻辑教育的设计标杆。",
  summaryEn:
    "Benchmark interactive STEM platform pairing crisp #FFFFFF and #F5F3F1 warm chalk surfaces, tactile `0 4px 0` pressable pill buttons, vibrant geometric manipulatives, and `CoFo Robert` display typography.",
  openFontAlt: "Plus Jakarta Sans + DM Sans + JetBrains Mono",
  fonts: {
    display: "CoFo Robert",
    body: "CoFo Brilliant",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["12px", "20px", "28px", "9999px"],
  defaultRadius: "20px",
  spacingScale: [4, 8, 12, 16, 24, 40, 72, 112],
  archetype: "tactile-geometric-stem-tutor",
  ctaLabel: "Get started",
  light: {
    canvas: "#FFFFFF",
    surface: "#FAF9F8",
    elevated: "#F5F3F1",
    border: "#E4E4E4",
    ink: "#000000",
    muted: "#575553",
    accent: "#147A6D",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#111110",
    surface: "#1A1A18",
    elevated: "#252522",
    border: "#363632",
    ink: "#FAF9F8",
    muted: "#ADABA7",
    accent: "#2EC4B2",
    accentFg: "#0D1715"
  },
  rules: [
    "Keep the learning stage bright, calm, and distraction-free (#FFFFFF canvas alternating with #F5F3F1 warm chalk-stone bands) so colorful interactive math/circuit diagrams pop effortlessly.",
    "Set headlines in friendly medium-weight grotesk (`CoFo Robert` / `Plus Jakarta Sans` 500, 44px–54px, `-0.02em` tracking) in pure #000000 ink.",
    "Invite immediate hands-on curiosity through horizontal `9999px` subject selector pills (`Foundations`, `Algebra`, `Calculus`, `Coding`) where the active pill flips to solid #000000.",
    "Give primary interactive triggers tactile physical feedback with `9999px` pill geometry, `2px solid #000000` crisp outlines or emerald fills, and `0 4px 0` bottom press shadows."
  ],
  rulesZh: [
    "保持 #FFFFFF 纯白与 #F5F3F1 暖粉笔灰交替的明亮无干扰画布，让彩色几何拼块、函数曲线与神经网络互动教具成为绝对主角。",
    "标题采用亲和力十足的 500 字重现代无衬线体（开源平替 Plus Jakarta Sans，44px～54px，-0.02em 字距），配高反差 #000000 纯黑墨色。",
    "使用横向满圆胶囊学科切换器（基础数学、代数、微积分、编程等），激活态反转为纯黑实心胶囊，鼓励用户即时点按探索。",
    "核心闯关与开始按钮赋予玩具积木般的物理按压手感：满圆胶囊轮廓配 2px 利落黑边或祖母绿实心底，底部附 4px 实体硬阴影。"
  ],
  antiAiRulesEn: [
    "NEVER present STEM courses as dense university syllabus tables or grey video-lecture thumbnails; every concept must appear as a manipulable visual puzzle.",
    "NEVER use blurry neon drop shadows or dark-mode gamer chrome; Brilliant's joy comes from primary geometric shapes on crisp white paper.",
    "NEVER overwhelm a problem card with more than 2 sentences of instruction; visual intuition always precedes formal notation.",
    "NEVER use stiff 0px-radius rectangular enterprise buttons where springy `cubic-bezier(0.22, 1, 0.36, 1)` `9999px` pills belong."
  ],
  antiAiRulesZh: [
    "严禁把数理课程做成密密麻麻的大学教务处课表或灰扑扑的录播视频缩略图墙，每个知识点都必须以可拖拽交互题卡呈现。",
    "严禁使用模糊霓虹光晕或电竞暗黑边框，必须在白纸般干净的底板上呈现高纯度几何图形。",
    "严禁在互动题卡里堆砌超过两句话的冗长题干，图形直觉永远先于符号公式。",
    "严禁用生硬的直角企业级按钮替代富有弹性缓动的满圆立体按压胶囊。"
  ],
  scraped: brilliantScrapedData
};
