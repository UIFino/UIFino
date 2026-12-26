import type { CatalogScrapedData } from "@/core/design-md";

export const rechargeScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "品牌首页",
      titleEn: "Home",
      path: "/",
      url: "https://getrecharge.com/",
      desktopImg: "/catalog/recharge/pages/home-desktop.jpg",
      mobileImg: "/catalog/recharge/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "蓝底公告条与透明主导航栏",
          nameEn: "Promo Strip & Transparent Navbar",
          layoutZh: "公告加导航",
          layoutEn: "Strip + Nav Bar",
          noteZh: "高度 140px，顶部电光钴蓝公告条提示年度基准报告，下方暗底透明导航排布 Recharge 字标与预约演示胶囊钮。",
          noteEn: "140px combined top chrome uniting a cobalt announcement strip above the dark Recharge navigation bar.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.35 },
            mobile: { topPct: 0, heightPct: 1.35 }
          }
        },
        {
          index: "02",
          nameZh: "衬线黑幕首屏与产品推进墙",
          nameEn: "Serif Dark Hero & Feature Reel",
          layoutZh: "首屏加三卡",
          layoutEn: "Hero + 3 Cards",
          noteZh: "80px P22 Mackinac Pro 衬线标题与钴蓝胶囊主钮压阵暗调实景图，下方紧接三张新品更新卡片。",
          noteEn: "80px editorial serif hero with cobalt pill CTA above a dark horizontal trio of product release highlights.",
          bounds: {
            desktop: { topPct: 1.35, heightPct: 15.85 },
            mobile: { topPct: 1.35, heightPct: 11.45 }
          }
        },
        {
          index: "03",
          nameZh: "暖米底三大核心支柱卡片",
          nameEn: "Three Core Pillars on Ivory",
          layoutZh: "三列卡片墙",
          layoutEn: "3-Col Pillars",
          noteZh: "画面切入 #FCFAF9 暖米白画布，细线三列卡片清晰分解服务团队、创新能力与实测商业表现。",
          noteEn: "Airy #FCFAF9 ivory section presenting partnership, product innovation, and proven performance in 3 clean columns.",
          bounds: {
            desktop: { topPct: 17.2, heightPct: 7.3 },
            mobile: { topPct: 12.8, heightPct: 10.6 }
          }
        },
        {
          index: "04",
          nameZh: "全程陪跑数据与订阅产品套件",
          nameEn: "ROI Metrics & Unified Suite",
          layoutZh: "数据加套卡",
          layoutEn: "Metrics + Suite",
          noteZh: "纯黑底栏展示 $1B+ / 95%+ 关键指标，紧接暗灰圆框 Subscriptions、Loyalty 与 Support 三大产品模块。",
          noteEn: "Dark ROI metrics strip ($1B+, 95%+) transitioning into elevated charcoal cards for Subscriptions, Loyalty, and Support.",
          bounds: {
            desktop: { topPct: 24.5, heightPct: 28.5 },
            mobile: { topPct: 23.4, heightPct: 30.8 }
          }
        },
        {
          index: "05",
          nameZh: "客户增长收益与生态集成区",
          nameEn: "Revenue Proof & Tech Control",
          layoutZh: "图文加集成",
          layoutEn: "Proof + Controls",
          noteZh: "深浅穿插展示客户增长证言、可视化后台界面与面向开发者的 API 灵活控制能力。",
          noteEn: "Alternating dark/ivory proof bands showcasing brand case studies, admin flows, and headless developer control.",
          bounds: {
            desktop: { topPct: 53, heightPct: 26 },
            mobile: { topPct: 54.2, heightPct: 20.3 }
          }
        },
        {
          index: "06",
          nameZh: "Shopify 背书与品牌徽标墙",
          nameEn: "Shopify Ecosystem & Client Logos",
          layoutZh: "徽标加转化",
          layoutEn: "Logos + CTA",
          noteZh: "深黑画布展示 Made for Shopify 官方徽章、多行 DTC 客户标志以及 Partner with the best 底部转化幕。",
          noteEn: "Dark ecosystem trust panel highlighting Made for Shopify status, leading DTC logos, and closing demo CTA.",
          bounds: {
            desktop: { topPct: 79, heightPct: 11.8 },
            mobile: { topPct: 74.5, heightPct: 15.5 }
          }
        },
        {
          index: "07",
          nameZh: "纯黑多列企业页脚",
          nameEn: "Obsidian Multi-Column Footer",
          layoutZh: "黑底多列脚",
          layoutEn: "Dark Footer",
          noteZh: "整洁深黑页脚收束六组产品/方案/开发者目录、Recharge 徽标及底层隐私与法律链接。",
          noteEn: "Clean #000000 footer aligning 6 structured sitemap columns, the Recharge mark, and legal details.",
          bounds: {
            desktop: { topPct: 90.8, heightPct: 9.2 },
            mobile: { topPct: 90, heightPct: 10 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "recharge-sec-01",
      index: "01",
      nameZh: "蓝底通告与暗黑透明导航栏",
      nameEn: "Cobalt Strip & Dark Overlay Header",
      selector: "<header>",
      bbox: "1440 × 140px (y: 0px)",
      img: "/catalog/recharge/sections/01-header.webp",
      noteZh: "实测总高 140px，顶部电光钴蓝报告提示条搭配下方暗调导航栏与右侧 Book a demo 胶囊钮。",
      noteEn: "Measured 140px header combining the vibrant cobalt report strip over the dark translucent navbar."
    },
    {
      id: "recharge-sec-02",
      index: "02",
      nameZh: "衬线黑幕首屏与钴蓝主钮",
      nameEn: "Serif Obsidian Hero Showcase",
      selector: "<section>",
      bbox: "1440 × 840px (y: 140px)",
      img: "/catalog/recharge/sections/02-hero.webp",
      noteZh: "80px 温润衬线主标题配高饱和 #0129F1 全圆角胶囊行动钮，底部衔接单色品牌徽标条。",
      noteEn: "80px P22 Mackinac Pro display headline and cobalt pill button framed over moody photography and logo bar."
    },
    {
      id: "recharge-sec-03",
      index: "03",
      nameZh: "暖米底三大核心支柱卡片",
      nameEn: "Three Core Pillars on Warm Ivory",
      selector: "<section>",
      bbox: "1440 × 760px (y: 2050px)",
      img: "/catalog/recharge/sections/03-pillars.webp",
      noteZh: "明朗 #FCFAF9 暖米底板上以 1px 细线分隔三大服务支柱，与上下深黑模块形成强节奏。",
      noteEn: "Three balanced hairline-separated value pillars on #FCFAF9 ivory contrasting sharply against dark sections."
    },
    {
      id: "recharge-sec-04",
      index: "04",
      nameZh: "暗黑订阅套件产品展示卡",
      nameEn: "Unified Subscription Suite Card",
      selector: "<section>",
      bbox: "1440 × 800px (y: 3250px)",
      img: "/catalog/recharge/sections/04-suite.webp",
      noteZh: "深炭灰圆角模块内左侧简明阐述订阅能力，右侧直观展示商品周期购前台界面。",
      noteEn: "Elevated dark card juxtaposing concise Subscriptions copy with a crisp live storefront checkout preview."
    },
    {
      id: "recharge-sec-05",
      index: "05",
      nameZh: "纯黑六列企业站点页脚",
      nameEn: "Solid Black 6-Column Footer",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 9400px)",
      img: "/catalog/recharge/sections/05-footer.webp",
      noteZh: "收尾于极简 #000000 多列导航页脚，上方以细线衔接演示预约按钮与品牌徽标。",
      noteEn: "Minimal #000000 footer aligning 6 clean link columns beneath the centered demo CTA."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯黑主导画布",
      roleEn: "Pure Obsidian Canvas",
      cssVar: "--brand-obsidian",
      hex: "#000000",
      share: "63.4%"
    },
    {
      roleZh: "暖米白编辑画布",
      roleEn: "Warm Ivory Canvas",
      cssVar: "--brand-canvas",
      hex: "#FCFAF9",
      share: "11.6%"
    },
    {
      roleZh: "柔和浅米卡片底",
      roleEn: "Soft Cream Surface",
      cssVar: "--brand-surface",
      hex: "#F7F3F0",
      share: "7.9%"
    },
    {
      roleZh: "深炭灰浮层面板",
      roleEn: "Charcoal Elevated Panel",
      cssVar: "--brand-elevated",
      hex: "#131313",
      share: "7.4%"
    },
    {
      roleZh: "电光钴蓝品牌主钮",
      roleEn: "Royal Cobalt Primary CTA",
      cssVar: "--brand-accent",
      hex: "#0129F1",
      share: "0.8%"
    },
    {
      roleZh: "暗底酸柠指标高亮",
      roleEn: "Lime Telemetry Accent",
      cssVar: "--brand-lime",
      hex: "#DCEC5A",
      share: "0.6%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "p22-mackinac-pro",
      freeAlternative: "Fraunces",
      size: "80px",
      weight: "400",
      lineHeight: "84.8px (1.06)",
      tracking: "-1px (-0.015em)",
      cssSnippet: 'font-family: "Fraunces", Georgia, serif; font-size: 80px; font-weight: 400; line-height: 1.06; letter-spacing: -0.015em; color: #FFFFFF;'
    },
    {
      level: "H2 Section",
      detectedFamily: "p22-mackinac-pro",
      freeAlternative: "Fraunces",
      size: "56px",
      weight: "400",
      lineHeight: "61.6px (1.10)",
      tracking: "-1px (-0.018em)",
      cssSnippet: 'font-family: "Fraunces", Georgia, serif; font-size: 56px; font-weight: 400; line-height: 1.1; letter-spacing: -0.018em; color: #FFFFFF;'
    },
    {
      level: "UI & Nav",
      detectedFamily: "inter-variable",
      freeAlternative: "Inter",
      size: "16px",
      weight: "500",
      lineHeight: "24px (1.50)",
      tracking: "0px",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 16px; font-weight: 500; line-height: 1.5; color: #FFFFFF;'
    },
    {
      level: "Meta & Metrics",
      detectedFamily: "IBM Plex Mono",
      freeAlternative: "IBM Plex Mono",
      size: "12px",
      weight: "500",
      lineHeight: "16px (1.33)",
      tracking: "0.06em",
      cssSnippet: 'font-family: "IBM Plex Mono", ui-monospace, monospace; font-size: 12px; font-weight: 500; letter-spacing: 0.06em; text-transform: uppercase;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "电光钴蓝全圆角主钮（Book a demo）",
      targetEn: "Royal Cobalt Full-Pill CTA",
      radius: "9999px",
      border: "2px solid #0129F1",
      shadow: "none",
      extra: "height: 48px · padding: 0 32px",
      cssSnippet: "height: 48px; padding: 0 32px; border-radius: 9999px; background: #0129F1; color: #FFFFFF; border: 2px solid #0129F1; font-size: 15px; font-weight: 500;"
    },
    {
      targetZh: "深炭灰订阅套件展示卡",
      targetEn: "Elevated Dark Product Suite Card",
      radius: "16px",
      border: "1px solid #2E2E2E",
      shadow: "none",
      extra: "background: #131313 · overflow: hidden",
      cssSnippet: "background: #131313; border: 1px solid #2E2E2E; border-radius: 16px; overflow: hidden;"
    },
    {
      targetZh: "双层公告条与透明导航栏",
      targetEn: "Dual-Layer Top Navigation",
      radius: "0px",
      border: "1px solid rgba(255, 255, 255, 0.2)",
      shadow: "none",
      extra: "height: 140px · background: transparent",
      cssSnippet: "height: 140px; background: transparent; border-bottom: 1px solid rgba(255, 255, 255, 0.2);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "电光钴蓝核心主按钮（Book a demo）",
      targetEn: "Cobalt Pill Primary Button",
      restBg: "#0129F1",
      restBorder: "#0129F1",
      restColor: "#FFFFFF",
      hoverBg: "#2546FF",
      hoverBorder: "#2546FF",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".rc-cta { background: #0129F1; color: #FFFFFF; border: 2px solid #0129F1; border-radius: 9999px; transition: all 150ms cubic-bezier(0.4, 0, 0.2, 1); }\n.rc-cta:hover { background: #2546FF; border-color: #2546FF; }"
    },
    {
      targetZh: "暗底描边次级按钮（Learn more）",
      targetEn: "Dark Ghost Outline Button",
      restBg: "#131313",
      restBorder: "#3F3F3F",
      restColor: "#FFFFFF",
      hoverBg: "#FFFFFF",
      hoverBorder: "#FFFFFF",
      hoverColor: "#000000",
      transition: "180ms ease",
      cssSnippet: ".rc-ghost { background: transparent; color: #FFFFFF; border: 1px solid #3F3F3F; border-radius: 9999px; transition: all 180ms ease; }\n.rc-ghost:hover { background: #FFFFFF; color: #000000; }"
    }
  ]
};
