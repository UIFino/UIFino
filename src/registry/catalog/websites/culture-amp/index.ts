import type { CatalogBrandSpec } from "@/core/design-md";
import { cultureAmpScrapedData } from "./scraped";

export const cultureAmpSpec: CatalogBrandSpec = {
  "id": "culture-amp",
  "slug": "cultureamp.design",
  "siteUrl": "https://cultureamp.design/?path=/docs/components-likertscale--docs",
  "name": "Culture Amp Kaizen",
  "kind": "website",
  "defaultTheme": "light",
  "coverImg": "/catalog/culture-amp/cover.jpg",
  "logoUrl": "/catalog/culture-amp/kaizen-badge.png",
  "platformLabel": "Web · HR design system",
  "category": "Enterprise",
  "tags": [
    "employee survey",
    "Likert scale",
    "self-reflection cycle",
    "responsive workflow"
  ],
  "shortTagsZh": [
    "调研量表",
    "人事流程",
    "阶梯色阶",
    "草稿状态"
  ],
  "shortTagsEn": [
    "Survey scale",
    "HR workflow",
    "Warm scale",
    "Draft state"
  ],
  "goodForZh": [
    "员工调研",
    "多步设置",
    "自评表单"
  ],
  "goodForEn": [
    "Employee surveys",
    "Multistep setup",
    "Review forms"
  ],
  "notForZh": [
    "人像图库",
    "员工档案",
    "营销官网"
  ],
  "notForEn": [
    "Portrait galleries",
    "Employee records",
    "Marketing sites"
  ],
  "summaryZh": "Culture Amp 的 Kaizen 设计系统：用黄橙到莓红的五档量表收集意见，用单字段表单命名员工自评周期。封面是官方桌面文档；两组双端整页取自其独立示例画布，不含员工数据。深色为 UIFino 适配。来源与署名：https://uifino.com/catalog/culture-amp/ATTRIBUTION.txt。",
  "summaryEn": "Culture Amp’s Kaizen system pairs a five-level warm survey scale with a single-field self-reflection workflow. The cover shows the official desktop docs; both responsive page pairs are standalone example canvases, not employee data. Dark palette adapted by UIFino. Sources and license: https://uifino.com/catalog/culture-amp/ATTRIBUTION.txt.",
  "openFontAlt": "Newsreader + Inter + JetBrains Mono",
  "fonts": {
    "display": "Tiempos Headline",
    "body": "Inter",
    "mono": "monospace",
    "tracking": "normal",
    "serif": true
  },
  "radiusScale": [
    "0px",
    "7px"
  ],
  "defaultRadius": "7px",
  "spacingScale": [
    0,
    16,
    24,
    32,
    64
  ],
  "archetype": "human-resources-survey-workflow",
  "ctaLabel": "Next",
  "light": {
    "canvas": "#FFFFFF",
    "surface": "#F9F9F9",
    "elevated": "#FFFFFF",
    "border": "#878792",
    "ink": "#2F2438",
    "muted": "#6C6573",
    "accent": "#0168B3",
    "accentFg": "#FFFFFF"
  },
  "dark": {
    "canvas": "#201A25",
    "surface": "#2C2531",
    "elevated": "#39303F",
    "border": "#685D6E",
    "ink": "#FBF7FC",
    "muted": "#C3B8C8",
    "accent": "#8ECDFF",
    "accentFg": "#172535"
  },
  "rulesZh": [
    "把未评分与最低档分开：未评分五格留空，选定档同时用暖色填充和单个勾号表示。",
    "在 390px 手机上保留五格同排，把首格点击区域从约 41 × 39px 增到 48 × 52px。",
    "自评周期名和步骤居中；桌面在侧边放保存关闭，手机将该动作另起一行。",
    "只用一个字段命名周期，并在输入框下面解释这个名字将显示给谁。",
    "桌面展开 Settings 到 Schedule 五个步骤，手机收成 Step 1 of 5，但仍保留 Back 和 Next。"
  ],
  "rules": [
    "Distinguish unanswered from the lowest rating. Keep all five cells empty until an answer; use cumulative warm fills and one check to mark a selection.",
    "Keep five cells on a single row at 390px. The first hit area grows from about 41 × 39px to 48 × 52px.",
    "Center the cycle and step titles. Save and close sits beside them on desktop but gets its own row on mobile.",
    "Ask for one cycle name and keep the hint about its audience below the input.",
    "Expand all five named steps on desktop; on mobile show Step 1 of 5 while retaining Back and Next."
  ],
  "antiAiRulesZh": [
    "不要用五颗星代替从不同意到同意的五档有序量表。",
    "不要只靠颜色判断选中项；保留勾号、文字与未评分状态。",
    "不要在窄屏硬塞五个步骤名，挤走返回与下一步操作。",
    "不要把自评空表单描述成真实员工记录、调研结果或企业营销首页。"
  ],
  "antiAiRulesEn": [
    "Do not replace the ordered disagreement-to-agreement response with a star rating.",
    "Do not rely on color alone: keep the check, text labels and unrated state.",
    "Do not force five step names onto the phone at the expense of Back and Next.",
    "Do not portray this empty self-reflection example as employee records, survey results or the company marketing site."
  ],
  scraped: cultureAmpScrapedData
};
