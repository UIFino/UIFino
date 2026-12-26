import type { CatalogScrapedData } from "@/core/design-md";

export const obsidianScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1120px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://obsidian.md/",
      desktopImg: "/catalog/obsidian/pages/home-desktop.webp",
      mobileImg: "/catalog/obsidian/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "黑曜石顶部导航",
          nameEn: "Obsidian Top Header",
          layoutZh: "单行导航栏",
          layoutEn: "Top Nav Bar",
          noteZh: "桌面高 90px（移动 60px），左侧紫色晶体徽标与站名，右侧核心文档与定价入口。",
          noteEn: "90px desktop / 60px mobile header uniting the violet crystal mark and clean product links.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.33 },
            mobile: { topPct: 0, heightPct: 0.64 }
          }
        },
        {
          index: "02",
          nameZh: "首屏与编辑器视窗",
          nameEn: "Hero & App Preview",
          layoutZh: "主标加界面",
          layoutEn: "Hero + Mockup",
          noteZh: "60px 锐利标题搭配紫色下载按钮与完整 Markdown 桌面端界面高对比预览。",
          noteEn: "Crisp 60px headline and violet CTA stacked above a bright framed desktop editor preview.",
          bounds: {
            desktop: { topPct: 1.33, heightPct: 19.67 },
            mobile: { topPct: 0.64, heightPct: 15.36 }
          }
        },
        {
          index: "03",
          nameZh: "本地优先隐私宣言",
          nameEn: "Local-First Privacy",
          layoutZh: "图文对称带",
          layoutEn: "Split Manifesto",
          noteZh: "阐述纯文本本地存储理念，右侧大幅紫色多面晶体成为全站视觉焦点。",
          noteEn: "Ownership-first philosophy anchored alongside an iconic faceted purple obsidian crystal.",
          bounds: {
            desktop: { topPct: 21.0, heightPct: 12.0 },
            mobile: { topPct: 16.0, heightPct: 12.5 }
          }
        },
        {
          index: "04",
          nameZh: "激发灵感功能矩阵",
          nameEn: "Spark Ideas Bento",
          layoutZh: "暗色便当格",
          layoutEn: "Dark Bento",
          noteZh: "展示双向链接、关系图谱星云、无限白板 Canvas 与丰富插件生态卡片。",
          noteEn: "Dark tonal cards spotlighting backlinks, graph constellations, Canvas, and community plugins.",
          bounds: {
            desktop: { topPct: 33.0, heightPct: 18.0 },
            mobile: { topPct: 28.5, heightPct: 22.5 }
          }
        },
        {
          index: "05",
          nameZh: "端到端安全同步区",
          nameEn: "Sync Securely Band",
          layoutZh: "双栏图文带",
          layoutEn: "Sync Showcase",
          noteZh: "聚焦跨设备端到端加密同步面板与细粒度版本控制预览。",
          noteEn: "Two-column highlight showcasing encrypted cross-device Sync controls and version history.",
          bounds: {
            desktop: { topPct: 51.0, heightPct: 11.0 },
            mobile: { topPct: 51.0, heightPct: 12.0 }
          }
        },
        {
          index: "06",
          nameZh: "一键发布知识花园",
          nameEn: "Publish Instantly",
          layoutZh: "主题展示带",
          layoutEn: "Publish Band",
          noteZh: "呈现主题配色切换、自定义域名与即时构建数字花园的发布能力。",
          noteEn: "Feature preview covering instant web publishing, custom themes, and digital garden layout.",
          bounds: {
            desktop: { topPct: 62.0, heightPct: 16.0 },
            mobile: { topPct: 63.0, heightPct: 12.0 }
          }
        },
        {
          index: "07",
          nameZh: "行动召唤与页脚",
          nameEn: "Closing CTA & Footer",
          layoutZh: "召唤加页脚",
          layoutEn: "CTA + Footer",
          noteZh: "居中紫标召唤横幅衔接多列简洁的产品、资源、社区与法律页脚。",
          noteEn: "Centered violet CTA callout closing into a clean multi-column directory footer.",
          bounds: {
            desktop: { topPct: 78.0, heightPct: 22.0 },
            mobile: { topPct: 75.0, heightPct: 25.0 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://obsidian.md/pricing",
      desktopImg: "/catalog/obsidian/pages/pricing-desktop.webp",
      mobileImg: "/catalog/obsidian/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "顶部导航栏",
          nameEn: "Top Navbar",
          layoutZh: "单行导航栏",
          layoutEn: "Top Nav Bar",
          noteZh: "桌面 90px、移动 60px，保持跨页面一致的黑曜石导航体验。",
          noteEn: "Consistent 90px desktop / 60px mobile navigation header across pricing flows.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.39 },
            mobile: { topPct: 0, heightPct: 1.18 }
          }
        },
        {
          index: "02",
          nameZh: "免费无限制标题区",
          nameEn: "Pricing Intro Band",
          layoutZh: "居中主标题",
          layoutEn: "Centered Hero",
          noteZh: "鲜明传达个人免费核心承诺，搭配清晰计费周期切换。",
          noteEn: "Direct headline emphasizing free personal use paired with monthly/annual billing toggle.",
          bounds: {
            desktop: { topPct: 2.39, heightPct: 12.11 },
            mobile: { topPct: 1.18, heightPct: 9.32 }
          }
        },
        {
          index: "03",
          nameZh: "同步与发布增值卡",
          nameEn: "Sync & Publish Tiers",
          layoutZh: "双列套餐卡",
          layoutEn: "2-Col Add-ons",
          noteZh: "以清晰深灰卡片对比 Sync 与 Publish 订阅价格及容量权益。",
          noteEn: "Clean side-by-side cards detailing Sync ($4) and Publish ($8) add-on capabilities.",
          bounds: {
            desktop: { topPct: 14.5, heightPct: 23.5 },
            mobile: { topPct: 10.5, heightPct: 26.0 }
          }
        },
        {
          index: "04",
          nameZh: "支持与商业授权卡",
          nameEn: "Catalyst & Commercial",
          layoutZh: "双列授权卡",
          layoutEn: "License Tiers",
          noteZh: "呈现一次性 Catalyst 社区赞助档与企业商业使用许可。",
          noteEn: "Clear separation between optional Catalyst supporter licenses and Commercial plans.",
          bounds: {
            desktop: { topPct: 38.0, heightPct: 20.0 },
            mobile: { topPct: 36.5, heightPct: 22.0 }
          }
        },
        {
          index: "05",
          nameZh: "定价常见疑问解答",
          nameEn: "Pricing FAQ List",
          layoutZh: "单列问答表",
          layoutEn: "FAQ List",
          noteZh: "精简清晰回答商业许可、退款政策与教育折扣常见疑问。",
          noteEn: "Focused FAQ disclosures answering licensing, nonprofit discounts, and refund policies.",
          bounds: {
            desktop: { topPct: 58.0, heightPct: 23.0 },
            mobile: { topPct: 58.5, heightPct: 18.0 }
          }
        },
        {
          index: "06",
          nameZh: "多列品牌页脚",
          nameEn: "Global Footer",
          layoutZh: "多列导航尾",
          layoutEn: "Multi-Col Foot",
          noteZh: "规范收录下载、社区、插件目录与隐私政策入口。",
          noteEn: "Balanced multi-column footer linking downloads, community, docs, and privacy notices.",
          bounds: {
            desktop: { topPct: 81.0, heightPct: 19.0 },
            mobile: { topPct: 76.5, heightPct: 23.5 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "obsidian-sec-01",
      index: "01",
      nameZh: "黑曜石顶部导航",
      nameEn: "Obsidian Top Header",
      selector: "<header>",
      bbox: "1440 × 90px (y: 0px)",
      img: "/catalog/obsidian/sections/01-header.webp",
      noteZh: "高 90px 极简顶栏，突出紫色多面晶体标志。",
      noteEn: "90px minimal header framing the iconic violet crystal brand mark."
    },
    {
      id: "obsidian-sec-02",
      index: "02",
      nameZh: "首屏与编辑界面",
      nameEn: "Hero & Editor Preview",
      selector: "<section>",
      bbox: "1440 × 840px (y: 90px)",
      img: "/catalog/obsidian/sections/02-hero.webp",
      noteZh: "主标语直击思维清晰定位，下方呈现高对比度编辑器界面。",
      noteEn: "Direct hero statement resting above a high-contrast framed Markdown workspace preview."
    },
    {
      id: "obsidian-sec-03",
      index: "03",
      nameZh: "灵感图谱功能卡片",
      nameEn: "Spark Ideas Graph",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1920px)",
      img: "/catalog/obsidian/sections/03-spark.webp",
      noteZh: "双链笔记与关系图谱星云在深炭底面上冷静呈现。",
      noteEn: "Backlinks and interactive graph constellations rendered cleanly on layered charcoal cards."
    },
    {
      id: "obsidian-sec-04",
      index: "04",
      nameZh: "安全同步功能展示",
      nameEn: "Encrypted Sync Band",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3260px)",
      img: "/catalog/obsidian/sections/04-sync.webp",
      noteZh: "突出端到端加密同步与跨设备一致的写作体验。",
      noteEn: "Focused showcase highlighting private end-to-end encrypted vault synchronization."
    },
    {
      id: "obsidian-sec-05",
      index: "05",
      nameZh: "召唤横幅与页脚",
      nameEn: "Closing CTA & Footer",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 5916px)",
      img: "/catalog/obsidian/sections/05-footer.webp",
      noteZh: "简洁行动召唤收尾于层次分明的多列导航目录。",
      noteEn: "Calm closing conversion section flowing neatly into a structured multi-column footer."
    }
  ],
  measuredColors: [
    {
      roleZh: "炭黑主画布",
      roleEn: "Charcoal Canvas",
      cssVar: "--bg-canvas",
      hex: "#1F1F1F",
      share: "37.7%"
    },
    {
      roleZh: "深灰卡片面",
      roleEn: "Card Surface",
      cssVar: "--bg-surface",
      hex: "#171717",
      share: "19.0%"
    },
    {
      roleZh: "曜石内嵌底",
      roleEn: "Elevated Panel",
      cssVar: "--bg-elevated",
      hex: "#262626",
      share: "5.6%"
    },
    {
      roleZh: "水晶紫强调",
      roleEn: "Crystal Violet Accent",
      cssVar: "--accent-violet",
      hex: "#A78BFA",
      share: "7.4%"
    },
    {
      roleZh: "高对比亮白字",
      roleEn: "Primary Light Ink",
      cssVar: "--text-primary",
      hex: "#EEEEEE",
      share: "text"
    },
    {
      roleZh: "细腻分隔描边",
      roleEn: "Hairline Border",
      cssVar: "--border-rule",
      hex: "#363636",
      share: "border"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "ui-sans-serif",
      freeAlternative: "Inter",
      size: "60px",
      weight: "600",
      lineHeight: "60px",
      tracking: "-0.02em",
      cssSnippet: "font: 600 60px/60px 'Inter', sans-serif; letter-spacing: -0.02em;"
    },
    {
      level: "H2 Section",
      detectedFamily: "ui-sans-serif",
      freeAlternative: "Inter",
      size: "60px",
      weight: "600",
      lineHeight: "60px",
      tracking: "-0.02em",
      cssSnippet: "font: 600 60px/60px 'Inter', sans-serif; letter-spacing: -0.02em;"
    },
    {
      level: "Body Copy",
      detectedFamily: "ui-sans-serif",
      freeAlternative: "Inter",
      size: "20px",
      weight: "400",
      lineHeight: "28px",
      tracking: "0em",
      cssSnippet: "font: 400 20px/28px 'Inter', sans-serif;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "ui-monospace",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "400",
      lineHeight: "19.5px",
      tracking: "0em",
      cssSnippet: "font: 400 12px/19.5px 'JetBrains Mono', monospace;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "功能展示暗卡",
      targetEn: "Feature Dark Card",
      radius: "12px",
      border: "1px solid #363636",
      shadow: "none",
      extra: "background: #171717",
      cssSnippet: "background: #171717; border: 1px solid #363636; border-radius: 12px;"
    },
    {
      targetZh: "紫晶主操作按钮",
      targetEn: "Violet Primary CTA",
      radius: "8px",
      border: "0px none",
      shadow: "none",
      extra: "height: 44px; padding: 0 24px",
      cssSnippet: "height: 44px; padding: 0 24px; border-radius: 8px; background: #A78BFA; color: #0F0F0F;"
    },
    {
      targetZh: "编辑器视窗外框",
      targetEn: "App Window Frame",
      radius: "16px",
      border: "1px solid #404040",
      shadow: "0 20px 60px rgba(0, 0, 0, 0.45)",
      extra: "overflow: hidden",
      cssSnippet: "border: 1px solid #404040; border-radius: 16px; overflow: hidden;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "紫晶主行动按钮",
      targetEn: "Primary Violet Button",
      restBg: "#A78BFA",
      restBorder: "0px none",
      restColor: "#0F0F0F",
      hoverBg: "#C4B5FD",
      hoverBorder: "0px none",
      hoverColor: "#0F0F0F",
      transition: "background-color 0.15s ease",
      cssSnippet: ".cta-violet:hover { background: #C4B5FD; }"
    },
    {
      targetZh: "定价方案卡片",
      targetEn: "Pricing Tier Card",
      restBg: "#171717",
      restBorder: "1px solid #363636",
      restColor: "#EEEEEE",
      hoverBg: "#1F1F1F",
      hoverBorder: "1px solid #A78BFA",
      hoverColor: "#EEEEEE",
      transition: "border-color 0.2s ease, background-color 0.2s ease",
      cssSnippet: ".tier-card:hover { border-color: #A78BFA; background: #1F1F1F; }"
    }
  ]
};
