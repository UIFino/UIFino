import type { CatalogScrapedData } from "@/core/design-md";

export const betterstackScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://betterstack.com/",
      desktopImg: "/catalog/betterstack/pages/home-desktop.webp",
      mobileImg: "/catalog/betterstack/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "暗夜透明吸顶顶栏",
          nameEn: "Dark Translucent Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 64px，叠放于 #0B0C14 星空深黑首屏上，右侧配紧凑靛蓝 #5B63D3 胶囊注册按钮。",
          noteEn: "64px translucent header over #0B0C14 navy obsidian anchored by a compact #5B63D3 indigo Sign up pill.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.82 },
            mobile: { topPct: 0, heightPct: 0.49 }
          }
        },
        {
          index: "02",
          nameZh: "深空首屏与仪表盘实景",
          nameEn: "Midnight Hero & Dashboard",
          layoutZh: "暗色主视觉",
          layoutEn: "Dark Hero",
          noteZh: "64px KMR Apparat 紧排白字标题配合高对比暗黑光晕与半露出浅色控制面板，顺滑过渡至白底正文。",
          noteEn: "64px tight-tracked white headline framed against a midnight halo revealing an authentic light console pane.",
          bounds: {
            desktop: { topPct: 0.82, heightPct: 10.03 },
            mobile: { topPct: 0.49, heightPct: 5.62 }
          }
        },
        {
          index: "03",
          nameZh: "算力与可观测能力矩阵",
          nameEn: "Compute & Observability Grid",
          layoutZh: "多列功能卡",
          layoutEn: "Feature Grid",
          noteZh: "白底 #FFFFFF 与极淡冷灰 #F8F9FC 交替呈算力集群、日志遥测与告警值班系统。",
          noteEn: "Alternating #FFFFFF and #F8F9FC modules detailing cloud compute, logs, uptime, and incident response.",
          bounds: {
            desktop: { topPct: 10.85, heightPct: 44.69 },
            mobile: { topPct: 6.11, heightPct: 51.89 }
          }
        },
        {
          index: "04",
          nameZh: "AI 工程师与开发体验区",
          nameEn: "AI Engineer & Dev Experience",
          layoutZh: "卡片加代码",
          layoutEn: "Cards + Code",
          noteZh: "以清晰卡片对比自动排障、数据库分支与低延迟 API 监控能力。",
          noteEn: "Structured cards highlighting automated incident triage, database forks, and live tracing APIs.",
          bounds: {
            desktop: { topPct: 55.54, heightPct: 36.76 },
            mobile: { topPct: 58.0, heightPct: 32.96 }
          }
        },
        {
          index: "05",
          nameZh: "纯白六栏建筑页脚",
          nameEn: "Clean Light Sitemap Footer",
          layoutZh: "六列白底栏",
          layoutEn: "6-Col Footer",
          noteZh: "高度 604px，规整六栏罗列算力、可观测、资源与法务链接。",
          noteEn: "604px crisp light footer organizing compute, observability, docs, and compliance columns.",
          bounds: {
            desktop: { topPct: 92.3, heightPct: 7.7 },
            mobile: { topPct: 90.96, heightPct: 9.04 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新日志",
      titleEn: "Changelog",
      path: "/changelog/",
      url: "https://betterstack.com/changelog/",
      desktopImg: "/catalog/betterstack/pages/changelog-desktop.webp",
      mobileImg: "/catalog/betterstack/pages/changelog-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯净白底吸顶顶栏",
          nameEn: "Light Global Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 64px，保持跨频道一致的导航结构与注册按钮。",
          noteEn: "Consistent 64px white navigation header across changelog entries.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.42 },
            mobile: { topPct: 0, heightPct: 1.44 }
          }
        },
        {
          index: "02",
          nameZh: "日志标题与分类导语",
          nameEn: "Changelog Title Intro",
          layoutZh: "单栏左对齐",
          layoutEn: "Title Intro",
          noteZh: "简洁大号 Changelog 标题与订阅更新快捷入口。",
          noteEn: "Minimal Changelog heading introducing recent infrastructure releases.",
          bounds: {
            desktop: { topPct: 1.42, heightPct: 6.59 },
            mobile: { topPct: 1.44, heightPct: 6.52 }
          }
        },
        {
          index: "03",
          nameZh: "图文更新发布时间流",
          nameEn: "Release Stream & Cards",
          layoutZh: "左轴右文流",
          layoutEn: "Timeline List",
          noteZh: "展示 Better Stack CLI、Oracle Cloud 集成、Cloud 发布会与 Codex 插件等深色高对比配图。",
          noteEn: "Timeline of dark-card visual announcements for CLI, Oracle Cloud, Better Stack Cloud, and Codex plugin.",
          bounds: {
            desktop: { topPct: 8.01, heightPct: 78.54 },
            mobile: { topPct: 7.96, heightPct: 65.3 }
          }
        },
        {
          index: "04",
          nameZh: "纯白六栏建筑页脚",
          nameEn: "Clean Light Sitemap Footer",
          layoutZh: "六列白底栏",
          layoutEn: "6-Col Footer",
          noteZh: "高度 605px，与首页保持完全一致的多栏目录收尾。",
          noteEn: "Standard 605px light multi-column footer matching the main landing route.",
          bounds: {
            desktop: { topPct: 86.55, heightPct: 13.45 },
            mobile: { topPct: 73.26, heightPct: 26.74 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs/",
      url: "https://betterstack.com/docs/",
      desktopImg: "/catalog/betterstack/pages/docs-desktop.webp",
      mobileImg: "/catalog/betterstack/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "文档搜索与频道顶栏",
          nameEn: "Docs Search Navbar",
          layoutZh: "单行搜索栏",
          layoutEn: "Search Header",
          noteZh: "高度 64px，集成检索框与主导航切换。",
          noteEn: "64px documentation navbar with search input and product links.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.17 },
            mobile: { topPct: 0, heightPct: 1.61 }
          }
        },
        {
          index: "02",
          nameZh: "侧边目录与快速上手",
          nameEn: "Sidebar & Quickstart Guide",
          layoutZh: "左栏右正文",
          layoutEn: "Sidebar + Doc",
          noteZh: "经典双栏文档结构呈现 Getting started、API 自动化与平台迁移路径。",
          noteEn: "Classic sidebar-plus-article layout covering quickstart onboarding, migrations, and APIs.",
          bounds: {
            desktop: { topPct: 2.17, heightPct: 55.81 },
            mobile: { topPct: 1.61, heightPct: 51.73 }
          }
        },
        {
          index: "03",
          nameZh: "延伸工具与参考卡片",
          nameEn: "Reference & API Guides",
          layoutZh: "双列入口卡",
          layoutEn: "2-Col Cards",
          noteZh: "按模块汇总 SDK、Terraform 与常用监控接入指南。",
          noteEn: "Grouped reference links covering SDKs, Terraform providers, and telemetry integrations.",
          bounds: {
            desktop: { topPct: 57.98, heightPct: 21.52 },
            mobile: { topPct: 53.34, heightPct: 16.91 }
          }
        },
        {
          index: "04",
          nameZh: "纯白六栏建筑页脚",
          nameEn: "Clean Light Sitemap Footer",
          layoutZh: "六列白底栏",
          layoutEn: "6-Col Footer",
          noteZh: "统一 605px 白底六栏目录收尾。",
          noteEn: "Consistent 605px white sitemap footer.",
          bounds: {
            desktop: { topPct: 79.5, heightPct: 20.5 },
            mobile: { topPct: 70.25, heightPct: 29.75 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "betterstack-sec-01",
      index: "01",
      nameZh: "64px 星空暗底顶栏",
      nameEn: "64px Midnight Global Header",
      selector: "<header>",
      bbox: "1440 × 64px (y: 0px)",
      img: "/catalog/betterstack/sections/01-header.webp",
      noteZh: "透明顶栏嵌于深空 #0B0C14 之上，右侧紧凑靛蓝 #5B63D3 注册胶囊极易识别。",
      noteEn: "Clean 64px transparent header over #0B0C14 punctuated by a crisp #5B63D3 indigo Sign up pill."
    },
    {
      id: "betterstack-sec-02",
      index: "02",
      nameZh: "深空首屏与光晕背景",
      nameEn: "Midnight Hero & Horizon Glow",
      selector: "<div>",
      bbox: "1440 × 787px (y: 64px)",
      img: "/catalog/betterstack/sections/02-div.webp",
      noteZh: "64px KMR Apparat 紧排白字与深海蓝曜石径向光弧制造鲜明对比度。",
      noteEn: "64px tight-tracked white headline paired with a restrained deep-navy atmospheric glow."
    },
    {
      id: "betterstack-sec-03",
      index: "03",
      nameZh: "白底算力面板展示区",
      nameEn: "Light Compute Console Stage",
      selector: "<div>",
      bbox: "1440 × 840px (y: 851px)",
      img: "/catalog/betterstack/sections/03-div.webp",
      noteZh: "从暗黑首屏无缝过渡至 #FFFFFF 极简浅色界面，展示高密度云算力配置表。",
      noteEn: "Crisp transition into #FFFFFF showcasing an authentic high-density cloud compute control panel."
    },
    {
      id: "betterstack-sec-04",
      index: "04",
      nameZh: "AI 工程师协同能力卡",
      nameEn: "AI Engineer Workflow Cards",
      selector: "<article>",
      bbox: "1440 × 840px (y: 4355px)",
      img: "/catalog/betterstack/sections/04-article.webp",
      noteZh: "柔和冷灰 #F8F9FC 与 1px #E0E2EB 边框勾勒自动告警根因分析工作流。",
      noteEn: "Subtle #F8F9FC surfaces and 1px #E0E2EB hairlines framing automated incident diagnosis cards."
    },
    {
      id: "betterstack-sec-05",
      index: "05",
      nameZh: "纯白六栏建筑页脚",
      nameEn: "6-Column Clean Light Footer",
      selector: "<footer>",
      bbox: "1440 × 604px (y: 7237px)",
      img: "/catalog/betterstack/sections/05-footer.webp",
      noteZh: "零花哨背景装饰的六列整齐站点目录，石板灰文字清晰易读。",
      noteEn: "Structured 6-column light sitemap footer set in muted slate #646E87 ink."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净正文主白底",
      roleEn: "Clean Body Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "61.0%"
    },
    {
      roleZh: "极淡冷灰模块底",
      roleEn: "Cool Mist Surface",
      cssVar: "--brand-surface",
      hex: "#F8F9FC",
      share: "13.3%"
    },
    {
      roleZh: "深空首屏曜石底",
      roleEn: "Midnight Hero Canvas",
      cssVar: "--brand-dark-canvas",
      hex: "#0B0C14",
      share: "11.2%"
    },
    {
      roleZh: "次级深海黑背景",
      roleEn: "Deep Navy Backdrop",
      cssVar: "--brand-navy",
      hex: "#080A16",
      share: "10.7%"
    },
    {
      roleZh: "深石板主文字色",
      roleEn: "Slate Primary Ink",
      cssVar: "--brand-ink",
      hex: "#121826",
      share: "2.0%"
    },
    {
      roleZh: "柔和蓝灰副文案",
      roleEn: "Muted Slate Copy",
      cssVar: "--brand-muted",
      hex: "#646E87",
      share: "1.2%"
    },
    {
      roleZh: "标志性品牌靛蓝",
      roleEn: "Brand Indigo Accent",
      cssVar: "--brand-accent",
      hex: "#5B63D3",
      share: "0.4%"
    },
    {
      roleZh: "冷灰微透细边框",
      roleEn: "Hairline Mist Border",
      cssVar: "--brand-border",
      hex: "#DFE3EA",
      share: "0.2%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "KMR Apparat",
      freeAlternative: "Plus Jakarta Sans",
      size: "64px",
      weight: "500",
      lineHeight: "70.4px (1.10)",
      tracking: "-1.6px (-0.025em)",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 64px; font-weight: 500; line-height: 1.1; letter-spacing: -0.025em; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "KMR Apparat",
      freeAlternative: "Plus Jakarta Sans",
      size: "36px",
      weight: "500",
      lineHeight: "40.32px (1.12)",
      tracking: "-0.72px (-0.02em)",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 36px; font-weight: 500; line-height: 1.12; letter-spacing: -0.02em; color: #121826;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "0em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #121826;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "Geist Mono",
      freeAlternative: "Geist Mono",
      size: "12px",
      weight: "400",
      lineHeight: "16px (1.33)",
      tracking: "0em",
      cssSnippet: "font-family: \"Geist Mono\", ui-monospace, monospace; font-size: 12px; line-height: 16px; font-variant-numeric: tabular-nums; color: #939DB8;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "靛蓝全圆角胶囊主按钮",
      targetEn: "Indigo Primary Pill Button",
      radius: "9999px",
      border: "1px solid rgba(255, 255, 255, 0.20)",
      shadow: "none",
      extra: "height: 30px · padding: 0 10px",
      cssSnippet: "height: 30px; padding: 0 10px; border-radius: 9999px; background: #5B63D3; color: #FFFFFF; font-size: 13px; font-weight: 500;"
    },
    {
      targetZh: "冷灰细线基础设施卡",
      targetEn: "Cool Mist Hairline Card",
      radius: "12px",
      border: "1px solid #DFE3EA",
      shadow: "none",
      extra: "background: #F8F9FC",
      cssSnippet: "background: #F8F9FC; border: 1px solid #DFE3EA; border-radius: 12px;"
    },
    {
      targetZh: "星空首屏控制台视窗框",
      targetEn: "Hero Dashboard Frame",
      radius: "12px",
      border: "1px solid rgba(255, 255, 255, 0.14)",
      shadow: "0 24px 60px rgba(8, 10, 22, 0.45)",
      extra: "background: #FFFFFF",
      cssSnippet: "background: #FFFFFF; border: 1px solid rgba(255, 255, 255, 0.14); border-radius: 12px; box-shadow: 0 24px 60px rgba(8, 10, 22, 0.45);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "靛蓝主胶囊按钮（Sign up）",
      targetEn: "Indigo Primary Pill CTA",
      restBg: "#5B63D3",
      restBorder: "#5B63D3",
      restColor: "#FFFFFF",
      hoverBg: "#4B52C0",
      hoverBorder: "#4B52C0",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".bs-cta { background: #5B63D3; color: #FFFFFF; border-radius: 9999px; transition: background-color 150ms ease; }\n.bs-cta:hover { background: #4B52C0; }"
    },
    {
      targetZh: "浅灰细线次级卡片与按钮",
      targetEn: "Mist Surface Secondary Action",
      restBg: "#F8F9FC",
      restBorder: "#DFE3EA",
      restColor: "#121826",
      hoverBg: "#EEF0F4",
      hoverBorder: "#C6CCDB",
      hoverColor: "#121826",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".bs-ghost { background: #F8F9FC; border: 1px solid #DFE3EA; color: #121826; border-radius: 8px; transition: all 150ms ease; }\n.bs-ghost:hover { background: #EEF0F4; border-color: #C6CCDB; }"
    }
  ]
};
