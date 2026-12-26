import type { CatalogScrapedData } from "@/core/design-md";

export const depotScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1344px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://depot.dev/",
      desktopImg: "/catalog/depot/pages/home-desktop.jpg",
      mobileImg: "/catalog/depot/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "浅雾灰极简顶部导航栏",
          nameEn: "Minimal Light Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 60px，透明融入 #EAECF0 银灰雾底，左侧 Depot 轨迹徽标，右侧排列语言切换、登录与注册入口。",
          noteEn: "60px borderless navbar floating over the #EAECF0 silver-mist hero with the Depot rail mark and concise sign-in controls.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.72 },
            mobile: { topPct: 0, heightPct: 0.73 }
          }
        },
        {
          index: "02",
          nameZh: "巨字首屏与紫蓝晕染网格",
          nameEn: "92px Hero & Periwinkle Glow",
          layoutZh: "居中光晕区",
          layoutEn: "Hero + Glow",
          noteZh: "92px Neue Montreal 紧凑负字距（-2.76px）大字配精密浅灰格栅与薰衣草紫蓝斜向光带，营造机器级工业秩序。",
          noteEn: "92px tightly tracked (-2.76px) Neue Montreal display type accented by crisp architectural lines and a soft periwinkle-violet diagonal wash.",
          bounds: {
            desktop: { topPct: 0.72, heightPct: 21.28 },
            mobile: { topPct: 0.73, heightPct: 20.27 }
          }
        },
        {
          index: "03",
          nameZh: "企业客户标志与核心价值",
          nameEn: "Customer Trust & Positioning",
          layoutZh: "徽标加导语",
          layoutEn: "Logos + Copy",
          noteZh: "单色客户标志墙配合精炼工程师口吻价值宣言，过渡至核心交付栈。",
          noteEn: "Monochrome customer logo strip paired with a sharp positioning thesis introducing the machine-scale stack.",
          bounds: {
            desktop: { topPct: 22.0, heightPct: 8.5 },
            mobile: { topPct: 21.0, heightPct: 8.5 }
          }
        },
        {
          index: "04",
          nameZh: "源码到部署全栈能力组",
          nameEn: "Code-to-Deploy Stack Grid",
          layoutZh: "多层架构区",
          layoutEn: "Stack Grid",
          noteZh: "以浅雾灰与细边框模块串联源码托管、高速构建、CI Runner、沙箱、缓存与镜像仓库。",
          noteEn: "Architectural grid showcasing source control, container builds, CI runners, sandboxes, caches, and registries.",
          bounds: {
            desktop: { topPct: 30.5, heightPct: 16.5 },
            mobile: { topPct: 29.5, heightPct: 15.5 }
          }
        },
        {
          index: "05",
          nameZh: "安全、治理与隔离控制区",
          nameEn: "Security & Governance Band",
          layoutZh: "双栏安全区",
          layoutEn: "Security Grid",
          noteZh: "展示出站网络策略、密钥隔离与审计能力，配合浅灰细线数据卡与克制留白。",
          noteEn: "Highlights outbound network controls, hardware isolation, and enterprise governance with clean hairline framing.",
          bounds: {
            desktop: { topPct: 47.0, heightPct: 18.0 },
            mobile: { topPct: 45.0, heightPct: 17.5 }
          }
        },
        {
          index: "06",
          nameZh: "选择理由与开发者证言",
          nameEn: "Why Depot & Team Quotes",
          layoutZh: "三列加证言",
          layoutEn: "Cards + Quotes",
          noteZh: "以紧凑多列文字与真实工程团队评价呈现速度与稳定性收益。",
          noteEn: "Compact multi-column value points paired with authentic engineering team testimonials.",
          bounds: {
            desktop: { topPct: 65.0, heightPct: 23.41 },
            mobile: { topPct: 62.5, heightPct: 23.56 }
          }
        },
        {
          index: "07",
          nameZh: "紫蓝晕染转化与多栏页脚",
          nameEn: "Glow CTA & Sitemap Footer",
          layoutZh: "光晕加页脚",
          layoutEn: "CTA + Footer",
          noteZh: "底部呼应首屏斜向蓝紫光带，右侧衔接多栏站点地图与左下角 Depot 字标。",
          noteEn: "Echoes the signature diagonal periwinkle wash above a clean multi-column sitemap footer and wordmark.",
          bounds: {
            desktop: { topPct: 88.41, heightPct: 11.59 },
            mobile: { topPct: 86.06, heightPct: 13.94 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://depot.dev/pricing",
      desktopImg: "/catalog/depot/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/depot/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "浅雾灰极简顶部导航栏",
          nameEn: "Minimal Light Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 60px，保持跨频道一致的轻盈顶栏结构。",
          noteEn: "60px consistent light header bar across marketing routes.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.49 },
            mobile: { topPct: 0, heightPct: 0.42 }
          }
        },
        {
          index: "02",
          nameZh: "四档细线定价卡片区",
          nameEn: "Simple Team Pricing Tiers",
          layoutZh: "四列定价卡",
          layoutEn: "Tier Cards",
          noteZh: "清晰呈现 Developer、Startup、Business 与 Enterprise 按量计费与包含额度。",
          noteEn: "Crisp hairline pricing tiers covering Developer, Startup, Business, and Enterprise usage quotas.",
          bounds: {
            desktop: { topPct: 0.49, heightPct: 15.51 },
            mobile: { topPct: 0.42, heightPct: 18.58 }
          }
        },
        {
          index: "03",
          nameZh: "全量算力与缓存对比矩阵",
          nameEn: "Compute & Cache Feature Table",
          layoutZh: "分组对账表",
          layoutEn: "Feature Matrix",
          noteZh: "以 1px #C6CED1 冷灰细线逐行对齐构建分钟数、Runner 规格、缓存上限与 SLA。",
          noteEn: "Detailed hairline matrix aligning build minutes, runner hardware specs, cache caps, and enterprise SLAs.",
          bounds: {
            desktop: { topPct: 16.0, heightPct: 76.09 },
            mobile: { topPct: 19.0, heightPct: 72.96 }
          }
        },
        {
          index: "04",
          nameZh: "紫蓝晕染转化与多栏页脚",
          nameEn: "Glow CTA & Sitemap Footer",
          layoutZh: "光晕加页脚",
          layoutEn: "CTA + Footer",
          noteZh: "与首页统一的斜向光带转化区与多栏浅底页脚。",
          noteEn: "Consistent glowing conversion strip and multi-column footer.",
          bounds: {
            desktop: { topPct: 92.09, heightPct: 7.91 },
            mobile: { topPct: 91.96, heightPct: 8.04 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs",
      url: "https://depot.dev/docs",
      desktopImg: "/catalog/depot/pages/docs-desktop.webp",
      mobileImg: "/catalog/depot/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "浅雾灰极简顶部导航栏",
          nameEn: "Minimal Light Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 60px，保持统一的顶部导航与搜索入口。",
          noteEn: "60px light top navigation anchoring the documentation portal.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.36 },
            mobile: { topPct: 0, heightPct: 1.64 }
          }
        },
        {
          index: "02",
          nameZh: "产品模块快速入门卡片网",
          nameEn: "Docs Product Card Directory",
          layoutZh: "三列目录卡",
          layoutEn: "Docs Grid",
          noteZh: "整洁网格化排列 Depot CI、Sandboxes、Container Builds、GitHub Actions Runners、Agents 与 Registry 指南。",
          noteEn: "Clean hairline cards indexing CI, Sandboxes, Container Builds, Runners, Agents, and Registry quickstarts.",
          bounds: {
            desktop: { topPct: 2.36, heightPct: 59.9 },
            mobile: { topPct: 1.64, heightPct: 67.08 }
          }
        },
        {
          index: "03",
          nameZh: "紫蓝晕染转化与多栏页脚",
          nameEn: "Glow CTA & Sitemap Footer",
          layoutZh: "光晕加页脚",
          layoutEn: "CTA + Footer",
          noteZh: "底部统一的 Depot 字标与简洁链接矩阵。",
          noteEn: "Standard Depot wordmark and sitemap footer.",
          bounds: {
            desktop: { topPct: 62.26, heightPct: 37.74 },
            mobile: { topPct: 68.72, heightPct: 31.28 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "depot-sec-01",
      index: "01",
      nameZh: "浅雾灰极简顶部导航栏",
      nameEn: "Minimal Silver-Mist Header",
      selector: "<header>",
      bbox: "1440 × 60px (y: 0px)",
      img: "/catalog/depot/sections/01-header.webp",
      noteZh: "实测 60px 高度透明顶栏，左侧流线轨迹标 Depot，右侧克制放置语言选择与登录按钮。",
      noteEn: "Measured 60px borderless header pairing the flowing Depot mark with restrained language and auth actions."
    },
    {
      id: "depot-sec-02",
      index: "02",
      nameZh: "92px 巨字首屏与斜向光带",
      nameEn: "92px Display Hero & Glow",
      selector: "<div>",
      bbox: "1440 × 840px (y: 60px)",
      img: "/catalog/depot/sections/02-div.webp",
      noteZh: "92px Neue Montreal 紧密负字距（-2.76px）大字配精密冷灰网格与淡紫蓝斜向光带。",
      noteEn: "92px tightly tracked Neue Montreal headline overlaid on subtle architectural rules and diagonal periwinkle light."
    },
    {
      id: "depot-sec-03",
      index: "03",
      nameZh: "从源码到部署全栈能力区",
      nameEn: "Code-to-Deploy Stack Band",
      selector: "<section>",
      bbox: "1440 × 1159px (y: 2319px)",
      img: "/catalog/depot/sections/03-stack.webp",
      noteZh: "冷静工业格栅展示高速构建节点、远程缓存与沙箱协作界面。",
      noteEn: "Structured cool-slate grid illustrating remote build acceleration, caching, and sandboxed runners."
    },
    {
      id: "depot-sec-04",
      index: "04",
      nameZh: "安全隔离与企业治理模块",
      nameEn: "Security & Governance Grid",
      selector: "<section>",
      bbox: "1440 × 1160px (y: 3478px)",
      img: "/catalog/depot/sections/06-security.webp",
      noteZh: "清晰的浅灰细线框呈现隔离网络策略、权限审计与可靠运行保障。",
      noteEn: "Crisp hairline bento modules detailing network isolation, permissions, and enterprise governance."
    },
    {
      id: "depot-sec-05",
      index: "05",
      nameZh: "客户评价与产品价值卡",
      nameEn: "Customer Quotes & Value Grid",
      selector: "<article>",
      bbox: "1440 × 840px (y: 6149px)",
      img: "/catalog/depot/sections/04-article.webp",
      noteZh: "简洁排版展示真实开发团队的构建速度提升反馈。",
      noteEn: "Restrained editorial cards featuring real engineering team velocity testimonials."
    },
    {
      id: "depot-sec-06",
      index: "06",
      nameZh: "蓝紫光晕转化与多栏页脚",
      nameEn: "Glow Banner & Sitemap Footer",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 7322px)",
      img: "/catalog/depot/sections/05-footer.webp",
      noteZh: "呼应首屏斜向紫蓝晕染收尾，搭配紧凑多栏站点导航与品牌字标。",
      noteEn: "Echoes the diagonal violet-blue atmospheric gradient above a clean multi-column footer."
    }
  ],
  measuredColors: [
    {
      roleZh: "全局银灰雾感画布",
      roleEn: "Silver-Mist Canvas",
      cssVar: "--brand-canvas",
      hex: "#EAECF0",
      share: "56%"
    },
    {
      roleZh: "深空反转主题底色",
      roleEn: "Midnight Accent Panel",
      cssVar: "--brand-dark",
      hex: "#04040B",
      share: "38%"
    },
    {
      roleZh: "控件与标签浅灰面",
      roleEn: "Muted Control Surface",
      cssVar: "--brand-surface",
      hex: "#DBE0E2",
      share: "3%"
    },
    {
      roleZh: "1px 冷灰结构边框",
      roleEn: "Hairline Steel Border",
      cssVar: "--brand-border",
      hex: "#C6CED1",
      share: "1.5%"
    },
    {
      roleZh: "主标题纯炭黑字色",
      roleEn: "Primary Obsidian Ink",
      cssVar: "--brand-ink",
      hex: "#080808",
      share: "1%"
    },
    {
      roleZh: "次级说明冷灰文字",
      roleEn: "Secondary Slate Gray",
      cssVar: "--brand-muted",
      hex: "#595D62",
      share: "0.3%"
    },
    {
      roleZh: "紫蓝品牌高光点缀",
      roleEn: "Periwinkle Blue Accent",
      cssVar: "--brand-accent",
      hex: "#3852D6",
      share: "0.2%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Neue Montreal",
      freeAlternative: "DM Sans",
      size: "92px",
      weight: "500",
      lineHeight: "82.8px (0.90)",
      tracking: "-2.76px (-0.03em)",
      cssSnippet:
        "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 92px; font-weight: 500; line-height: 0.9; letter-spacing: -0.03em; color: #080808;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Neue Montreal",
      freeAlternative: "DM Sans",
      size: "32px",
      weight: "500",
      lineHeight: "38.4px (1.20)",
      tracking: "-0.32px (-0.01em)",
      cssSnippet:
        "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 32px; font-weight: 500; line-height: 1.2; letter-spacing: -0.01em; color: #080808;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Neue Montreal Text",
      freeAlternative: "DM Sans",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #595D62;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "ui-monospace",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "400",
      lineHeight: "17.4px (1.45)",
      tracking: "0.01em",
      cssSnippet:
        "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 12px; line-height: 1.45; font-variant-numeric: tabular-nums;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "浅灰描边操作按钮",
      targetEn: "Steel-Mist Outlined Button",
      radius: "6px",
      border: "1px solid #C6CED1",
      shadow: "none",
      extra: "height: 36px · padding: 0 12px",
      cssSnippet:
        "height: 36px; padding: 0 12px; border-radius: 6px; background: #DBE0E2; color: #080808; border: 1px solid #C6CED1; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "深墨实心主操作按钮",
      targetEn: "Obsidian Primary CTA",
      radius: "6px",
      border: "1px solid #080808",
      shadow: "none",
      extra: "height: 38px · padding: 0 16px",
      cssSnippet:
        "height: 38px; padding: 0 16px; border-radius: 6px; background: #080808; color: #EAECF0; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "建筑细线模块卡片",
      targetEn: "Silver-Mist Hairline Card",
      radius: "8px",
      border: "1px solid #C6CED1",
      shadow: "none",
      extra: "background: #F4F6F9",
      cssSnippet:
        "background: #F4F6F9; border: 1px solid #C6CED1; border-radius: 8px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深墨主操作按钮（Get started）",
      targetEn: "Obsidian Primary CTA",
      restBg: "#080808",
      restBorder: "#080808",
      restColor: "#EAECF0",
      hoverBg: "#26282E",
      hoverBorder: "#26282E",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet:
        ".depot-btn-dark { background: #080808; color: #EAECF0; border-radius: 6px; transition: background-color 150ms ease; }\n.depot-btn-dark:hover { background: #26282E; color: #FFFFFF; }"
    },
    {
      targetZh: "浅灰描边次级控件",
      targetEn: "Steel-Mist Outlined Control",
      restBg: "#DBE0E2",
      restBorder: "#C6CED1",
      restColor: "#080808",
      hoverBg: "#CFD5D8",
      hoverBorder: "#9AA5AA",
      hoverColor: "#000000",
      transition: "150ms ease",
      cssSnippet:
        ".depot-btn-mist { background: #DBE0E2; color: #080808; border: 1px solid #C6CED1; border-radius: 6px; transition: all 150ms ease; }\n.depot-btn-mist:hover { background: #CFD5D8; border-color: #9AA5AA; }"
    }
  ]
};
