import type { CatalogScrapedData } from "@/core/design-md";

export const typewolfScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.typewolf.com/",
      desktopImg: "/catalog/typewolf/pages/home-desktop.jpg",
      mobileImg: "/catalog/typewolf/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "复古期刊顶部栏",
          nameEn: "Magazine Top Header",
          layoutZh: "居中导航栏",
          layoutEn: "Centered Nav",
          noteZh: "桌面高 108px（移动 96px），居中展示 Typewolf 经典白标与细线横向栏目导航。",
          noteEn: "108px desktop / 96px mobile masthead displaying the serif Typewolf wordmark and navigation bar.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.1 },
            mobile: { topPct: 0, heightPct: 0.77 }
          }
        },
        {
          index: "02",
          nameZh: "每日精选网站画廊",
          nameEn: "Site Of The Day Feed",
          layoutZh: "单列期刊流",
          layoutEn: "Journal Feed",
          noteZh: "连续居中展示 Daylight、Heart & Soil、Dirty Vine 等网站实拍截图与所用字体清单。",
          noteEn: "Stacked full-column showcase pairing website screenshots with curated typeface breakdowns.",
          bounds: {
            desktop: { topPct: 1.1, heightPct: 33.9 },
            mobile: { topPct: 0.77, heightPct: 36.23 }
          }
        },
        {
          index: "03",
          nameZh: "字体清单与推荐书单",
          nameEn: "Guides & Lookbooks",
          layoutZh: "双列推广卡",
          layoutEn: "Guide Cards",
          noteZh: "插播经典 Flawless Typography Checklist 与精选排版书籍视觉卡片。",
          noteEn: "Editorial promo bands spotlighting the Flawless Typography Checklist and recommended books.",
          bounds: {
            desktop: { topPct: 35.0, heightPct: 15.0 },
            mobile: { topPct: 37.0, heightPct: 13.0 }
          }
        },
        {
          index: "04",
          nameZh: "历史精选长卷列表",
          nameEn: "Curated Archive Stream",
          layoutZh: "宽幅画廊流",
          layoutEn: "Archive Stream",
          noteZh: "藕粉与象牙白交错排版持续收录真实网页字体搭配案例与评论。",
          noteEn: "Extended archival stream pairing real-world typographic sites with concise editorial notes.",
          bounds: {
            desktop: { topPct: 50.0, heightPct: 42.54 },
            mobile: { topPct: 50.0, heightPct: 38.19 }
          }
        },
        {
          index: "05",
          nameZh: "灰梅紫多列页脚",
          nameEn: "Muted Plum Footer",
          layoutZh: "多列期刊尾",
          layoutEn: "Journal Footer",
          noteZh: "以深灰梅紫主题栏、订阅提示与详尽资源索引完整收尾。",
          noteEn: "Warm plum-bordered footer collecting typography guides, newsletters, and resource links.",
          bounds: {
            desktop: { topPct: 92.54, heightPct: 7.46 },
            mobile: { topPct: 88.19, heightPct: 11.81 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "指南目录",
      titleEn: "Guides",
      path: "/guides",
      url: "https://www.typewolf.com/guides",
      desktopImg: "/catalog/typewolf/pages/docs-desktop.webp",
      mobileImg: "/catalog/typewolf/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "期刊顶部栏",
          nameEn: "Magazine Header",
          layoutZh: "居中导航栏",
          layoutEn: "Centered Nav",
          noteZh: "双端沿用藕粉底色经典期刊居中刊头。",
          noteEn: "Consistent archival masthead framing the typography resources and guides index.",
          bounds: {
            desktop: { topPct: 0, heightPct: 3.19 },
            mobile: { topPct: 0, heightPct: 1.91 }
          }
        },
        {
          index: "02",
          nameZh: "双列指南卡片矩阵",
          nameEn: "Guides Card Matrix",
          layoutZh: "双列直角网",
          layoutEn: "2-Col Grid",
          noteZh: "桌面双列、移动单列陈列 Checklist、Lookbooks、免费字体、Adobe 字体与速查表。",
          noteEn: "Two-column desktop / stacked mobile cards organizing checklists, lookbooks, and font guides.",
          bounds: {
            desktop: { topPct: 3.19, heightPct: 75.19 },
            mobile: { topPct: 1.91, heightPct: 68.67 }
          }
        },
        {
          index: "03",
          nameZh: "期刊多列页脚",
          nameEn: "Journal Footer",
          layoutZh: "多列期刊尾",
          layoutEn: "Journal Footer",
          noteZh: "清晰呈现热门字体索引、指南直达与订阅链接。",
          noteEn: "Structured footer mirroring the homepage with quick access to core typography indexes.",
          bounds: {
            desktop: { topPct: 78.38, heightPct: 21.62 },
            mobile: { topPct: 70.58, heightPct: 29.42 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "typewolf-sec-01",
      index: "01",
      nameZh: "刊头与开篇精选",
      nameEn: "Masthead & Opening",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/typewolf/sections/01-header.webp",
      noteZh: "经典藕粉档案纸刊头搭配高质感首篇每日精选网页画幅。",
      noteEn: "Signature dusty-rose masthead introducing the lead Site of the Day feature screenshot."
    },
    {
      id: "typewolf-sec-02",
      index: "02",
      nameZh: "中段网站排版展",
      nameEn: "Mid Editorial Gallery",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3600px)",
      img: "/catalog/typewolf/sections/03-gallery-mid.webp",
      noteZh: "清晰衬线标题与精简字体配对清单构成杂志阅读节奏。",
      noteEn: "Measured serif headings and crisp pairing metadata sustaining print-magazine cadence."
    },
    {
      id: "typewolf-sec-03",
      index: "03",
      nameZh: "排版指南精选卡片",
      nameEn: "Checklist Promo Band",
      selector: "<section>",
      bbox: "1440 × 840px (y: 7400px)",
      img: "/catalog/typewolf/sections/04-checklist-promo.webp",
      noteZh: "象牙白卡面优雅呈现排版检查清单与视觉示例。",
      noteEn: "Alabaster reading card highlighting the signature Flawless Typography Checklist."
    },
    {
      id: "typewolf-sec-04",
      index: "04",
      nameZh: "灰梅紫杂志页脚",
      nameEn: "Muted Plum Footer",
      selector: "<footer>",
      bbox: "1440 × 731px (y: 9070px)",
      img: "/catalog/typewolf/sections/02-footer.webp",
      noteZh: "藕粉与灰梅紫相间的密集资源目录极具复古刊物神韵。",
      noteEn: "Compact archival directory linking type pairings, guides, and foundry recommendations."
    }
  ],
  measuredColors: [
    {
      roleZh: "藕粉档案纸底",
      roleEn: "Dusty Rose Paper",
      cssVar: "--bg-canvas",
      hex: "#E6DDDE",
      share: "71.5%"
    },
    {
      roleZh: "象牙白阅读面",
      roleEn: "Alabaster Sheet",
      cssVar: "--bg-sheet",
      hex: "#F8F5F5",
      share: "25.7%"
    },
    {
      roleZh: "灰梅紫边框色",
      roleEn: "Muted Plum Rule",
      cssVar: "--border-plum",
      hex: "#916A70",
      share: "1.8%"
    },
    {
      roleZh: "深梅紫强调色",
      roleEn: "Deep Plum Accent",
      cssVar: "--accent-plum",
      hex: "#654A4E",
      share: "0.9%"
    },
    {
      roleZh: "深可可主字色",
      roleEn: "Espresso Primary Ink",
      cssVar: "--text-espresso",
      hex: "#443235",
      share: "text"
    },
    {
      roleZh: "纯白高光反色",
      roleEn: "Pure White Ink",
      cssVar: "--text-white",
      hex: "#FFFFFF",
      share: "text"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "DomaineDisplayNarrow",
      freeAlternative: "Cormorant Garamond",
      size: "48px",
      weight: "700",
      lineHeight: "54px",
      tracking: "-0.01em",
      cssSnippet: "font: 700 48px/54px 'Cormorant Garamond', serif;"
    },
    {
      level: "H2 Section",
      detectedFamily: "DomaineDisplayNarrow",
      freeAlternative: "Cormorant Garamond",
      size: "42px",
      weight: "700",
      lineHeight: "50.4px",
      tracking: "0em",
      cssSnippet: "font: 700 42px/1.2 'Cormorant Garamond', serif;"
    },
    {
      level: "Body Copy",
      detectedFamily: "DomaineText",
      freeAlternative: "Source Serif 4",
      size: "16px",
      weight: "400",
      lineHeight: "24px",
      tracking: "0em",
      cssSnippet: "font: 400 16px/1.5 'Source Serif 4', serif;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "DomaineText",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "500",
      lineHeight: "18px",
      tracking: "0.04em",
      cssSnippet: "font: 500 12px/18px 'JetBrains Mono', monospace;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "象牙白指南卡片",
      targetEn: "Alabaster Guide Card",
      radius: "0px",
      border: "1px solid #916A70",
      shadow: "none",
      extra: "clean print frame",
      cssSnippet: "background: #F8F5F5; border: 1px solid #916A70; border-radius: 0px;"
    },
    {
      targetZh: "精选网页画幅框",
      targetEn: "Specimen Screenshot",
      radius: "0px",
      border: "1px solid rgba(68, 50, 53, 0.16)",
      shadow: "none",
      extra: "sharp archival edges",
      cssSnippet: "border: 1px solid rgba(68, 50, 53, 0.16); border-radius: 0px;"
    },
    {
      targetZh: "刊头细线分隔",
      targetEn: "Masthead Rule",
      radius: "0px",
      border: "1px solid #916A70",
      shadow: "none",
      extra: "horizontal axis only",
      cssSnippet: "border-bottom: 1px solid #916A70;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "指南目录卡片",
      targetEn: "Guide Grid Card",
      restBg: "#F8F5F5",
      restBorder: "1px solid #916A70",
      restColor: "#443235",
      hoverBg: "#FFFFFF",
      hoverBorder: "1px solid #443235",
      hoverColor: "#443235",
      transition: "background-color 0.15s ease, border-color 0.15s ease",
      cssSnippet: ".guide-card:hover { background: #FFFFFF; border-color: #443235; }"
    },
    {
      targetZh: "刊头导航链接",
      targetEn: "Editorial Nav Link",
      restBg: "transparent",
      restBorder: "none",
      restColor: "#443235",
      hoverBg: "transparent",
      hoverBorder: "none",
      hoverColor: "#654A4E",
      transition: "color 0.15s ease",
      cssSnippet: "nav a:hover { color: #654A4E; text-decoration: underline; }"
    }
  ]
};
