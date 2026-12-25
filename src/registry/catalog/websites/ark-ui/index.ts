import type { CatalogBrandSpec } from "@/core/design-md";
import { arkUiScrapedData } from "./scraped";
export const arkUiSpec: CatalogBrandSpec = {
  id: "ark-ui",
  slug: "ark-ui.com",
  siteUrl: "https://ark-ui.com/docs/components/angle-slider",
  name: "Ark UI · Controls in motion",
  kind: "website",
  defaultTheme: "light",
  category: "Design",
  platformLabel: "Web · Component anatomy and controls",
  coverImg: "/catalog/ark-ui/cover.jpg",
  logoUrl: "/catalog/ark-ui/mark.svg",
  tags: ["Circular input", "Resizable panels", "Component anatomy", "Headless UI"],
  shortTagsZh: ["角度旋钮", "嵌套分区", "解剖图", "交互文档"],
  shortTagsEn: ["Angle dial", "Nested panes", "Part anatomy", "Interactive docs"],
  goodForZh: ["旋钮输入", "布局编辑器", "组件说明"],
  goodForEn: ["Circular controls", "Layout editors", "Component references"],
  notForZh: ["营销落地页", "电商商品", "业务报表"],
  notForEn: ["Campaign pages", "Storefronts", "Business reports"],
  summaryZh:
    "Ark UI 5.40.3 两份官方组件文档：先用可操作的角度环和面板回答“能做什么”，再用部件图和代码解释如何组合。桌面键盘实测45°→46°→45°和50→51→50。手机宽表原生横滚并复位，右下角保留源站未打开的联系按钮。原站注明示例样式来自 Park UI（MIT）；归属：https://uifino.com/catalog/ark-ui/ATTRIBUTION.txt",
  summaryEn:
    "Two official Ark UI 5.40.3 references lead with a live degree ring and split panels, then explain composition through anatomy diagrams and JSX. Native desktop keys verified 45°→46°→45° and 50→51→50. Wide phone tables scroll locally; the original closed contact button remains. The original site credits Park UI for its styled demos (MIT). Attribution: https://uifino.com/catalog/ark-ui/ATTRIBUTION.txt",
  fonts: {
    display: "Wix Madefor Text",
    body: "Wix Madefor Text",
    mono: "Roboto Mono",
    tracking: "-0.72px",
    serif: false
  },
  openFontAlt: "Inter + IBM Plex Mono",
  radiusScale: ["0px", "4px", "8px", "9999px"],
  defaultRadius: "4px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "demo-first-component-reference",
  ctaLabel: "Copy Page",
  light: {
    canvas: "#FDFDFC",
    surface: "#F9F9F8",
    elevated: "#F1F0EF",
    border: "#E9E8E6",
    ink: "#21201C",
    muted: "#63635E",
    accent: "#EB5E41",
    accentFg: "#111110"
  },
  dark: {
    canvas: "#111110",
    surface: "#191918",
    elevated: "#222221",
    border: "#2A2A28",
    ink: "#EEEEEC",
    muted: "#B5B3AD",
    accent: "#EB5E41",
    accentFg: "#111110"
  },
  rulesZh: [
    "1440px 桌面保留272px左栏、720px正文和224px章节索引，390px手机把索引收起，正文保持358px。",
    "Wix Madefor Text 标题36/44px，解剖小标题24/32px；13/19.5px Roboto Mono 单独用于示例代码，不把整页等宽化。",
    "先放200px角度圆环和真实分区，再放部件标注与源码。刻度、灰轨、珊瑚指针各有角色，不用大面积红底。",
    "开篇桌面按键调节角度与分隔线；手机超宽 API 表在356px容器内独立横滚，分别测得最大 178px/242px 并复位。"
  ],
  rules: [
    "Preserve the 272px site rail, 720px article and 224px section rail at 1440px; a 390px phone collapses navigation around a 358px article.",
    "Use 36/44px Wix Madefor Text titles, 24/32px anatomy headings and 13/19.5px Roboto Mono for JSX.",
    "Lead with the 200px degree ring and working dividers; put the part diagram and code afterward. The gray ring and coral thumb have different roles.",
    "The real desktop dial and handle respond to arrow keys. On a phone, 356px API-table wrappers scroll locally by 178px/242px and return to zero."
  ],
  antiAiRulesZh: [
    "不要用海报代替开篇演示：45度是实测默认角度，不是装饰数字。",
    "不要把嵌套分区画成等尺寸卡片；保留左右与上下两种分隔方向。",
    "不要拆出解剖图、站标或字体供其他品牌使用；来源仅用于识别与说明。",
    "不要假称手机静态图能展示所有 API 列、不要删除原生联系按钮，也不打开联系或 AI 菜单。"
  ],
  antiAiRulesEn: [
    "Do not replace the first live demo with a poster; 45 degrees is the observed initial value.",
    "Do not turn nested panes into a card grid; the original uses both horizontal and vertical handles.",
    "Do not extract diagrams, marks or typefaces as another brand’s assets. This is an attributed reference.",
    "Do not imply phone stills include every API column or remove the contact launcher. Neither contact nor AI menus were opened."
  ],
  scraped: arkUiScrapedData
};
