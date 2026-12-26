import type { CatalogBrandSpec } from "@/core/design-md";
import { aeonScrapedData } from "./scraped";

export const aeonSpec: CatalogBrandSpec = {
  id: "aeon",
  slug: "aeon.co",
  siteUrl: "https://aeon.co",
  name: "Aeon",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/aeon/cover.webp",
  logoUrl: "/catalog/aeon/logo.svg",
  platformLabel: "Web · Digital Magazine of Ideas",
  category: "Media",
  tags: ["media", "editorial", "magazine", "serif", "magenta", "essays"],
  shortTagsZh: ["人文思想刊", "洋红经典标", "全幅摄影头", "宝石色分类"],
  shortTagsEn: ["Ideas Journal", "Magenta Mark", "Full-Bleed", "Jewel Tags"],
  goodForZh: ["深度杂志网", "文化评论刊", "纪实摄影集", "长文出版站"],
  goodForEn: ["Essay Journals", "Culture Mags", "Photo Stories", "Longform Hubs"],
  notForZh: ["工具落地页", "电商促销站", "高频监控台"],
  notForEn: ["SaaS Funnels", "Flash Sales", "Live Metrics"],
  summaryZh:
    "国际顶级思想文化数字杂志典范：纯净白底零圆角三栏网格承接极具冲击力的全幅纪实摄影封面，洋红品红（#930B51）经典刊头与绯红、深海青、翠绿、赭金四组宝石色系清晰划分哲学与科学栏目，衬线大标尽显智识格调。",
  summaryEn:
    "Renowned digital magazine of ideas pairing razor-sharp 0px white grids and full-bleed editorial photography with its signature magenta (#930B51) masthead, jewel-toned topic markers, and authoritative Newsreader serif display type.",
  openFontAlt: "Newsreader + Inter + IBM Plex Mono",
  fonts: {
    display: "Aeon Serif Symbol",
    body: "sansFont",
    mono: "IBM Plex Mono",
    tracking: "-0.02em",
    serif: true
  },
  radiusScale: ["0px", "2px"],
  defaultRadius: "0px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "magenta-masthead-editorial-magazine",
  ctaLabel: "Subscribe",
  light: {
    canvas: "#FFFFFF",
    surface: "#F8F7F7",
    elevated: "#ECECEC",
    border: "#D8D5D6",
    ink: "#111111",
    muted: "#595959",
    accent: "#930B51",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#121012",
    surface: "#1B181B",
    elevated: "#262226",
    border: "#3D363D",
    ink: "#F5F3F4",
    muted: "#B0A8AC",
    accent: "#EB5A9E",
    accentFg: "#121012"
  },
  rules: [
    "Keep article thumbnails, buttons, and newsletter inputs strictly 0px square to preserve authentic print-journal poise.",
    "Anchor brand identity in deep magenta (#930B51 on light, #EB5A9E on dark) while limiting crimson, teal, emerald, and ochre to small category kickers.",
    "Pair dramatic 72px serif cover headlines (Newsreader fallback) with crisp sans-serif essay decks and spaced IBM Plex Mono utility labels.",
    "Maintain generous horizontal breathing room around a centered 1200px 3-column essay grid."
  ],
  rulesZh: [
    "配图卡片、按钮与订阅框严守 0px 锐利直角，保持高级纸质期刊的克制比例。",
    "品牌主色锁定沉稳洋红（浅色 #930B51 / 暗色 #EB5A9E），绯红、深海青、翠玉绿与赭金仅作精细栏目标签。",
    "72px 高对比衬线主标（Newsreader 平替）搭配干练无衬线摘要与宽字距 IBM Plex Mono 刊期元信息。",
    "围绕 1200px 居中三列版心预留充足留白，突出纪实摄影本身的叙事力量。"
  ],
  antiAiRulesEn: [
    "NEVER round essay photography frames into soft 12px–24px consumer SaaS cards.",
    "NEVER smear jewel-tone category hues across large gradient backgrounds behind body copy.",
    "NEVER drop heavy shadows beneath flat hairline-separated magazine columns.",
    "NEVER crowd headlines over bright photography without subtle bottom-edge dark scrim contrast."
  ],
  antiAiRulesZh: [
    "严禁把杂志摄影图框圆角化成 12px–24px 消费级 SaaS 卡片。",
    "严禁把宝石色分类标签铺成正文背景大渐变。",
    "严禁给平面细线杂志分栏添加沉重阴影。",
    "严禁在未加暗部渐变的亮色摄影上直接压排白字标题。"
  ],
  scraped: aeonScrapedData
};
