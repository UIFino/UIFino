import type { CatalogBrandSpec } from "@/core/design-md";
import { zendeskScrapedData } from "./scraped";

export const zendeskSpec: CatalogBrandSpec = {
  id: "zendesk",
  slug: "garden.zendesk.com",
  siteUrl: "https://garden.zendesk.com/design/palette",
  name: "Zendesk Garden",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/zendesk/cover.jpg",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" focusable="false" viewBox="0 0 26 26">\n  <path fill="currentColor" d="M2 13.5C2 19.302 6.921 24 13 24s11-4.698 11-10.5V3c-6.079 0-11 4.698-11 10.5C13 7.698 8.079 3 2 3v10.5z"/>\n</svg>',
  platformLabel: "Web · Enterprise design system",
  category: "Enterprise",
  tags: [
    "enterprise design system",
    "UI colors",
    "color ramps",
    "button states",
    "component library"
  ],
  shortTagsZh: ["客服设计", "界面色阶", "按钮状态", "组件目录"],
  shortTagsEn: ["Enterprise UI", "Color ramps", "Button states", "Component index"],
  goodForZh: ["客服后台", "设计规范", "组件手册"],
  goodForEn: ["Service desks", "Design standards", "Component guides"],
  notForZh: ["产品海报", "零售货架", "影片叙事"],
  notForEn: ["Campaign posters", "Retail shelves", "Film narratives"],
  summaryZh:
    "Zendesk 官方设计系统 Garden，不是营销官网或真实客服工单后台。色板用可读的档位名和 HEX 比较 211 个色值；按钮页用可运行示例对比状态、尺寸和变体，组件总览则保留按名称扫描的文本目录。实测为浅色，深色是 UIFino 配套方案。来源与许可：https://uifino.com/catalog/zendesk/ATTRIBUTION.txt。",
  summaryEn:
    "Garden is Zendesk’s design system, not its marketing site or a live customer-service console. A labeled palette compares 211 swatches; the Button page demonstrates states, sizes and variants, while the component index retains a scannable text directory. Light is measured; dark is a UIFino companion. Source and license: https://uifino.com/catalog/zendesk/ATTRIBUTION.txt.",
  openFontAlt: "Inter + IBM Plex Mono",
  fonts: {
    display: "system-ui",
    body: "system-ui",
    mono: "SFMono-Regular, Consolas, Liberation Mono, Menlo, Courier, monospace",
    tracking: "normal",
    serif: false
  },
  radiusScale: ["0px", "4px", "12px"],
  defaultRadius: "4px",
  spacingScale: [4, 8, 12, 16, 20, 24, 32, 40],
  archetype: "enterprise-design-system-specimen",
  ctaLabel: "Browse components",
  light: {
    canvas: "#FFFFFF",
    surface: "#F8F9F9",
    elevated: "#FFFFFF",
    border: "#D8DCDE",
    ink: "#293239",
    muted: "#5C6970",
    accent: "#1F73B7",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#151A1E",
    surface: "#1C2227",
    elevated: "#293239",
    border: "#39434B",
    ink: "#F8F9F9",
    muted: "#B0B8BE",
    accent: "#91C9EF",
    accentFg: "#0A0D0E"
  },
  rulesZh: [
    "1440px 视口里，色板正文从 x=344px 开始、宽 724px；左侧 220px 文档导航和右侧提纲保持独立。",
    "色阶列从浅到深，每行 44px 高、12px 内边距，左写名称右放 HEX；仅色阶首尾两行保留外侧 12px 圆角。",
    "桌面把两列各 352px 的色阶并排，中间留 20px；到 390px 视口时改为 346px 单列，仍展示全部 211 项。",
    "按钮样本按 32、40、48px 三种高度并列比较；默认按钮 1px 蓝描边、4px 圆角，危险主按钮用 #CD3642 实底。"
  ],
  rules: [
    "In a 1440px viewport, start the 724px palette article at x=344px. Keep its 220px chapter rail separate from the outline on the right.",
    "Order each hue from light to dark in 44px rows with 12px padding. Put the shade name left and HEX right, rounding only the two outside ends to 12px.",
    "Pair 352px ramps with a 20px gap on desktop. At 390px, stack 346px ramps while retaining all 211 labeled swatches.",
    "Compare 32, 40 and 48px button heights together. The default example has a 1px blue border and 4px corners; the danger primary example uses a solid #CD3642 fill."
  ],
  antiAiRulesZh: [
    "不要把色阶改成没有标签的渐变条；名称和色值必须逐行成对可读。",
    "不要把 hover 做成卡片浮起；侧栏入口只铺 8% 蓝色底，正文链接从 #1F73B7 加深至 #13456D。",
    "不要为每一档颜色都做胶囊；内部各行直角相连，只对整组外角做 12px 圆角。",
    "不要用一张统一按钮效果图代替状态示例；默认、危险、禁用和尺寸各自解释一个用法。"
  ],
  antiAiRulesEn: [
    "Do not replace discrete swatches with an unlabeled gradient. The name and hexadecimal value must stay legible on each row.",
    "Do not lift navigation items on hover. The sidebar item takes an 8% blue tint while inline links darken from #1F73B7 to #13456D.",
    "Do not turn every shade into a pill. Keep adjacent rows square and apply 12px rounding only to the outside of each group.",
    "Do not use one decorative button mockup for every state. Default, danger, disabled and size examples each answer a different usage question."
  ],
  scraped: zendeskScrapedData
};
