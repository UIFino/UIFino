import type { CatalogScrapedData } from "@/core/design-md";

export const bellroyScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-06",
  containerMaxWidth: "1328px",
  pages: [
    {
      id: "home",
      titleZh: "商城首页",
      titleEn: "Home",
      path: "/",
      url: "https://bellroy.com/",
      desktopImg: "/catalog/bellroy/pages/home-desktop.webp",
      mobileImg: "/catalog/bellroy/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "森林绿公告条与猫头鹰顶栏",
          nameEn: "Forest Strip & Owl Header",
          layoutZh: "双层电商栏",
          layoutEn: "Banner + Search",
          noteZh: "实测总高 144px，顶层森林灰绿（#35504D）满赠公告横条下接居中 Bellroy 猫头鹰标与宽幅商品检索框。",
          noteEn: "Measured 144px stacked commerce header combining a forest-slate promo strip, centered Bellroy owl wordmark, and full-width search bar.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.44 },
            mobile: { topPct: 0, heightPct: 2.5 }
          }
        },
        {
          index: "02",
          nameZh: "户外跃动主图与八格品类条",
          nameEn: "Action Hero & 8 Category Tiles",
          layoutZh: "大图接品类",
          layoutEn: "Hero + 8 Tiles",
          noteZh: "晴空纵跃广角摄影配超粗大写 CARRY SMART 标语与陶土橙（#CD4C20）主钮，下排八枚紧凑微缩品类入口。",
          noteEn: "Wide blue-sky action photography with ultra-bold uppercase headline and terracotta (#CD4C20) CTA above 8 compact category tiles.",
          bounds: {
            desktop: { topPct: 2.44, heightPct: 14.56 },
            mobile: { topPct: 2.5, heightPct: 13 }
          }
        },
        {
          index: "03",
          nameZh: "方格纸理念章与四维场景卡",
          nameEn: "Grid-Paper Mission & 4 Pillars",
          layoutZh: "格纸四场景",
          layoutEn: "Grid + 4 Pillars",
          noteZh: "极浅灰方格设计图纸底纹上置猫头鹰线标与四张圆角竖图（出行、通勤、数码防护、日常轻行）。",
          noteEn: "Subtle drafting graph-paper background carrying the owl emblem and 4 vertical lifestyle pillar cards.",
          bounds: {
            desktop: { topPct: 17, heightPct: 12 },
            mobile: { topPct: 15.5, heightPct: 13 }
          }
        },
        {
          index: "04",
          nameZh: "畅销多色点单品与五系列橱窗",
          nameEn: "Bestsellers & 5 Collections",
          layoutZh: "色点接五列",
          layoutEn: "Swatches + 5 Cols",
          noteZh: "浅灰无框棚拍单品卡底部嵌入多达十色真实皮革圆点切换器，下接 Transit / Lite / Tokyo / Venture / Classic 五列大片。",
          noteEn: "Clean light-gray studio product cards with interactive 10-color swatch dots above 5 tall collection lookbook panels.",
          bounds: {
            desktop: { topPct: 29, heightPct: 24.5 },
            mobile: { topPct: 28.5, heightPct: 21.5 }
          }
        },
        {
          index: "05",
          nameZh: "B-Corp 环保材料、短片与社媒墙",
          nameEn: "B-Corp Craft, Video & Social",
          layoutZh: "材质接画廊",
          layoutEn: "Craft + Social",
          noteZh: "环保再生塑瓶与皮革材质叙事自然过渡至四列产品短片与高密度自然光用户实拍瀑布拼贴墙。",
          noteEn: "Certified B-Corp recycled-material storytelling flowing into 4 video reels and a natural-light community photo mosaic.",
          bounds: {
            desktop: { topPct: 53.5, heightPct: 31.5 },
            mobile: { topPct: 50, heightPct: 33 }
          }
        },
        {
          index: "06",
          nameZh: "四项澳洲信任章与深炭黑页脚",
          nameEn: "Trust Badges & Dark Footer",
          layoutZh: "信任接黑脚",
          layoutEn: "Badges + Dark Foot",
          noteZh: "澳洲设计、三年质保、4.9 星评分与 B-Corp 图标带衔接邮箱注册条及深炭黑四列服务与产品页脚。",
          noteEn: "Four Australian craft trust icons and newsletter bar descending into the dark charcoal 4-column B-Corp footer.",
          bounds: {
            desktop: { topPct: 85, heightPct: 15 },
            mobile: { topPct: 83, heightPct: 17 }
          }
        }
      ]
    },
    {
      id: "wallets",
      titleZh: "钱包品类",
      titleEn: "Wallets Catalog",
      path: "/products/category/wallets",
      url: "https://bellroy.com/products/category/wallets",
      desktopImg: "/catalog/bellroy/pages/wallets-desktop.webp",
      mobileImg: "/catalog/bellroy/pages/wallets-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "森林绿公告条与猫头鹰顶栏",
          nameEn: "Forest Strip & Owl Header",
          layoutZh: "双层电商栏",
          layoutEn: "Banner + Search",
          noteZh: "实测高度 144px，品类页沿用全站公告带、居中标志与检索栏。",
          noteEn: "Measured 144px consistent promo bar, centered owl logo, and search header.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.51 },
            mobile: { topPct: 0, heightPct: 1.31 }
          }
        },
        {
          index: "02",
          nameZh: "筛选条与四十款钱包色点矩阵",
          nameEn: "Filters & 40-Wallet Grid",
          layoutZh: "四列色点墙",
          layoutEn: "4-Col Swatch Grid",
          noteZh: "无冗余边框的浅灰棚拍方格中规整排列四十款轻薄皮夹，每卡标注 RFID、容量卡数与实时皮革配色圆点。",
          noteEn: "Clean 4-column studio catalog showcasing 40 slim wallets with RFID badges, card-capacity specs, and tactile leather swatch dots.",
          bounds: {
            desktop: { topPct: 2.51, heightPct: 84.49 },
            mobile: { topPct: 1.31, heightPct: 91.19 }
          }
        },
        {
          index: "03",
          nameZh: "邮件订阅与深炭黑页脚",
          nameEn: "Newsletter & Dark Footer",
          layoutZh: "订阅暗页脚",
          layoutEn: "Signup + Dark Foot",
          noteZh: "陶土橙标题新品订阅条衔接深炭黑四列全站目录与 B-Corp 认证章。",
          noteEn: "Terracotta-titled release signup bar above the dark 4-column footer and B-Corp seal.",
          bounds: {
            desktop: { topPct: 87, heightPct: 13 },
            mobile: { topPct: 92.5, heightPct: 7.5 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "bellroy-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 144px (y: 0px)",
      img: "/catalog/bellroy/sections/01-header.webp",
      nameZh: "森林绿公告条与宽搜索顶栏",
      nameEn: "Forest Strip & Search Header",
      noteZh: "实测总高 144px，由满赠森林绿公告条、居中猫头鹰品牌条与独立全宽白底搜索栏三层克制叠加而成。",
      noteEn: "Measured 144px three-row commerce header stacking the forest-slate promo bar, centered owl logo, and wide search input."
    },
    {
      id: "bellroy-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 610px (y: 144px)",
      img: "/catalog/bellroy/sections/02-hero.webp",
      nameZh: "纵跃广角行动大片首屏",
      nameEn: "Blue-Sky Action Campaign Hero",
      noteZh: "极具动势的户外纵跃摄影配厚重全大写粗黑标语与标志性陶土橙（#CD4C20）直角 BESTSELLERS 按钮。",
      noteEn: "Dynamic outdoor leap photography anchored by heavy uppercase display type and a crisp terracotta (#CD4C20) rectangular CTA."
    },
    {
      id: "bellroy-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 700px (y: 1020px)",
      img: "/catalog/bellroy/sections/03-pillars.webp",
      nameZh: "图纸网格使命宣言与四场景卡",
      nameEn: "Drafting-Grid 4 Lifestyle Pillars",
      noteZh: "工业设计图纸方格底纹承载精炼品牌宣言与四张大圆角高质感摄影场景卡片（出行/办公/数码/日常）。",
      noteEn: "Subtle engineering graph-paper grid supporting the owl mission statement and 4 rounded editorial lifestyle cards."
    },
    {
      id: "bellroy-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 770px (y: 1690px)",
      img: "/catalog/bellroy/sections/04-bestsellers.webp",
      nameZh: "多色圆点棚拍畅销单品带",
      nameEn: "Color-Swatch Bestsellers Row",
      noteZh: "陶土橙激活标签下横向排布三张浅灰（#F7F7F7）无框棚拍单品卡，清晰列示售价、真实配色点与容量参数。",
      noteEn: "Terracotta-accented category tabs over borderless #F7F7F7 studio cards displaying prices, multi-color dots, and carry specs."
    },
    {
      id: "bellroy-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 710px (y: 2410px)",
      img: "/catalog/bellroy/sections/05-collections.webp",
      nameZh: "五大产品线垂直画报矩阵",
      nameEn: "5-Collection Vertical Lookbook",
      noteZh: "五张等高圆角自然光实景画报分别以专属字体标志诠释 Transit、Lite、Tokyo、Venture 与 Classic 五大风格线。",
      noteEn: "Five equal-height vertical campaign cards distinguishing Transit, Lite, Tokyo, Venture, and Classic with custom series typography."
    },
    {
      id: "bellroy-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 779px (y: 5130px)",
      img: "/catalog/bellroy/sections/06-footer.webp",
      nameZh: "新品订阅条与深炭黑 B-Corp 页脚",
      nameEn: "Release Signup & B-Corp Footer",
      noteZh: "浅灰订阅表单自然衔接深炭黑（#2B2B2B）四列商城目录，底左醒目印刻 Certified B Corporation 环保认证章。",
      noteEn: "Light newsletter strip descending into a dark charcoal (#2B2B2B) 4-column sitemap stamped with the Certified B-Corp seal."
    }
  ],
  measuredColors: [
    { roleZh: "暖灰棚拍商品底", roleEn: "Studio Light Gray", cssVar: "--brand-surface", hex: "#F7F7F7", share: "68.4%" },
    { roleZh: "纯净白画布底", roleEn: "Pure White Canvas", cssVar: "--brand-canvas", hex: "#FFFFFF", share: "19.8%" },
    { roleZh: "深炭黑页脚层", roleEn: "Charcoal Footer Ink", cssVar: "--brand-ink", hex: "#2B2B2B", share: "6.4%" },
    { roleZh: "森林石板公告色", roleEn: "Forest Slate Strip", cssVar: "--brand-forest", hex: "#35504D", share: "2.9%" },
    { roleZh: "陶土橙品牌焦点", roleEn: "Terracotta Orange", cssVar: "--brand-accent", hex: "#CD4C20", share: "1.6%" },
    { roleZh: "暖灰分隔线", roleEn: "Drafting Hairline", cssVar: "--brand-border", hex: "#E2E2E2", share: "0.9%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "GT Ultra",
      freeAlternative: "Space Grotesk",
      size: "60px",
      weight: "900",
      lineHeight: "62px (1.03)",
      tracking: "-0.02em",
      cssSnippet: 'font-family: "Space Grotesk", sans-serif; font-size: 60px; font-weight: 800; line-height: 1.03; letter-spacing: -0.02em; color: #FFFFFF;'
    },
    {
      level: "H2 Section",
      detectedFamily: "GT Ultra",
      freeAlternative: "Space Grotesk",
      size: "32px",
      weight: "400",
      lineHeight: "40px (1.25)",
      tracking: "-0.01em",
      cssSnippet: 'font-family: "Space Grotesk", sans-serif; font-size: 32px; font-weight: 400; line-height: 1.25; letter-spacing: -0.01em; color: #1F1F1F;'
    },
    {
      level: "H3 Card Title",
      detectedFamily: "GT Ultra",
      freeAlternative: "Space Grotesk",
      size: "16px",
      weight: "700",
      lineHeight: "22px (1.38)",
      tracking: "0em",
      cssSnippet: 'font-family: "Space Grotesk", sans-serif; font-size: 16px; font-weight: 700; line-height: 1.38; color: #2B2B2B;'
    },
    {
      level: "Body Copy",
      detectedFamily: "GT Ultra",
      freeAlternative: "Space Grotesk",
      size: "14px",
      weight: "400",
      lineHeight: "21px (1.50)",
      tracking: "0.01em",
      cssSnippet: 'font-family: "Space Grotesk", sans-serif; font-size: 14px; font-weight: 400; line-height: 1.5; letter-spacing: 0.01em; color: #555555;'
    },
    {
      level: "Code & Meta",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "600",
      lineHeight: "16px (1.33)",
      tracking: "0.06em",
      cssSnippet: 'font-family: "JetBrains Mono", monospace; font-size: 12px; font-weight: 600; line-height: 1.33; letter-spacing: 0.06em; color: #CD4C20;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "森林绿顶条与纯白零售导航（144px）",
      targetEn: "Forest Strip & White Retail Nav",
      radius: "0px",
      border: "1px solid #EAEAEA",
      shadow: "none",
      extra: "height: 144px · strip: #35504D · nav: #FFFFFF",
      cssSnippet: "height: 144px; background: #FFFFFF; border-bottom: 1px solid #EAEAEA;"
    },
    {
      targetZh: "陶土橙微圆角行动钮（BESTSELLERS）",
      targetEn: "Terracotta Squared Retail CTA",
      radius: "4px",
      border: "none",
      shadow: "none",
      extra: "height: 42px · padding: 0 22px · bg: #CD4C20",
      cssSnippet: "height: 42px; padding: 0 22px; border-radius: 4px; background: #CD4C20; color: #FFFFFF; font-weight: 700; letter-spacing: 0.04em;"
    },
    {
      targetZh: "暖灰无框棚拍单品 SKU 卡",
      targetEn: "Studio Gray Product SKU Tile",
      radius: "8px",
      border: "none",
      shadow: "none",
      extra: "padding: 20px · bg: #F7F7F7 · color swatch dots",
      cssSnippet: "padding: 20px; border-radius: 8px; border: none; background: #F7F7F7;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "陶土橙品牌主按钮",
      targetEn: "Terracotta Primary CTA",
      restBg: "#CD4C20",
      restBorder: "#CD4C20",
      restColor: "#FFFFFF",
      hoverBg: "#B33E16",
      hoverBorder: "#B33E16",
      hoverColor: "#FFFFFF",
      transition: "160ms ease",
      cssSnippet: ".bellroy-cta { background: #CD4C20; color: #FFFFFF; border-radius: 4px; transition: background-color 160ms ease; }\n.bellroy-cta:hover { background: #B33E16; }"
    },
    {
      targetZh: "品类标签筛选按钮",
      targetEn: "Category Filter Pill",
      restBg: "#FFFFFF",
      restBorder: "#E2E2E2",
      restColor: "#2B2B2B",
      hoverBg: "#F7F7F7",
      hoverBorder: "#2B2B2B",
      hoverColor: "#2B2B2B",
      transition: "150ms ease",
      cssSnippet: ".bellroy-filter { background: #FFFFFF; color: #2B2B2B; border: 1px solid #E2E2E2; border-radius: 4px; transition: background-color 150ms ease, border-color 150ms ease; }\n.bellroy-filter:hover { background: #F7F7F7; border-color: #2B2B2B; }"
    }
  ]
};
