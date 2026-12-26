import type { CatalogScrapedData } from "@/core/design-md";

export const publicComScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://public.com/",
      desktopImg: "/catalog/public-com/pages/home-desktop.jpg",
      mobileImg: "/catalog/public-com/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纯白极简顶部导航栏",
          nameEn: "Minimalist White Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "64px 纯白顶栏承载双圆点 Public 标志、投资资产导航与全圆角纯黑 Get started 按钮。",
          noteEn: "Clean 64px top bar holding the Public dot-mark wordmark, asset links, and pill Get started CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.5 },
            mobile: { topPct: 0, heightPct: 0.35 }
          }
        },
        {
          index: "02",
          nameZh: "衬线投资首屏与资产索引带",
          nameEn: "Editorial Hero & Asset Index",
          layoutZh: "左标右摄影",
          layoutEn: "Split Hero",
          noteZh: "48px Denton 细衬线主标 The investing platform for the agentic age 配纯黑胶囊按钮与全资产关键词索引。",
          noteEn: "48px slender Denton serif headline paired with a 100px-radius black CTA and horizontal asset-class index.",
          bounds: {
            desktop: { topPct: 0.5, heightPct: 14.5 },
            mobile: { topPct: 0.35, heightPct: 12.65 }
          }
        },
        {
          index: "03",
          nameZh: "Alpha AI 投资副驾介绍区",
          nameEn: "Alpha AI Investing Chapter",
          layoutZh: "居中图文带",
          layoutEn: "Centered Stage",
          noteZh: "纯净白与浅灰底板展示 AI 投研对话与股票/债券/期权多资产研究卡片。",
          noteEn: "Clean light-neutral showcase detailing Alpha AI research conversations and multi-asset insights.",
          bounds: {
            desktop: { topPct: 15.0, heightPct: 18.0 },
            mobile: { topPct: 13.0, heightPct: 18.0 }
          }
        },
        {
          index: "04",
          nameZh: "纯黑活跃交易暗黑舞台",
          nameEn: "Active Trading Dark Stage",
          layoutZh: "暗黑终端带",
          layoutEn: "Dark Terminal",
          noteZh: "通栏 #000000 曜石黑舞台凸显期权策略与实时行情分析卡片。",
          noteEn: "Full-bleed #000000 stage spotlighting pro options tooling and real-time order analytics.",
          bounds: {
            desktop: { topPct: 33.0, heightPct: 24.0 },
            mobile: { topPct: 31.0, heightPct: 25.0 }
          }
        },
        {
          index: "05",
          nameZh: "安全托管与账户迁移模块",
          nameEn: "Security & Account Transfer",
          layoutZh: "暗白对比带",
          layoutEn: "Trust + Action",
          noteZh: "高反差深黑安全保障与 $10,000 账户转入补贴白底卡形成节奏转换。",
          noteEn: "High-contrast security proofs paired with a crisp white brokerage-transfer callout card.",
          bounds: {
            desktop: { topPct: 57.0, heightPct: 21.0 },
            mobile: { topPct: 56.0, heightPct: 19.0 }
          }
        },
        {
          index: "06",
          nameZh: "多列导航页脚与监管披露",
          nameEn: "Sitemap Footer & Disclosures",
          layoutZh: "灰白披露脚",
          layoutEn: "Legal Footer",
          noteZh: "清爽浅灰多列站点地图下方整齐呈现 App Store 入口、FINRA BrokerCheck 与合规条款。",
          noteEn: "Structured light sitemap footer ending cleanly with app badges and FINRA regulatory disclosures.",
          bounds: {
            desktop: { topPct: 78.0, heightPct: 22.0 },
            mobile: { topPct: 75.0, heightPct: 25.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "public-com-sec-01",
      index: "01",
      nameZh: "优雅衬线投资平台首屏",
      nameEn: "Editorial Serif Investing Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/public-com/sections/01-section.webp",
      noteZh: "300 纤细字重 Denton 衬线搭配全圆角纯黑胶囊按钮，尽显新一代券商克制气质。",
      noteEn: "Light-weight Denton serif typography anchored by a full-pill pure-black CTA."
    },
    {
      id: "public-com-sec-02",
      index: "02",
      nameZh: "多资产类别索引横带",
      nameEn: "Multi-Asset Class Index",
      selector: "<section>",
      bbox: "1440 × 609px (y: 1040px)",
      img: "/catalog/public-com/sections/02-section.webp",
      noteZh: "居中大号排列 Stocks / Bonds / Options / Crypto / ETFs 等全部交易品类。",
      noteEn: "Typographic directory indexing stocks, bonds, options, crypto, and treasury accounts."
    },
    {
      id: "public-com-sec-03",
      index: "03",
      nameZh: "Alpha AI 投研助手导语带",
      nameEn: "Alpha AI Experience Band",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1649px)",
      img: "/catalog/public-com/sections/03-section.webp",
      noteZh: "宽敞 #FFFFFF 纯白留白聚焦 AI 辅助投资理念，视觉纯粹冷静。",
      noteEn: "Generous white breathing room spotlighting integrated AI investment research."
    },
    {
      id: "public-com-sec-04",
      index: "04",
      nameZh: "曜石黑活跃交易专业舞台",
      nameEn: "Active Trading Obsidian Stage",
      selector: "<section>",
      bbox: "1440 × 840px (y: 4257px)",
      img: "/catalog/public-com/sections/04-section.webp",
      noteZh: "纯黑画布衬托青蓝微光数据卡片与极细边框，专业感十足。",
      noteEn: "Stark #000000 canvas framing precision trading cards and subtle hairline metrics."
    },
    {
      id: "public-com-sec-05",
      index: "05",
      nameZh: "高质感双栏功能亮点卡片",
      nameEn: "Dual Feature Chart Cards",
      selector: "<section>",
      bbox: "1440 × 840px (y: 5200px)",
      img: "/catalog/public-com/sections/05-section.webp",
      noteZh: "冰灰底板展示收益曲线与投资组合工具，排版清晰克制。",
      noteEn: "Cool mist #F3F6F9 cards illustrating yield curves and portfolio tools cleanly."
    },
    {
      id: "public-com-sec-06",
      index: "06",
      nameZh: "转入奖励与行动号召模块",
      nameEn: "Transfer Match Promo Band",
      selector: "<section>",
      bbox: "1440 × 439px (y: 7134px)",
      img: "/catalog/public-com/sections/06-section.webp",
      noteZh: "精炼居中排版突出高达 $10,000 转仓匹配激励，干净利落。",
      noteEn: "Centered editorial callout highlighting portfolio transfer incentives."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白全局主画布",
      roleEn: "Pure White Canvas",
      cssVar: "--pub-canvas",
      hex: "#FFFFFF",
      share: "34.0%"
    },
    {
      roleZh: "曜石黑暗黑交易舞台",
      roleEn: "Obsidian Dark Stage",
      cssVar: "--pub-black",
      hex: "#000000",
      share: "24.8%"
    },
    {
      roleZh: "柔和雪白辅助底色",
      roleEn: "Soft White Surface",
      cssVar: "--pub-soft",
      hex: "#FAFAFA",
      share: "23.5%"
    },
    {
      roleZh: "冷雾蓝灰图表卡片底",
      roleEn: "Cool Mist Surface",
      cssVar: "--pub-mist",
      hex: "#F3F6F9",
      share: "17.1%"
    },
    {
      roleZh: "深炭灰次级暗底文字",
      roleEn: "Charcoal Neutral",
      cssVar: "--pub-charcoal",
      hex: "#262626",
      share: "0.4%"
    },
    {
      roleZh: "深海钴蓝品牌强调点",
      roleEn: "Cobalt Dot Accent",
      cssVar: "--pub-cobalt",
      hex: "#0038FF",
      share: "0.2%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Denton",
      freeAlternative: "Newsreader",
      size: "48px",
      weight: "300",
      lineHeight: "54px (1.13)",
      tracking: "-0.02em",
      cssSnippet: 'font-family: "Newsreader", Georgia, serif; font-size: 48px; font-weight: 400; line-height: 1.13; letter-spacing: -0.02em; color: #000000;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Denton",
      freeAlternative: "Newsreader",
      size: "80px",
      weight: "300",
      lineHeight: "80px (1.00)",
      tracking: "-0.025em",
      cssSnippet: 'font-family: "Newsreader", Georgia, serif; font-size: 80px; font-weight: 400; line-height: 1.0; letter-spacing: -0.025em; color: #000000;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Invest Pro",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #525B66;'
    },
    {
      level: "Code & Meta",
      detectedFamily: "monospace",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "500",
      lineHeight: "16px (1.33)",
      tracking: "0.02em",
      cssSnippet: 'font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 12px; font-weight: 500; font-variant-numeric: tabular-nums; color: #0038FF;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "全圆角纯黑主按钮（Get started）",
      targetEn: "Black Full-Pill Primary CTA",
      radius: "100px",
      border: "1px solid #000000",
      shadow: "none",
      extra: "height: 56px · padding: 0 40px",
      cssSnippet: "height: 56px; padding: 0 40px; border-radius: 100px; background: #000000; color: #FFFFFF; font-size: 16px; font-weight: 500;"
    },
    {
      targetZh: "冷雾蓝灰资产图表卡片",
      targetEn: "Cool Mist Chart Card",
      radius: "16px",
      border: "1px solid #E1E7EE",
      shadow: "none",
      extra: "background: #F3F6F9 · crisp flat",
      cssSnippet: "border-radius: 16px; background: #F3F6F9; border: 1px solid #E1E7EE; padding: 28px;"
    },
    {
      targetZh: "曜石黑活跃交易终端面板",
      targetEn: "Obsidian Terminal Feature Card",
      radius: "16px",
      border: "1px solid #262626",
      shadow: "none",
      extra: "background: #000000 · high contrast",
      cssSnippet: "border-radius: 16px; background: #000000; border: 1px solid #262626; padding: 32px; color: #FFFFFF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯黑全圆角主按钮",
      targetEn: "Black Pill Primary CTA",
      restBg: "#000000",
      restBorder: "#000000",
      restColor: "#FFFFFF",
      hoverBg: "#0038FF",
      hoverBorder: "#0038FF",
      hoverColor: "#FFFFFF",
      transition: "200ms ease",
      cssSnippet: ".pub-btn { background: #000000; color: #FFFFFF; border-radius: 100px; transition: all 200ms ease; }\n.pub-btn:hover { background: #0038FF; border-color: #0038FF; }"
    },
    {
      targetZh: "浅底细线胶囊次级按钮",
      targetEn: "Mist Outline Pill",
      restBg: "transparent",
      restBorder: "#D0D7E0",
      restColor: "#000000",
      hoverBg: "#F3F6F9",
      hoverBorder: "#000000",
      hoverColor: "#000000",
      transition: "200ms ease",
      cssSnippet: ".pub-ghost { border: 1px solid #D0D7E0; color: #000000; border-radius: 100px; transition: all 200ms ease; }\n.pub-ghost:hover { background: #F3F6F9; border-color: #000000; }"
    }
  ]
};
