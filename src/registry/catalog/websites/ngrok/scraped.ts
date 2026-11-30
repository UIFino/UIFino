import type { CatalogScrapedData } from "@/core/design-md";

export const ngrokScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-29",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://ngrok.com/",
      desktopImg: "/catalog/ngrok/pages/home-desktop.jpg",
      mobileImg: "/catalog/ngrok/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "顶部字标与等宽页眉",
          nameEn: "Wordmark & Monospace Masthead",
          layoutZh: "128px 左侧字标 + JetBrains Mono 导航",
          layoutEn: "128px Wordmark + Mono Nav Links",
          noteZh: "桌面端高 128px、移动端 72px，左侧呈现 ngrok 几何字标，中间以 12px 全大写 JetBrains Mono 排布菜单，右侧配纯白胶囊 SIGN UP 主键。",
          noteEn: "128px desktop (72px mobile) masthead pairing the ngrok wordmark with 12px uppercase JetBrains Mono nav items and a crisp white pill SIGN UP CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.17 },
            mobile: { topPct: 0, heightPct: 1.01 }
          }
        },
        {
          index: "02",
          nameZh: "衬线极光首屏与双网关架构卡片",
          nameEn: "Editorial Serif Hero & Dual Gateway Cards",
          layoutZh: "72px 衬线首屏 + 双列 AI/通用网关卡",
          layoutEn: "72px Serif Hero + Dual Gateway Architecture",
          noteZh: "以深炭 #111111 画布承托 72px Family 衬线标题（尾词点缀柔和虹彩极光渐染）、纯白 9999px 胶囊按钮，以及 #181818 底板配 #3F3F3F 细框的琥珀金 AI GATEWAY 与翠绿 GATEWAY 双架构卡片。",
          noteEn: "Deep #111111 charcoal canvas pairing a 72px Family editorial serif headline with iridescent keyword tint, white pill CTAs, and twin #181818 / #3F3F3F architecture cards for amber AI GATEWAY and emerald GATEWAY.",
          bounds: {
            desktop: { topPct: 2.17, heightPct: 85.12 },
            mobile: { topPct: 1.01, heightPct: 86.17 }
          }
        },
        {
          index: "03",
          nameZh: "暗炭多栏开发者页脚",
          nameEn: "Charcoal Developer Sitemap Footer",
          layoutZh: "748px 多栏产品与文档索引",
          layoutEn: "748px Multi-Column Sitemap",
          noteZh: "高 748px 深炭页脚，以等宽分类标题梳理产品、文档、安全合规与社区链接。",
          noteEn: "748px charcoal footer organizing products, docs, security, and community links beneath monospace group labels.",
          bounds: {
            desktop: { topPct: 87.29, heightPct: 12.71 },
            mobile: { topPct: 87.18, heightPct: 12.82 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://ngrok.com/pricing",
      desktopImg: "/catalog/ngrok/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/ngrok/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "顶部字标与等宽页眉",
          nameEn: "Wordmark & Monospace Masthead",
          layoutZh: "128px 全局等宽页眉",
          layoutEn: "128px Global Mono Masthead",
          noteZh: "保持与首页完全一致的等宽字体菜单与纯白胶囊注册键。",
          noteEn: "Consistent monospace navigation masthead and white pill signup action.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.27 },
            mobile: { topPct: 0, heightPct: 0.47 }
          }
        },
        {
          index: "02",
          nameZh: "开发者到企业级流量网关定价与配额矩阵",
          nameEn: "Developer-to-Enterprise Pricing & Matrix",
          layoutZh: "衬线首屏 + 多列 12px 暗卡 + 细线对账表",
          layoutEn: "Serif Hero + 12px Dark Cards + Matrix",
          noteZh: "清晰拆解免费开发隧道、Pay-as-you-go 生产流量网关、AI Gateway 用量以及企业级定制 SLA 对比明细。",
          noteEn: "Breaks down free developer tunnels, Pay-as-you-go production traffic routing, AI Gateway quotas, and enterprise SLAs.",
          bounds: {
            desktop: { topPct: 1.27, heightPct: 91.3 },
            mobile: { topPct: 0.47, heightPct: 93.5 }
          }
        },
        {
          index: "03",
          nameZh: "暗炭多栏开发者页脚",
          nameEn: "Charcoal Developer Sitemap Footer",
          layoutZh: "748px 多栏站点页脚",
          layoutEn: "748px Multi-Column Footer",
          noteZh: "统一暗炭页脚收尾。",
          noteEn: "Standard dark charcoal sitemap footer.",
          bounds: {
            desktop: { topPct: 92.57, heightPct: 7.43 },
            mobile: { topPct: 93.97, heightPct: 6.03 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新日志",
      titleEn: "Changelog",
      path: "/changelog",
      url: "https://ngrok.com/changelog",
      desktopImg: "/catalog/ngrok/pages/changelog-desktop.jpg",
      mobileImg: "/catalog/ngrok/pages/changelog-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "顶部字标与等宽页眉",
          nameEn: "Wordmark & Monospace Masthead",
          layoutZh: "128px 全局页眉",
          layoutEn: "128px Global Masthead",
          noteZh: "等宽导航栏衔接全站入口。",
          noteEn: "Monospace top masthead linking across the site.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.46 },
            mobile: { topPct: 0, heightPct: 1.35 }
          }
        },
        {
          index: "02",
          nameZh: "更新日志衬线页头与等宽筛选条",
          nameEn: "Changelog Serif Header & Filter Strip",
          layoutZh: "衬线标题 + 等宽分类筛选",
          layoutEn: "Serif Title + Mono Filter Bar",
          noteZh: "Family 衬线页头衔接 93px 高分类筛选导航条，快速切换 AI Gateway、Traffic Policy 与 SDK 迭代。",
          noteEn: "Family serif header leading into a 93px filter strip for AI Gateway, Traffic Policy, and SDK releases.",
          bounds: {
            desktop: { topPct: 2.46, heightPct: 7.4 },
            mobile: { topPct: 1.35, heightPct: 6.07 }
          }
        },
        {
          index: "03",
          nameZh: "按时间倒序的工程发布流与页脚",
          nameEn: "Chronological Release Feed & Footer",
          layoutZh: "单栏发布卡片流 + 页脚",
          layoutEn: "Single-Column Release Feed + Footer",
          noteZh: "按发布日期陈列 AI Gateway 模型接入、MCP Server 集成与网关内核更新。",
          noteEn: "Chronological engineering release cards covering AI Gateway models, MCP connectors, and gateway runtime updates.",
          bounds: {
            desktop: { topPct: 9.86, heightPct: 90.14 },
            mobile: { topPct: 7.42, heightPct: 92.58 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "安全架构",
      titleEn: "Security",
      path: "/security",
      url: "https://ngrok.com/security",
      desktopImg: "/catalog/ngrok/pages/docs-desktop.jpg",
      mobileImg: "/catalog/ngrok/pages/docs-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "顶部字标与等宽页眉",
          nameEn: "Wordmark & Monospace Masthead",
          layoutZh: "128px 全局页眉",
          layoutEn: "128px Global Masthead",
          noteZh: "保持一致的 12px 等宽菜单与高对比纯白主键。",
          noteEn: "Consistent 12px monospace navigation and high-contrast white pill CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.7 },
            mobile: { topPct: 0, heightPct: 0.64 }
          }
        },
        {
          index: "02",
          nameZh: "关键路径零信任安全架构与合规证明",
          nameEn: "Critical-Path Security Architecture & Compliance",
          layoutZh: "衬线首屏 + 多列安全能力卡 + 认证墙",
          layoutEn: "Serif Hero + Security Grid + Compliance",
          noteZh: "以 Built to be on your critical path 为核心叙事，拆解端到端 mTLS、零开放入站端口、SOC 2 / HIPAA / GDPR 合规体系。",
          noteEn: "Anchored by 'Built to be on your critical path.', detailing mTLS, zero open inbound ports, and SOC 2 / HIPAA / GDPR compliance.",
          bounds: {
            desktop: { topPct: 1.7, heightPct: 88.38 },
            mobile: { topPct: 0.64, heightPct: 91.24 }
          }
        },
        {
          index: "03",
          nameZh: "暗炭多栏开发者页脚",
          nameEn: "Charcoal Developer Sitemap Footer",
          layoutZh: "748px 多栏站点页脚",
          layoutEn: "748px Multi-Column Footer",
          noteZh: "标准暗炭多栏页脚。",
          noteEn: "Standard dark charcoal sitemap footer.",
          bounds: {
            desktop: { topPct: 90.08, heightPct: 9.92 },
            mobile: { topPct: 91.88, heightPct: 8.12 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "ngrok-sec-01",
      index: "01",
      nameZh: "128px 等宽字体与纯白胶囊页眉",
      nameEn: "128px Monospace & White Pill Masthead",
      selector: "<nav>",
      bbox: "1440 × 128px (y: 0px)",
      img: "/catalog/ngrok/sections/01-nav.jpg",
      noteZh: "深炭透明页眉承载 ngrok 字标、12px 大写 JetBrains Mono 导航链接与纯白胶囊 SIGN UP 按钮。",
      noteEn: "128px charcoal masthead pairing the ngrok wordmark, 12px uppercase JetBrains Mono links, and a crisp white pill SIGN UP CTA."
    },
    {
      id: "ngrok-sec-02",
      index: "02",
      nameZh: "72px 衬线极光首屏与双网关卡片",
      nameEn: "72px Editorial Serif Hero & Dual Gateways",
      selector: "<div>",
      bbox: "1440 × 840px (y: 128px)",
      img: "/catalog/ngrok/sections/02-div.jpg",
      noteZh: "72px Family 衬线主标题配虹彩尾词、纯白带微光环的 GET STARTED 胶囊键，以及琥珀金 AI GATEWAY 与翠绿 GATEWAY 双暗卡。",
      noteEn: "72px Family serif headline with iridescent accent word, white pill GET STARTED CTA, and twin amber AI GATEWAY & emerald GATEWAY cards."
    },
    {
      id: "ngrok-sec-03",
      index: "03",
      nameZh: "深炭多栏等宽标页脚",
      nameEn: "Charcoal Multi-Column Mono Footer",
      selector: "<footer>",
      bbox: "1440 × 748px (y: 5138px)",
      img: "/catalog/ngrok/sections/03-footer.jpg",
      noteZh: "748px 高暗炭页脚，以等宽分组标题串联全站产品、安全与文档导航。",
      noteEn: "748px charcoal footer structuring products, security, and developer documentation under monospace headings."
    }
  ],
  measuredColors: [
    { roleZh: "深炭黑主画布", roleEn: "Deep Charcoal Canvas", cssVar: "--brand-canvas", hex: "#111111", share: "68.4%" },
    { roleZh: "暗石墨网关卡片面", roleEn: "Graphite Gateway Surface", cssVar: "--brand-surface", hex: "#181818", share: "18.2%" },
    { roleZh: "抬升次级交互底", roleEn: "Elevated Charcoal Surface", cssVar: "--brand-elevated", hex: "#242424", share: "5.1%" },
    { roleZh: "中灰细框结构线", roleEn: "Precision Gray Border", cssVar: "--brand-border", hex: "#3F3F3F", share: "3.2%" },
    { roleZh: "纯白高对比主字与胶囊键", roleEn: "Crisp White Ink & Pill CTA", cssVar: "--brand-ink", hex: "#FFFFFF", share: "2.4%" },
    { roleZh: "中性浅灰辅助正文", roleEn: "Neutral Silver Muted Copy", cssVar: "--brand-muted", hex: "#A3A3A3", share: "1.3%" },
    { roleZh: "AI 网关琥珀金信号色", roleEn: "AI Gateway Amber Signal", cssVar: "--brand-amber", hex: "#E5A024", share: "0.7%" },
    { roleZh: "通用网关翠绿信号色", roleEn: "Universal Gateway Emerald", cssVar: "--brand-accent", hex: "#22C58B", share: "0.7%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Family",
      freeAlternative: "Newsreader",
      size: "72px",
      weight: "400",
      lineHeight: "72px (1.00)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Newsreader\", Georgia, serif; font-size: 72px; font-weight: 400; line-height: 1; letter-spacing: -0.02em; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Family",
      freeAlternative: "Newsreader",
      size: "48px",
      weight: "400",
      lineHeight: "48px (1.00)",
      tracking: "-0.015em",
      cssSnippet: "font-family: \"Newsreader\", Georgia, serif; font-size: 48px; font-weight: 400; line-height: 1; letter-spacing: -0.015em; color: #FFFFFF;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Roobert",
      freeAlternative: "Space Grotesk",
      size: "30px",
      weight: "600",
      lineHeight: "36px (1.20)",
      tracking: "-0.01em",
      cssSnippet: "font-family: \"Space Grotesk\", system-ui, sans-serif; font-size: 30px; font-weight: 600; line-height: 1.2; color: #FFFFFF;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Roobert",
      freeAlternative: "Space Grotesk",
      size: "20px",
      weight: "400",
      lineHeight: "28px (1.40)",
      tracking: "normal",
      cssSnippet: "font-family: \"Space Grotesk\", system-ui, sans-serif; font-size: 20px; font-weight: 400; line-height: 1.4; color: #A3A3A3;"
    },
    {
      level: "Nav & Meta",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "500",
      lineHeight: "16px (1.33)",
      tracking: "0.05em",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 12px; font-weight: 500; line-height: 1.33; letter-spacing: 0.05em; text-transform: uppercase;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "纯白高对比胶囊主按钮（GET STARTED / SIGN UP）",
      targetEn: "High-Contrast White Pill CTA",
      radius: "9999px",
      border: "1px solid rgba(255, 255, 255, 0.9)",
      shadow: "0 0 28px rgba(180, 195, 255, 0.16)",
      extra: "font: 12px JetBrains Mono uppercase · background: #FFFFFF · color: #111111",
      cssSnippet: "padding: 12px 24px; border-radius: 9999px; background: #FFFFFF; color: #111111; font-family: \"JetBrains Mono\", monospace; font-size: 12px; font-weight: 600; letter-spacing: 0.05em; text-transform: uppercase;"
    },
    {
      targetZh: "双网关 12px 暗石墨细框卡片",
      targetEn: "12px Graphite Gateway Architecture Card",
      radius: "12px",
      border: "1px solid #3F3F3F",
      shadow: "none",
      extra: "background: #181818 (oklch(0.205 0 0)) · amber/emerald kicker accents",
      cssSnippet: "background: #181818; border: 1px solid #3F3F3F; border-radius: 12px;"
    },
    {
      targetZh: "128px 等宽字标顶部页眉",
      targetEn: "128px Monospace Top Masthead",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 128px · max-width: 1200px · transparent over #111111",
      cssSnippet: "height: 128px; max-width: 1200px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯白胶囊主按钮（GET STARTED）",
      targetEn: "White Pill Primary CTA",
      restBg: "#FFFFFF",
      restBorder: "#FFFFFF",
      restColor: "#111111",
      hoverBg: "#E8E8E8",
      hoverBorder: "#FFFFFF",
      hoverColor: "#111111",
      transition: "180ms ease",
      cssSnippet: ".ng-pill { background: #FFFFFF; color: #111111; border-radius: 9999px; transition: background-color 180ms ease; }\n.ng-pill:hover { background: #E8E8E8; }"
    },
    {
      targetZh: "网关架构 12px 细框卡片",
      targetEn: "12px Gateway Architecture Card",
      restBg: "#181818",
      restBorder: "#3F3F3F",
      restColor: "#FFFFFF",
      hoverBg: "#202020",
      hoverBorder: "#666666",
      hoverColor: "#FFFFFF",
      transition: "200ms ease",
      cssSnippet: ".ng-card { background: #181818; border: 1px solid #3F3F3F; border-radius: 12px; transition: border-color 200ms ease, background-color 200ms ease; }\n.ng-card:hover { background: #202020; border-color: #666666; }"
    },
    {
      targetZh: "顶部等宽大写导航链接",
      targetEn: "Uppercase Monospace Nav Link",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#A3A3A3",
      hoverBg: "transparent",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".ng-nav-link { color: #A3A3A3; font-family: \"JetBrains Mono\", monospace; font-size: 12px; text-transform: uppercase; transition: color 150ms ease; }\n.ng-nav-link:hover { color: #FFFFFF; }"
    }
  ]
};
