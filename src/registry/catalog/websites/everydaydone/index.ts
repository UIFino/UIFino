import type { CatalogBrandSpec } from "@/core/design-md";
import { everydayDoneScrapedData } from "./scraped";

export const everydayDoneSpec: CatalogBrandSpec = {
  "id": "everydaydone",
  "slug": "everydaydone.app",
  "name": "EverydayDone",
  "kind": "website",
  "siteUrl": "https://everydaydone.app/",
  "defaultTheme": "light",
  "coverImg": "/catalog/everydaydone/cover.jpg",
  "logoUrl": "/catalog/everydaydone/logo.svg",
  "platformLabel": "Web · Open-source everyday calculators",
  "category": "Consumer & Travel",
  "tags": [
    "Household utility directory",
    "Recipe proportions",
    "Unit-price comparison",
    "Native responsive forms"
  ],
  "shortTagsZh": [
    "家用工具",
    "配方换算",
    "单价对比",
    "真实表单"
  ],
  "shortTagsEn": [
    "Everyday tools",
    "Recipe scaler",
    "Unit pricing",
    "Responsive forms"
  ],
  "goodForZh": [
    "工具目录",
    "生活计算",
    "表单对比"
  ],
  "goodForEn": [
    "Tool directories",
    "Household calculators",
    "Comparison forms"
  ],
  "notForZh": [
    "真实下单",
    "医疗建议",
    "私人资料"
  ],
  "notForEn": [
    "Real purchases",
    "Medical advice",
    "Private records"
  ],
  "summaryZh": "EverydayDone 官方开源家用工具站：封面是真实首页27项工具目录，正文实拍两个独立公开计算页（配方按份数缩放、包装单价对比）。取源代码内置合成示例4→6份及无品牌Regular/Family pack，不代表用户数据、真实售价或建议。桌面说明侧栏+输入及淡蓝结果，手机真实纵向重排。官网完整代码 MIT，原站头部 Phosphor 图标 MIT，Geist/Geist Mono OFL；UIFino深色配方为适配建议非原站深色实拍。来源：https://uifino.com/catalog/everydaydone/ATTRIBUTION.txt",
  "summaryEn": "EverydayDone is an open-source household utility site. The cover is its genuine 27-tool home directory; two independent public tool pages show recipe scaling and pack unit-price comparison. The built-in 4→6 servings and unbranded Regular/Family pack examples are source-authored synthetic values, not user data, live prices or advice. A desktop context rail, editor and pale-blue result stack naturally on phones. The complete website source is MIT, its original header Phosphor glyph is MIT, and Geist/Geist Mono are OFL. The UIFino dark palette is an adaptation, not a dark source screenshot. Source: https://uifino.com/catalog/everydaydone/ATTRIBUTION.txt",
  "openFontAlt": "Geist + Geist Mono",
  "fonts": {
    "display": "Geist",
    "body": "Geist, Arial, sans-serif",
    "mono": "Geist Mono",
    "tracking": "-3.52512px at 51.84px tool title",
    "serif": false
  },
  "radiusScale": [
    "0px",
    "7px",
    "8px",
    "14px"
  ],
  "defaultRadius": "7px",
  "spacingScale": [
    9,
    12,
    16,
    18,
    20,
    24,
    26,
    48
  ],
  "archetype": "public-utility-directory-to-local-calculator",
  "ctaLabel": "Search",
  "light": {
    "canvas": "#FBFCFE",
    "surface": "#FFFFFF",
    "elevated": "#E9EDFF",
    "border": "#D7DFEA",
    "ink": "#0D1B3A",
    "muted": "#53617A",
    "accent": "#2863DF",
    "accentFg": "#FFFFFF"
  },
  "dark": {
    "canvas": "#171717",
    "surface": "#24262B",
    "elevated": "#28334F",
    "border": "#414B62",
    "ink": "#F8F7F3",
    "muted": "#C2CBDC",
    "accent": "#86D29C",
    "accentFg": "#171717"
  },
  "rulesZh": [
    "首页1440px下左右43.19px边距，三列真实工具卡每张324.53×116 CSS px、7px圆角、18px间距，按四个真实类别分区。",
    "工具页保留76px炭黑导航、左390px说明栏及右1050px工作区；934.81px工具框直角、1px细边，而非全站统一大圆角。",
    "桌面配方编辑区583px、结果349.81px，内边48px；390px手机工具窗346px、两区各344px，各自26×20px内边，字段实际能读。",
    "标题桌面Geist 51.84px/49.7664px、670字重、字距-3.52512px；手机38px/36.48px。说明14px/23.1px；10px Geist Mono栏目标签。",
    "淡蓝#E9EDFF结果区、#2855E7结果强调与暖灰背景；添加按钮44px高、8px圆角。按钮移动端实际304px全宽。"
  ],
  "rules": [
    "At the 1440px home viewport preserve 43.19px side margins, three actual 324.53×116px tool cards, 7px corners and 18px gaps inside four directory categories.",
    "Keep the 76px charcoal header, 390px context rail and 1050px main at desktop. The 934.81px tool box has square corners and a 1px line, not generic large-radius cards.",
    "Desktop recipe editor/result widths are 583/349.81px with 48px padding; phone box is 346px with 344px internal columns stacked and 26×20px padding. The original defaults remain readable.",
    "Desktop Geist title 51.84px/49.7664px, weight 670, tracking -3.52512px; mobile 38px/36.48px. Description uses 14px/23.1px and 10px Geist Mono section labels.",
    "Retain pale-blue #E9EDFF results, blue #2855E7 emphasis and warm-gray canvas. Add button is 44px high with 8px radius and actually spans 304px on the phone."
  ],
  "antiAiRulesZh": [
    "不将内置份数4→6或8.50/750g和12.90/1.2kg示例当作真实消费、医疗营养或用户数据；无账号、上传、交易、下单。",
    "不把原站主页目录封面错当第三个双端正文资产；正文只是两个独立工具页。",
    "不要把手机左说明与输入、结果强制保持桌面三列；390px实测原生顺序是说明、白编辑、淡蓝结果。",
    "不要把直角细框、细下划线和朴素目录替换成大面积渐变玻璃、AI生成插画或厚重卡阴影。",
    "不将UIFino深色颜色建议当原站暗色实拍；原站头部品牌符号采用真实绿色计算样式，不重绘标志。"
  ],
  "antiAiRulesEn": [
    "Do not treat 4→6 servings or $8.50/750g and $12.90/1.2kg source defaults as real purchase, nutrition/health advice, or user data. No account, upload, transaction or order.",
    "Do not imply the cover-directory screenshot is a third dual-device detail page; only two real tool pages were captured in both devices.",
    "Do not force the desktop three-zone layout into the 390px phone: native stacking is context, white editor, pale-blue result.",
    "Do not replace square thin outlines, underlined fields and the simple directory with glass gradients, generated illustration or heavy card shadows.",
    "Do not call the UIFino dark adaptation an original dark screenshot; use the actual source green header glyph without redrawing the path."
  ],
  scraped: everydayDoneScrapedData
};
