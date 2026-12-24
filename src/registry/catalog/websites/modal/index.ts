import type { CatalogBrandSpec } from "@/core/design-md";
import { modalScrapedData } from "./scraped";

export const modalSpec: CatalogBrandSpec = {
  id: "modal",
  slug: "modal.com",
  siteUrl: "https://modal.com/llm-almanac/spec-dec-roofline",
  name: "Modal · LLM Engineer’s Almanac",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/modal/cover.jpg",
  logoUrl: "/catalog/modal/modal-mark.svg",
  platformLabel: "Web · Interactive engineering almanac",
  category: "AI & LLM",
  tags: [
    "editorial calculator",
    "floating-point formats",
    "interactive roofline",
    "scientific controls"
  ],
  shortTagsZh: ["技术年鉴", "阶梯曲线", "位型编辑", "数值推导"],
  shortTagsEn: ["Almanac", "Stepped plot", "Bit editor", "Evaluation"],
  goodForZh: ["教学工具", "性能估算", "科学计算"],
  goodForEn: ["Teaching tools", "Performance estimates", "Scientific calculators"],
  notForZh: ["模型部署", "营销主页", "交易行情"],
  notForEn: ["Model deployment", "Marketing sites", "Trading feeds"],
  summaryZh:
    "像翻一本能动手算的年鉴：改一位就能看浮点数，调草稿成本就能看估算曲线。本例第三组是用原站控件添加的 12% 成本对照，不是实测跑分。采的是两款公开工具，不是 Modal 营销首页；浅色实测，深色为图鉴适配。来源与说明：https://uifino.com/catalog/modal/ATTRIBUTION.txt",
  summaryEn:
    "An almanac you can calculate in: toggle a bit to read a float, or vary drafting cost to compare estimated curves. The third scenario is a local 12% cost comparison, not a benchmark. Two public tools, not the Modal marketing homepage. Light measured; dark adapted. Sources: https://uifino.com/catalog/modal/ATTRIBUTION.txt",
  openFontAlt: "Newsreader + IBM Plex Mono",
  fonts: {
    display: "guyot-text",
    body: "guyot-text",
    mono: "Fira Mono",
    tracking: "normal",
    serif: true
  },
  radiusScale: ["0px", "3px", "6px", "8px"],
  defaultRadius: "3px",
  spacingScale: [4, 8, 12, 16, 24, 32],
  archetype: "editorial-engineering-calculator",
  ctaLabel: "By draft length",
  light: {
    canvas: "#FCFCFC",
    surface: "#FFFFFF",
    elevated: "#F4F4F4",
    border: "#C3CCC2",
    ink: "#3E5B3C",
    muted: "#5A7159",
    accent: "#3E5B3C",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#142016",
    surface: "#1A2A1F",
    elevated: "#233729",
    border: "#475C48",
    ink: "#EAF0E6",
    muted: "#B2C3AE",
    accent: "#B7CDA9",
    accentFg: "#18281B"
  },
  rulesZh: [
    "先给年鉴刊头，再给工具。桌面工具宽 936px；390px 手机上，两侧各留 32px，实际可用宽度为 326px。",
    "同一张阶梯图高 378px；将草稿长度与加速比标在轴上，并为每个方案保留同色的键与曲线。",
    "八位模式只把置位键反白；桌面按键宽 40px，手机收至 20px，不拉伸数字。",
    "六组数值表示从桌面三列改为手机单列；把局部增减控件留在所属字段旁。"
  ],
  rules: [
    "Set the almanac masthead above the tool. A 936px desktop measure becomes 326px at a 390px viewport with 32px side margins.",
    "Retain the 378px plot and label both draft length and speedup. Match each scenario key to its own line.",
    "Reverse only the set bits. Keys narrow from 40px on desktop to 20px on phones without scaling the glyphs.",
    "Change six representations from three columns to one on phones. Keep increment and decrement controls with their own input."
  ],
  antiAiRulesZh: [
    "不要把估算曲线画成经过跑分的硬件结论。",
    "不要用霓虹终端、渐变背景或无关的 GPU 照片盖住原工具的纸面感。",
    "不要把固定的 1、4、3 分组改成八个装饰数字；它们分别对应符号、指数和有效位。",
    "不要为手机硬塞八项格式标签；保持选择器内部滚动，不让整页横向溢出。"
  ],
  antiAiRulesEn: [
    "Do not describe estimated curves as hardware benchmark results.",
    "Do not replace the paper-like tool with a neon console, decorative gradient or hardware photo.",
    "Do not turn the 1/4/3 divisions into eight decorative digits: they encode sign, exponent and significand.",
    "Do not cram all eight format labels into a phone viewport; let only the selector scroll."
  ],
  scraped: modalScrapedData
};
