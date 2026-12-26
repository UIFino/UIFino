import type { CatalogScrapedData } from "@/core/design-md";

export const metabaseScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1328px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.metabase.com/",
      desktopImg: "/catalog/metabase/pages/home-desktop.jpg",
      mobileImg: "/catalog/metabase/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纯净白底吸顶顶栏",
          nameEn: "Clean White Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 64px，左侧点阵蓝 Metabase 徽标，右侧 12px 圆角天蓝 #509EE3 注册按钮。",
          noteEn: "64px crisp white header pairing the blue dot-matrix M mark with a 12px-radius #509EE3 CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.66 },
            mobile: { topPct: 0, heightPct: 0.49 }
          }
        },
        {
          index: "02",
          nameZh: "可验证分析首屏与看板",
          nameEn: "Hero & Analytics Dashboard",
          layoutZh: "居中主视觉",
          layoutEn: "Hero + Charts",
          noteZh: "60px 粗体紧凑标题配清爽天蓝柱状仪表盘实景卡片，传达开源可验证 BI 定位。",
          noteEn: "60px tight bold headline framed above an authentic light blue-bar analytics dashboard.",
          bounds: {
            desktop: { topPct: 0.66, heightPct: 18.79 },
            mobile: { topPct: 0.49, heightPct: 12.82 }
          }
        },
        {
          index: "03",
          nameZh: "快速部署与智能体安装区",
          nameEn: "Deploy & AI Agent Install",
          layoutZh: "双栏加指令",
          layoutEn: "Split + CLI",
          noteZh: "展示数分钟容器部署、AI 助手提示词安装与连接主流数据仓库图标矩阵。",
          noteEn: "Features one-prompt AI agent install copy, deployment paths, and warehouse integration logos.",
          bounds: {
            desktop: { topPct: 19.45, heightPct: 19.6 },
            mobile: { topPct: 13.31, heightPct: 23.58 }
          }
        },
        {
          index: "04",
          nameZh: "嵌入式分析与治理模块",
          nameEn: "Embedded Analytics Showcase",
          layoutZh: "多列功能卡",
          layoutEn: "Feature Grid",
          noteZh: "纯白与浅灰 #F9FAFB 交替呈现多租户嵌入式图表、权限管控与语义层查询审计。",
          noteEn: "Alternating #FFFFFF and #F9FAFB cards covering embedded BI, permissions, and semantic governance.",
          bounds: {
            desktop: { topPct: 39.05, heightPct: 33.95 },
            mobile: { topPct: 36.89, heightPct: 31.11 }
          }
        },
        {
          index: "05",
          nameZh: "客户信任故事与行动带",
          nameEn: "Customer Stories & CTA",
          layoutZh: "证言加横幅",
          layoutEn: "Quotes + CTA",
          noteZh: "紧凑展示数据分析团队好评与简洁蓝色起步引导区。",
          noteEn: "Clean engineering testimonials leading directly into a focused trial call-to-action.",
          bounds: {
            desktop: { topPct: 73.0, heightPct: 19.29 },
            mobile: { topPct: 68.0, heightPct: 17.95 }
          }
        },
        {
          index: "06",
          nameZh: "极简浅色多栏目录页脚",
          nameEn: "Clean Light Sitemap Footer",
          layoutZh: "五列白底栏",
          layoutEn: "5-Col Footer",
          noteZh: "高度 750px，规整浅底五栏罗列产品、资源、社区与开源文档链接。",
          noteEn: "750px light sitemap footer organizing product, cloud, open-source, and resource links.",
          bounds: {
            desktop: { topPct: 92.29, heightPct: 7.71 },
            mobile: { topPct: 85.95, heightPct: 14.05 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.metabase.com/pricing",
      desktopImg: "/catalog/metabase/pages/pricing-desktop.webp",
      mobileImg: "/catalog/metabase/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯净白底吸顶顶栏",
          nameEn: "Clean White Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 100px（移动端 64px），跨频道保持一致导航结构。",
          noteEn: "Consistent white global header bar transitioning cleanly into plan tiers.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.01 },
            mobile: { topPct: 0, heightPct: 0.82 }
          }
        },
        {
          index: "02",
          nameZh: "部署方式与四档套餐卡",
          nameEn: "Deployment & Plan Cards",
          layoutZh: "三列细线卡",
          layoutEn: "Tier Card Grid",
          noteZh: "支持 Cloud / Self-hosted 切换并清晰对比开源免费版、Pro 与 Enterprise。",
          noteEn: "Cloud vs Self-hosted toggle paired with Open Source, Pro, and Enterprise cards.",
          bounds: {
            desktop: { topPct: 2.01, heightPct: 25.85 },
            mobile: { topPct: 0.82, heightPct: 31.42 }
          }
        },
        {
          index: "03",
          nameZh: "按量计费与常见问题",
          nameEn: "Usage Pricing & FAQ",
          layoutZh: "对照加问答",
          layoutEn: "Usage + FAQ",
          noteZh: "清晰细框拆解用户席位、按量计费规则与常见问题手风琴。",
          noteEn: "Structured usage breakdown followed by expandable pricing FAQ disclosures.",
          bounds: {
            desktop: { topPct: 27.86, heightPct: 44.01 },
            mobile: { topPct: 32.24, heightPct: 36.97 }
          }
        },
        {
          index: "04",
          nameZh: "安全合规背书与页脚",
          nameEn: "Compliance & Sitemap Footer",
          layoutZh: "徽章加页脚",
          layoutEn: "Trust + Footer",
          noteZh: "展示 SOC2 合规认证徽章并收束于标准白底目录页脚。",
          noteEn: "Compliance badge row anchored by the standard white multi-column footer.",
          bounds: {
            desktop: { topPct: 71.87, heightPct: 28.13 },
            mobile: { topPct: 69.21, heightPct: 30.79 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "metabase-sec-01",
      index: "01",
      nameZh: "64px 纯白吸顶顶栏",
      nameEn: "64px Clean White Header",
      selector: "<header>",
      bbox: "1440 × 64px (y: 0px)",
      img: "/catalog/metabase/sections/01-header.webp",
      noteZh: "无底边冗余干扰的清爽白底顶栏，右侧 12px 圆角 #509EE3 Get started 按钮。",
      noteEn: "Borderless 64px white bar featuring the Metabase dot mark and 12px #509EE3 CTA."
    },
    {
      id: "metabase-sec-02",
      index: "02",
      nameZh: "可验证分析首屏与仪表盘",
      nameEn: "Analytics Hero & Chart Stage",
      selector: "<div>",
      bbox: "1440 × 840px (y: 64px)",
      img: "/catalog/metabase/sections/02-div.webp",
      noteZh: "60px 紧凑粗体标题配高清晰度真实 BI 柱状图与指标卡。",
      noteEn: "60px bold tight-tracked title framing crisp sky-blue bar charts and KPI tiles."
    },
    {
      id: "metabase-sec-03",
      index: "03",
      nameZh: "快速部署章节引导条",
      nameEn: "Deploy Heading Strip",
      selector: "<section>",
      bbox: "1440 × 124px (y: 1892px)",
      img: "/catalog/metabase/sections/03-header.webp",
      noteZh: "36px 简洁章节标题引入安装部署与数据连接器模块。",
      noteEn: "Clean 36px section heading introducing rapid deployment and connectors."
    },
    {
      id: "metabase-sec-04",
      index: "04",
      nameZh: "AI 助手安装与数据源矩阵",
      nameEn: "Agent Install & Connectors",
      selector: "<article>",
      bbox: "1440 × 840px (y: 2016px)",
      img: "/catalog/metabase/sections/04-article.webp",
      noteZh: "浅灰细框内嵌 JetBrains Mono 提示词指令与多款数据库生态标志。",
      noteEn: "Subtle bordered card pairing JetBrains Mono install prompts with database icons."
    },
    {
      id: "metabase-sec-05",
      index: "05",
      nameZh: "嵌入式分析产品演示",
      nameEn: "Embedded Analytics Preview",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3800px)",
      img: "/catalog/metabase/sections/05-header.webp",
      noteZh: "展示无缝嵌入 SaaS 应用的清爽天蓝统计看板。",
      noteEn: "Showcases clean white-label embedded analytics widgets ready for SaaS apps."
    },
    {
      id: "metabase-sec-06",
      index: "06",
      nameZh: "浅色五栏目录页脚",
      nameEn: "Light 5-Column Footer",
      selector: "<footer>",
      bbox: "1440 × 750px (y: 8980px)",
      img: "/catalog/metabase/sections/06-footer.webp",
      noteZh: "清爽五栏目录配柔和灰字与品牌版权声明。",
      noteEn: "Balanced light 5-column sitemap footer with clear muted link hierarchy."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白底主画布",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "50.7%"
    },
    {
      roleZh: "极浅灰分层模块底",
      roleEn: "Soft Mist Surface",
      cssVar: "--brand-surface",
      hex: "#F9FAFB",
      share: "34.6%"
    },
    {
      roleZh: "深海墨蓝对比区块",
      roleEn: "Deep Ocean Dark Band",
      cssVar: "--brand-navy",
      hex: "#071722",
      share: "11.4%"
    },
    {
      roleZh: "柔和灰卡辅助底色",
      roleEn: "Elevated Neutral Gray",
      cssVar: "--brand-elevated",
      hex: "#F5F6F7",
      share: "2.0%"
    },
    {
      roleZh: "深炭黑主标题文字",
      roleEn: "Primary Charcoal Ink",
      cssVar: "--brand-ink",
      hex: "#22242B",
      share: "0.5%"
    },
    {
      roleZh: "冷灰正文辅助文案",
      roleEn: "Muted Slate Copy",
      cssVar: "--brand-muted",
      hex: "#5A6072",
      share: "0.4%"
    },
    {
      roleZh: "标志性晴空品牌蓝",
      roleEn: "Signature Metabase Blue",
      cssVar: "--brand-accent",
      hex: "#509EE3",
      share: "0.2%"
    },
    {
      roleZh: "1px 浅灰细边框",
      roleEn: "Hairline Gray Border",
      cssVar: "--brand-border",
      hex: "#E2E4E9",
      share: "0.2%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Lato",
      freeAlternative: "DM Sans",
      size: "60px",
      weight: "700",
      lineHeight: "60px (1.00)",
      tracking: "-2.4px (-0.04em)",
      cssSnippet: "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 60px; font-weight: 700; line-height: 1; letter-spacing: -0.04em; color: #22242B;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Lato",
      freeAlternative: "DM Sans",
      size: "36px",
      weight: "700",
      lineHeight: "40px (1.11)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 36px; font-weight: 700; line-height: 1.11; letter-spacing: -0.02em; color: #22242B;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Lato",
      freeAlternative: "DM Sans",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "0em",
      cssSnippet: "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #5A6072;"
    },
    {
      level: "Code & Prompt",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "400",
      lineHeight: "19px (1.46)",
      tracking: "-0.13px",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 13px; line-height: 19px; color: #22242B;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "晴空蓝主行动按钮",
      targetEn: "Sky Blue Primary Button",
      radius: "12px",
      border: "none",
      shadow: "none",
      extra: "height: 34px · padding: 0 14px",
      cssSnippet: "height: 34px; padding: 0 14px; border-radius: 12px; background: #2D78BD; color: #FFFFFF; font-size: 14px; font-weight: 600;"
    },
    {
      targetZh: "清爽图表与定价卡片",
      targetEn: "Clean Analytics Card",
      radius: "12px",
      border: "1px solid #E2E4E9",
      shadow: "none",
      extra: "background: #FFFFFF",
      cssSnippet: "background: #FFFFFF; border: 1px solid #E2E4E9; border-radius: 12px;"
    },
    {
      targetZh: "浅灰安装指令框",
      targetEn: "Light Prompt Command Box",
      radius: "10px",
      border: "1px solid #DCDFE0",
      shadow: "none",
      extra: "background: #F9FAFB",
      cssSnippet: "background: #F9FAFB; border: 1px solid #DCDFE0; border-radius: 10px; font-family: \"JetBrains Mono\", monospace;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深晴蓝主行动按钮",
      targetEn: "Primary Blue CTA",
      restBg: "#2D78BD",
      restBorder: "#2D78BD",
      restColor: "#FFFFFF",
      hoverBg: "#23629D",
      hoverBorder: "#23629D",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0.23, 1, 0.32, 1)",
      cssSnippet: ".metabase-cta { background: #2D78BD; color: #FFFFFF; border-radius: 12px; transition: background-color 150ms ease; }\n.metabase-cta:hover { background: #23629D; }"
    },
    {
      targetZh: "浅灰细框次级按钮",
      targetEn: "Neutral Outline Button",
      restBg: "#FFFFFF",
      restBorder: "#E2E4E9",
      restColor: "#22242B",
      hoverBg: "#F9FAFB",
      hoverBorder: "#509EE3",
      hoverColor: "#2D78BD",
      transition: "150ms cubic-bezier(0.23, 1, 0.32, 1)",
      cssSnippet: ".metabase-ghost { background: #FFFFFF; border: 1px solid #E2E4E9; color: #22242B; border-radius: 12px; transition: all 150ms ease; }\n.metabase-ghost:hover { background: #F9FAFB; border-color: #509EE3; color: #2D78BD; }"
    }
  ]
};
