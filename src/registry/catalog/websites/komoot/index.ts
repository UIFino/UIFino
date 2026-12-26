import type { CatalogBrandSpec } from "@/core/design-md";
import { komootScrapedData } from "./scraped";

export const komootSpec: CatalogBrandSpec = {
  id: "komoot",
  slug: "komoot.com",
  siteUrl: "https://www.komoot.com",
  name: "komoot",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/komoot/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.40252 33.288C7.92483 33.7657 7.92217 34.5438 8.43188 34.9872C9.86413 36.233 11.4906 37.2409 13.2493 37.9694C15.3854 38.8542 17.6748 39.3096 19.9868 39.3096C22.2988 39.3096 24.5882 38.8542 26.7243 37.9694C28.483 37.2409 30.1095 36.233 31.5417 34.9872C32.0514 34.5438 32.0488 33.7657 31.5711 33.288L21.7167 23.4336C20.7613 22.4782 19.2123 22.4782 18.2569 23.4336L8.40252 33.288Z" fill="currentColor"/><path d="M19.9442 0.634356C23.5265 0.63601 27.0377 1.6305 30.0832 3.50611C33.1286 5.38171 35.5878 8.06406 37.1845 11.252C38.7812 14.4399 39.4523 18.0072 39.1221 21.553C38.835 24.6363 37.8007 27.5971 36.1168 30.1857C35.7142 30.8045 34.8498 30.8647 34.3244 30.3461L26.3947 22.5191C26.0445 22.1734 25.9466 21.6539 26.0683 21.177C26.1878 20.7088 26.2545 20.2194 26.2614 19.7152C26.3091 16.2451 23.5178 13.3931 20.0268 13.3452C16.5359 13.2972 13.6672 16.0715 13.6196 19.5416C13.6117 20.1159 13.6816 20.6733 13.8196 21.2039C13.9447 21.6845 13.8464 22.2096 13.4916 22.5571L5.54627 30.3391C5.01997 30.8546 4.15787 30.7925 3.75642 30.1748C2.07248 27.5838 1.03897 24.6205 0.753588 21.5353C0.425571 17.9892 1.09894 14.4227 2.69756 11.2362C4.29617 8.04972 6.75681 5.3695 9.80337 3.49669C12.85 1.62389 16.3618 0.632706 19.9442 0.634356Z" fill="currentColor"/></svg>',
  platformLabel: "Web · Consumer & Travel",
  category: "Consumer & Travel",
  tags: ["dark", "outdoors", "hiking", "olive-green", "parchment", "maps"],
  shortTagsZh: ["桌面网站", "生活出行", "户外徒步", "山野橄榄"],
  shortTagsEn: ["Website", "Outdoors", "Olive Green", "Route Maps"],
  goodForZh: ["户外徒步网", "骑行路线站", "旅行攻略页", "地图应用端"],
  goodForEn: ["Hiking Platforms", "Cycling Guides", "Travel Editorial", "Route Planners"],
  notForZh: ["证券行情盘", "极客黑终端", "快消促销页"],
  notForEn: ["Trading Desks", "Dev Consoles", "Flash-Sale Retail"],
  summaryZh:
    "以深邃苔藓森林实拍首屏衔接暖羊皮纸（#F5F3EC）长卷画布与深橄榄绿（#404823）山峰页脚，配 72px Nohemi 圆润大标、苔藓绿（#4F6814）与信号橙（#EE6B17）点睛，呈现温暖厚实的欧洲户外探索质感。",
  summaryEn:
    "Opens with a moody mossy-trail hero before unfolding across warm parchment (#F5F3EC) storytelling and a #404823 deep olive mountain footer accented by moss green (#4F6814) and trail orange (#EE6B17).",
  openFontAlt: "Plus Jakarta Sans + DM Sans",
  fonts: {
    display: "Nohemi",
    body: "Nohemi",
    mono: "DM Sans",
    tracking: "0.01em",
    serif: false
  },
  radiusScale: ["8px", "10px", "16px", "9999px"],
  defaultRadius: "16px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "earthy-olive-parchment-outdoor-planner",
  ctaLabel: "Signup for Free",
  light: {
    canvas: "#F5F3EC",
    surface: "#FFFFFF",
    elevated: "#EDE9DE",
    border: "#D8D2C4",
    ink: "#1C1A18",
    muted: "#5A564E",
    accent: "#4F6814",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#191C10",
    surface: "#262B17",
    elevated: "#343B1F",
    border: "#4A542B",
    ink: "#F5F3EC",
    muted: "#C4BFAE",
    accent: "#B8D957",
    accentFg: "#191C10"
  },
  rules: [
    "Bookend warm #F5F3EC parchment storytelling between moody full-bleed forest photography above the fold and a #404823 olive footer anchored by a mountain ridgeline.",
    "Pair organic olive and moss greens (#4F6814) strictly with tiny pops of signal trail orange (#EE6B17) for map pins, utility pills, and route warnings.",
    "Keep typography warm and approachable in 500-weight rounded geometric sans (Plus Jakarta Sans / DM Sans) rather than sterile thin corporate type.",
    "Present trail photography and map previews inside flat 16px-radius #EDE9DE sand containers without drop shadows or glossy borders."
  ],
  rulesZh: [
    "首屏采用暗苔森林满幅摄影开篇，正文舒展铺陈暖羊皮纸（#F5F3EC），尾部以带山脊轮廓的深橄榄绿（#404823）稳重收束。",
    "以有机橄榄与苔藓绿（#4F6814）为主色系，仅在路线图钉、App 提示胶囊与警示处点缀信号橙（#EE6B17）。",
    "排版选用温厚亲和的 500 字重几何无衬线（开源平替 Plus Jakarta Sans / DM Sans），杜绝冰冷锐利的科技细体。",
    "户外实景与手绘路线图统一收纳在 16px 圆角浅沙色块（#EDE9DE）内，保持平面纯粹与自然透气感。"
  ],
  antiAiRulesEn: [
    "NEVER replace Komoot's earthy olive (#404823) and warm parchment (#F5F3EC) tones with neon cyberpunk greens or cool SaaS grays.",
    "NEVER overuse bright #EE6B17 orange for full section backgrounds; keep it strictly for pins and compact highlights.",
    "NEVER wrap outdoor trail photography cards in heavy glowing shadows or cluttered SaaS badge rows.",
    "NEVER swap authentic topographic route previews and sunlit landscapes with generic 3D isometric icons."
  ],
  antiAiRulesZh: [
    "严禁用赛博荧光绿或冰冷灰蓝 SaaS 色板替代沉稳有机的橄榄绿 #404823 与暖羊皮纸 #F5F3EC。",
    "严禁将信号橙 #EE6B17 大面积铺满整块背景，仅限于图钉与轻巧提示胶囊点睛。",
    "严禁给山野摄影卡片添加厚重黑影或堆砌繁琐的电商促销角标。",
    "严禁用廉价 3D 等轴图标取代真实的等高线地图与自然风景实拍。"
  ],
  scraped: komootScrapedData
};
