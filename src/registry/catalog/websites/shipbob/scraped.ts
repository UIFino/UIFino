import type { CatalogScrapedData } from "@/core/design-md";

export const shipbobScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1380px",
  pages: [
    {
      id: "home",
      titleZh: "品牌首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.shipbob.com/",
      desktopImg: "/catalog/shipbob/pages/home-desktop.jpg",
      mobileImg: "/catalog/shipbob/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纯白多列主导航栏",
          nameEn: "Clean White Global Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 72px，左置等距立方体 ShipBob 标志、居中产品方案与仓库频道，右置登录与皇家蓝报价胶囊钮。",
          noteEn: "72px white navigation bar pairing the isometric cube logo with links and the royal-blue quote CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.8 },
            mobile: { topPct: 0, heightPct: 0.49 }
          }
        },
        {
          index: "02",
          nameZh: "宝蓝双栏首屏与行业卡",
          nameEn: "Split Hero & Industry Cards",
          layoutZh: "左文右面板",
          layoutEn: "Split Hero + Cards",
          noteZh: "左侧 54px 深靛青大标配主次双钮，右侧实景与库存界面叠层，下方紧接消费品垂直行业卡片。",
          noteEn: "Split hero uniting bold midnight-indigo headlines with warehouse UI previews above vertical industry cards.",
          bounds: {
            desktop: { topPct: 0.8, heightPct: 19.2 },
            mobile: { topPct: 0.49, heightPct: 15.51 }
          }
        },
        {
          index: "03",
          nameZh: "端到端履约平台演示区",
          nameEn: "End-to-End Fulfillment Showcase",
          layoutZh: "图文交替排",
          layoutEn: "Alternating Split",
          noteZh: "浅冰蓝与纯白交替展示订单路由、两日达履约时效以及可视化商家后台看板。",
          noteEn: "Alternating cool-sky and white bands detailing order routing, 2-day shipping, and live inventory controls.",
          bounds: {
            desktop: { topPct: 20, heightPct: 21.5 },
            mobile: { topPct: 16, heightPct: 20 }
          }
        },
        {
          index: "04",
          nameZh: "生态集成图标墙与四步流程",
          nameEn: "50+ Integrations & How It Works",
          layoutZh: "徽标加步骤",
          layoutEn: "Icons + Steps",
          noteZh: "居中排列 50+ 电商平台与应用图标，下方分步拆解接入仓库、库存分布与极速发货链路。",
          noteEn: "Centered 50+ ecommerce app integrations strip followed by a concise step-by-step fulfillment timeline.",
          bounds: {
            desktop: { topPct: 41.5, heightPct: 22.5 },
            mobile: { topPct: 36, heightPct: 26 }
          }
        },
        {
          index: "05",
          nameZh: "全球仓库网络与客户见证",
          nameEn: "Global Network & Proof Cards",
          layoutZh: "地图加口碑",
          layoutEn: "Network + Proof",
          noteZh: "展示北美与全球分仓实景及头部消费品牌增长见证卡片。",
          noteEn: "Global fulfillment center map and cards paired with authentic merchant testimonial stories.",
          bounds: {
            desktop: { topPct: 64, heightPct: 24.77 },
            mobile: { topPct: 62, heightPct: 21.77 }
          }
        },
        {
          index: "06",
          nameZh: "午夜靛青转化幕与页脚",
          nameEn: "Midnight-Indigo Footer",
          layoutZh: "靛青多列脚",
          layoutEn: "Indigo Footer",
          noteZh: "整块 #0A083B 深靛青收束咨询入口、五列产品与全球资源链接以及底层合规徽章。",
          noteEn: "Solid #0A083B midnight-indigo footer anchoring the quote CTA, 5 link columns, and compliance seals.",
          bounds: {
            desktop: { topPct: 88.77, heightPct: 11.23 },
            mobile: { topPct: 83.77, heightPct: 16.23 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "shipbob-sec-01",
      index: "01",
      nameZh: "纯白导航与宝蓝双栏首屏",
      nameEn: "White Navbar & Split Hero",
      selector: "<article>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/shipbob/sections/01-article.webp",
      noteZh: "清爽白底配合 #0A083B 粗体主标、双胶囊操作钮与实景仓配叠加界面，信任感极强。",
      noteEn: "Clean white hero pairing midnight-indigo typography with live warehouse and order dashboard mockups."
    },
    {
      id: "shipbob-sec-02",
      index: "02",
      nameZh: "端到端履约与两日达面板",
      nameEn: "Fulfillment & 2-Day Shipping Band",
      selector: "<section>",
      bbox: "1440 × 820px (y: 1800px)",
      img: "/catalog/shipbob/sections/02-fulfillment.webp",
      noteZh: "清透 #F3F6FF 冰蓝底面承托分仓发货优势说明与简洁功能模块。",
      noteEn: "Soft #F3F6FF cool-sky band presenting end-to-end fulfillment automation and shipping speed."
    },
    {
      id: "shipbob-sec-03",
      index: "03",
      nameZh: "生态集成图标带与接入步骤",
      nameEn: "50+ Integrations & Steps Grid",
      selector: "<section>",
      bbox: "1440 × 820px (y: 3700px)",
      img: "/catalog/shipbob/sections/03-integrations.webp",
      noteZh: "高留白展示 Shopify/Amazon 等生态无缝衔接及四步快速上线指引。",
      noteEn: "Airy layout displaying ecommerce marketplace integrations and a structured onboarding flow."
    },
    {
      id: "shipbob-sec-04",
      index: "04",
      nameZh: "午夜靛青五列企业页脚",
      nameEn: "Midnight-Indigo 5-Col Footer",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 7943px)",
      img: "/catalog/shipbob/sections/04-footer.webp",
      noteZh: "整块 #0A083B 深靛青收束咨询入口、多列目录与品牌等距标志。",
      noteEn: "Authoritative #0A083B footer consolidating the demo prompt, 5 link groups, and cube mark."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯白主体画布",
      roleEn: "Primary White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "64.9%"
    },
    {
      roleZh: "清透冰蓝次级底",
      roleEn: "Cool Sky Surface",
      cssVar: "--brand-surface",
      hex: "#F3F6FF",
      share: "27.1%"
    },
    {
      roleZh: "浅雾蓝按钮微底",
      roleEn: "Soft Tint Elevated",
      cssVar: "--brand-elevated",
      hex: "#F2F4FD",
      share: "5.2%"
    },
    {
      roleZh: "午夜靛青主墨与页脚",
      roleEn: "Midnight Indigo Ink",
      cssVar: "--brand-ink",
      hex: "#0A083B",
      share: "1.5%"
    },
    {
      roleZh: "皇家宝蓝品牌焦点",
      roleEn: "Royal Blue Accent",
      cssVar: "--brand-accent",
      hex: "#175CFF",
      share: "0.8%"
    },
    {
      roleZh: "中性灰蓝说明字",
      roleEn: "Muted Slate Copy",
      cssVar: "--brand-muted",
      hex: "#57586E",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Neurial Grotesk",
      freeAlternative: "Plus Jakarta Sans",
      size: "54px",
      weight: "700",
      lineHeight: "64.8px (1.20)",
      tracking: "-1.08px (-0.02em)",
      cssSnippet: 'font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 54px; font-weight: 700; line-height: 1.2; letter-spacing: -0.02em; color: #0A083B;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Neurial Grotesk",
      freeAlternative: "Plus Jakarta Sans",
      size: "48px",
      weight: "700",
      lineHeight: "57.6px (1.20)",
      tracking: "-0.72px (-0.015em)",
      cssSnippet: 'font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 48px; font-weight: 700; line-height: 1.2; letter-spacing: -0.015em; color: #0A083B;'
    },
    {
      level: "Body & Meta",
      detectedFamily: "Inter",
      freeAlternative: "IBM Plex Mono",
      size: "15px",
      weight: "400",
      lineHeight: "24px (1.60)",
      tracking: "0px",
      cssSnippet: 'font-family: "IBM Plex Mono", ui-monospace, monospace; font-size: 15px; font-weight: 400; color: #57586E;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "皇家宝蓝全圆角按钮（Get a Quote）",
      targetEn: "Royal Blue Pill CTA",
      radius: "9999px",
      border: "none",
      shadow: "none",
      extra: "height: 56px · padding: 0 24px",
      cssSnippet: "height: 56px; padding: 0 24px; border-radius: 9999px; background: #175CFF; color: #FFFFFF; font-size: 15px; font-weight: 600;"
    },
    {
      targetZh: "浅雾蓝次级胶囊按钮",
      targetEn: "Soft Sky Ghost Pill",
      radius: "9999px",
      border: "1px solid #DCE3F7",
      shadow: "none",
      extra: "background: #F2F4FD · color: #175CFF",
      cssSnippet: "background: #F2F4FD; color: #175CFF; border: 1px solid #DCE3F7; border-radius: 9999px; padding: 0 24px; height: 56px;"
    },
    {
      targetZh: "冰蓝圆角履约展示框",
      targetEn: "Rounded Sky Showcase Card",
      radius: "12px",
      border: "1px solid #DCE3F7",
      shadow: "none",
      extra: "background: #F3F6FF · overflow: hidden",
      cssSnippet: "background: #F3F6FF; border: 1px solid #DCE3F7; border-radius: 12px; overflow: hidden;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "皇家宝蓝主按钮（Get a Quote）",
      targetEn: "Royal Blue Primary CTA",
      restBg: "#175CFF",
      restBorder: "#175CFF",
      restColor: "#FFFFFF",
      hoverBg: "#0E46CC",
      hoverBorder: "#0E46CC",
      hoverColor: "#FFFFFF",
      transition: "200ms ease",
      cssSnippet: ".sb-cta { background: #175CFF; color: #FFFFFF; border-radius: 9999px; transition: background-color 200ms ease; }\n.sb-cta:hover { background: #0E46CC; }"
    },
    {
      targetZh: "浅雾蓝次级胶囊钮",
      targetEn: "Soft Sky Secondary Pill",
      restBg: "#F2F4FD",
      restBorder: "#DCE3F7",
      restColor: "#175CFF",
      hoverBg: "#175CFF",
      hoverBorder: "#175CFF",
      hoverColor: "#FFFFFF",
      transition: "200ms ease",
      cssSnippet: ".sb-ghost { background: #F2F4FD; color: #175CFF; border: 1px solid #DCE3F7; border-radius: 9999px; transition: all 200ms ease; }\n.sb-ghost:hover { background: #175CFF; color: #FFFFFF; }"
    }
  ]
};
