import type { CatalogScrapedData } from "@/core/design-md";

export const komootScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.komoot.com/",
      desktopImg: "/catalog/komoot/pages/home-desktop.jpg",
      mobileImg: "/catalog/komoot/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "透明悬浮户外顶栏",
          nameEn: "Transparent Trail Navbar",
          layoutZh: "单行透明栏",
          layoutEn: "Transparent Bar",
          noteZh: "高度 66px，无底边悬浮于森林岩径首屏之上，左侧展示 Komoot 图标与字标，右侧排布导航与双胶囊按钮。",
          noteEn: "66px borderless bar floating over the mossy trail hero with the Komoot icon left and App / Login pill buttons right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.51 },
            mobile: { topPct: 0, heightPct: 0.46 }
          }
        },
        {
          index: "02",
          nameZh: "森林苔径首屏与双按钮",
          nameEn: "Forest Trail Hero & CTAs",
          layoutZh: "满幅压字屏",
          layoutEn: "Full-Bleed Hero",
          noteZh: "暗苔森林实拍托起 72px Nohemi 中粗纯白标题（Explore beyond the map）、纯白/橄榄绿双主钮与手写风副标。",
          noteEn: "Full-bleed forest rock trail photo framing a 72px white Nohemi headline, dual Signup/Login buttons, and playful italic tagline.",
          bounds: {
            desktop: { topPct: 0.51, heightPct: 6.5 },
            mobile: { topPct: 0.46, heightPct: 4.9 }
          }
        },
        {
          index: "03",
          nameZh: "手绘等高线地图与路线规划",
          nameEn: "Route Planner & App Highlights",
          layoutZh: "暖纸图文流",
          layoutEn: "Editorial Split",
          noteZh: "回归 #F5F3EC 暖米纸底板，穿插骑行路线地图插画、语音导航、离线下载与手写涂鸦徽章呈现核心规划体验。",
          noteEn: "Warm #F5F3EC parchment ground showcasing illustrated map routes, mobile turn-by-turn UI, offline packs, and adventure stories.",
          bounds: {
            desktop: { topPct: 7.01, heightPct: 41.99 },
            mobile: { topPct: 5.36, heightPct: 39.64 }
          }
        },
        {
          index: "04",
          nameZh: "全球精选户外合集与指南",
          nameEn: "Curated Adventure Collections",
          layoutZh: "双列加三列",
          layoutEn: "2-Col + 3-Col",
          noteZh: "大幅高山湖泊与越野实景卡片分列徒步、公路车、越野跑路线合集，底端衔接手绘山峰线框与社区指南。",
          noteEn: "Rich landscape photography cards highlighting hiking, gravel cycling, and alpine collections alongside community guides.",
          bounds: {
            desktop: { topPct: 49, heightPct: 45 },
            mobile: { topPct: 45, heightPct: 49.22 }
          }
        },
        {
          index: "05",
          nameZh: "深橄榄绿插画山峰页脚",
          nameEn: "Deep Olive Mountain Footer",
          layoutZh: "暗绿多列脚",
          layoutEn: "Olive Footer",
          noteZh: "高度 769px，以深橄榄绿（#404823）底板配山脊线描边过渡，收束品牌字标、多栏户外索引与商店下载按钮。",
          noteEn: "769px #404823 olive-forest footer topped by a subtle ridgeline silhouette holding sitemap links, store badges, and locale selector.",
          bounds: {
            desktop: { topPct: 94, heightPct: 6 },
            mobile: { topPct: 94.22, heightPct: 5.78 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "komoot-sec-01",
      index: "01",
      nameZh: "透明悬浮户外顶栏",
      nameEn: "Transparent Floating Header",
      selector: "<header>",
      bbox: "1440 × 66px (y: 0px)",
      img: "/catalog/komoot/sections/01-header.webp",
      noteZh: "66px 轻量透明顶栏，搭配浅杏色 App 提示按钮（#FCE1D1 / #EE6B17）与橄榄绿登录注册主钮。",
      noteEn: "66px lightweight bar pairing a soft peach App button (#FCE1D1 / #EE6B17) with an olive Login/Signup pill."
    },
    {
      id: "komoot-sec-02",
      index: "02",
      nameZh: "森林苔径满幅首屏",
      nameEn: "Forest Trail Full-Bleed Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 66px)",
      img: "/catalog/komoot/sections/02-header.webp",
      noteZh: "72px Nohemi 中粗纯白大标居中压印在暗绿森林步道实景之上，双按钮反差利落。",
      noteEn: "72px Nohemi headline centered over deep forest rock photography with crisp white and olive action buttons."
    },
    {
      id: "komoot-sec-03",
      index: "03",
      nameZh: "深橄榄绿多栏页脚",
      nameEn: "Deep Olive Sitemap Footer",
      selector: "<footer>",
      bbox: "1440 × 769px (y: 12055px)",
      img: "/catalog/komoot/sections/03-footer.webp",
      noteZh: "769px #404823 深橄榄底承接白色 Komoot 标、多列导航、语言选择与下载入口。",
      noteEn: "769px #404823 olive footer anchoring the Komoot mark, multi-column sitemap, language selector, and app downloads."
    }
  ],
  measuredColors: [
    {
      roleZh: "暖羊皮纸内容主画布",
      roleEn: "Warm Parchment Canvas",
      cssVar: "--brand-canvas",
      hex: "#F5F3EC",
      share: "57.8%"
    },
    {
      roleZh: "深橄榄绿山野品牌底",
      roleEn: "Deep Olive Forest Band",
      cssVar: "--brand-olive",
      hex: "#404823",
      share: "28.1%"
    },
    {
      roleZh: "浅暖米卡片衬底",
      roleEn: "Warm Sand Elevated",
      cssVar: "--brand-elevated",
      hex: "#EDE9DE",
      share: "12.1%"
    },
    {
      roleZh: "苔藓绿主操作强调色",
      roleEn: "Moss Green Accent",
      cssVar: "--brand-accent",
      hex: "#4F6814",
      share: "0.5%"
    },
    {
      roleZh: "纯净白浮卡底板",
      roleEn: "Crisp White Surface",
      cssVar: "--brand-surface",
      hex: "#FFFFFF",
      share: "0.5%"
    },
    {
      roleZh: "信号橙应用强调色",
      roleEn: "Signal Trail Orange",
      cssVar: "--brand-orange",
      hex: "#EE6B17",
      share: "0.4%"
    },
    {
      roleZh: "深炭黑主阅读墨色",
      roleEn: "Obsidian Trail Ink",
      cssVar: "--brand-ink",
      hex: "#1C1A18",
      share: "0.4%"
    },
    {
      roleZh: "暖灰辅助说明文字",
      roleEn: "Muted Stone Copy",
      cssVar: "--brand-muted",
      hex: "#5A564E",
      share: "0.2%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Nohemi",
      freeAlternative: "Plus Jakarta Sans",
      size: "72px",
      weight: "500",
      lineHeight: "90px (1.25)",
      tracking: "0.01em",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 72px; font-weight: 500; line-height: 1.25; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Nohemi",
      freeAlternative: "Plus Jakarta Sans",
      size: "40px",
      weight: "500",
      lineHeight: "43.2px (1.08)",
      tracking: "0.01em",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 40px; font-weight: 500; line-height: 1.08; color: #1C1A18;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Nohemi",
      freeAlternative: "DM Sans",
      size: "18px",
      weight: "400",
      lineHeight: "27px (1.50)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 18px; font-weight: 400; line-height: 1.5; color: #1C1A18;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "苔藓绿圆角登录主按钮（Login）",
      targetEn: "Moss Green Trail CTA",
      radius: "10px",
      border: "none",
      shadow: "none",
      extra: "height: 44px · bg #4F6814 · ink #FFFFFF",
      cssSnippet:
        "height: 44px; padding: 0 20px; border-radius: 10px; background: #4F6814; color: #FFFFFF; font-size: 15px; font-weight: 600;"
    },
    {
      targetZh: "浅杏色应用提示胶囊（App）",
      targetEn: "Peach App Utility Button",
      radius: "16px",
      border: "none",
      shadow: "none",
      extra: "height: 44px · bg #FCE1D1 · ink #C24E06",
      cssSnippet:
        "height: 44px; padding: 0 16px; border-radius: 16px; background: #FCE1D1; color: #C24E06; font-size: 14px; font-weight: 600;"
    },
    {
      targetZh: "暖米纸户外路线合集卡",
      targetEn: "Rounded Trail Collection Card",
      radius: "16px",
      border: "none",
      shadow: "none",
      extra: "background: #EDE9DE · flush landscape photo",
      cssSnippet:
        "border-radius: 16px; overflow: hidden; background: #EDE9DE; box-shadow: none;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "苔藓绿主操作钮（Login / Signup）",
      targetEn: "Moss Green Primary CTA",
      restBg: "#4F6814",
      restBorder: "#4F6814",
      restColor: "#FFFFFF",
      hoverBg: "#3F540F",
      hoverBorder: "#3F540F",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet:
        ".komoot-btn { background: #4F6814; color: #FFFFFF; border-radius: 10px; transition: background-color 180ms ease; }\n.komoot-btn:hover { background: #3F540F; }"
    },
    {
      targetZh: "白底首屏注册钮（Signup for Free）",
      targetEn: "White Hero Action Button",
      restBg: "#FFFFFF",
      restBorder: "#FFFFFF",
      restColor: "#1C1A18",
      hoverBg: "#F5F3EC",
      hoverBorder: "#F5F3EC",
      hoverColor: "#1C1A18",
      transition: "180ms ease",
      cssSnippet:
        ".komoot-hero-white { background: #FFFFFF; color: #1C1A18; border-radius: 10px; transition: background-color 180ms ease; }\n.komoot-hero-white:hover { background: #F5F3EC; }"
    }
  ]
};
