import type { CatalogBrandSpec } from "@/core/design-md";
import { ouraAppScreens } from "./screens";

export const ouraAppSpec: CatalogBrandSpec = {
  id: "oura-app",
  slug: "oura.ios",
  name: "Oura",
  kind: "app",
  defaultTheme: "dark",
  logoUrl: "/catalog/apps/oura-app/icon.png",
  platformLabel: "iOS · Health & Fitness",
  category: "Health",
  tags: ["mobile", "ios", "dark", "health", "wellness", "serif", "calm"],
  shortTagsZh: ["移动应用", "健康管理", "深色主调", "衬线标题"],
  shortTagsEn: ["iOS App", "Health", "Dark-First", "Serif Headlines"],
  goodForZh: ["健康数据", "睡眠追踪", "身体指标", "冥想应用"],
  goodForEn: ["Health Metrics", "Sleep Tracking", "Body Insights", "Wellness Apps"],
  notForZh: ["电商促销", "社交信息流", "工具后台"],
  notForEn: ["Promo Storefronts", "Social Feeds", "Admin Consoles"],
  summaryZh:
    "炭黑画布（#1E1E1E）上叠暖白字（#F5EEE6）和钢蓝点缀（#4E6686）：衬线大标题约 28pt，半透明圆角卡片（约 24pt 圆角），底部悬浮的胶囊标签栏和圆形加号按钮。",
  summaryEn:
    "A charcoal canvas (#1E1E1E) with warm-white text (#F5EEE6) and steel-blue accents (#4E6686): ~28pt serif headlines, translucent cards at ~24pt radius, and a floating pill tab bar with a round plus button.",
  openFontAlt: "Newsreader + Inter + JetBrains Mono",
  fonts: {
    display: "Serif Display",
    body: "SF Pro Text",
    mono: "SF Mono",
    tracking: "0",
    serif: true
  },
  radiusScale: ["12px", "24px", "32px", "9999px"],
  defaultRadius: "24px",
  spacingScale: [4, 8, 12, 16, 20, 24, 32, 48],
  archetype: "mobile-health-dashboard",
  ctaLabel: "Dive in with Advisor",
  light: {
    canvas: "#F5EEE6",
    surface: "#EBE4DB",
    elevated: "#E0D9D0",
    border: "#D5CFC8",
    ink: "#1E1E1E",
    muted: "#7B7575",
    accent: "#4E6686",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#1E1E1E",
    surface: "#20222A",
    elevated: "#282D35",
    border: "#303131",
    ink: "#F5EEE6",
    muted: "#7B7575",
    accent: "#4E6686",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Group metrics in translucent #20222A cards at about 24pt radius with 16pt inner padding, laid out two across with an 8pt gap, and let a soft color wash show behind them.",
    "Set insight headlines in a serif at ~28pt with a 36pt line height, introduced by an all-caps blue label such as THRIVING at ~12pt with wide tracking.",
    "Show score numbers like 88 and 84 at ~40pt regular sans in #F5EEE6, with the state word (Optimal, Good) at ~17pt in a status color above or beside it.",
    "Float a pill tab bar about 60pt tall with a separate 48pt circular plus button at the bottom, and place circular 48pt translucent buttons in the top corners of the header."
  ],
  rulesZh: [
    "指标放在半透明的 #20222A 卡片里，圆角约 24pt、内边距 16pt，一行两张、间隔 8pt，卡片后面透出一层柔和的色晕。",
    "洞察标题用衬线体约 28pt、行高 36pt，上面配一行约 12pt、字距很宽的蓝色全大写标签，比如 THRIVING。",
    "分数 88、84 用约 40pt 常规无衬线体、颜色 #F5EEE6，状态词（Optimal、Good）约 17pt，用状态色放在数字上方或旁边。",
    "底部悬浮一条约 60pt 高的胶囊标签栏，旁边单独放一个 48pt 的圆形加号按钮；顶部两角放 48pt 的半透明圆形按钮。"
  ],
  antiAiRulesEn: [
    "NEVER set insight headlines in a sans-serif; the serif headline is what separates Oura from a generic dashboard.",
    "NEVER use solid saturated card fills; cards stay translucent over the dark canvas.",
    "NEVER use sharp rectangles for cards or tab bars; corners stay at ~24pt and the tab bar is a full pill.",
    "NEVER pile on more than a status color and a steel-blue accent; the dark canvas carries the mood."
  ],
  antiAiRulesZh: [
    "严禁洞察标题用无衬线体，衬线大标题是它和普通数据看板拉开差距的地方。",
    "严禁给卡片填饱和的实色，卡片在深色画布上保持半透明。",
    "严禁卡片和标签栏用直角，圆角保持约 24pt，标签栏是整条胶囊。",
    "严禁堆砌多种颜色，只用状态色加钢蓝一种点缀，情绪交给深色画布。"
  ],
  appCapture: {
    ...ouraAppScreens,
    ptWidth: 393,
    measuredThemes: ["dark"],
    measuredColors: [
      { roleZh: "画布底", roleEn: "Canvas", cssVar: "--brand-canvas", hex: "#1E1E1E", share: "32.3%" },
      { roleZh: "卡片面", roleEn: "Surface", cssVar: "--brand-surface", hex: "#20222A", share: "15.8%" },
      { roleZh: "浮层面", roleEn: "Elevated", cssVar: "--brand-elevated", hex: "#282D35", share: "4.5%" },
      { roleZh: "分割线", roleEn: "Border", cssVar: "--brand-border", hex: "#303131", share: "3.2%" },
      { roleZh: "强调色", roleEn: "Accent", cssVar: "--brand-accent", hex: "#4E6686", share: "1.5%" },
      { roleZh: "正文字", roleEn: "Ink", cssVar: "--brand-ink", hex: "#F5EEE6", share: "0.8%" },
      { roleZh: "次要字", roleEn: "Muted", cssVar: "--brand-muted", hex: "#7B7575", share: "0.2%" }
    ],
    measuredTypography: [
      {
        level: "Insight Headline",
        detectedFamily: "Serif Display",
        freeAlternative: "Newsreader",
        size: "28pt",
        weight: "400",
        lineHeight: "36pt",
        tracking: "-0.01em",
        cssSnippet: "font-size: 28px; font-weight: 400; line-height: 36px;"
      },
      {
        level: "Score Number",
        detectedFamily: "SF Pro Display",
        freeAlternative: "Inter",
        size: "40pt",
        weight: "400",
        lineHeight: "44pt",
        tracking: "0",
        cssSnippet: "font-size: 40px; font-weight: 400; line-height: 44px;"
      },
      {
        level: "Body",
        detectedFamily: "SF Pro Text",
        freeAlternative: "Inter",
        size: "16pt",
        weight: "400",
        lineHeight: "24pt",
        tracking: "0",
        cssSnippet: "font-size: 16px; font-weight: 400; line-height: 24px;"
      },
      {
        level: "Overline Label",
        detectedFamily: "SF Pro Text",
        freeAlternative: "Inter",
        size: "12pt",
        weight: "600",
        lineHeight: "16pt",
        tracking: "0.14em",
        cssSnippet: "font-size: 12px; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase;"
      }
    ],
    measuredGeometry: [
      {
        targetZh: "指标卡片",
        targetEn: "Metric Card",
        radius: "24pt",
        border: "none",
        shadow: "none",
        extra: "translucent fill, two across, 8pt gap, 16pt inner padding",
        cssSnippet: "border-radius: 24px; padding: 16px; background: var(--brand-surface);"
      },
      {
        targetZh: "标签栏",
        targetEn: "Floating Tab Bar",
        radius: "9999px",
        border: "1pt solid #303131",
        shadow: "none",
        extra: "~60pt tall pill with three icon and label tabs, separate 48pt circular plus button on its right",
        cssSnippet: "height: 60px; border-radius: 9999px; border: 1px solid #303131; background: rgba(32,34,42,0.8);"
      },
      {
        targetZh: "圆形图标按钮",
        targetEn: "Circular Icon Button",
        radius: "9999px",
        border: "1pt solid #303131",
        shadow: "none",
        extra: "48pt circle, translucent fill, back and info buttons in the header corners",
        cssSnippet: "width: 48px; height: 48px; border-radius: 9999px; border: 1px solid #303131;"
      }
    ]
  }
};
