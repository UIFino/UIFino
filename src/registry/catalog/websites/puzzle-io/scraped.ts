import type { CatalogScrapedData } from "@/core/design-md";

export const puzzleIoScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1308px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://puzzle.io/",
      desktopImg: "/catalog/puzzle-io/pages/home-desktop.jpg",
      mobileImg: "/catalog/puzzle-io/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "公告横幅与米白细线顶栏",
          nameEn: "Announcement Strip & Cream Navbar",
          layoutZh: "通告加单栏",
          layoutEn: "Banner + Nav",
          noteZh: "顶部 40px 浅紫 Puzzle 2.0 公告条衔接 79px #F5F5F1 暖米白导航栏，左置标志性薄荷绿圆 Puzzle 标，右侧放置黑框登录与高亮薄荷胶囊 CTA。",
          noteEn: "40px lavender Puzzle 2.0 announcement strip above a 79px #F5F5F1 warm-cream navbar pairing the mint Puzzle emblem with hairline actions.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.05 },
            mobile: { topPct: 0, heightPct: 0.7 }
          }
        },
        {
          index: "02",
          nameZh: "双栏首屏与四列业绩条",
          nameEn: "Split Hero & 4-Stat Strip",
          layoutZh: "双栏加四列",
          layoutEn: "Hero + 4 Stats",
          noteZh: "左侧 General Sans 主标题搭配财务实景视频缩略图，下方紧接细线四等分 10,000+ / 85-90% / Up to 50% / 12,500+ 等宽指标行与客户标志条。",
          noteEn: "Left-aligned headline opposite a crisp accounting scene preview, anchored by a 4-column hairline KPI strip (10,000+, 85-90%, Up to 50%, 12,500+).",
          bounds: {
            desktop: { topPct: 1.05, heightPct: 10.45 },
            mobile: { topPct: 0.7, heightPct: 9.3 }
          }
        },
        {
          index: "03",
          nameZh: "深梅紫交互账务功能舞台",
          nameEn: "Deep Plum Interactive Stack",
          layoutZh: "深紫双列卡",
          layoutEn: "Plum Feature Grid",
          noteZh: "通栏切入 #2B1454 深梅紫高反差暗段，以纯净白底直角内卡片与淡紫边线系统展示 AI 记账、分类、对账与月结自动化界面。",
          noteEn: "Full-bleed #2B1454 deep-plum stage framing crisp white UI cards for automated categorization, reconciliation, and month-end close.",
          bounds: {
            desktop: { topPct: 11.5, heightPct: 24.0 },
            mobile: { topPct: 10.0, heightPct: 25.5 }
          }
        },
        {
          index: "04",
          nameZh: "浅紫薄荷自助与托管方案",
          nameEn: "Lavender & Mint Plan Matrix",
          layoutZh: "双色方案卡",
          layoutEn: "2-Tone Plan Cards",
          noteZh: "浅薰衣草紫与清新薄荷绿（#61F6B0）平铺卡片直观区分纯软件自助、人工复核与全托管做账三大服务层级。",
          noteEn: "Soft lavender and #61F6B0 mint flat panels clearly contrasting self-serve software, expert review, and fully managed bookkeeping tiers.",
          bounds: {
            desktop: { topPct: 35.5, heightPct: 21.5 },
            mobile: { topPct: 35.5, heightPct: 22.5 }
          }
        },
        {
          index: "05",
          nameZh: "创业团队证言与博客洞察",
          nameEn: "Customer Stories & Insights",
          layoutZh: "三列图文墙",
          layoutEn: "3-Col Editorial",
          noteZh: "纯白底板上三列纪实人像视频与产品更新指南卡片整齐排布，强化初创财务社区亲和力。",
          noteEn: "Clean 3-column grid of founder testimonials and editorial accounting guides on pure white.",
          bounds: {
            desktop: { topPct: 57.0, heightPct: 22.0 },
            mobile: { topPct: 58.0, heightPct: 24.0 }
          }
        },
        {
          index: "06",
          nameZh: "深梅紫转化与薄荷标页脚",
          nameEn: "Plum CTA & White Sitemap Footer",
          layoutZh: "紫带加页脚",
          layoutEn: "Plum CTA + Foot",
          noteZh: "以深梅紫 Accurate Books 居中横幅承托转换按钮，文末落入带大号薄荷绿标 Puzzle 的五列清爽白底页脚。",
          noteEn: "Deep-plum closing conversion banner flowing into a tidy 5-column white footer anchored by the mint Puzzle logotype.",
          bounds: {
            desktop: { topPct: 79.0, heightPct: 21.0 },
            mobile: { topPct: 82.0, heightPct: 18.0 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://puzzle.io/pricing",
      desktopImg: "/catalog/puzzle-io/pages/pricing-desktop.webp",
      mobileImg: "/catalog/puzzle-io/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "公告横幅与米白细线顶栏",
          nameEn: "Announcement Strip & Cream Navbar",
          layoutZh: "通告加单栏",
          layoutEn: "Banner + Nav",
          noteZh: "跨定价页保持一致的 40px 公告条与 79px 暖米白细线顶栏。",
          noteEn: "Consistent 40px announcement strip and 79px cream navbar across pricing.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.16 },
            mobile: { topPct: 0, heightPct: 1.69 }
          }
        },
        {
          index: "02",
          nameZh: "细线框多档计费与记账卡",
          nameEn: "Hairline Software & Service Tiers",
          layoutZh: "三栏定价卡",
          layoutEn: "Pricing Tiers",
          noteZh: "居中标题下并排展示免费/增长/企业软件档与专业会计记账包（$171 起），采用极简 0px–4px 直角细线框区分。",
          noteEn: "Centered pricing header above clean hairline-ruled software and managed bookkeeping cards ($171 starting).",
          bounds: {
            desktop: { topPct: 2.16, heightPct: 39.0 },
            mobile: { topPct: 1.69, heightPct: 44.46 }
          }
        },
        {
          index: "03",
          nameZh: "万人信赖徽标与能力带",
          nameEn: "Trust Logos & Automation Strip",
          layoutZh: "徽标加三列",
          layoutEn: "Logos + 3-Col",
          noteZh: "10,000+ 客户单色徽标行与 Real-time books 三列特性摘要。",
          noteEn: "Monochrome customer logo strip paired with a concise 3-column automation summary.",
          bounds: {
            desktop: { topPct: 41.16, heightPct: 12.41 },
            mobile: { topPct: 46.15, heightPct: 13.56 }
          }
        },
        {
          index: "04",
          nameZh: "深梅紫转化横幅与问答",
          nameEn: "Plum Conversion & FAQ List",
          layoutZh: "横幅加问答",
          layoutEn: "CTA + FAQs",
          noteZh: "深梅紫全幅转化横幅直接衔接单栏细线折叠计费常见问题。",
          noteEn: "Deep-plum CTA banner leading directly into a clean single-column hairline FAQ accordion.",
          bounds: {
            desktop: { topPct: 53.57, heightPct: 31.7 },
            mobile: { topPct: 59.71, heightPct: 27.33 }
          }
        },
        {
          index: "05",
          nameZh: "薄荷徽标白底五列页脚",
          nameEn: "White 5-Column Sitemap Footer",
          layoutZh: "五列白底脚",
          layoutEn: "5-Col Footer",
          noteZh: "洁净暖白底板按五列清晰归档产品、会计师门户与法律信息。",
          noteEn: "Warm white 5-column footer organizing product, accountant, and legal sitemap links.",
          bounds: {
            desktop: { topPct: 85.27, heightPct: 14.73 },
            mobile: { topPct: 87.04, heightPct: 12.96 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "puzzle-io-sec-01",
      index: "01",
      nameZh: "公告横幅与暖米细线导航",
      nameEn: "Announcement Strip & Cream Nav",
      selector: "<header>",
      bbox: "1440 × 119px (y: 0px)",
      img: "/catalog/puzzle-io/sections/01-header.webp",
      noteZh: "浅紫公告条与 #F5F5F1 暖米导航栏组合，薄荷绿圆 Puzzle 标成为极强品牌记忆点。",
      noteEn: "Lavender announcement strip paired with the #F5F5F1 cream navbar and iconic mint Puzzle emblem."
    },
    {
      id: "puzzle-io-sec-02",
      index: "02",
      nameZh: "双栏首屏与四列业绩条",
      nameEn: "Split Hero & 4-Column KPI Rail",
      selector: '<section class="hero-stage">',
      bbox: "1440 × 800px (y: 119px)",
      img: "/catalog/puzzle-io/sections/02-hero.webp",
      noteZh: "左标右图配 1px 细线四等分等宽数字条，首屏信息密度克制而充实。",
      noteEn: "Balanced headline/photo hero anchored by a 4-column hairline-ruled monospace KPI strip."
    },
    {
      id: "puzzle-io-sec-03",
      index: "03",
      nameZh: "深梅紫 AI 记账核心舞台",
      nameEn: "Deep Plum AI Accounting Stage",
      selector: '<section class="plum-stage">',
      bbox: "1440 × 960px (y: 1280px)",
      img: "/catalog/puzzle-io/sections/03-platform.webp",
      noteZh: "#2B1454 深梅紫画布中嵌入高对比纯白记账模块卡片，打破常规财务蓝白单调感。",
      noteEn: "High-contrast white product modules staged on a bold #2B1454 deep-plum canvas."
    },
    {
      id: "puzzle-io-sec-04",
      index: "04",
      nameZh: "薄荷绿与浅紫服务方案卡",
      nameEn: "Mint & Lavender Service Matrix",
      selector: '<section class="tier-cards">',
      bbox: "1440 × 900px (y: 3900px)",
      img: "/catalog/puzzle-io/sections/04-features.webp",
      noteZh: "柔和 #61F6B0 薄荷与 #E6DEF8 薰衣草扁平色块直观区分自助软件与专家托管账务。",
      noteEn: "Flat #61F6B0 mint and #E6DEF8 lavender color blocking contrasting software vs. managed close."
    },
    {
      id: "puzzle-io-sec-05",
      index: "05",
      nameZh: "深梅紫收尾转化横幅",
      nameEn: "Deep Plum Closing CTA Banner",
      selector: '<section class="cta-plum">',
      bbox: "1440 × 820px (y: 8900px)",
      img: "/catalog/puzzle-io/sections/05-cta.webp",
      noteZh: "居中大字标题配薄荷绿与线框双操作入口，强烈视觉锚点促成转化。",
      noteEn: "Centered plum conversion band punctuated by crisp mint and outline action buttons."
    },
    {
      id: "puzzle-io-sec-06",
      index: "06",
      nameZh: "暖白五列站点地图页脚",
      nameEn: "Warm White 5-Column Footer",
      selector: "<footer>",
      bbox: "1440 × 1405px (y: 9880px)",
      img: "/catalog/puzzle-io/sections/06-footer.webp",
      noteZh: "清爽无噪五列站点地图，左上方锚定薄荷圆标 Puzzle 徽章与社媒链接。",
      noteEn: "Airy 5-column white footer anchoring the mint Puzzle badge and legal links."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白全局主画布",
      roleEn: "Pure White Canvas",
      cssVar: "--puzzle-canvas",
      hex: "#FFFFFF",
      share: "44.0%"
    },
    {
      roleZh: "暖米白导航与细框底",
      roleEn: "Warm Cream Surface",
      cssVar: "--puzzle-cream",
      hex: "#F5F5F1",
      share: "20.5%"
    },
    {
      roleZh: "深梅紫高反差暗段底",
      roleEn: "Deep Plum Stage Band",
      cssVar: "--puzzle-plum",
      hex: "#2B1454",
      share: "18.2%"
    },
    {
      roleZh: "淡薰衣草卡片底色",
      roleEn: "Soft Lavender Surface",
      cssVar: "--puzzle-lavender",
      hex: "#E6DEF8",
      share: "9.1%"
    },
    {
      roleZh: "品牌薄荷绿点缀色",
      roleEn: "Mint Green Accent",
      cssVar: "--puzzle-mint",
      hex: "#61F6B0",
      share: "4.8%"
    },
    {
      roleZh: "曜石炭黑主文字墨色",
      roleEn: "Near-Black Primary Ink",
      cssVar: "--puzzle-ink",
      hex: "#0A0B0B",
      share: "3.4%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Generalsans Webfont",
      freeAlternative: "Plus Jakarta Sans",
      size: "52px",
      weight: "500",
      lineHeight: "58px (1.12)",
      tracking: "-0.02em",
      cssSnippet: 'font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 52px; font-weight: 500; line-height: 1.12; letter-spacing: -0.02em; color: #0A0B0B;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Generalsans Webfont",
      freeAlternative: "Plus Jakarta Sans",
      size: "39px",
      weight: "500",
      lineHeight: "46.44px (1.19)",
      tracking: "-0.015em",
      cssSnippet: 'font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 39px; font-weight: 500; line-height: 1.19; letter-spacing: -0.015em; color: #0A0B0B;'
    },
    {
      level: "Body Copy",
      detectedFamily: "sans-serif",
      freeAlternative: "Inter",
      size: "15px",
      weight: "400",
      lineHeight: "21px (1.40)",
      tracking: "0.01em",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 15px; font-weight: 400; line-height: 1.4; color: #525456;'
    },
    {
      level: "Code & Meta",
      detectedFamily: "JetBrainsMono",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "400",
      lineHeight: "18px (1.38)",
      tracking: "normal",
      cssSnippet: 'font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 13px; font-weight: 400; font-variant-numeric: tabular-nums; color: #0A0B0B;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "深梅紫主行动按钮（Get started）",
      targetEn: "Deep Plum Primary Button",
      radius: "4px",
      border: "1px solid #2B1454",
      shadow: "none",
      extra: "height: 44px · padding: 0 20px",
      cssSnippet: "height: 44px; padding: 0 20px; border-radius: 4px; background: #2B1454; border: 1px solid #2B1454; color: #FFFFFF; font-size: 14px;"
    },
    {
      targetZh: "薄荷绿高亮转化按钮",
      targetEn: "Mint Accent Conversion Button",
      radius: "4px",
      border: "1px solid #0A0B0B",
      shadow: "none",
      extra: "height: 44px · background: #61F6B0",
      cssSnippet: "height: 44px; padding: 0 20px; border-radius: 4px; background: #61F6B0; border: 1px solid #0A0B0B; color: #0A0B0B; font-size: 14px;"
    },
    {
      targetZh: "1px 细线直角财务数据卡片",
      targetEn: "Hairline Accounting Grid Card",
      radius: "4px",
      border: "1px solid #DCDCD6",
      shadow: "none",
      extra: "background: #FFFFFF · crisp ledger grid",
      cssSnippet: "border-radius: 4px; background: #FFFFFF; border: 1px solid #DCDCD6; padding: 24px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深梅紫主按钮",
      targetEn: "Primary Deep Plum Button",
      restBg: "#2B1454",
      restBorder: "#2B1454",
      restColor: "#FFFFFF",
      hoverBg: "#3D1F73",
      hoverBorder: "#3D1F73",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".puzzle-btn { background: #2B1454; color: #FFFFFF; border-radius: 4px; transition: background-color 150ms ease; }\n.puzzle-btn:hover { background: #3D1F73; }"
    },
    {
      targetZh: "薄荷绿行动按钮",
      targetEn: "Mint Green CTA Button",
      restBg: "#61F6B0",
      restBorder: "#0A0B0B",
      restColor: "#0A0B0B",
      hoverBg: "#49E39B",
      hoverBorder: "#0A0B0B",
      hoverColor: "#0A0B0B",
      transition: "150ms ease",
      cssSnippet: ".puzzle-mint { background: #61F6B0; border: 1px solid #0A0B0B; color: #0A0B0B; border-radius: 4px; transition: background-color 150ms ease; }\n.puzzle-mint:hover { background: #49E39B; }"
    }
  ]
};
