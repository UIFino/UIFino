import type { CatalogBrandSpec } from "@/core/design-md";
import { itToolsScrapedData } from "./scraped";
export const itToolsSpec: CatalogBrandSpec = {
  "id": "it-tools",
  "slug": "it-tools.tech",
  "name": "IT Tools",
  "kind": "website",
  "defaultTheme": "light",
  "siteUrl": "https://it-tools.tech/",
  "coverImg": "/catalog/it-tools/cover.jpg",
  "logoUrl": "/catalog/it-tools/it-tools-mark.svg",
  "platformLabel": "Web · Tool directory and temperature converter",
  "category": "DevTools",
  "tags": [
    "Utility dashboard",
    "Tool directory",
    "Numeric forms",
    "Responsive navigation"
  ],
  "shortTagsZh": [
    "工具目录",
    "数值输入",
    "响应网格",
    "实用计算"
  ],
  "shortTagsEn": [
    "Tool directory",
    "Numeric form",
    "Responsive grid",
    "Utilities"
  ],
  "goodForZh": [
    "工具合集",
    "数值转换",
    "工作台"
  ],
  "goodForEn": [
    "Utility collections",
    "Unit converters",
    "Workspaces"
  ],
  "notForZh": [
    "产品营销",
    "实时监控",
    "交易下单"
  ],
  "notForEn": [
    "Marketing sites",
    "Live monitors",
    "Checkout"
  ],
  "summaryZh": "同一工具合集内，86 张入口卡用图标、收藏动作、名称和短描述分层；240px 桌面分类栏与四列网格，到 390px 手机改为折叠菜单和单列。温标转换采用连续八行的标签/数值/单位输入组。采集官方工具总览与客户端温标页的真实界面，仅输入模拟值；不是精度测评。来源与授权：https://uifino.com/catalog/it-tools/ATTRIBUTION.txt",
  "summaryEn": "A catalog of 86 genuine tool cards uses an icon, favorite action, title and short description in a consistent hierarchy. The 240px desktop rail and four-column catalog become a collapsed menu and one column at 390px. The temperature converter uses eight adjacent label/value/unit rows. An editorial study of the official catalog and local converter with synthetic input, not an accuracy test. Sources and license: https://uifino.com/catalog/it-tools/ATTRIBUTION.txt",
  "openFontAlt": "Inter + IBM Plex Mono",
  "fonts": {
    "display": "v-sans, system-ui (computed)",
    "body": "v-sans, system-ui (computed)",
    "mono": "Not observed on these pages",
    "tracking": "normal",
    "serif": false
  },
  "radiusScale": [
    "0px",
    "4px",
    "34px",
    "100px"
  ],
  "defaultRadius": "4px",
  "spacingScale": [
    12,
    16,
    24,
    26,
    40,
    50
  ],
  "archetype": "sidebar-utility-directory-and-converter",
  "ctaLabel": "Search",
  "light": {
    "canvas": "#F1F5F9",
    "surface": "#FFFFFF",
    "elevated": "#F7F7FA",
    "border": "#EFEFF5",
    "ink": "#333639",
    "muted": "#737373",
    "accent": "#18A058",
    "accentFg": "#08090A"
  },
  "dark": {
    "canvas": "#14191D",
    "surface": "#20252A",
    "elevated": "#282E33",
    "border": "#48505A",
    "ink": "#F4F7FA",
    "muted": "#B6BDC4",
    "accent": "#38BF79",
    "accentFg": "#08090A"
  },
  "rulesZh": [
    "桌面保留 240px 分类栏，正文两侧 26px；手机分类栏折叠，仍保留 26px 页边，不挤压数据表。",
    "总览在 1440px 下为四列 278px 卡片，列间 12px；390px 下原顺序单列 338px，卡内图标与收藏动作各占一角。",
    "温标页标题栏限宽 600px，原生 40px/400 标题手机折行。八个输入组保持 34px 高、12px 垂直间距。",
    "温标输入组连续排列标签、可编辑数值、单位，桌面数值框 452px，手机 190px；保留步进控件，避免变成只读统计卡。"
  ],
  "rules": [
    "Retain the 240px category rail and 26px content gutters on desktop. At phone width collapse the rail and keep the 26px gutters instead of shrinking the data form.",
    "At 1440px the directory has four 278px card columns, with 12px gutters; at 390px keep the order in one 338px column with the icon and favorite control in opposite corners.",
    "Cap the converter heading at 600px. Preserve the native 40px/400 title and wrap it on phones; keep the eight input rows 34px high with 12px vertical gaps.",
    "Arrange the unit label, editable numeric field and unit suffix in one row. The numeric control measures 452px on desktop and 190px on the phone; keep the stepper affordance."
  ],
  "antiAiRulesZh": [
    "不要把分类侧栏换成夸张英雄栏，也不要增加第三方广告。86 个真实工具共用简洁网格。",
    "不要将桌面四列缩为微小文字截图；手机是真实单列并可折叠菜单。",
    "不要伪造温标计算结果或声称精密测评。截图为原站模拟输入后实际显示，精度仍属原站行为。",
    "不要将两行省略的介绍替换成自造说明、不添独立光晕或每张卡的渐变；渐变只来自原站标识和支持入口。"
  ],
  "antiAiRulesEn": [
    "Do not replace the category rail with a giant hero or add third-party advertising. The 86 real tool entries share a practical grid.",
    "Do not resize the desktop four-column shot into tiny phone lettering. The source is one column with collapsible navigation at phone width.",
    "Do not invent conversion values or describe this as a precision benchmark. The screen records the source with synthetic input, including its own displayed rounding.",
    "Do not replace the intentionally shortened descriptions with generated copy or decorate every card with glow or gradients. The source reserves its gradient for identity and support."
  ]
,
 scraped: itToolsScrapedData
};
