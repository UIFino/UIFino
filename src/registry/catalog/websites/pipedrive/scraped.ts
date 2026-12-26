import type { CatalogScrapedData } from "@/core/design-md";

export const pipedriveScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.pipedrive.com/",
      desktopImg: "/catalog/pipedrive/pages/home-desktop.jpg",
      mobileImg: "/catalog/pipedrive/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纯净白三段式导航顶栏",
          nameEn: "Clean White Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "88px 白底单行导航栏，左侧 Pipedrive 字标，居中产品与资源菜单，右侧登录与靛紫试用按钮。",
          noteEn: "88px white global header with Pipedrive wordmark left, clean links center, and indigo trial CTA right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.04 },
            mobile: { topPct: 0, heightPct: 0.48 }
          }
        },
        {
          index: "02",
          nameZh: "薄荷绿首屏与看板实景",
          nameEn: "Mint Hero & CRM Pipeline",
          layoutZh: "左右分栏图",
          layoutEn: "Hero + App Mock",
          noteZh: "柔和薄荷绿（#D7F9D3）全幅背景托举深森林绿标题与双设备销售管道看板。",
          noteEn: "Fresh mint (#D7F9D3) hero framing forest-green display type alongside desktop and mobile pipeline views.",
          bounds: {
            desktop: { topPct: 1.04, heightPct: 10.6 },
            mobile: { topPct: 0.48, heightPct: 9.02 }
          }
        },
        {
          index: "03",
          nameZh: "销售自动化与客户成效",
          nameEn: "CRM Features & Proof Band",
          layoutZh: "交替图文带",
          layoutEn: "Feature Alternates",
          noteZh: "纯白底面交替展开线索培育、洞察报表与行业定制化看板，辅以 10 万+ 客户徽标与证言。",
          noteEn: "Crisp white rows pairing lead automation, revenue insights, and industry presets with customer quotes.",
          bounds: {
            desktop: { topPct: 11.64, heightPct: 34.36 },
            mobile: { topPct: 9.5, heightPct: 35.5 }
          }
        },
        {
          index: "04",
          nameZh: "AI 销售助手与集成生态",
          nameEn: "AI Sales & Integrations",
          layoutZh: "淡紫双栏带",
          layoutEn: "Lavender Split",
          noteZh: "柔雾淡紫（#F7F7FE）底面承载 AI 智能体视频卡、应用市场标志墙与流程步骤。",
          noteEn: "Soft lavender (#F7F7FE) bands showcasing AI deal intelligence, Slack/Zoom marketplace grid, and setup steps.",
          bounds: {
            desktop: { topPct: 46.0, heightPct: 24.0 },
            mobile: { topPct: 45.0, heightPct: 25.0 }
          }
        },
        {
          index: "05",
          nameZh: "奖项、FAQ 与薄荷页脚",
          nameEn: "Awards, FAQs & Footer",
          layoutZh: "问答加目录",
          layoutEn: "FAQs + Footer",
          noteZh: "行业奖项、博客卡片、双列折叠问答衔接薄荷绿行动条与规整多列页脚。",
          noteEn: "Award badges, blog grid, 2-column CRM FAQs, mint closing banner, and multi-column footer.",
          bounds: {
            desktop: { topPct: 70.0, heightPct: 30.0 },
            mobile: { topPct: 70.0, heightPct: 30.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "pipedrive-sec-01",
      index: "01",
      nameZh: "88px 纯净白单行顶栏",
      nameEn: "88px Clean White Navbar",
      selector: "<header>",
      bbox: "1440 × 88px (y: 0px)",
      img: "/catalog/pipedrive/sections/01-header.webp",
      noteZh: "清晰留白配合高对比靛紫 Try it free 按钮，保持传统 CRM 的利落秩序。",
      noteEn: "Airy white bar anchored by a crisp indigo Try it free CTA."
    },
    {
      id: "pipedrive-sec-02",
      index: "02",
      nameZh: "薄荷绿首屏与双端看板",
      nameEn: "Mint Hero & Pipeline View",
      selector: "<section>",
      bbox: "1440 × 795px (y: 88px)",
      img: "/catalog/pipedrive/sections/02-section.webp",
      noteZh: "醒目薄荷绿（#D7F9D3）底面搭配森林绿（#017737）粗体主张与多设备交易漏斗截图。",
      noteEn: "Bright mint (#D7F9D3) stage combining #017737 headline copy with live sales pipeline mockups."
    },
    {
      id: "pipedrive-sec-03",
      index: "03",
      nameZh: "十万企业信任数据横带",
      nameEn: "Trust Counter Headline",
      selector: "<section>",
      bbox: "1440 × 110px (y: 883px)",
      img: "/catalog/pipedrive/sections/03-section.webp",
      noteZh: "居中简洁声明横带过渡首屏色块与客户徽标矩阵。",
      noteEn: "Compact centered trust statement bridging the hero band and logo strip."
    },
    {
      id: "pipedrive-sec-04",
      index: "04",
      nameZh: "单色全球客户标志横墙",
      nameEn: "Global Customer Logo Strip",
      selector: "<section>",
      bbox: "1440 × 222px (y: 993px)",
      img: "/catalog/pipedrive/sections/04-section.webp",
      noteZh: "等距排布单色灰蓝企业客户标志，降低视觉噪声突出社会背书。",
      noteEn: "Evenly spaced monochrome customer wordmarks providing understated enterprise credibility."
    },
    {
      id: "pipedrive-sec-05",
      index: "05",
      nameZh: "销售团队核心标题分隔",
      nameEn: "CRM Value Section Title",
      selector: "<section>",
      bbox: "1440 × 83px (y: 1215px)",
      img: "/catalog/pipedrive/sections/05-section.webp",
      noteZh: "紧凑粗体标题引出下方交替图文销售自动化模块。",
      noteEn: "Crisp bold divider title introducing the alternating automation showcase."
    },
    {
      id: "pipedrive-sec-06",
      index: "06",
      nameZh: "线索培育与洞察图文块",
      nameEn: "Automation & Insights Grid",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1298px)",
      img: "/catalog/pipedrive/sections/06-section.webp",
      noteZh: "人物摄影搭配浮层交易卡与销售洞察条形图，强化直观实用感。",
      noteEn: "Editorial photography overlaid with deal cards and revenue bar charts."
    }
  ],
  measuredColors: [
    { roleZh: "纯净白主画布", roleEn: "Pure White Canvas", cssVar: "--brand-canvas", hex: "#FFFFFF", share: "76.7%" },
    { roleZh: "柔雾淡紫辅底面", roleEn: "Soft Lavender Surface", cssVar: "--brand-surface", hex: "#F7F7FE", share: "13.5%" },
    { roleZh: "标志薄荷绿首屏", roleEn: "Mint Hero Surface", cssVar: "--brand-mint", hex: "#D7F9D3", share: "9.2%" },
    { roleZh: "深靛蓝正文主色", roleEn: "Deep Slate Navy Ink", cssVar: "--brand-ink", hex: "#192435", share: "0.2%" },
    { roleZh: "森林绿品牌标题", roleEn: "Forest Emerald Accent", cssVar: "--brand-accent", hex: "#017737", share: "0.1%" },
    { roleZh: "鲜亮靛紫次强调", roleEn: "Indigo CTA Accent", cssVar: "--brand-indigo", hex: "#6861F2", share: "0.1%" },
    { roleZh: "浅灰中性微底色", roleEn: "Subtle Neutral Fill", cssVar: "--brand-elevated", hex: "#F4F5F6", share: "0.1%" },
    { roleZh: "明黄角标点缀色", roleEn: "Signal Yellow Badge", cssVar: "--brand-yellow", hex: "#FFDE00", share: "0.1%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Haffer",
      freeAlternative: "Plus Jakarta Sans",
      size: "52px",
      weight: "700",
      lineHeight: "62px (1.19)",
      tracking: "normal",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 52px; font-weight: 700; line-height: 1.19; color: #017737;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "36px",
      weight: "700",
      lineHeight: "43px (1.19)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 36px; font-weight: 700; line-height: 1.19; color: #192435;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "30px",
      weight: "700",
      lineHeight: "36px (1.20)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 30px; font-weight: 700; line-height: 1.2; color: #192435;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #192435;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "薄荷淡底标签按钮",
      targetEn: "Soft Mint Filter Pill",
      radius: "4px",
      border: "none",
      shadow: "none",
      extra: "height: 45px · bg: #E3FAE1 · color: #0E5235",
      cssSnippet: "height: 45px; padding: 0 16px; border-radius: 4px; background: #E3FAE1; color: #0E5235; font-size: 14px; font-weight: 600;"
    },
    {
      targetZh: "88px 纯净白顶栏",
      targetEn: "Clean 88px Navbar",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 88px · bg: #FFFFFF",
      cssSnippet: "height: 88px; background: #FFFFFF;"
    },
    {
      targetZh: "细边淡紫功能卡片",
      targetEn: "Subtle Border CRM Card",
      radius: "8px",
      border: "1px solid rgba(33, 35, 44, 0.12)",
      shadow: "none",
      extra: "bg: #FFFFFF / #F7F7FE",
      cssSnippet: "background: #FFFFFF; border: 1px solid rgba(33, 35, 44, 0.12); border-radius: 8px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "森林绿行动主按钮",
      targetEn: "Forest Primary CTA",
      restBg: "#017737",
      restBorder: "#017737",
      restColor: "#FFFFFF",
      hoverBg: "#015C2A",
      hoverBorder: "#015C2A",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".pd-btn { background: #017737; color: #FFFFFF; border-radius: 4px; transition: background-color 180ms ease; }\n.pd-btn:hover { background: #015C2A; }"
    },
    {
      targetZh: "柔绿次级筛选按钮",
      targetEn: "Soft Mint Ghost CTA",
      restBg: "#E3FAE1",
      restBorder: "#E3FAE1",
      restColor: "#0E5235",
      hoverBg: "#D7F9D3",
      hoverBorder: "#017737",
      hoverColor: "#0E5235",
      transition: "180ms ease",
      cssSnippet: ".pd-soft { background: #E3FAE1; color: #0E5235; border-radius: 4px; transition: all 180ms ease; }\n.pd-soft:hover { background: #D7F9D3; border-color: #017737; }"
    }
  ]
};
