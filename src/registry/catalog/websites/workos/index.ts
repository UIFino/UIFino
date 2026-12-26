import type { CatalogBrandSpec } from "@/core/design-md";
import { workosScrapedData } from "./scraped";

export const workosSpec: CatalogBrandSpec = {
  id: "workos",
  slug: "workos.com",
  siteUrl: "https://workos.com",
  name: "WorkOS",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/workos/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 126 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M36.518 3.613h3.479l2.505 10.321c.464 1.948.556 3.108.556 3.108h.047s.162-1.136.626-3.108l2.388-10.32h3.943l2.527 10.32c.487 2.018.604 3.108.604 3.108h.07s.046-1.09.509-3.108l2.412-10.32h3.479l-4.406 16.93h-3.873l-2.666-10.252c-.557-2.226-.604-3.223-.604-3.223h-.047s-.047.997-.556 3.223l-2.505 10.251h-3.988l-4.5-16.93ZM59.082 14.393c0-3.874 2.505-6.378 6.286-6.378 3.757 0 6.261 2.504 6.261 6.377 0 3.896-2.505 6.425-6.261 6.425-3.78-.001-6.286-2.529-6.286-6.425Zm9.3 0c0-2.505-1.206-3.92-3.014-3.92-1.948 0-3.039 1.577-3.039 3.92 0 2.551 1.206 3.965 3.039 3.965 1.948 0 3.014-1.578 3.014-3.966ZM73.182 8.204h3.084v2.274h.07c.534-1.183 1.808-2.366 3.988-2.366.37 0 .603.047.765.092v3.084h-.092s-.278-.092-1.044-.092c-2.388 0-3.687 1.414-3.687 4.058v5.287h-3.084V8.204ZM82.527 3.613h3.084V9.04c0 3.2-.047 3.78-.047 3.78h.047l4.592-4.615h3.849l-5.378 5.334 6.239 7.004H91.27l-4.5-5.103-1.16 1.136v3.965h-3.084V3.613ZM94.957 12.14c0-5.218 3.248-8.696 8.118-8.696s8.117 3.478 8.117 8.696-3.247 8.696-8.117 8.696c-4.87 0-8.118-3.478-8.118-8.696Zm12.871 0c0-3.548-1.901-5.938-4.755-5.938s-4.753 2.39-4.753 5.938c0 3.548 1.9 5.938 4.753 5.938 2.852 0 4.755-2.39 4.755-5.938ZM112.372 14.908h3.526c0 1.995 1.369 3.108 3.456 3.108 1.762 0 2.969-.882 2.969-2.134 0-1.414-.927-1.786-3.874-2.365-2.69-.534-5.543-1.439-5.543-4.964 0-2.945 2.505-5.171 6.331-5.171 3.988 0 6.448 2.087 6.448 5.24h-3.526c0-1.53-1.182-2.482-2.922-2.482-1.762 0-2.852.858-2.852 2.11 0 1.322.765 1.831 3.131 2.318 3.501.743 6.377 1.136 6.377 5.032 0 3.087-2.69 5.174-6.656 5.174-4.035 0-6.865-2.342-6.865-5.866Z" fill="currentColor"/><path d="M0 12c0 .526.138 1.052.406 1.505l4.856 8.409c.498.858 1.255 1.56 2.196 1.874a3.94 3.94 0 0 0 4.69-1.763l1.172-2.031L8.695 12l4.883-8.465 1.173-2.03A4.78 4.78 0 0 1 16.126 0H8.594C7.274 0 6.055.702 5.4 1.846l-4.994 8.65A2.968 2.968 0 0 0 0 12Z" fill="#6363F1"/><path d="M27.692 12c0-.526-.138-1.053-.406-1.505l-4.92-8.52a3.962 3.962 0 0 0-4.69-1.763c-.94.314-1.698 1.015-2.196 1.874l-1.108 1.91L18.997 12l-4.883 8.464-1.173 2.031c-.35.6-.821 1.108-1.375 1.505h7.532c1.32 0 2.539-.702 3.194-1.846l4.994-8.65c.268-.452.406-.978.406-1.504Z" fill="#6363F1"/></svg>',
  platformLabel: "Web · DevTools",
  category: "DevTools",
  tags: ["light", "enterprise", "devtools", "auth", "blueprint", "indigo"],
  shortTagsZh: ["桌面网站", "开发工具", "浅色主调", "蓝图开关"],
  shortTagsEn: ["Website", "DevTools", "Light-First", "Toggle Blueprint"],
  goodForZh: ["开发者官网", "企业认证页", "滑块算价台", "接口文档站"],
  goodForEn: ["Developer Platforms", "Enterprise SaaS", "Usage Calculators", "API Docs Portals"],
  notForZh: ["潮流服饰站", "短视频社区", "游戏宣传页"],
  notForEn: ["Streetwear Fashion", "Short-Video Feeds", "Gaming Promo Sites"],
  summaryZh:
    "纯净白与淡冷灰（#F9F9FB）交替铺底，80px 极紧字距 Untitled Sans 标题配工程蓝图竖纹开关卡，中段插入 #030527 深海蓝代码舞台建立技术纵深。",
  summaryEn:
    "Crisp white and #F9F9FB surfaces, tight -0.07em 80px Untitled Sans headlines, blueprint-striped enterprise feature toggles, and a contrasting #030527 dark SDK stage.",
  openFontAlt: "Inter + IBM Plex Mono",
  fonts: {
    display: "Untitled Sans",
    body: "Untitled Sans",
    mono: "IBM Plex Mono",
    tracking: "-0.05em",
    serif: false
  },
  radiusScale: ["6px", "12px", "16px", "100px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "enterprise-blueprint-saas",
  ctaLabel: "Get started",
  light: {
    canvas: "#FFFFFF",
    surface: "#F9F9FB",
    elevated: "#F1F2F6",
    border: "#E5E7EB",
    ink: "#29363D",
    muted: "#656B8A",
    accent: "#6363F1",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#030527",
    surface: "#0D1030",
    elevated: "#181B39",
    border: "#2B335A",
    ink: "#FFFFFF",
    muted: "#878CA6",
    accent: "#6363F1",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Alternate #FFFFFF and #F9F9FB light bands across ~80% of the page, reserving one high-contrast #030527 deep-navy band exclusively for multi-language API code showcases.",
    "Set H1 hero titles at 80px (500 weight, 1.05 line-height, -0.07em tight tracking) and H2 section titles at 52px (-0.05em tracking) in deep slate #29363D.",
    "Shape all primary actions as 100px full-pill buttons in #6363F1 indigo with multi-layered soft indigo drop shadows rather than harsh black shadows.",
    "Visualize complex enterprise capabilities (SSO, SCIM, RBAC, Radar) as clean tactile toggle switches, orthogonal node tracks, and interactive pricing sliders with #29A383 mint status badges."
  ],
  rulesZh: [
    "全页约 80% 区域采用 #FFFFFF 纯白与 #F9F9FB 淡冷灰交替留白，仅在多语言 API 代码展示区切入一整段 #030527 深海蓝暗色舞台制造反差。",
    "H1 主标题采用 80px 字号、500 中粗字重、1.05 紧凑行高与 -0.07em 强收紧字距，主文字统一使用 #29363D 深岩灰替代死黑。",
    "主行动按钮统一采用 100px 全圆角胶囊造型与 #6363F1 电光靛紫实心填充，搭配低透明度紫蓝色多层柔光投影。",
    "把抽象的企业合规与目录同步能力具象为可拨动开关卡、正交圆角连线与滑块阶梯算价器，并用 #29A383 薄荷绿胶囊点亮已启用状态与量级折扣。"
  ],
  antiAiRulesEn: [
    "NEVER splash dark purple-black radial spotlights across the hero background; keep the hero crisp white with subtle vertical blueprint lines.",
    "NEVER use generic 3-column static $29/$99/$299 SaaS cards when pricing usage-based APIs; present interactive volume sliders with transparent tier breakdowns.",
    "NEVER set body paragraphs in pure #000000 or low-contrast #9CA3AF; pair #29363D slate headings with #656B8A blue-slate body copy at 19px / 1.6 line-height.",
    "NEVER decorate enterprise auth features with abstract 3D glass blobs; show concrete IdP configuration windows, toggle pills, and real SDK snippets."
  ],
  antiAiRulesZh: [
    "严禁在首屏铺满俗套的暗黑紫色径向发光背景，首屏保持纯净白底搭配工程蓝图细竖线。",
    "严禁把按量计费的开发工具简化成千篇一律的三列固定月费卡片，采用模块化交互滑块与透明阶梯单价表。",
    "严禁正文使用刺眼纯黑 #000000 或发虚浅灰，标题固定 #29363D 深岩灰、正文采用 19px #656B8A 蓝灰。",
    "严禁用无意义的 3D 渐变玻璃球充当配图，直接展示拨动开关矩阵、身份源配置界面与真实多语言代码。"
  ],
  scraped: workosScrapedData
};
