import type { SeoChannelEntry, SeoSiteCopy } from "@/core/seo";

/**
 * Search-facing copy. Titles target the phrases people actually search for
 * (brand + "design system", "CSS shadow generator", ...) and stay distinct
 * from the on-page marketing banners. Channel order mirrors the site header.
 */
export const SEO_HOME_COPY: SeoSiteCopy = {
  titleZh: "UIFino — 给 AI 编程助手的设计规范、UI 组件与模板库",
  titleEn: "UIFino — Design Systems, UI Components & Templates for AI Coding Agents",
  descZh:
    "拆解 Stripe、Linear、Vercel 等标杆网站与 App 的配色、字体、圆角与间距，输出 AI 读得懂的 DESIGN.md，并提供可调参数的 React 组件、整站模板、代码视频与 MCP 接入。",
  descEn:
    "Reverse-engineered DESIGN.md specs of Stripe, Linear, Vercel and more, plus tunable React + Tailwind components, starter templates, code-driven videos and an MCP server for AI coding agents.",
  cardTitleEn: "Real design systems & UI for AI coding agents",
  aboutEn:
    "UIFino is a bilingual (English / Simplified Chinese) design-system registry for AI coding agents. It reverse-engineers real websites and apps into DESIGN.md specs (measured colors, typography, radius, spacing and anti-AI-slop guardrails) and ships UI style protocols, tunable React + Tailwind components, multi-page starter templates, code-driven launch videos and visual token studios. Everything is free to use and can be pulled by agents through a keyless MCP server or a shadcn-compatible registry."
};

export const SEO_CHANNELS: readonly SeoChannelEntry[] = [
  {
    id: "catalog",
    nameZh: "设计图鉴",
    nameEn: "Design Catalog",
    titleZh: "标杆网站与 App 设计规范拆解（DESIGN.md）",
    titleEn: "Design System Teardowns of Real Websites & Apps (DESIGN.md)",
    descZh:
      "真机提取 Stripe、Linear、Notion 等标杆产品的页面截图、区块结构、实测配色、字体阶梯与圆角间距，一键复制 CSS 变量或 DESIGN.md 交给 AI 照着写。",
    descEn:
      "Measured colors, type scales, radius, spacing and section anatomy from Stripe, Linear, Notion and other leading products, exported as CSS variables and DESIGN.md for AI agents.",
    detailTitle: {
      zh: "{name} 设计规范拆解：配色、字体与 DESIGN.md",
      en: "{name} Design System: Colors, Typography & DESIGN.md"
    },
    detailSchema: "TechArticle"
  },
  {
    id: "styles",
    nameZh: "风格",
    nameEn: "UI Styles",
    titleZh: "现代 UI 设计风格规范库",
    titleEn: "Modern UI Design Style Guides",
    descZh:
      "极简 SaaS、编辑衬线、毛玻璃、便当格等现代 UI 流派的设计规范，附代表作页面、组件标本墙、明暗双模与可导出的 DESIGN.md。",
    descEn:
      "Design rules for modern UI styles such as clean SaaS, editorial serif, frosted glass and bento grids, with signature pages, component specimens, light/dark modes and DESIGN.md export.",
    detailTitle: {
      zh: "{name} UI 设计风格规范与 DESIGN.md",
      en: "{name} UI Design Style Guide & DESIGN.md"
    },
    detailSchema: "CreativeWork"
  },
  {
    id: "components",
    nameZh: "组件库",
    nameEn: "Components",
    titleZh: "React + Tailwind 页面区块与 UI 组件库",
    titleEn: "React + Tailwind UI Components & Page Sections",
    descZh:
      "首屏、定价表、FAQ、导航栏、数据表格、入场动画等可调参数的 React + Tailwind 组件，实时换肤后复制源码或用 shadcn 一键安装。",
    descEn:
      "Hero, pricing, FAQ, navbar, data table, reveal animation and more: tunable React + Tailwind components you can re-skin live, copy, or install with the shadcn CLI.",
    detailTitle: {
      zh: "{name} — React + Tailwind 组件源码",
      en: "{name} — React + Tailwind Component"
    },
    groupTitle: {
      zh: "{name}组件 — React + Tailwind 示例与源码",
      en: "{name} Components for React + Tailwind"
    },
    detailSchema: "SoftwareSourceCode"
  },
  {
    id: "templates",
    nameZh: "模板",
    nameEn: "Templates",
    titleZh: "Next.js 整站模板与单页模板",
    titleEn: "Next.js Starter Kits & Page Templates",
    descZh:
      "多页面启动套件与单页成品模板，预置统一明暗主题变量、整洁路由与根目录 DESIGN.md 护栏，可下载 ZIP 或用 shadcn 拉取。",
    descEn:
      "Multi-page starter kits and single-page templates with semantic light/dark tokens, clean routes and a root DESIGN.md, downloadable as ZIP or via the shadcn CLI.",
    detailTitle: {
      zh: "{name} — Next.js 网站模板",
      en: "{name} — Next.js Website Template"
    },
    detailSchema: "SoftwareSourceCode"
  },
  {
    id: "videos",
    nameZh: "视频",
    nameEn: "Videos",
    titleZh: "产品视频参考库：剧本、分镜、动效，AI 可直接照抄",
    titleEn: "Product Video Reference Library: Films, Shots and Motions for AI to Copy",
    descZh:
      "每条都有渲染好的成片、逐拍节拍表、可调参数、复刻提示词和 HyperFrames 源码，交给你的 AI 照着做出好看的产品视频。",
    descEn:
      "Every entry ships a rendered video, a beat-by-beat sheet, parameters, a copy-ready prompt and HyperFrames source, so your AI can reproduce a good product video instead of inventing one.",
    detailTitle: {
      zh: "{name} — 产品视频参考",
      en: "{name} — Product Video Reference"
    },
    detailSchema: "SoftwareSourceCode"
  },
  {
    id: "tools",
    nameZh: "工具",
    nameEn: "Visual Studios",
    titleZh: "UI 视觉参数工具：背景、阴影、配色、排版与动效",
    titleEn: "UI Design Token Tools: Backgrounds, Shadows, Colors, Type & Motion",
    descZh:
      "五个在线工作室：CSS 背景纹理、多层阴影、OKLCH 配色对比、流体字号排版与弹簧动效，调好即可复制 CSS 或交给 AI。",
    descEn:
      "Five online studios for CSS backgrounds, layered shadows, OKLCH color contrast, fluid typography and spring motion; tune visually, then copy the CSS or hand it to AI.",
    detailTitle: { zh: "{name}", en: "{name}" },
    detailSchema: "WebApplication"
  },
  {
    id: "mcp",
    nameZh: "接入到AI",
    nameEn: "Connect AI",
    titleZh: "MCP 接入：让 Claude Code、Cursor、Codex 直接调用设计规范",
    titleEn: "MCP Server & shadcn Registry for Claude Code, Cursor and Codex",
    descZh:
      "免登录零密钥的在线 MCP 服务、兼容 shadcn 的组件注册表与防丑 Skill 护栏包，让 Claude Code、Cursor、Codex 直接拉取设计规范、组件与模板。",
    descEn:
      "A keyless Streamable HTTP MCP server, a shadcn-compatible registry and anti-AI-slop Skill packs that let Claude Code, Cursor and Codex pull design specs, components and templates.",
    detailTitle: { zh: "{name}", en: "{name}" },
    detailSchema: "WebPage"
  }
];
