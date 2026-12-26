import type { CatalogScrapedData } from "@/core/design-md";

export const modernTreasuryScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.moderntreasury.com/",
      desktopImg: "/catalog/modern-treasury/pages/home-desktop.webp",
      mobileImg: "/catalog/modern-treasury/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "建筑细线顶部导航栏",
          nameEn: "Hairline Navigation Bar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "64px 纯白细线顶栏承载 Modern Treasury 神庙柱徽标、精简产品导航与 Talk to us 锐角黑按钮。",
          noteEn: "Crisp 64px hairline top bar housing the Modern Treasury column mark, concise nav links, and sharp Talk to us action.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.04 },
            mobile: { topPct: 0, heightPct: 0.71 }
          }
        },
        {
          index: "02",
          nameZh: "居中排印首屏与徽标带",
          nameEn: "Editorial Hero & Partner Rail",
          layoutZh: "居中细线屏",
          layoutEn: "Centered Hero",
          noteZh: "71px Build Products That Move Money 居中主标配 2px 锐角按钮与底部单色客户徽标栏。",
          noteEn: "Monumental 71px editorial headline paired with razor-crisp 2px controls and a monochrome partner rail.",
          bounds: {
            desktop: { topPct: 1.04, heightPct: 15.46 },
            mobile: { topPct: 0.71, heightPct: 14.29 }
          }
        },
        {
          index: "03",
          nameZh: "四格温暖纸面资金流矩阵",
          nameEn: "4-Card Money Movement Grid",
          layoutZh: "二乘二细格",
          layoutEn: "2x2 Ledger Grid",
          noteZh: "柔和 #F8F5F4 / #F9F6F8 暖白底板上用 1px 细线框出平台收付、程序化账户、稳定币编排与自动对账四大核心能力。",
          noteEn: "Hairline-framed 2x2 grid on warm blush-ivory paper detailing platform payouts, programmable accounts, stablecoins, and reconciliation.",
          bounds: {
            desktop: { topPct: 16.5, heightPct: 24.5 },
            mobile: { topPct: 15.0, heightPct: 22.0 }
          }
        },
        {
          index: "04",
          nameZh: "三列等宽指标与统一接口",
          nameEn: "3-Metric Strip & Unified API",
          layoutZh: "三指标加台",
          layoutEn: "KPIs + API Flow",
          noteZh: "居中细线三列陈列 $800 Billion、99.99% 与 One API 里程碑，下方紧接从开户到对账的全链路 API 交互卡片。",
          noteEn: "Three crisp hairline KPI columns ($800B, 99.99%, One API) leading directly into a unified onboarding-to-reconciliation API stage.",
          bounds: {
            desktop: { topPct: 41.0, heightPct: 25.0 },
            mobile: { topPct: 37.0, heightPct: 24.5 }
          }
        },
        {
          index: "05",
          nameZh: "开发者指南、证言与转化带",
          nameEn: "Developer Launch & Quote CTA",
          layoutZh: "图文加转化",
          layoutEn: "Quote + CTA",
          noteZh: "简洁展示快速上线步骤、客户案例引语与大留白 Start Moving Money 居中转化横幅。",
          noteEn: "Minimalist launch guide, enterprise customer proof quote, and airy centered Start Moving Money conversion band.",
          bounds: {
            desktop: { topPct: 66.0, heightPct: 23.88 },
            mobile: { topPct: 61.5, heightPct: 23.2 }
          }
        },
        {
          index: "06",
          nameZh: "深墨森绿五列机构页脚",
          nameEn: "Deep Forest 5-Column Footer",
          layoutZh: "暗绿五列脚",
          layoutEn: "Forest Footer",
          noteZh: "#0C221D 深墨森绿通栏页脚配备邮件订阅框、品牌徽标与五列规整金融平台站点地图。",
          noteEn: "#0C221D deep-forest footer anchored by a crisp newsletter strip and five structured sitemap columns.",
          bounds: {
            desktop: { topPct: 89.88, heightPct: 10.12 },
            mobile: { topPct: 84.7, heightPct: 15.3 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.moderntreasury.com/pricing",
      desktopImg: "/catalog/modern-treasury/pages/pricing-desktop.webp",
      mobileImg: "/catalog/modern-treasury/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "定价首屏与透明询价表单",
          nameEn: "Pricing Hero & Estimator Card",
          layoutZh: "左标右表单",
          layoutEn: "Hero + Form",
          noteZh: "暖纸画布上极简呈现 Build with confidence. Scale without surprises. 与干净的 2px 锐角自定义询价卡。",
          noteEn: "Warm editorial pricing header paired with a sharp 2px-radius transparent inquiry card.",
          bounds: {
            desktop: { topPct: 0, heightPct: 29.0 },
            mobile: { topPct: 0, heightPct: 21.0 }
          }
        },
        {
          index: "02",
          nameZh: "深绿三栏方案权益卡片",
          nameEn: "Dark Emerald Included Matrix",
          layoutZh: "深绿三列卡",
          layoutEn: "Dark 3-Col Perks",
          noteZh: "切入 #0C221D 深森绿面板展示平台接入、支付用量与账户合规三大通用权益。",
          noteEn: "Deep #0C221D forest cards outlining Platform Access, Payment Usage, and Accounts & Compliance.",
          bounds: {
            desktop: { topPct: 29.0, heightPct: 23.0 },
            mobile: { topPct: 21.0, heightPct: 27.0 }
          }
        },
        {
          index: "03",
          nameZh: "细线折叠常见问题列表",
          nameEn: "Hairline FAQ Accordion",
          layoutZh: "单栏问答列",
          layoutEn: "FAQ Accordion",
          noteZh: "纯净白画布窄栏居中陈列细线计费与迁移问答，行距舒展易读。",
          noteEn: "Centered hairline-ruled FAQ accordion answering volume billing and implementation questions.",
          bounds: {
            desktop: { topPct: 52.0, heightPct: 33.16 },
            mobile: { topPct: 48.0, heightPct: 31.3 }
          }
        },
        {
          index: "04",
          nameZh: "深墨森绿五列机构页脚",
          nameEn: "Deep Forest 5-Column Footer",
          layoutZh: "暗绿五列脚",
          layoutEn: "Forest Footer",
          noteZh: "复用首页标志性 #0C221D 深墨森绿订阅与五列站点地图页脚。",
          noteEn: "Reuses the home page's #0C221D deep-forest newsletter and 5-column sitemap footer.",
          bounds: {
            desktop: { topPct: 85.16, heightPct: 14.84 },
            mobile: { topPct: 79.3, heightPct: 20.7 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "modern-treasury-sec-01",
      index: "01",
      nameZh: "建筑细线首屏主视觉",
      nameEn: "Architectural Editorial Hero",
      selector: '<section class="hero-stage">',
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/modern-treasury/sections/01-div.webp",
      noteZh: "71px 现代优雅主标与 2px 锐利黑按钮配极简线条几何图形，尽显机构级财务克制。",
      noteEn: "Refined 71px display heading paired with sharp 2px #151515 actions and airy architectural lines."
    },
    {
      id: "modern-treasury-sec-02",
      index: "02",
      nameZh: "四格温暖纸面资金流网格",
      nameEn: "2x2 Money Movement Grid",
      selector: '<section class="capabilities">',
      bbox: "1440 × 840px (y: 1360px)",
      img: "/catalog/modern-treasury/sections/03-grid.webp",
      noteZh: "1px 细线框切分温暖 #F8F5F4 纸面与四组核心产品图示，秩序如建筑图纸。",
      noteEn: "Crisp 1px grid subdividing warm ivory paper into four structured money-movement capabilities."
    },
    {
      id: "modern-treasury-sec-03",
      index: "03",
      nameZh: "三列等宽资金里程碑带",
      nameEn: "3-Column Scale KPI Strip",
      selector: '<section class="kpi-strip">',
      bbox: "1440 × 740px (y: 2540px)",
      img: "/catalog/modern-treasury/sections/04-metrics.webp",
      noteZh: "$800 Billion / 99.99% / One API 等宽指标极简克制，零浮夸渐变。",
      noteEn: "Restrained hairline-ruled scale KPIs ($800B, 99.99%, One API) with crisp tabular alignment."
    },
    {
      id: "modern-treasury-sec-04",
      index: "04",
      nameZh: "统一 API 流程展示模块",
      nameEn: "Unified API Lifecycle Stage",
      selector: '<section class="api-lifecycle">',
      bbox: "1440 × 840px (y: 3280px)",
      img: "/catalog/modern-treasury/sections/05-api.webp",
      noteZh: "将开户、资金流转与自动对账收敛在单一干净界面的产品叙事块。",
      noteEn: "Clean architectural presentation connecting onboarding, payments, and ledger reconciliation."
    },
    {
      id: "modern-treasury-sec-05",
      index: "05",
      nameZh: "证言与极简转化横幅",
      nameEn: "Customer Quote & CTA Band",
      selector: '<section class="cta-band">',
      bbox: "1440 × 840px (y: 4560px)",
      img: "/catalog/modern-treasury/sections/06-cta.webp",
      noteZh: "大留白暖纸画布承托客户背书与 Start Moving Money 转化主标。",
      noteEn: "Generously spaced editorial proof quote leading into the crisp Start Moving Money CTA."
    },
    {
      id: "modern-treasury-sec-06",
      index: "06",
      nameZh: "深墨森绿五列机构页脚",
      nameEn: "Deep Forest 5-Column Footer",
      selector: "<footer>",
      bbox: "1440 × 622px (y: 5523px)",
      img: "/catalog/modern-treasury/sections/02-footer.webp",
      noteZh: "#0C221D 深墨森绿页脚配极简细线订阅栏与品牌神庙柱标，收尾端庄大气。",
      noteEn: "Dignified #0C221D deep-forest footer with a hairline newsletter bar and five sitemap columns."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白全局主画布",
      roleEn: "Pure White Canvas",
      cssVar: "--mt-canvas",
      hex: "#FFFFFF",
      share: "63.1%"
    },
    {
      roleZh: "暖粉米纸卡片底色",
      roleEn: "Warm Paper Surface",
      cssVar: "--mt-paper",
      hex: "#F8F5F4",
      share: "18.5%"
    },
    {
      roleZh: "深墨森绿暗段与页脚",
      roleEn: "Deep Forest Emerald",
      cssVar: "--mt-forest",
      hex: "#0C221D",
      share: "7.5%"
    },
    {
      roleZh: "清透薄荷微 tint 辅助底",
      roleEn: "Mint Whisper Tint",
      cssVar: "--mt-mint-tint",
      hex: "#F0F9F5",
      share: "3.4%"
    },
    {
      roleZh: "炭黑主标题与锐角按钮",
      roleEn: "Architectural Ink Black",
      cssVar: "--mt-ink",
      hex: "#151515",
      share: "4.2%"
    },
    {
      roleZh: "翡翠绿等宽编号强调色",
      roleEn: "Emerald Index Accent",
      cssVar: "--mt-accent",
      hex: "#29735C",
      share: "3.3%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "mt-neue-display",
      freeAlternative: "Plus Jakarta Sans",
      size: "71px",
      weight: "400",
      lineHeight: "78.1px (1.10)",
      tracking: "-0.02em",
      cssSnippet: 'font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 71px; font-weight: 400; line-height: 1.1; letter-spacing: -0.02em; color: #151515;'
    },
    {
      level: "H2 Section",
      detectedFamily: "mt-neue-display",
      freeAlternative: "Plus Jakarta Sans",
      size: "47px",
      weight: "400",
      lineHeight: "58.75px (1.25)",
      tracking: "-0.015em",
      cssSnippet: 'font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 47px; font-weight: 400; line-height: 1.25; letter-spacing: -0.015em; color: #151515;'
    },
    {
      level: "Body Copy",
      detectedFamily: "mt-sans",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #525252;'
    },
    {
      level: "Code & Meta",
      detectedFamily: "mt-mono",
      freeAlternative: "IBM Plex Mono",
      size: "11px",
      weight: "500",
      lineHeight: "16.5px (1.50)",
      tracking: "0.66px (0.06em)",
      cssSnippet: 'font-family: "IBM Plex Mono", ui-monospace, monospace; font-size: 11px; font-weight: 500; letter-spacing: 0.06em; font-variant-numeric: tabular-nums; color: #29735C;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "2px 锐角深炭黑主按钮（Talk to us）",
      targetEn: "Razor-Crisp 2px Primary Button",
      radius: "2px",
      border: "1px solid #151515",
      shadow: "none",
      extra: "height: 36px · padding: 0 14px",
      cssSnippet: "height: 36px; padding: 0 14px; border-radius: 2px; background: #151515; border: 1px solid #151515; color: #FFFFFF; font-size: 13px;"
    },
    {
      targetZh: "暖米纸 1px 细线账本卡片",
      targetEn: "Warm Paper Hairline Ledger Cell",
      radius: "0px",
      border: "1px solid #DCDCDC",
      shadow: "none",
      extra: "background: #F8F5F4 · flat grid",
      cssSnippet: "border-radius: 0px; background: #F8F5F4; border: 1px solid #DCDCDC; padding: 32px;"
    },
    {
      targetZh: "深墨森绿权益卡片",
      targetEn: "Deep Forest Inclusion Panel",
      radius: "2px",
      border: "1px solid #1F453B",
      shadow: "none",
      extra: "background: #0C221D · crisp mono tags",
      cssSnippet: "border-radius: 2px; background: #0C221D; border: 1px solid #1F453B; padding: 28px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深炭黑锐角主按钮",
      targetEn: "Primary Charcoal Button",
      restBg: "#151515",
      restBorder: "#151515",
      restColor: "#FFFFFF",
      hoverBg: "#29735C",
      hoverBorder: "#29735C",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".mt-btn { background: #151515; color: #FFFFFF; border-radius: 2px; transition: background-color 150ms ease; }\n.mt-btn:hover { background: #29735C; }"
    },
    {
      targetZh: "浅底细框次级按钮",
      targetEn: "Outline Hairline Button",
      restBg: "#FFFFFF",
      restBorder: "#DCDCDC",
      restColor: "#151515",
      hoverBg: "#F8F5F4",
      hoverBorder: "#151515",
      hoverColor: "#151515",
      transition: "150ms ease",
      cssSnippet: ".mt-ghost { background: #FFFFFF; border: 1px solid #DCDCDC; color: #151515; border-radius: 2px; transition: all 150ms ease; }\n.mt-ghost:hover { background: #F8F5F4; border-color: #151515; }"
    }
  ]
};
