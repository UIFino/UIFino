import type { CatalogScrapedData } from "@/core/design-md";

export const ulyssesScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1190px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://ulysses.app/",
      desktopImg: "/catalog/ulysses/pages/home-desktop.jpg",
      mobileImg: "/catalog/ulysses/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "炭灰与纯白交替写作长页",
          nameEn: "Editorial Writing Journey",
          layoutZh: "黑白交替",
          layoutEn: "Dark + Light",
          noteZh: "经典纯白首屏与暖炭黑（#373635 / #3E3D3C）主题章节交替展开，配标志性琥珀金（#FFCC00）蝴蝶标识与校对、图书排版、文章发布与跨端同步演示。",
          noteEn: "Alternates bright white editorial showcases with rich warm-charcoal (#373635) chapters, gold (#FFCC00) butterfly accents, proofreading, book export, and sync views.",
          bounds: {
            desktop: { topPct: 0, heightPct: 95.04 },
            mobile: { topPct: 0, heightPct: 91.15 }
          }
        },
        {
          index: "02",
          nameZh: "暖炭黑品牌收尾页脚",
          nameEn: "Charcoal Brand Footer",
          layoutZh: "多列页脚",
          layoutEn: "Dark Footer",
          noteZh: "沉稳 #262626 底色托举多列产品/支持/法务导航与金色蝴蝶标志。",
          noteEn: "Grounded #262626 footer uniting multi-column sitemap links and the gold butterfly emblem.",
          bounds: {
            desktop: { topPct: 95.04, heightPct: 4.96 },
            mobile: { topPct: 91.15, heightPct: 8.85 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "ulysses-sec-01",
      index: "01",
      nameZh: "极简纯白首屏与多端窗",
      nameEn: "White Hero & Multi-Device UI",
      selector: "<article>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/ulysses/sections/01-article.webp",
      noteZh: "纯白洁净舞台配 48px 粗体标题与 Mac/iPad/iPhone 三端协同写作界面。",
      noteEn: "Crisp white editorial stage with 48px bold title and native Mac, iPad, and iPhone apps."
    },
    {
      id: "ulysses-sec-02",
      index: "02",
      nameZh: "暖炭黑效率宣言区",
      nameEn: "Charcoal Efficiency Band",
      selector: "<section>",
      bbox: "1440 × 900px (y: 900px)",
      img: "/catalog/ulysses/sections/02-hero-dark.webp",
      noteZh: "厚重温润的 #373635 深灰底凸显金色焦点与“Like 12 Fingers”口号。",
      noteEn: "Warm #373635 charcoal backdrop spotlighting gold accents and focused drafting speed."
    },
    {
      id: "ulysses-sec-03",
      index: "03",
      nameZh: "校对助手与纯白书稿窗",
      nameEn: "Proofreader & Clean Sheet",
      selector: "<section>",
      bbox: "1440 × 900px (y: 2600px)",
      img: "/catalog/ulysses/sections/03-proof.webp",
      noteZh: "直观展示内置语法润色建议与无干扰文稿纸面。",
      noteEn: "Showcases built-in style proofreading alongside a calm distraction-free sheet."
    },
    {
      id: "ulysses-sec-04",
      index: "04",
      nameZh: "长篇图书出版排版",
      nameEn: "Book Publishing Showcase",
      selector: "<section>",
      bbox: "1440 × 900px (y: 4000px)",
      img: "/catalog/ulysses/sections/04-books.webp",
      noteZh: "真实书封陈列与一键导出 ePub / PDF 专业排版工作流。",
      noteEn: "Authentic book covers illustrating one-click ePub and print-ready PDF export."
    },
    {
      id: "ulysses-sec-05",
      index: "05",
      nameZh: "专栏文章与博客直发",
      nameEn: "Posts & Articles Publishing",
      selector: "<section>",
      bbox: "1440 × 900px (y: 5100px)",
      img: "/catalog/ulysses/sections/05-articles.webp",
      noteZh: "凸显面向 WordPress、Ghost 与 Medium 的直发效率。",
      noteEn: "Highlights direct publishing integrations for WordPress, Ghost, and Medium."
    },
    {
      id: "ulysses-sec-06",
      index: "06",
      nameZh: "暖炭黑站点地图页脚",
      nameEn: "Charcoal Sitemap Footer",
      selector: "<footer>",
      bbox: "1440 × 498px (y: 9535px)",
      img: "/catalog/ulysses/sections/06-footer.webp",
      noteZh: "沉稳暗灰背景收束全站链接与品牌标志，首尾呼应。",
      noteEn: "Cohesive dark footer completing the warm charcoal-and-gold editorial rhythm."
    }
  ],
  measuredColors: [
    {
      roleZh: "暖炭灰主画布底色",
      roleEn: "Warm Charcoal Surface",
      cssVar: "--brand-surface",
      hex: "#3E3D3C",
      share: "27%"
    },
    {
      roleZh: "深石板灰交替背景",
      roleEn: "Deep Slate Band",
      cssVar: "--brand-elevated",
      hex: "#373635",
      share: "22.5%"
    },
    {
      roleZh: "纯净白文稿编辑底",
      roleEn: "Pure Paper White",
      cssVar: "--brand-ink",
      hex: "#FFFFFF",
      share: "22%"
    },
    {
      roleZh: "温润米白辅助底面",
      roleEn: "Warm Cream Paper",
      cssVar: "--brand-muted",
      hex: "#F7F7F5",
      share: "14.8%"
    },
    {
      roleZh: "标志性琥珀金强调色",
      roleEn: "Ulysses Amber Gold",
      cssVar: "--brand-accent",
      hex: "#FFCC00",
      share: "22 hits"
    },
    {
      roleZh: "沉稳暗炭黑页脚底",
      roleEn: "Footer Obsidian Base",
      cssVar: "--brand-canvas",
      hex: "#262626",
      share: "4.1%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "interstate",
      freeAlternative: "Plus Jakarta Sans",
      size: "48px",
      weight: "700",
      lineHeight: "49.92px (1.04)",
      tracking: "-0.02em",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 48px; font-weight: 700; line-height: 1.04; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "interstate",
      freeAlternative: "Plus Jakarta Sans",
      size: "48px",
      weight: "700",
      lineHeight: "57.6px (1.20)",
      tracking: "-0.015em",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 48px; font-weight: 700; line-height: 1.2; color: #27272B;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "interstate",
      freeAlternative: "Inter",
      size: "26.25px",
      weight: "700",
      lineHeight: "31.5px (1.20)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 26px; font-weight: 700; line-height: 1.2; color: #27272B;"
    },
    {
      level: "Body Copy",
      detectedFamily: "interstate",
      freeAlternative: "Inter",
      size: "18px",
      weight: "400",
      lineHeight: "28.8px (1.60)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 18px; font-weight: 400; line-height: 1.6; color: #C4BEBD;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "琥珀金实心行动按钮",
      targetEn: "Amber Gold Primary CTA",
      radius: "6px",
      border: "1px solid #FFCC00",
      shadow: "none",
      extra: "height: 44px · padding: 0 22px",
      cssSnippet:
        "height: 44px; padding: 0 22px; border-radius: 6px; background: #FFCC00; color: #262626; font-size: 15px; font-weight: 600;"
    },
    {
      targetZh: "纸面文稿预览卡片",
      targetEn: "Paper Sheet Frame",
      radius: "8px",
      border: "1px solid #E2DCDA",
      shadow: "0 12px 32px rgba(0, 0, 0, 0.24)",
      extra: "background: #FFFFFF",
      cssSnippet:
        "background: #FFFFFF; border: 1px solid #E2DCDA; border-radius: 8px; box-shadow: 0 12px 32px rgba(0, 0, 0, 0.24);"
    },
    {
      targetZh: "炭灰描边次级按钮",
      targetEn: "Outlined Light Button",
      radius: "6px",
      border: "1px solid #FFFFFF",
      shadow: "none",
      extra: "padding: 0 18px · color: #FFFFFF",
      cssSnippet:
        "border: 1px solid #FFFFFF; border-radius: 6px; padding: 0 18px; color: #FFFFFF; background: transparent;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "琥珀金主按钮",
      targetEn: "Amber Gold Button",
      restBg: "#FFCC00",
      restBorder: "#FFCC00",
      restColor: "#262626",
      hoverBg: "#E6B800",
      hoverBorder: "#E6B800",
      hoverColor: "#262626",
      transition: "150ms ease",
      cssSnippet:
        ".ulysses-btn { background: #FFCC00; color: #262626; border-radius: 6px; transition: background-color 150ms ease; }\n.ulysses-btn:hover { background: #E6B800; }"
    },
    {
      targetZh: "深色章节文字链接",
      targetEn: "Footer Gold Link Hover",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#C4BEBD",
      hoverBg: "transparent",
      hoverBorder: "transparent",
      hoverColor: "#FFCC00",
      transition: "150ms ease",
      cssSnippet:
        ".ulysses-link { color: #C4BEBD; transition: color 150ms ease; }\n.ulysses-link:hover { color: #FFCC00; }"
    }
  ]
};
