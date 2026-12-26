import type { CatalogScrapedData } from "@/core/design-md";

export const gorgiasScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "品牌首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.gorgias.com/",
      desktopImg: "/catalog/gorgias/pages/home-desktop.jpg",
      mobileImg: "/catalog/gorgias/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "透明悬浮主导航栏",
          nameEn: "Transparent Floating Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 68px，透明悬浮于暗调零售首屏上方，左侧花朵标与 Gorgias 字标配精简导航与双胶囊操作钮。",
          noteEn: "68px translucent navbar floating over the dark editorial hero with the floral mark, links, and pill CTAs.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.77 },
            mobile: { topPct: 0, heightPct: 0.56 }
          }
        },
        {
          index: "02",
          nameZh: "暗调零售首屏与客户标志带",
          nameEn: "Cinematic Hero & Brand Strip",
          layoutZh: "首屏加徽标",
          layoutEn: "Hero + Logos",
          noteZh: "64px 人文衬线反白标题叠置在暖暗实体门店实景之上，下方转入纯白底板零售客户徽标矩阵。",
          noteEn: "64px Featuredeck serif headline over moody retail photography flowing into a crisp white client logo strip.",
          bounds: {
            desktop: { topPct: 0.77, heightPct: 14.19 },
            mobile: { topPct: 0.56, heightPct: 10.63 }
          }
        },
        {
          index: "03",
          nameZh: "平台总览与三格界面亮点",
          nameEn: "Platform Intro & 3-Tile UI Grid",
          layoutZh: "左文加拼卡",
          layoutEn: "Intro + UI Grid",
          noteZh: "等宽小标引出 48px 衬线核心阐述，下方暖亚麻圆角卡片分层呈现自动工单、对话回复与数据回报。",
          noteEn: "Monospace eyebrow and 48px serif narrative introducing warm-linen cards with layered support UI mocks.",
          bounds: {
            desktop: { topPct: 14.96, heightPct: 18.4 },
            mobile: { topPct: 11.19, heightPct: 23.88 }
          }
        },
        {
          index: "04",
          nameZh: "智能体与工单一体架构区",
          nameEn: "AI Agent + Helpdesk Showcase",
          layoutZh: "居中大面板",
          layoutEn: "Centered UI Stage",
          noteZh: "宽幅产品演示框直观呈现 AI 自动应答与人工座席无缝协作工作台，左侧配简洁功能目录。",
          noteEn: "Centered unified inbox canvas demonstrating seamless handoff between AI Agent and human support teams.",
          bounds: {
            desktop: { topPct: 33.36, heightPct: 13.33 },
            mobile: { topPct: 35.07, heightPct: 16.81 }
          }
        },
        {
          index: "05",
          nameZh: "客户成功故事与数据卡片",
          nameEn: "Customer Stories & ROI Row",
          layoutZh: "双卡加指标",
          layoutEn: "Stories + KPIs",
          noteZh: "实拍品牌创始人肖像与高对比量化数字（$300k+ / $100k+ / 4.2x）并列强化真实电商收益。",
          noteEn: "Editorial merchant portraits paired directly with bold serif ROI figures ($300k+, $100k+, 4.2x).",
          bounds: {
            desktop: { topPct: 46.69, heightPct: 12.82 },
            mobile: { topPct: 51.88, heightPct: 8.01 }
          }
        },
        {
          index: "06",
          nameZh: "50天增长计划与投资方背书",
          nameEn: "50 in 50 Program & Backers",
          layoutZh: "图文加徽标",
          layoutEn: "Split + Backers",
          noteZh: "上方左右分栏推介 50% 自动化增长承诺，下方切换至纯黑画布陈列 Shopify 与投资机构背书。",
          noteEn: "Two-column 50-in-50 automation feature transitioning into a dark investor and Shopify ecosystem strip.",
          bounds: {
            desktop: { topPct: 59.51, heightPct: 23.34 },
            mobile: { topPct: 59.89, heightPct: 26.29 }
          }
        },
        {
          index: "07",
          nameZh: "深咖转化幕与四列页脚",
          nameEn: "Espresso CTA & 4-Column Footer",
          layoutZh: "暗幕加页脚",
          layoutEn: "CTA + 4-Col Footer",
          noteZh: "居中衬线大标题与胶囊主钮开启页脚，下方四列规整排列产品、方案、资源与合规目录。",
          noteEn: "Warm dark serif closing banner crowning a 4-column espresso-black sitemap footer.",
          bounds: {
            desktop: { topPct: 82.85, heightPct: 17.15 },
            mobile: { topPct: 86.18, heightPct: 13.82 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.gorgias.com/pricing",
      desktopImg: "/catalog/gorgias/pages/pricing-desktop.webp",
      mobileImg: "/catalog/gorgias/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "浅底极简吸顶导航栏",
          nameEn: "Clean Light Global Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 68px，延续首页统一品牌标识、精简导航与双胶囊操作入口。",
          noteEn: "68px white global header maintaining consistent navigation hierarchy across pricing routes.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.9 },
            mobile: { topPct: 0, heightPct: 0.54 }
          }
        },
        {
          index: "02",
          nameZh: "五档套餐卡片与插件模块",
          nameEn: "Plan Tier Cards & Add-ons",
          layoutZh: "多列卡加栏",
          layoutEn: "Tiers + Add-ons",
          noteZh: "Starter 至 Enterprise 细线白卡并列展示单量计费阶梯，下方展开 Voice 与 SMS 增值插件卡。",
          noteEn: "Clean hairline plan cards from Starter through Enterprise above structured Voice and SMS add-on modules.",
          bounds: {
            desktop: { topPct: 0.9, heightPct: 36.59 },
            mobile: { topPct: 0.54, heightPct: 50.31 }
          }
        },
        {
          index: "03",
          nameZh: "全功能分档对比长表",
          nameEn: "Detailed Feature Comparison Matrix",
          layoutZh: "多列对比表",
          layoutEn: "Comparison Table",
          noteZh: "高密度分栏逐行对比自动化工单、渠道接入、分析报表与 SLA 企业支持权限。",
          noteEn: "Full-width structured matrix detailing automation limits, channels, reporting, and SLA coverage per tier.",
          bounds: {
            desktop: { topPct: 37.49, heightPct: 32.01 },
            mobile: { topPct: 50.85, heightPct: 24.78 }
          }
        },
        {
          index: "04",
          nameZh: "计费常见问题手风琴区",
          nameEn: "Billing FAQ Accordion",
          layoutZh: "居中问答表",
          layoutEn: "Accordion FAQ",
          noteZh: "细线分隔的单列折叠项清晰解答超额计费、年付折扣与 AI 解决单定义。",
          noteEn: "Hairline-separated expandable rows answering overage pricing, annual terms, and AI resolution billing.",
          bounds: {
            desktop: { topPct: 69.5, heightPct: 10.37 },
            mobile: { topPct: 75.63, heightPct: 10.86 }
          }
        },
        {
          index: "05",
          nameZh: "深咖转化幕与四列页脚",
          nameEn: "Espresso CTA & 4-Column Footer",
          layoutZh: "暗幕加页脚",
          layoutEn: "CTA + 4-Col Footer",
          noteZh: "收尾与首页一致的深浓缩咖啡黑转化大标题及四列站点地图页脚。",
          noteEn: "Consistent espresso-black conversion header and 4-column architectural sitemap footer.",
          bounds: {
            desktop: { topPct: 79.87, heightPct: 20.13 },
            mobile: { topPct: 86.49, heightPct: 13.51 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "gorgias-sec-01",
      index: "01",
      nameZh: "透明顶栏与暗调零售首屏",
      nameEn: "Frosted Nav & Moody Retail Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/gorgias/sections/01-section.webp",
      noteZh: "暖暗门店摄影承托 64px 人文衬线白字主标与紧凑深色胶囊行动钮，营造杂志级电商软件开篇。",
      noteEn: "Warm dark retail photography framing 64px serif white display typography and crisp pill actions."
    },
    {
      id: "gorgias-sec-02",
      index: "02",
      nameZh: "纯白底板零售客户标志带",
      nameEn: "White Retail Brand Logo Strip",
      selector: "<section>",
      bbox: "1440 × 372px (y: 956px)",
      img: "/catalog/gorgias/sections/02-section.webp",
      noteZh: "高留白纯白区块单色陈列知名独立站与消费品牌标志，建立垂直行业信任感。",
      noteEn: "Spacious white strip aligning monochrome direct-to-consumer merchant wordmarks."
    },
    {
      id: "gorgias-sec-03",
      index: "03",
      nameZh: "暖亚麻底平台叙事与界面卡",
      nameEn: "Warm Linen Platform Overview",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1328px)",
      img: "/catalog/gorgias/sections/03-section.webp",
      noteZh: "48px 衬线核心卖点搭配柔和淡粉微光 UI 演示卡片，体现克制有温度的产品表达。",
      noteEn: "48px editorial serif narrative paired with soft-lit ticket automation UI preview cards."
    },
    {
      id: "gorgias-sec-04",
      index: "04",
      nameZh: "AI 智能体协同工单面板",
      nameEn: "Unified AI Agent & Helpdesk UI",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2962px)",
      img: "/catalog/gorgias/sections/04-section.webp",
      noteZh: "高清晰浅色对话工作台直观呈现订单上下文、退款操作与 AI 建议回复一体化流程。",
      noteEn: "Clean light-mode inbox preview unifying order context, quick actions, and AI-drafted replies."
    },
    {
      id: "gorgias-sec-05",
      index: "05",
      nameZh: "品牌创始人实拍口碑矩阵",
      nameEn: "Merchant Portrait Case Row",
      selector: "<section>",
      bbox: "1440 × 840px (y: 4145px)",
      img: "/catalog/gorgias/sections/05-section.webp",
      noteZh: "人物纪实摄影搭配简洁大号衬线收益指标，兼顾情感温度与商业说服力。",
      noteEn: "Documentary merchant portraits juxtaposed beside crisp serif revenue-impact metrics."
    },
    {
      id: "gorgias-sec-06",
      index: "06",
      nameZh: "50天增长计划左右分栏",
      nameEn: "50-in-50 Automation Split Band",
      selector: "<section>",
      bbox: "1440 × 840px (y: 5283px)",
      img: "/catalog/gorgias/sections/06-section.webp",
      noteZh: "左列精炼阐述自动化目标与深咖胶囊按钮，右列满幅暖调实景叠置关键 ROI 角标。",
      noteEn: "Asymmetric split combining concise automation copy and a dark pill CTA with a warm KPI photo card."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯白主体画布",
      roleEn: "Primary White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "82.8%"
    },
    {
      roleZh: "暖亚麻灰容器底",
      roleEn: "Warm Linen Surface",
      cssVar: "--brand-surface",
      hex: "#F3F1F0",
      share: "8.3%"
    },
    {
      roleZh: "极浅燕麦白卡片",
      roleEn: "Soft Oat Elevated",
      cssVar: "--brand-elevated",
      hex: "#F8F5F1",
      share: "2.0%"
    },
    {
      roleZh: "浅雾灰细线分隔",
      roleEn: "Warm Hairline Border",
      cssVar: "--brand-border",
      hex: "#E3DDD6",
      share: "1.0%"
    },
    {
      roleZh: "浓缩咖啡黑主墨",
      roleEn: "Espresso Primary Ink",
      cssVar: "--brand-ink",
      hex: "#1B1A19",
      share: "0.5%"
    },
    {
      roleZh: "暖石板辅助灰字",
      roleEn: "Muted Slate Copy",
      cssVar: "--brand-muted",
      hex: "#5D6064",
      share: "0.4%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Featuredeck Web",
      freeAlternative: "Newsreader",
      size: "64px",
      weight: "400",
      lineHeight: "72px (1.13)",
      tracking: "-0.02em",
      cssSnippet: 'font-family: "Newsreader", Georgia, serif; font-size: 64px; font-weight: 400; line-height: 1.13; letter-spacing: -0.02em; color: #FFFFFF;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Featuredeck Web",
      freeAlternative: "Newsreader",
      size: "48px",
      weight: "400",
      lineHeight: "57.6px (1.20)",
      tracking: "-0.02em",
      cssSnippet: 'font-family: "Newsreader", Georgia, serif; font-size: 48px; font-weight: 400; line-height: 1.2; letter-spacing: -0.02em; color: #1B1A19;'
    },
    {
      level: "Eyebrow & Meta",
      detectedFamily: "Red Hat Mono",
      freeAlternative: "IBM Plex Mono",
      size: "14px",
      weight: "500",
      lineHeight: "16.8px (1.20)",
      tracking: "0.02em",
      cssSnippet: 'font-family: "IBM Plex Mono", ui-monospace, monospace; font-size: 14px; font-weight: 500; line-height: 1.2; color: #1B1A19;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "15px",
      weight: "400",
      lineHeight: "22px (1.47)",
      tracking: "0px",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 15px; font-weight: 400; line-height: 1.47; color: #5D6064;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "浓缩咖啡黑胶囊主钮（Discover pricing）",
      targetEn: "Espresso Full-Pill Primary CTA",
      radius: "9999px",
      border: "none",
      shadow: "none",
      extra: "height: 39px · padding: 0 16px",
      cssSnippet: "height: 39px; padding: 0 16px; border-radius: 9999px; background: #1B1A19; color: #FCFAF8; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "暖亚麻圆角界面展示卡",
      targetEn: "Warm Linen Rounded Showcase Card",
      radius: "12px",
      border: "1px solid #E3DDD6",
      shadow: "none",
      extra: "background: #F3F1F0 · overflow: hidden",
      cssSnippet: "background: #F3F1F0; border: 1px solid #E3DDD6; border-radius: 12px; overflow: hidden;"
    },
    {
      targetZh: "半透悬浮吸顶导航栏",
      targetEn: "Transparent Floating Top Bar",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 68px · background: transparent",
      cssSnippet: "height: 68px; background: transparent; display: flex; align-items: center; justify-content: space-between;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "浓缩咖啡黑主胶囊钮（Discover pricing）",
      targetEn: "Espresso Solid Pill CTA",
      restBg: "#1B1A19",
      restBorder: "#1B1A19",
      restColor: "#FCFAF8",
      hoverBg: "#33302D",
      hoverBorder: "#33302D",
      hoverColor: "#FFFFFF",
      transition: "300ms ease",
      cssSnippet: ".gorgias-cta { background: #1B1A19; color: #FCFAF8; border-radius: 9999px; transition: background-color 300ms ease; }\n.gorgias-cta:hover { background: #33302D; }"
    },
    {
      targetZh: "浅底幽灵套餐对比链接",
      targetEn: "Light Surface Outline Action",
      restBg: "#FFFFFF",
      restBorder: "#E3DDD6",
      restColor: "#1B1A19",
      hoverBg: "#F3F1F0",
      hoverBorder: "#1B1A19",
      hoverColor: "#1B1A19",
      transition: "220ms ease",
      cssSnippet: ".gorgias-ghost { background: #FFFFFF; color: #1B1A19; border: 1px solid #E3DDD6; border-radius: 9999px; transition: all 220ms ease; }\n.gorgias-ghost:hover { background: #F3F1F0; border-color: #1B1A19; }"
    }
  ]
};
