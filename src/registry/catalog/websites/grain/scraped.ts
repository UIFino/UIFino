import type { CatalogScrapedData } from "@/core/design-md";

export const grainScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1360px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://grain.com/",
      desktopImg: "/catalog/grain/pages/home-desktop.jpg",
      mobileImg: "/catalog/grain/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "AI 会议纪要首屏",
          nameEn: "AI Notetaker Hero",
          layoutZh: "左文右图",
          layoutEn: "Split Hero",
          noteZh: "60px Poppins 紧字距粗标题配 #009959 翠绿主按钮，右侧展开真实会议纪要卡片。",
          noteEn: "60px bold headline with emerald-green CTA flanking a live meeting summary window.",
          bounds: {
            desktop: { topPct: 0, heightPct: 9.19 },
            mobile: { topPct: 0, heightPct: 14.08 }
          }
        },
        {
          index: "02",
          nameZh: "能力全景总览",
          nameEn: "Capabilities Overview",
          layoutZh: "三列网格",
          layoutEn: "3-Col Cards",
          noteZh: "浅灰极简卡片概述会议录制、实时摘要与客户洞察流。",
          noteEn: "Clean neutral cards outlining universal capture, summaries, and account insights.",
          bounds: {
            desktop: { topPct: 9.19, heightPct: 8.43 },
            mobile: { topPct: 14.08, heightPct: 15.55 }
          }
        },
        {
          index: "03",
          nameZh: "无机器人录制与协同区",
          nameEn: "Bot-Free Capture & Sync",
          layoutZh: "图文交替",
          layoutEn: "Feature Story",
          noteZh: "分步展示 Zoom/Meet/Teams 跨平台录制、CRM 自动回写与教练建议。",
          noteEn: "Alternating product demos covering multi-platform capture, CRM sync, and coaching.",
          bounds: {
            desktop: { topPct: 17.62, heightPct: 40.05 },
            mobile: { topPct: 29.63, heightPct: 24.58 }
          }
        },
        {
          index: "04",
          nameZh: "团队效能提升指标",
          nameEn: "Productivity KPI Strip",
          layoutZh: "三列指标",
          layoutEn: "KPI Strip",
          noteZh: "醒目呈现 75%+、8x 与 3x 量化成效卡片。",
          noteEn: "Crisp horizontal stat tiles highlighting 75%+, 8x, and 3x team gains.",
          bounds: {
            desktop: { topPct: 57.67, heightPct: 4.91 },
            mobile: { topPct: 54.21, heightPct: 8.41 }
          }
        },
        {
          index: "05",
          nameZh: "集成生态与 AI 目标端",
          nameEn: "Integrations & AI Destinations",
          layoutZh: "图标网格",
          layoutEn: "Logo Matrix",
          noteZh: "直观展示与 Slack、Salesforce、HubSpot 及 AI 工作流的双向连接。",
          noteEn: "Visual matrix uniting Slack, Salesforce, HubSpot, and AI agent destinations.",
          bounds: {
            desktop: { topPct: 62.58, heightPct: 9.85 },
            mobile: { topPct: 62.62, heightPct: 4.47 }
          }
        },
        {
          index: "06",
          nameZh: "常见问答与全站页脚",
          nameEn: "FAQ & Global Footer",
          layoutZh: "问答加页脚",
          layoutEn: "FAQ + Footer",
          noteZh: "折叠常见问题衔接简洁翠绿 CTA 横幅与多列站点地图页脚。",
          noteEn: "Accordion FAQs leading into an emerald CTA banner and structured sitemap footer.",
          bounds: {
            desktop: { topPct: 72.43, heightPct: 27.57 },
            mobile: { topPct: 67.09, heightPct: 32.91 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://grain.com/pricing",
      desktopImg: "/catalog/grain/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/grain/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "定价套餐卡片区",
          nameEn: "Pricing Tier Cards",
          layoutZh: "四列定价卡",
          layoutEn: "Tier Cards",
          noteZh: "清晰呈现 Free、Starter、Business 与 Enterprise 套餐与年付优惠。",
          noteEn: "Clean Free, Starter, Business, and Enterprise cards with emerald action buttons.",
          bounds: {
            desktop: { topPct: 0, heightPct: 11.32 },
            mobile: { topPct: 0, heightPct: 31.58 }
          }
        },
        {
          index: "02",
          nameZh: "全功能细线对照表",
          nameEn: "Compare Plans Matrix",
          layoutZh: "矩阵对比表",
          layoutEn: "Feature Table",
          noteZh: "细致对比 AI 摘要、录制额度、安全合规与 CRM 自动化功能。",
          noteEn: "Detailed hairline comparison matrix covering AI notes, limits, and CRM sync.",
          bounds: {
            desktop: { topPct: 11.32, heightPct: 47.24 },
            mobile: { topPct: 31.58, heightPct: 25.85 }
          }
        },
        {
          index: "03",
          nameZh: "客户案例、问答与页脚",
          nameEn: "Customers, FAQ & Footer",
          layoutZh: "背书加页脚",
          layoutEn: "Proof + Footer",
          noteZh: "汇集客户背书徽标、常见问答与完整多列底部导航。",
          noteEn: "Customer quote tiles, accordion FAQs, and complete sitemap footer.",
          bounds: {
            desktop: { topPct: 58.56, heightPct: 41.44 },
            mobile: { topPct: 57.43, heightPct: 42.57 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "grain-sec-01",
      index: "01",
      nameZh: "AI 会议纪要首屏",
      nameEn: "AI Notetaker Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/grain/sections/01-section.webp",
      noteZh: "洁净浅灰画布配 60px Poppins 粗标题与醒目翠绿主按钮。",
      noteEn: "Clean #FAFAFA canvas pairing 60px bold headline with crisp emerald CTA."
    },
    {
      id: "grain-sec-02",
      index: "02",
      nameZh: "核心能力概览卡",
      nameEn: "Capabilities Overview",
      selector: "<section>",
      bbox: "1440 × 819px (y: 893px)",
      img: "/catalog/grain/sections/02-section.webp",
      noteZh: "简洁细框白卡拆解录制、摘要与团队知识流。",
      noteEn: "Crisp hairline white cards breaking down capture, notes, and team sync."
    },
    {
      id: "grain-sec-03",
      index: "03",
      nameZh: "多平台无感录制",
      nameEn: "Bot-Free Meeting Capture",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1712px)",
      img: "/catalog/grain/sections/03-section.webp",
      noteZh: "真实会议界面截图突出轻量化无打扰录制体验。",
      noteEn: "Authentic call screenshots emphasizing effortless bot-free capture."
    },
    {
      id: "grain-sec-04",
      index: "04",
      nameZh: "团队效率指标横带",
      nameEn: "Productivity KPI Strip",
      selector: "<section>",
      bbox: "1440 × 477px (y: 5604px)",
      img: "/catalog/grain/sections/04-section.webp",
      noteZh: "整齐三栏量化指标突出 75%+ 时间节省与高倍效率提升。",
      noteEn: "Balanced three-column stat row anchoring quantifiable ROI gains."
    },
    {
      id: "grain-sec-05",
      index: "05",
      nameZh: "工具集成与 AI 生态",
      nameEn: "Integrations Matrix",
      selector: "<section>",
      bbox: "1440 × 840px (y: 6081px)",
      img: "/catalog/grain/sections/05-section.webp",
      noteZh: "单色与彩色应用徽章清晰呈现跨平台自动流转能力。",
      noteEn: "Structured integration diagram connecting meeting context across team apps."
    },
    {
      id: "grain-sec-06",
      index: "06",
      nameZh: "常见问答与收尾区",
      nameEn: "FAQ & Trust Section",
      selector: "<section>",
      bbox: "1440 × 840px (y: 7038px)",
      img: "/catalog/grain/sections/06-section.webp",
      noteZh: "简洁细线折叠面板解答隐私合规与计费细节。",
      noteEn: "Clean hairline accordion addressing privacy, bots, and billing questions."
    }
  ],
  measuredColors: [
    {
      roleZh: "全局柔灰白画布底",
      roleEn: "Soft Alabaster Canvas",
      cssVar: "--brand-canvas",
      hex: "#FAFAFA",
      share: "64%"
    },
    {
      roleZh: "纯净白卡片表面",
      roleEn: "Pure White Surface",
      cssVar: "--brand-surface",
      hex: "#FFFFFF",
      share: "35.8%"
    },
    {
      roleZh: "翠绿品牌主强调色",
      roleEn: "Grain Emerald Green",
      cssVar: "--brand-accent",
      hex: "#009959",
      share: "0.5%"
    },
    {
      roleZh: "浅薄荷绿状态衬底",
      roleEn: "Mint Wash Elevated",
      cssVar: "--brand-elevated",
      hex: "#EDF7F2",
      share: "tint"
    },
    {
      roleZh: "深墨灰主标题文字",
      roleEn: "Deep Charcoal Ink",
      cssVar: "--brand-ink",
      hex: "#313232",
      share: "137 hits"
    },
    {
      roleZh: "浅中性灰细线边框",
      roleEn: "Hairline Neutral Border",
      cssVar: "--brand-border",
      hex: "#E6E6E6",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Poppins",
      freeAlternative: "Plus Jakarta Sans",
      size: "60px",
      weight: "600",
      lineHeight: "62.4px (1.04)",
      tracking: "-1px (-0.017em)",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 60px; font-weight: 600; line-height: 1.04; letter-spacing: -0.017em; color: #313232;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Poppins",
      freeAlternative: "Plus Jakarta Sans",
      size: "38px",
      weight: "600",
      lineHeight: "47.5px (1.25)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 38px; font-weight: 600; line-height: 1.25; color: #313232;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "18px",
      weight: "400",
      lineHeight: "27px (1.50)",
      tracking: "-0.02em",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 18px; font-weight: 400; line-height: 1.5; letter-spacing: -0.02em; color: #545454;"
    },
    {
      level: "Meta & KPI",
      detectedFamily: "ui-monospace",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "500",
      lineHeight: "20px (1.54)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 13px; font-weight: 500; line-height: 1.54;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "翠绿实心主操作按钮",
      targetEn: "Primary Emerald CTA",
      radius: "8px",
      border: "none",
      shadow: "none",
      extra: "height: 54px · padding: 0 32px",
      cssSnippet:
        "height: 54px; padding: 0 32px; border-radius: 8px; background: #007A47; color: #FFFFFF; font-size: 16px; font-weight: 600;"
    },
    {
      targetZh: "会议纪要展示白卡",
      targetEn: "Meeting Summary Card",
      radius: "12px",
      border: "1px solid #E6E6E6",
      shadow: "0 4px 18px rgba(0, 0, 0, 0.04)",
      extra: "background: #FFFFFF",
      cssSnippet:
        "background: #FFFFFF; border: 1px solid #E6E6E6; border-radius: 12px; box-shadow: 0 4px 18px rgba(0, 0, 0, 0.04);"
    },
    {
      targetZh: "轻量指标数据卡",
      targetEn: "KPI Metric Tile",
      radius: "12px",
      border: "1px solid rgba(0, 0, 0, 0.08)",
      shadow: "none",
      extra: "background: #FFFFFF · padding: 24px",
      cssSnippet:
        "background: #FFFFFF; border: 1px solid rgba(0, 0, 0, 0.08); border-radius: 12px; padding: 24px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "翠绿主操作按钮",
      targetEn: "Primary Emerald Button",
      restBg: "#007A47",
      restBorder: "#007A47",
      restColor: "#FFFFFF",
      hoverBg: "#006138",
      hoverBorder: "#006138",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet:
        ".grain-btn { background: #007A47; color: #FFFFFF; border-radius: 8px; transition: background-color 180ms ease; }\n.grain-btn:hover { background: #006138; }"
    },
    {
      targetZh: "功能与集成白卡",
      targetEn: "Feature Card Hover",
      restBg: "#FFFFFF",
      restBorder: "#E6E6E6",
      restColor: "#141414",
      hoverBg: "#EDF7F2",
      hoverBorder: "#009959",
      hoverColor: "#141414",
      transition: "180ms ease-out",
      cssSnippet:
        ".grain-card { background: #FFFFFF; border: 1px solid #E6E6E6; border-radius: 12px; transition: border-color 180ms ease-out, background-color 180ms ease-out; }\n.grain-card:hover { background: #EDF7F2; border-color: #009959; }"
    }
  ]
};
