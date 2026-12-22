import type { CatalogBrandSpec } from "@/core/design-md";
import { scalarScrapedData } from "./scraped";

export const scalarSpec: CatalogBrandSpec = {
  id: "scalar",
  slug: "scalar.com",
  siteUrl: "https://client.scalar.com/",
  name: "Scalar",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/scalar/cover.jpg",
  logoSvg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 145 145\"><style>.uifino-scalar-mark-dark{display:none}html[data-theme=\"dark\"] .uifino-scalar-mark-dark{display:inline}html[data-theme=\"dark\"] .uifino-scalar-mark-light{display:none}</style><g transform=\"translate(49.3 49.3) scale(0.32)\" class=\"uifino-scalar-mark-light\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 48 48\" fill=\"#1b1b1b\">\n  <path\n    d=\"M28.09 0c.49 0 .97.4.97.97v10.85l7.61-7.69c.4-.4 1.05-.4 1.38 0l5.83 5.83c.32.32.4.97 0 1.3v.08l-7.69 7.61h10.85c.57 0 .97.4.97.97v8.18c0 .57-.4.97-.97.97H36.19l7.69 7.61c.32.4.4 1.05 0 1.38l-5.83 5.83c-.32.32-.97.4-1.3 0h-.08l-7.61-7.69v10.85c0 .57-.4.97-.97.97h-8.18c-.57 0-.97-.4-.97-.97v-5.67c0-1.78.73-3.48 1.94-4.78L31.4 26.08c1.13-1.13 1.13-2.99 0-4.13L20.96 11.51a6.763 6.763 0 01-2.02-4.78V.97c0-.57.4-.97.97-.97h8.18zM11.17 4.21h.08l17.73 17.73c1.13 1.13 1.13 2.99 0 4.13L11.25 43.88c-.32.4-.97.4-1.38 0l-5.75-5.67c-.32-.4-.4-.97 0-1.38l7.69-7.77H.97c-.57 0-.97-.4-.97-.97v-8.18c0-.57.4-.97.97-.97h10.85l-7.69-7.61c-.32-.4-.32-.97 0-1.38L9.88 4.2c.32-.4.97-.4 1.3 0z\" />\n</svg></g><g transform=\"translate(49.3 49.3) scale(0.32)\" class=\"uifino-scalar-mark-dark\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 48 48\" fill=\"#fff\">\n  <path\n    d=\"M28.09 0c.49 0 .97.4.97.97v10.85l7.61-7.69c.4-.4 1.05-.4 1.38 0l5.83 5.83c.32.32.4.97 0 1.3v.08l-7.69 7.61h10.85c.57 0 .97.4.97.97v8.18c0 .57-.4.97-.97.97H36.19l7.69 7.61c.32.4.4 1.05 0 1.38l-5.83 5.83c-.32.32-.97.4-1.3 0h-.08l-7.61-7.69v10.85c0 .57-.4.97-.97.97h-8.18c-.57 0-.97-.4-.97-.97v-5.67c0-1.78.73-3.48 1.94-4.78L31.4 26.08c1.13-1.13 1.13-2.99 0-4.13L20.96 11.51a6.763 6.763 0 01-2.02-4.78V.97c0-.57.4-.97.97-.97h8.18zM11.17 4.21h.08l17.73 17.73c1.13 1.13 1.13 2.99 0 4.13L11.25 43.88c-.32.4-.97.4-1.38 0l-5.75-5.67c-.32-.4-.4-.97 0-1.38l7.69-7.77H.97c-.57 0-.97-.4-.97-.97v-8.18c0-.57.4-.97.97-.97h10.85l-7.69-7.61c-.32-.4-.32-.97 0-1.38L9.88 4.2c.32-.4.97-.4 1.3 0z\" />\n</svg></g></svg>",
  platformLabel: "Web · Open-source API client",
  category: "DevTools",
  tags: [
    "Request builder",
    "Local workspace",
    "Response pane",
    "Tooling"
  ],
  shortTagsZh: [
    "接口工作台",
    "本地收藏",
    "响应面板"
  ],
  shortTagsEn: [
    "Request editor",
    "Local workspace",
    "Response pane"
  ],
  goodForZh: [
    "开发工作台",
    "键值表格",
    "编辑界面"
  ],
  goodForEn: [
    "Developer tools",
    "Key-value tables",
    "Editors"
  ],
  notForZh: [
    "电商陈列",
    "媒体长文",
    "推广页面"
  ],
  notForEn: [
    "Storefronts",
    "Editorial features",
    "Marketing pages"
  ],
  summaryZh: "开源网页客户端的三个本地页面：空请求编辑、集合总览、工作区起步。桌面并列请求与响应，手机纵向堆叠。未发请求，浅色实拍。 归因：/catalog/scalar/ATTRIBUTION.txt。",
  summaryEn: "Three local views of the open-source web client: blank request editor, collection overview and workspace start. Desktop splits request and response; mobile stacks them. Light captured; no request was sent. Attribution: /catalog/scalar/ATTRIBUTION.txt.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "system-ui (Noto Sans)",
    body: "system-ui (Noto Sans)",
    mono: "ui-monospace",
    tracking: "normal",
    serif: false
  },
  radiusScale: [
    "0px",
    "3px"
  ],
  defaultRadius: "3px",
  spacingScale: [
    4,
    6,
    8,
    10,
    12,
    16,
    24,
    32
  ],
  archetype: "request-response-workspace",
  ctaLabel: "Send",
  light: {
    canvas: "#FFFFFF",
    surface: "#F6F6F6",
    elevated: "#E7E7E7",
    border: "#DFDFDF",
    ink: "#1B1B1B",
    muted: "#707070",
    accent: "#000000",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#171717",
    surface: "#222222",
    elevated: "#343434",
    border: "#4D4D4D",
    ink: "#F7F7F7",
    muted: "#B3B3B3",
    accent: "#E8E8E8",
    accentFg: "#151515"
  },
  rulesZh: [
    "48px 顶栏只管工作区、保存与账户；别吞掉下面的请求行。",
    "桌面左侧集合栏 288px，剩余宽度平分请求和响应；390px 下工具竖向。",
    "发送和复制的 3px 圆角与细分隔线交给结构，不靠多层阴影。",
    "面板标题约 14px，集合标题桌面 21px；用字级而非夸张色块区分。"
  ],
  rules: [
    "Keep the 48px workspace header separate from the request controls.",
    "At 1440px the collection rail is 288px and request/response split the remainder; stack the UI at 390px.",
    "Use 3px corners for Send and Copy and fine separators instead of stacked shadows.",
    "Use the observed 14px panel heading and 21px desktop collection title for a restrained hierarchy."
  ],
  antiAiRulesZh: [
    "不要写入示例网址、身份信息或伪造响应；默认是空白请求。",
    "不要将窄屏原生可滚的集合标签重画成多行，也不要移植三栏。",
    "不要把空响应中的字符插图换成彩色机器人。",
    "不要用渐变填满分隔密集的参数区域；保留原生浅灰细线。"
  ],
  antiAiRulesEn: [
    "Do not inject a sample URL, credential, or fabricated response into the intentionally blank request.",
    "Do not turn the native mobile tab rail into rows or copy desktop columns into mobile.",
    "Do not replace the empty response ASCII artwork with a colorful robot image.",
    "Do not add gradients to parameter groups; keep the native fine neutral rules."
  ],
  scraped: scalarScrapedData
};
