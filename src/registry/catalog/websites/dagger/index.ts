import type { CatalogBrandSpec } from "@/core/design-md";
import { daggerScrapedData } from "./scraped";

export const daggerSpec: CatalogBrandSpec = {
  id: "dagger",
  slug: "dagger.io",
  siteUrl: "https://dagger.io",
  name: "Dagger",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/dagger/cover.jpg",
  logoSvg:
    '<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="14" cy="14" r="11" stroke="currentColor" stroke-width="2.2"/><path d="M14 6.5L18.5 16H15.5V21.5H12.5V16H9.5L14 6.5Z" fill="currentColor"/></svg>',
  platformLabel: "Web · Programmable CI",
  category: "Infra",
  tags: ["infra", "light", "parchment", "manifesto", "marginalia"],
  shortTagsZh: ["桌面网站", "数据基建", "浅色主调", "羊皮纸手稿风"],
  shortTagsEn: ["Website", "Infra", "Light-First", "Parchment Manifesto"],
  goodForZh: ["CI/CD 引擎", "工程宣言官网", "开发者手稿排版", "代理指令展示"],
  goodForEn: ["CI/CD Engines", "Engineering Manifestos", "Tufte Marginalia", "Agent Prompt Docs"],
  notForZh: ["炫酷暗黑大屏", "多图电商目录", "重动画营销页"],
  notForEn: ["Flashy Dark Dashboards", "Photo-Heavy Retail", "Animation-Heavy Landers"],
  summaryZh:
    "温暖羊皮纸画布（#F8F4EF）与深靛墨色（#131226）构筑 Tufte 论文手稿级非对称双栏：左侧 44px General Sans 宣言配纯白等宽提示卡与琥珀橙（#EF7B1A）动作，右侧青绿竖线（#4DB3B3）边注引语与右上竖排方括号导航。",
  summaryEn:
    "Warm parchment (#F8F4EF) and deep indigo ink (#131226) shaped into an asymmetric Tufte-style engineering manifesto: 44px General Sans copy, white #FFFFFF monospace prompt blocks (#EF7B1A action), teal-ruled marginalia quotes, and right-stacked bracketed nav.",
  openFontAlt: "Plus Jakarta Sans + Inter + IBM Plex Mono",
  fonts: {
    display: "General Sans",
    body: "Inter",
    mono: "Source Code Pro",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "6px", "10px", "12px"],
  defaultRadius: "10px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "tufte-manifesto",
  ctaLabel: "[COPY PROMPT]",
  light: {
    canvas: "#F8F4EF",
    surface: "#FFFFFF",
    elevated: "#EFEAE2",
    border: "#E7E6EF",
    ink: "#131226",
    muted: "#5A586E",
    accent: "#EF7B1A",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#131226",
    surface: "#1B1A33",
    elevated: "#252445",
    border: "#34325C",
    ink: "#F8F4EF",
    muted: "#A8A6BD",
    accent: "#F59342",
    accentFg: "#131226"
  },
  rules: [
    "Anchor >= 88% of viewport space in warm manuscript parchment (#F8F4EF) with deep indigo ink (#131226) and crisp #FFFFFF monospace cards.",
    "Use an asymmetric Tufte-inspired two-column grid: readable left manifesto column (620px measure) paired with teal-ruled (#4DB3B3) right-margin customer quotes.",
    "Format navigation and inline developer commands in bracketed uppercase monospace ([ DOCS ], [COPY PROMPT]) with #EF7B1A amber accent for primary copy actions.",
    "Keep headlines restrained (44px H1 / 24px H2 in General Sans / Plus Jakarta Sans alt) so technical prose and real terminal traces lead."
  ],
  rulesZh: [
    "保持 88% 以上页面为温润羊皮纸底（#F8F4EF）与深靛墨字（#131226），仅在代码框与提示卡使用纯净 #FFFFFF 白底配 1px #E7E6EF 细框。",
    "采用 Tufte 学术手稿式非对称双栏：左侧 620px 黄金阅读宽承载宣言与终端流，右侧专设青绿 2px 竖线（#4DB3B3）边注引语栏。",
    "导航菜单与互动操作统一采用等宽方括号语法（[ PRICING ]、[COPY PROMPT]），核心操作以 #EF7B1A 琥珀橙点睛。",
    "克制主标题尺度（44px H1 / 24px H2），避免巨幅营销口号喧宾夺主，让真实命令行与工程论点成为主角。"
  ],
  antiAiRulesEn: [
    "NEVER replace the literary #F8F4EF parchment manifesto with a generic centered 3-card SaaS hero and giant gradient headline.",
    "NEVER collapse the right-hand teal marginalia pull-quotes into a noisy horizontal testimonial carousel.",
    "NEVER swap the iconic right-stacked bracketed monospace nav (`[ DOCS ]`) for a bulky multi-dropdown enterprise mega-menu.",
    "NEVER style the prompt/CLI boxes with dark-mode glowing borders; keep them flat #FFFFFF paper inserts on #F8F4EF."
  ],
  antiAiRulesZh: [
    "严禁用千篇一律的居中大字配三列图标卡替换极具辨识度的 #F8F4EF 羊皮纸论文手稿排版。",
    "严禁把右侧青绿竖线边注引语改成花哨的头像轮播墙。",
    "严禁把标志性的右上竖排方括号等宽导航替换成笨重的企业级多级下拉巨型菜单。",
    "严禁给代码提示卡套上发光暗黑边框，坚持温润白纸插页贴合羊皮纸底板。"
  ],
  scraped: daggerScrapedData
};
