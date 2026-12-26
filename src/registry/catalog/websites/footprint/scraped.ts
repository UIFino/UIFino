import type { CatalogScrapedData } from "@/core/design-md";

export const footprintScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://onefootprint.com/",
      desktopImg: "/catalog/footprint/pages/home-desktop.jpg",
      mobileImg: "/catalog/footprint/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "曜石透明顶部导航栏",
          nameEn: "Obsidian Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "实测 72px 桌面 / 59px 移动高，透明暗底配 Footprint 横版徽标与右侧胶囊登录按钮。",
          noteEn: "Measured 72px desktop / 59px mobile transparent navbar pairing Footprint lockup with a pill Log In CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.61 },
            mobile: { topPct: 0, heightPct: 0.4 }
          }
        },
        {
          index: "02",
          nameZh: "摩天楼线框首屏与导语",
          nameEn: "Wireframe Skyline Hero",
          layoutZh: "满幅叠字图",
          layoutEn: "Halftone Hero",
          noteZh: "冰青建筑透视网格叠加半色调摩天楼摄影，下方衔接 80px 常规字重合规基础设施宣言。",
          noteEn: "Ice-teal grid layered over halftone skyscrapers leading into an 80px regular-weight manifesto.",
          bounds: {
            desktop: { topPct: 0.61, heightPct: 14.64 },
            mobile: { topPct: 0.4, heightPct: 10.98 }
          }
        },
        {
          index: "03",
          nameZh: "合规代理工作流长章",
          nameEn: "Policy Agent Workflow Stack",
          layoutZh: "双栏图文组",
          layoutEn: "Stacked Flows",
          noteZh: "逐条展开政策解析、上下文检测、集成引擎与机构记忆等暗底细框演示卡。",
          noteEn: "Step-by-step dark hairline panels detailing policy ingestion, context detection, and memory.",
          bounds: {
            desktop: { topPct: 15.25, heightPct: 31.15 },
            mobile: { topPct: 11.38, heightPct: 34.44 }
          }
        },
        {
          index: "04",
          nameZh: "城市航拍半色调图板",
          nameEn: "Aerial City Halftone Plate",
          layoutZh: "满宽剧照带",
          layoutEn: "City Plate",
          noteZh: "全幅曼哈顿俯瞰摄影在暗色流程之间提供强烈空间呼吸与金融中心意象。",
          noteEn: "Full-width aerial skyline photography resetting rhythm mid-page with financial-district gravitas.",
          bounds: {
            desktop: { topPct: 46.4, heightPct: 6.57 },
            mobile: { topPct: 45.82, heightPct: 1.61 }
          }
        },
        {
          index: "05",
          nameZh: "统一合规工具能力矩阵",
          nameEn: "Unified Platform Tools Grid",
          layoutZh: "三列卡片格",
          layoutEn: "3-Col Matrix",
          noteZh: "13% 透明白细线整齐罗列 KYC、KYB、文档验证与风险调查工具集。",
          noteEn: "Hairline-ruled tool grid covering KYC, KYB, document checks, and automated investigations.",
          bounds: {
            desktop: { topPct: 52.97, heightPct: 7.87 },
            mobile: { topPct: 47.43, heightPct: 11 }
          }
        },
        {
          index: "06",
          nameZh: "审计追踪与高速响应区",
          nameEn: "Auditable Speed Showcase",
          layoutZh: "双栏图文区",
          layoutEn: "Speed Split",
          noteZh: "聚焦 Risk moves fast 宣言与可追溯每一步引用的合规审计界面。",
          noteEn: "Highlights rapid automated risk response paired with fully inspectable, cited audit trails.",
          bounds: {
            desktop: { topPct: 60.84, heightPct: 10.66 },
            mobile: { topPct: 58.43, heightPct: 10.85 }
          }
        },
        {
          index: "07",
          nameZh: "机构引言撞色卡与研究",
          nameEn: "Institution Quotes & Notes",
          layoutZh: "撞色卡片组",
          layoutEn: "Accent Quotes",
          noteZh: "靛紫与亮酸柠高对比引言卡片打破纯暗节奏，紧接工程手记列表。",
          noteEn: "Punchy violet and lime quote plates punctuating dark engineering notes and briefings.",
          bounds: {
            desktop: { topPct: 71.5, heightPct: 18.5 },
            mobile: { topPct: 69.28, heightPct: 20.72 }
          }
        },
        {
          index: "08",
          nameZh: "巨型水印暗黑页脚",
          nameEn: "Giant Wordmark Dark Footer",
          layoutZh: "巨标加目录",
          layoutEn: "Wordmark Foot",
          noteZh: "全幅超低饱和巨型 FOOTPRINT 字标沉淀底部，整齐排列导航与法务版权。",
          noteEn: "Monumental subtle FOOTPRINT watermark anchoring clean dark sitemap columns.",
          bounds: {
            desktop: { topPct: 90, heightPct: 10 },
            mobile: { topPct: 90, heightPct: 10 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "fp-sec-01",
      index: "01",
      nameZh: "曜石透明顶部导航栏",
      nameEn: "Obsidian Transparent Header",
      selector: "<header>",
      bbox: "1440 × 72px (y: 0px)",
      img: "/catalog/footprint/sections/01-header.webp",
      noteZh: "实测 72px 高，深炭暗底透明承载横版标志与胶囊 Log In 按钮。",
      noteEn: "Measured 72px dark transparent header with Footprint logo and pill Log In control."
    },
    {
      id: "fp-sec-02",
      index: "02",
      nameZh: "摩天楼网格线框首屏",
      nameEn: "Architectural Wireframe Hero",
      selector: "<div>",
      bbox: "1440 × 840px (y: 72px)",
      img: "/catalog/footprint/sections/02-div.webp",
      noteZh: "冰青坐标网配黑白半色调摩天楼摄影，视觉记忆点极其鲜明。",
      noteEn: "Ice-teal coordinate wireframe over halftone skyscrapers creating unmistakable craft."
    },
    {
      id: "fp-sec-03",
      index: "03",
      nameZh: "合规代理工作流交互卡",
      nameEn: "Policy Agent Workflow Panel",
      selector: "<div>",
      bbox: "1440 × 840px (y: 1802px)",
      img: "/catalog/footprint/sections/03-div.webp",
      noteZh: "极简暗灰细边框展示自定义风控政策如何驱动自动化代理执行。",
      noteEn: "Dark hairline showcase demonstrating policy rules driving autonomous compliance agents."
    },
    {
      id: "fp-sec-04",
      index: "04",
      nameZh: "曼哈顿城市航拍图板",
      nameEn: "Aerial City Halftone Plate",
      selector: "<div>",
      bbox: "1440 × 777px (y: 5483px)",
      img: "/catalog/footprint/sections/04-div.webp",
      noteZh: "高质感城市航拍摄影为长页暗色技术叙事注入空间张力。",
      noteEn: "Crisp aerial skyline photography giving visual breath across technical chapters."
    },
    {
      id: "fp-sec-05",
      index: "05",
      nameZh: "统一合规工具能力矩阵",
      nameEn: "Unified Platform Tools Grid",
      selector: "<div>",
      bbox: "1440 × 840px (y: 6260px)",
      img: "/catalog/footprint/sections/05-div.webp",
      noteZh: "多列极细分割线排布全链路身份核验与风险监测工具。",
      noteEn: "Hairline-separated grid cataloguing KYC, KYB, and investigation tool modules."
    },
    {
      id: "fp-sec-06",
      index: "06",
      nameZh: "高速风控与审计标题条",
      nameEn: "Risk Speed Headline Band",
      selector: "<div>",
      bbox: "1440 × 402px (y: 7189px)",
      img: "/catalog/footprint/sections/06-div.webp",
      noteZh: "留白充裕的深黑过渡块强化极速响应与可审计性主题。",
      noteEn: "Spacious dark transition emphasizing rapid automated risk response and auditability."
    }
  ],
  measuredColors: [
    {
      roleZh: "哑光曜石主画布",
      roleEn: "Matte Obsidian Canvas",
      cssVar: "--fp-canvas",
      hex: "#0E0F11",
      share: "62.3%"
    },
    {
      roleZh: "深石墨卡片表面",
      roleEn: "Graphite Panel Surface",
      cssVar: "--fp-surface",
      hex: "#1A1C1F",
      share: "11%"
    },
    {
      roleZh: "极暗过渡章节底",
      roleEn: "Deep Charcoal Band",
      cssVar: "--fp-deep",
      hex: "#0F1012",
      share: "9.9%"
    },
    {
      roleZh: "冰青线框强调色",
      roleEn: "Ice Teal Wireframe",
      cssVar: "--fp-teal",
      hex: "#7AC9CB",
      share: "0.8%"
    },
    {
      roleZh: "柔白主文字颜色",
      roleEn: "Crisp Off-White Ink",
      cssVar: "--fp-ink",
      hex: "#E5E5E5",
      share: "3%"
    },
    {
      roleZh: "冷雾灰辅助标签",
      roleEn: "Muted Slate Label",
      cssVar: "--fp-muted",
      hex: "#8A8E8C",
      share: "0.6%"
    },
    {
      roleZh: "深碳边框分隔线",
      roleEn: "Graphite Hairline Rule",
      cssVar: "--fp-border",
      hex: "#26292A",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Trust 3A",
      freeAlternative: "Geist",
      size: "56px",
      weight: "400",
      lineHeight: "58.8px (1.05)",
      tracking: "-0.84px",
      cssSnippet:
        "font-family: \"Geist\", system-ui, sans-serif; font-size: 56px; font-weight: 400; line-height: 1.05; letter-spacing: -0.015em; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Trust 3A",
      freeAlternative: "Geist",
      size: "80px",
      weight: "400",
      lineHeight: "84px (1.05)",
      tracking: "-1.2px",
      cssSnippet:
        "font-family: \"Geist\", system-ui, sans-serif; font-size: 80px; font-weight: 400; line-height: 1.05; letter-spacing: -0.015em; color: #E5E5E5;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "25.6px (1.60)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.6; color: #FFFFFF;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "DM Mono",
      freeAlternative: "JetBrains Mono",
      size: "14px",
      weight: "400",
      lineHeight: "20px (1.43)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"JetBrains Mono\", monospace; font-size: 14px; font-weight: 400; line-height: 1.43; color: #7AC9CB;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "胶囊登录导航按钮（Log In）",
      targetEn: "Obsidian Pill Log In Button",
      radius: "9999px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "height: 36px · padding: 0 14px · bg: #1B1D20",
      cssSnippet:
        "height: 36px; padding: 0 14px; border-radius: 9999px; background: #1B1D20; color: #E5E5E5; font-size: 14px;"
    },
    {
      targetZh: "透明白细线流程面板",
      targetEn: "Hairline Dark Workflow Panel",
      radius: "6px",
      border: "1px solid rgba(255,255,255,0.13)",
      shadow: "none",
      extra: "background: #0E0F11",
      cssSnippet:
        "background: #0E0F11; border: 1px solid rgba(255,255,255,0.13); border-radius: 6px;"
    },
    {
      targetZh: "冰青高亮技术规则框",
      targetEn: "Ice-Teal Rule Callout",
      radius: "6px",
      border: "1px solid rgba(122,201,203,0.60)",
      shadow: "none",
      extra: "color: #7AC9CB · font: JetBrains Mono",
      cssSnippet:
        "border: 1px solid rgba(122,201,203,0.6); color: #7AC9CB; border-radius: 6px; padding: 4px 10px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深炭胶囊登录按钮（Log In）",
      targetEn: "Pill Log In CTA",
      restBg: "#1B1D20",
      restBorder: "transparent",
      restColor: "#E5E5E5",
      hoverBg: "#282C30",
      hoverBorder: "rgba(255,255,255,0.20)",
      hoverColor: "#FFFFFF",
      transition: "200ms cubic-bezier(0.2, 0, 0.15, 1)",
      cssSnippet:
        ".fp-login { background: #1B1D20; color: #E5E5E5; border-radius: 9999px; transition: all 200ms ease; }\n.fp-login:hover { background: #282C30; color: #FFFFFF; }"
    },
    {
      targetZh: "冰青主行动按钮（Book a demo）",
      targetEn: "Ice-Teal Primary Action CTA",
      restBg: "#3BE0B0",
      restBorder: "transparent",
      restColor: "#051410",
      hoverBg: "#63EBC4",
      hoverBorder: "transparent",
      hoverColor: "#051410",
      transition: "200ms ease",
      cssSnippet:
        ".fp-cta { background: #3BE0B0; color: #051410; border-radius: 6px; transition: background-color 200ms ease; }\n.fp-cta:hover { background: #63EBC4; }"
    }
  ]
};
