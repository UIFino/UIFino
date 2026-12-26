import type { CatalogBrandSpec } from "@/core/design-md";
import { runwayScrapedData } from "./scraped";

export const runwaySpec: CatalogBrandSpec = {
  id: "runway",
  slug: "runwayml.com",
  siteUrl: "https://runwayml.com",
  name: "Runway",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/runway/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 84 19" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M6.616 4.55643C5.07392 4.55643 4.24817 5.47958 4.24817 7.11515V14.1792H0V0.332031H2.38773L3.88006 1.92747C4.58643 0.893949 5.65096 0.332031 7.08359 0.332031H8.367V4.55643H6.616Z"/><path d="M9.39062 0.332031H13.6388V8.10853C13.6388 9.55346 14.574 10.5468 15.9469 10.5468C17.3199 10.5468 18.2352 9.55346 18.2352 8.10853V0.332031H22.4833V14.1792H20.0956L18.6431 12.6239C17.6581 13.808 16.2553 14.5003 14.6237 14.5003C11.5296 14.5003 9.39062 12.2226 9.39062 8.90124V0.332031Z"/><path d="M36.939 14.1683H32.6909V6.44196C32.6909 4.9569 31.7457 3.94344 30.323 3.94344C28.9003 3.94344 27.9552 4.9569 27.9552 6.44196V14.1683H23.707V0.321096H26.0948L27.5672 1.89646C28.5521 0.692359 29.9748 0 31.6462 0C34.7801 0 36.939 2.30787 36.939 5.66932V14.1583V14.1683Z"/><path d="M36.4727 0.332031H40.9099L42.9991 8.18881L45.5162 0.332031H48.6103L51.1273 8.21891L53.2166 0.332031H57.2956L52.9778 14.1792H49.2669L46.8294 6.5733L44.3721 14.1792H40.89L36.4926 0.332031H36.4727Z"/><path d="M63.0759 0.0117188C66.6873 0.0117188 68.8661 2.01856 68.8661 5.36998V14.18H66.4585L65.2149 12.8254C64.2797 13.9191 62.9466 14.5011 61.3249 14.5011C58.4397 14.5011 56.4102 12.6949 56.4102 10.1463C56.4102 7.59757 58.38 5.84159 61.8124 5.84159H64.7374V5.39005C64.7374 4.20601 64.0807 3.56382 62.857 3.56382C61.6333 3.56382 61.0463 4.12574 60.9767 5.06895H56.8181C57.0568 2.00852 59.5142 0.0117188 63.0759 0.0117188ZM64.7374 9.14284V8.54078H62.2601C61.1956 8.54078 60.5787 9.03246 60.5787 9.87534C60.5787 10.7182 61.305 11.3203 62.5188 11.3203C63.7325 11.3203 64.7374 10.5677 64.7374 9.14284Z"/><path d="M75.8421 18.7732H71.3552L73.7628 12.9634L68.1914 0.320312H73.1459L76.0311 7.85599L78.7471 0.320312H83.2341L75.8421 18.7732Z"/></svg>',
  platformLabel: "Web · Generative Media Platform",
  category: "AI & LLM",
  tags: ["ai", "light", "gallery", "monochrome", "cinema"],
  shortTagsZh: ["桌面网站", "人工智能", "浅色主调", "黑白画廊风"],
  shortTagsEn: ["Website", "AI & LLM", "Light-First", "Monochrome Gallery"],
  goodForZh: ["生成式视频", "创意工作室", "模型API站", "视觉定价页"],
  goodForEn: ["Generative Video", "Creative Studios", "Media Model APIs", "Minimal Pricing"],
  notForZh: ["高饱和促销", "霓虹游戏站", "密集表单网"],
  notForEn: ["Flash-Sale Retail", "Neon Gaming Portals", "Dense Backoffice Forms"],
  summaryZh:
    "以纯白美术馆画布（#FFFFFF / #FCFCFC）零装饰承托电影级生成式影像，采用极克制的 400 常规字重、-0.045em 紧凑负字距 ABC Normal 标题与 29px 超小纯黑胶囊按钮（#0A0A0A），在喧嚣的 AI 赛道树立最高级的黑白画廊典范。",
  summaryEn:
    "Museum-grade #FFFFFF/#FCFCFC canvas letting widescreen generative cinema frames carry all color, paired with hushed 400-weight tight-tracked (-0.045em) headlines and ultra-compact 29px black pill CTAs (#0A0A0A).",
  openFontAlt: "Inter + Geist Mono",
  fonts: {
    display: "abcNormal",
    body: "abcNormal",
    mono: "Geist Mono",
    tracking: "-0.045em",
    serif: false
  },
  radiusScale: ["0px", "8px", "12px", "9999px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64, 96],
  archetype: "gallery-monochrome-ai-light",
  ctaLabel: "Get started",
  light: {
    canvas: "#FFFFFF",
    surface: "#FCFCFC",
    elevated: "#F6F6F6",
    border: "#E4E5E6",
    ink: "#0C0C0C",
    muted: "#535953",
    accent: "#0A0A0A",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0C0C0C",
    surface: "#141414",
    elevated: "#222831",
    border: "#2B3038",
    ink: "#FFFFFF",
    muted: "#A3A8A3",
    accent: "#FFFFFF",
    accentFg: "#0C0C0C"
  },
  rules: [
    "Maintain >= 94% monochrome gallery white (#FFFFFF / #FCFCFC / #F6F6F6) so cinematic video frames and still photography supply 100% of the page's chromatic energy.",
    "Use understated 400 regular weight with tight -0.045em tracking on 47.5px H1 and 39px H2 headings instead of booming bold SaaS display weights.",
    "Keep primary actions razor-compact (29px height, 9999px full pill, solid #0A0A0A fill with crisp white text) and free of glows or drop shadows.",
    "Separate pricing tiers, model comparison rows, and product grids strictly with 1px #E4E5E6 hairlines and generous vertical breathing room."
  ],
  rulesZh: [
    "保持 94% 以上页面为纯白美术馆中性层（#FFFFFF / #FCFCFC / #F6F6F6），把所有色彩能量完全让位给电影级生成画面与剧照。",
    "标题严守 400 常规字重与 -0.045em 紧凑负字距（47.5px H1 / 39px H2），克制浮夸粗体咆哮感。",
    "主行动按钮极致紧凑（高 29px、9999px 全胶囊、纯黑 #0A0A0A 配纯白字），全程零发光、零阴影。",
    "定价卡片、模型对比表与产品网格一律以 1px #E4E5E6 细灰线分割，依靠留白而非色块建立层次。"
  ],
  antiAiRulesEn: [
    "NEVER inject purple/cyan AI gradients or glowing spark icons into Runway's stark monochrome museum UI.",
    "NEVER inflate display headings to heavy 800-weight uppercase shouts; quiet 400-weight precision defines the studio aesthetic.",
    "NEVER replace real cinematic video stills with glossy 3D abstract blobs or generic SaaS isometric illustrations.",
    "NEVER wrap pricing cards in heavy drop-shadows or neon-bordered featured tiers; use a crisp 1px neutral outline."
  ],
  antiAiRulesZh: [
    "严禁往 Runway 的黑白美术馆界面里塞入蓝紫 AI 渐变光晕或闪烁星星装饰图标。",
    "严禁把大标题改成喧嚣厚重的 800 超粗体，克制优雅的 400 细匀字重才是其影视级美学签名。",
    "严禁用廉价 3D 抽象球体或通用等距插画替代真实高清电影画幅与广告成片静帧。",
    "严禁给定价卡叠加厚重悬浮阴影或荧光边框强调档位，保持极薄 1px 中性细线秩序。"
  ],
  scraped: runwayScrapedData
};
