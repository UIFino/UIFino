import type { CatalogScrapedData } from "@/core/design-md";

export const reclaimAiScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://reclaim.ai/",
      desktopImg: "/catalog/reclaim-ai/pages/home-desktop.jpg",
      mobileImg: "/catalog/reclaim-ai/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "极简顶部导航栏",
          nameEn: "Clean Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "纯白轻盈顶栏承接 Reclaim 标识、导航项与高饱和电光蓝行动按钮。",
          noteEn: "Crisp white navigation bar pairing the Reclaim mark, links, and electric-blue primary CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.7 },
            mobile: { topPct: 0, heightPct: 0.55 }
          }
        },
        {
          index: "02",
          nameZh: "AI 日历首屏与工作台预览",
          nameEn: "AI Calendar Hero & Preview",
          layoutZh: "居中叠排",
          layoutEn: "Hero + Stage",
          noteZh: "90px 几何粗标题搭配电光蓝关键词高亮，下方展开实时自动排程日历窗口。",
          noteEn: "90px geometric headline with electric-blue emphasis above a live auto-scheduling calendar mockup.",
          bounds: {
            desktop: { topPct: 0.7, heightPct: 19.3 },
            mobile: { topPct: 0.55, heightPct: 15.45 }
          }
        },
        {
          index: "03",
          nameZh: "时间指标、智能排程与分析",
          nameEn: "Metrics, Focus & Analytics",
          layoutZh: "黑白节奏",
          layoutEn: "Feature Bands",
          noteZh: "在纯白画布与深炭黑分析板块间交替展示专注时间保护、习惯排期与团队效能报表。",
          noteEn: "Alternates bright white scheduling cards with deep charcoal analytics panels and live metrics.",
          bounds: {
            desktop: { topPct: 20.0, heightPct: 50.0 },
            mobile: { topPct: 16.0, heightPct: 52.0 }
          }
        },
        {
          index: "04",
          nameZh: "企业安全背书与多列页脚",
          nameEn: "Security Proof & Full Footer",
          layoutZh: "背书加页脚",
          layoutEn: "Proof + Footer",
          noteZh: "呈现 SOC 2 合规徽章、转化横幅与完整多列站点地图页脚。",
          noteEn: "Presents security badges, bold blue closing CTA, and structured multi-column footer.",
          bounds: {
            desktop: { topPct: 70.0, heightPct: 30.0 },
            mobile: { topPct: 68.0, heightPct: 32.0 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://reclaim.ai/pricing",
      desktopImg: "/catalog/reclaim-ai/pages/pricing-desktop.webp",
      mobileImg: "/catalog/reclaim-ai/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "定价页顶部导航栏",
          nameEn: "Pricing Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "全站统一的简洁白底导航条。",
          noteEn: "Consistent white top navigation bar across routes.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.2 },
            mobile: { topPct: 0, heightPct: 0.7 }
          }
        },
        {
          index: "02",
          nameZh: "多档套餐卡片与团队增值",
          nameEn: "Tier Cards & Team Add-Ons",
          layoutZh: "四列定价卡",
          layoutEn: "Tier Cards",
          noteZh: "整齐展示 Lite、Starter、Business 与 Enterprise 档位及学生/初创优惠。",
          noteEn: "Crisp Free, Starter, Business, and Enterprise tiers paired with add-ons and discount blocks.",
          bounds: {
            desktop: { topPct: 1.2, heightPct: 58.8 },
            mobile: { topPct: 0.7, heightPct: 64.3 }
          }
        },
        {
          index: "03",
          nameZh: "ROI 计算器、转化与页脚",
          nameEn: "ROI Calculator & Footer",
          layoutZh: "深色计算器",
          layoutEn: "ROI + Footer",
          noteZh: "高对比深炭黑 ROI 测算面板衔接行动号召与完整页脚。",
          noteEn: "High-contrast dark ROI estimator leading cleanly into the closing CTA and sitemap footer.",
          bounds: {
            desktop: { topPct: 60.0, heightPct: 40.0 },
            mobile: { topPct: 65.0, heightPct: 35.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "reclaim-ai-sec-01",
      index: "01",
      nameZh: "AI 日历首屏英雄区",
      nameEn: "AI Calendar Hero",
      selector: "<main>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/reclaim-ai/sections/01-main.webp",
      noteZh: "90px Sharp Grotesk 大字与 #0061FE 电光蓝焦点字直击时间管理主题。",
      noteEn: "90px geometric headline with electric-blue accent establishing instant calendar clarity."
    },
    {
      id: "reclaim-ai-sec-02",
      index: "02",
      nameZh: "效率提升数据卡",
      nameEn: "Time Optimization Metrics",
      selector: "<section>",
      bbox: "1440 × 900px (y: 1400px)",
      img: "/catalog/reclaim-ai/sections/02-metrics.webp",
      noteZh: "高对比黑底数值卡片（7.6h / 2.3 / 49%）强化量化价值主张。",
      noteEn: "Bold dark KPI blocks (7.6h, 2.3, 49%) grounding the productivity promise in numbers."
    },
    {
      id: "reclaim-ai-sec-03",
      index: "03",
      nameZh: "专注时间与习惯排程",
      nameEn: "Focus Time & Smart Habits",
      selector: "<section>",
      bbox: "1440 × 900px (y: 2800px)",
      img: "/catalog/reclaim-ai/sections/03-features.webp",
      noteZh: "浅灰细线框定真实日历界面，展现自动避让会议与弹性排期逻辑。",
      noteEn: "Crisp light calendar frames demonstrating conflict-free focus blocks and habit scheduling."
    },
    {
      id: "reclaim-ai-sec-04",
      index: "04",
      nameZh: "深炭黑时间洞察分析",
      nameEn: "Dark Productivity Analytics",
      selector: "<section>",
      bbox: "1440 × 900px (y: 5400px)",
      img: "/catalog/reclaim-ai/sections/04-analytics.webp",
      noteZh: "骤然切入 #181D25 深色仪表盘区，形成鲜明视觉停顿与数据聚焦。",
      noteEn: "High-contrast #181D25 dark band spotlighting weekly meeting load and focus analytics."
    },
    {
      id: "reclaim-ai-sec-05",
      index: "05",
      nameZh: "企业安全与团队集成",
      nameEn: "Enterprise Security & Trust",
      selector: "<section>",
      bbox: "1440 × 900px (y: 9200px)",
      img: "/catalog/reclaim-ai/sections/05-security.webp",
      noteZh: "清晰呈现合规认证、SSO 权限控制与 Google/Outlook 双生态联动。",
      noteEn: "Concise security certifications, SSO controls, and Google/Outlook calendar sync highlights."
    },
    {
      id: "reclaim-ai-sec-06",
      index: "06",
      nameZh: "转化横幅与完整页脚",
      nameEn: "Closing CTA & Footer",
      selector: "<footer>",
      bbox: "1440 × 1384px (y: 11300px)",
      img: "/catalog/reclaim-ai/sections/06-footer.webp",
      noteZh: "鲜明电光蓝收尾卡片搭配秩序井然的多列站点地图页脚。",
      noteEn: "Vibrant blue closing banner flowing seamlessly into a balanced sitemap footer."
    }
  ],
  measuredColors: [
    {
      roleZh: "全局极净白画布底",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "99.6%"
    },
    {
      roleZh: "电光蓝品牌主强调色",
      roleEn: "Reclaim Electric Blue",
      cssVar: "--brand-accent",
      hex: "#0061FE",
      share: "0.5%"
    },
    {
      roleZh: "浅冰蓝徽章衬底",
      roleEn: "Soft Ice Blue Wash",
      cssVar: "--brand-elevated",
      hex: "#EBEFFF",
      share: "border"
    },
    {
      roleZh: "深炭黑高对比文字",
      roleEn: "Deep Slate Ink",
      cssVar: "--brand-ink",
      hex: "#181D25",
      share: "22 hits"
    },
    {
      roleZh: "冷灰细线边框",
      roleEn: "Cool Slate Border",
      cssVar: "--brand-border",
      hex: "#B8C1D1",
      share: "border"
    },
    {
      roleZh: "中性深灰正文",
      roleEn: "Neutral Body Copy",
      cssVar: "--brand-muted",
      hex: "#525B6B",
      share: "body"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Sharp Grotesk DB Book 23",
      freeAlternative: "Plus Jakarta Sans",
      size: "90px",
      weight: "500",
      lineHeight: "90px (1.00)",
      tracking: "-2px (-0.022em)",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 90px; font-weight: 500; line-height: 1; letter-spacing: -0.022em; color: #181D25;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Sharp Grotesk DB Book 20",
      freeAlternative: "Plus Jakarta Sans",
      size: "48px",
      weight: "400",
      lineHeight: "57.6px (1.20)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 48px; font-weight: 400; line-height: 1.2; color: #181D25;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #525B6B;"
    },
    {
      level: "UI Meta & KPI",
      detectedFamily: "ui-monospace",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "500",
      lineHeight: "18px (1.38)",
      tracking: "0.02em",
      cssSnippet:
        "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 13px; font-weight: 500; line-height: 1.38;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "电光蓝主操作按钮",
      targetEn: "Electric Blue CTA",
      radius: "8px",
      border: "1px solid #0052D6",
      shadow: "none",
      extra: "height: 44px · padding: 0 20px",
      cssSnippet:
        "height: 44px; padding: 0 20px; border-radius: 8px; background: #0052D6; color: #FFFFFF; font-size: 15px; font-weight: 600;"
    },
    {
      targetZh: "日历数据指标卡片",
      targetEn: "Metric Showcase Card",
      radius: "12px",
      border: "1px solid #B8C1D1",
      shadow: "0 4px 16px rgba(24, 29, 37, 0.05)",
      extra: "background: #FFFFFF",
      cssSnippet:
        "background: #FFFFFF; border: 1px solid #B8C1D1; border-radius: 12px; box-shadow: 0 4px 16px rgba(24, 29, 37, 0.05);"
    },
    {
      targetZh: "浅冰蓝状态标签",
      targetEn: "Ice Blue Status Chip",
      radius: "9999px",
      border: "1px solid #0061FE",
      shadow: "none",
      extra: "background: #EBEFFF · padding: 3px 10px",
      cssSnippet:
        "background: #EBEFFF; border: 1px solid #0061FE; border-radius: 9999px; padding: 3px 10px; font-size: 12px; font-weight: 600;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "电光蓝主按钮",
      targetEn: "Primary Blue Button",
      restBg: "#0052D6",
      restBorder: "#0052D6",
      restColor: "#FFFFFF",
      hoverBg: "#0041AB",
      hoverBorder: "#0041AB",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet:
        ".reclaim-btn { background: #0052D6; color: #FFFFFF; border-radius: 8px; transition: background-color 150ms ease; }\n.reclaim-btn:hover { background: #0041AB; }"
    },
    {
      targetZh: "特性与套餐卡片",
      targetEn: "Plan Card Hover",
      restBg: "#FFFFFF",
      restBorder: "#B8C1D1",
      restColor: "#181D25",
      hoverBg: "#F5F7FC",
      hoverBorder: "#0061FE",
      hoverColor: "#181D25",
      transition: "160ms ease-out",
      cssSnippet:
        ".reclaim-card { background: #FFFFFF; border: 1px solid #B8C1D1; border-radius: 12px; transition: border-color 160ms ease-out, background-color 160ms ease-out; }\n.reclaim-card:hover { background: #F5F7FC; border-color: #0061FE; }"
    }
  ]
};
