import type { CatalogScrapedData } from "@/core/design-md";

export const upstashScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://upstash.com/",
      desktopImg: "/catalog/upstash/pages/home-desktop.webp",
      mobileImg: "/catalog/upstash/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "轻量透明顶栏",
          nameEn: "Clean Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 117px，左侧双环翡翠绿 Upstash 标志，居中文档与定价导航，右侧 12px 圆角翡翠绿登录按钮。",
          noteEn: "117px airy top bar with interlocking emerald Upstash emblem, centered nav links, and 12px-radius emerald Login button.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.81 },
            mobile: { topPct: 0, heightPct: 1.44 }
          }
        },
        {
          index: "02",
          nameZh: "翡翠大字首屏与产品切换条",
          nameEn: "Emerald Hero & Product Switcher",
          layoutZh: "居中大字条",
          layoutEn: "Centered Tabs",
          noteZh: "128px Inter Tight 700 翡翠绿主标题居中压阵，下方水平排布 Redis、QStash、Workflow、Vector 等 7 项产品标签与说明卡。",
          noteEn: "128px Inter Tight 700 emerald headline centered above a 7-product switcher (Redis, QStash, Workflow, Box, Vector, Search, Blob).",
          bounds: {
            desktop: { topPct: 1.81, heightPct: 11.92 },
            mobile: { topPct: 1.44, heightPct: 9.85 }
          }
        },
        {
          index: "03",
          nameZh: "三栏特性与黑底 SDK 代码台",
          nameEn: "3-Pillar Grid & Dark Code Console",
          layoutZh: "三列加终端",
          layoutEn: "3-Col + Terminal",
          noteZh: "上方浅灰画布平铺高可用、全球低延迟与持久化三列说明，下方嵌入纯黑（#09090B）多语言 SDK 代码卡片形成明暗反差。",
          noteEn: "3-column capability cards over #F5F5F5 paired with a high-contrast #09090B dark multi-SDK code console.",
          bounds: {
            desktop: { topPct: 13.73, heightPct: 12.32 },
            mobile: { topPct: 11.29, heightPct: 14.11 }
          }
        },
        {
          index: "04",
          nameZh: "全球速度巨字与四项指标带",
          nameEn: "Fast Anywhere & KPI Strip",
          layoutZh: "巨字加四列",
          layoutEn: "Banner + 4 KPIs",
          noteZh: "超大号半透绿背景字样衬托 50B+ 请求量、450K 数据库与 99.99% SLA 等宽数字指标。",
          noteEn: "Oversized mint display banner framing 4 monospace scale metrics (50B+, 450K, 12M, 99.99% uptime).",
          bounds: {
            desktop: { topPct: 26.05, heightPct: 10.68 },
            mobile: { topPct: 25.4, heightPct: 6.1 }
          }
        },
        {
          index: "05",
          nameZh: "无服务与边缘架构便当格",
          nameEn: "Serverless & Edge Bento Grid",
          layoutZh: "双列便当格",
          layoutEn: "2-Col Bento",
          noteZh: "混排白底曲线图、全球低延迟分布、暗黑边缘部署终端与安全合规卡片，全系保持淡绿微透明边线。",
          noteEn: "2-column bento pairing latency telemetry, pay-as-you-go graphs, a dark edge runtime console, and security badges.",
          bounds: {
            desktop: { topPct: 36.73, heightPct: 18.77 },
            mobile: { topPct: 31.5, heightPct: 22.5 }
          }
        },
        {
          index: "06",
          nameZh: "AI 智能体数据场景展示",
          nameEn: "Built for AI Agents Showcase",
          layoutZh: "三列卡片组",
          layoutEn: "3-Col Cards",
          noteZh: "以浅白圆角卡片展示向量检索、语义缓存与 Agent 长期记忆等 AI 基建集成方案。",
          noteEn: "Clean white card grid spotlighting Vector search, semantic caching, and persistent memory workflows for AI agents.",
          bounds: {
            desktop: { topPct: 55.5, heightPct: 13.0 },
            mobile: { topPct: 54.0, heightPct: 13.5 }
          }
        },
        {
          index: "07",
          nameZh: "客户证言与单色徽标墙",
          nameEn: "Customer Story & Logo Wall",
          layoutZh: "证言加徽标",
          layoutEn: "Quote + Logos",
          noteZh: "顶部置放深墨绿引号评语卡片，下方紧凑横排客户单色黑白徽标提升工程可信度。",
          noteEn: "Featured engineering testimonial card above a balanced monochrome customer logo strip.",
          bounds: {
            desktop: { topPct: 68.5, heightPct: 13.5 },
            mobile: { topPct: 67.5, heightPct: 11.5 }
          }
        },
        {
          index: "08",
          nameZh: "社区入口带与浅色极简页脚",
          nameEn: "Community Strip & Light Footer",
          layoutZh: "四卡加页脚",
          layoutEn: "4-Card + Footer",
          noteZh: "四枚浅底卡片汇总 Discord、Blog、X 与 GitHub 社区入口，底部收束为低密度单行与分栏浅灰页脚。",
          noteEn: "4-card community row (Discord, Blog, X, GitHub) flowing into a crisp light sitemap footer.",
          bounds: {
            desktop: { topPct: 82.0, heightPct: 18.0 },
            mobile: { topPct: 79.0, heightPct: 21.0 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs",
      url: "https://upstash.com/docs",
      desktopImg: "/catalog/upstash/pages/docs-desktop.webp",
      mobileImg: "/catalog/upstash/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "文档吸顶搜索顶栏",
          nameEn: "Docs Search Navbar",
          layoutZh: "单行搜索栏",
          layoutEn: "Search Header",
          noteZh: "高度 64px，包含品牌标、居中快捷键检索框与顶部频道切换。",
          noteEn: "64px crisp white documentation bar with brand mark, command search input, and channel links.",
          bounds: {
            desktop: { topPct: 0, heightPct: 3.71 },
            mobile: { topPct: 0, heightPct: 2.49 }
          }
        },
        {
          index: "02",
          nameZh: "文档门户头图与快速上手",
          nameEn: "Docs Portal Hero",
          layoutZh: "单栏居中头",
          layoutEn: "Centered Hero",
          noteZh: "简洁黑白排版呈现 Build with Upstash 标题与高对比纯黑 Quick Start 胶囊按钮。",
          noteEn: "Minimal Build with Upstash introduction paired with a solid dark Quick Start pill CTA.",
          bounds: {
            desktop: { topPct: 3.71, heightPct: 17.29 },
            mobile: { topPct: 2.49, heightPct: 17.01 }
          }
        },
        {
          index: "03",
          nameZh: "七大产品文档双列入口卡",
          nameEn: "Product Docs 2-Col Grid",
          layoutZh: "双列图标卡",
          layoutEn: "2-Col Icon Grid",
          noteZh: "将 Redis、QStash、Workflow、Box、Vector、Search、Blob 拆分为清晰双列细线功能卡。",
          noteEn: "2-column hairline card directory covering Redis, QStash, Workflow, Box, Vector, Search, and Blob.",
          bounds: {
            desktop: { topPct: 21.0, heightPct: 37.5 },
            mobile: { topPct: 19.5, heightPct: 39.5 }
          }
        },
        {
          index: "04",
          nameZh: "开发工具包与社区指引",
          nameEn: "Dev Tools & Community Links",
          layoutZh: "双列分组卡",
          layoutEn: "Grouped Cards",
          noteZh: "分组列出 Rate Limit、Realtime、AI Tracking 工具文档以及 Discord 与技术博客入口。",
          noteEn: "Grouped cards for Rate Limit, Realtime, and AI Tracking SDKs followed by community links.",
          bounds: {
            desktop: { topPct: 58.5, heightPct: 36.58 },
            mobile: { topPct: 59.0, heightPct: 37.7 }
          }
        },
        {
          index: "05",
          nameZh: "文档极简底栏",
          nameEn: "Minimal Docs Footer",
          layoutZh: "单行底栏",
          layoutEn: "Compact Footer",
          noteZh: "高度 85px，左侧社交图标与右侧 Powered by 标注保持轻盈收尾。",
          noteEn: "Compact 85px single-row documentation footer with monochrome social icons.",
          bounds: {
            desktop: { topPct: 95.08, heightPct: 4.92 },
            mobile: { topPct: 96.7, heightPct: 3.3 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "upstash-sec-01",
      index: "01",
      nameZh: "轻盈翡翠顶栏",
      nameEn: "Emerald Top Header",
      selector: "<header>",
      bbox: "1440 × 117px (y: 0px)",
      img: "/catalog/upstash/sections/01-header.webp",
      noteZh: "无底边透明画布顶栏，左侧 Upstash 双环标志，右侧 12px 圆角深翡翠登录操作。",
      noteEn: "Borderless transparent header over #F5F5F5 canvas with Upstash mark and 12px-radius emerald Login action."
    },
    {
      id: "upstash-sec-02",
      index: "02",
      nameZh: "巨字翡翠主标题区",
      nameEn: "Oversized Emerald Display Hero",
      selector: "<section>",
      bbox: "1440 × 507px (y: 117px)",
      img: "/catalog/upstash/sections/02-section.webp",
      noteZh: "128px Inter Tight 700 超紧字距翡翠绿主标题配合浅绿柔和光晕，直接点明无服务数据平台定位。",
      noteEn: "128px Inter Tight 700 tight-tracked emerald headline over subtle mint ambiance defining the serverless data identity."
    },
    {
      id: "upstash-sec-03",
      index: "03",
      nameZh: "七产品图标标签与摘要带",
      nameEn: "7-Product Tab Bar & Summary",
      selector: "<section>",
      bbox: "1440 × 266px (y: 624px)",
      img: "/catalog/upstash/sections/03-section.webp",
      noteZh: "单行白底卡片切换 Redis、QStash、Workflow、Vector 等全系服务，下方配居中 24px 墨绿副标与实心按钮。",
      noteEn: "Horizontal 7-product tab strip paired with a centered 24px deep-emerald summary and solid green CTA."
    },
    {
      id: "upstash-sec-04",
      index: "04",
      nameZh: "三栏特性卡与纯黑代码台",
      nameEn: "3-Col Pillars & Dark SDK Frame",
      selector: "<article>",
      bbox: "1440 × 798px (y: 890px)",
      img: "/catalog/upstash/sections/04-article.webp",
      noteZh: "白底三栏特性说明紧贴纯黑 #09090B 终端代码面板，用强烈明暗反差突出开发者实操代码。",
      noteEn: "Three crisp white capability columns anchored directly above a #09090B black SDK code window."
    },
    {
      id: "upstash-sec-05",
      index: "05",
      nameZh: "全球速度巨字指标带",
      nameEn: "Fast Anywhere Metric Banner",
      selector: "<section>",
      bbox: "1440 × 580px (y: 1688px)",
      img: "/catalog/upstash/sections/05-section.webp",
      noteZh: "淡翡翠巨型背景字叠放四项等宽数字吞吐指标，零冗余装饰。",
      noteEn: "Oversized mint display typography backing four clean monospace throughput and reliability metrics."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净卡片白底",
      roleEn: "Card Surface White",
      cssVar: "--brand-surface",
      hex: "#FFFFFF",
      share: "56.2%"
    },
    {
      roleZh: "全局浅灰画布",
      roleEn: "Page Canvas Light Gray",
      cssVar: "--brand-canvas",
      hex: "#F5F5F5",
      share: "36.4%"
    },
    {
      roleZh: "深墨绿主文字",
      roleEn: "Deep Forest Primary Ink",
      cssVar: "--brand-ink",
      hex: "#022C22",
      share: "3.2%"
    },
    {
      roleZh: "代码台纯黑底",
      roleEn: "Dark Console Panel",
      cssVar: "--brand-console",
      hex: "#09090B",
      share: "2.5%"
    },
    {
      roleZh: "中性锌灰副文案",
      roleEn: "Zinc Muted Copy",
      cssVar: "--brand-muted",
      hex: "#71717B",
      share: "0.7%"
    },
    {
      roleZh: "深翡翠行动主色",
      roleEn: "Deep Emerald CTA",
      cssVar: "--brand-accent",
      hex: "#047857",
      share: "0.5%"
    },
    {
      roleZh: "鲜明翡翠品牌绿",
      roleEn: "Vibrant Emerald Accent",
      cssVar: "--brand-emerald",
      hex: "#00BC7D",
      share: "0.3%"
    },
    {
      roleZh: "薄荷冰浅绿底",
      roleEn: "Mint Highlight Wash",
      cssVar: "--brand-elevated",
      hex: "#ECFDF5",
      share: "0.2%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter Tight",
      freeAlternative: "Inter",
      size: "128px",
      weight: "700",
      lineHeight: "128px (1.00)",
      tracking: "-3.2px (-0.025em)",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 128px; font-weight: 700; line-height: 1; letter-spacing: -0.025em; color: #00BC7D;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter Tight",
      freeAlternative: "Inter",
      size: "24px",
      weight: "600",
      lineHeight: "32px (1.33)",
      tracking: "-0.015em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 24px; font-weight: 600; line-height: 32px; color: #022C22;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "26px (1.62)",
      tracking: "0em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.62; color: #71717B;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "14px",
      weight: "400",
      lineHeight: "20px (1.43)",
      tracking: "0em",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 14px; line-height: 20px; font-variant-numeric: tabular-nums; color: #047857;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "翡翠主操作按钮（Login / Create DB）",
      targetEn: "Emerald Action Button",
      radius: "12px",
      border: "1px solid rgba(4, 120, 87, 0.16)",
      shadow: "0 1px 2px rgba(0, 0, 0, 0.05)",
      extra: "height: 40px · padding: 0 16px",
      cssSnippet: "height: 40px; padding: 0 16px; border-radius: 12px; background: #047857; color: #FFFFFF; font-size: 14px; font-weight: 500; box-shadow: 0 1px 2px rgba(0,0,0,0.05);"
    },
    {
      targetZh: "浅白特性与文档产品卡片",
      targetEn: "Light Feature & Docs Card",
      radius: "16px",
      border: "1px solid rgba(4, 120, 87, 0.08)",
      shadow: "none",
      extra: "background: #FFFFFF",
      cssSnippet: "background: #FFFFFF; border: 1px solid rgba(4, 120, 87, 0.08); border-radius: 16px;"
    },
    {
      targetZh: "嵌入式纯黑 SDK 终端窗",
      targetEn: "Embedded Dark SDK Console",
      radius: "16px",
      border: "1px solid rgba(255, 255, 255, 0.10)",
      shadow: "0 16px 40px rgba(2, 44, 34, 0.12)",
      extra: "background: #09090B",
      cssSnippet: "background: #09090B; border: 1px solid rgba(255, 255, 255, 0.10); border-radius: 16px; color: #F4F4F5;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深翡翠主按钮（Get Started / Login）",
      targetEn: "Emerald Primary CTA",
      restBg: "#047857",
      restBorder: "#047857",
      restColor: "#FFFFFF",
      hoverBg: "#065F46",
      hoverBorder: "#065F46",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".upstash-cta { background: #047857; color: #FFFFFF; border-radius: 12px; transition: background-color 150ms cubic-bezier(0.4, 0, 0.2, 1); }\n.upstash-cta:hover { background: #065F46; }"
    },
    {
      targetZh: "产品切换标签与文档卡片",
      targetEn: "Product Tab & Docs Card",
      restBg: "#FFFFFF",
      restBorder: "#E4E4E7",
      restColor: "#022C22",
      hoverBg: "#ECFDF5",
      hoverBorder: "#10B981",
      hoverColor: "#065F46",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".upstash-card { background: #FFFFFF; border: 1px solid rgba(4,120,87,0.08); border-radius: 16px; transition: all 150ms ease; }\n.upstash-card:hover { background: #ECFDF5; border-color: #10B981; }"
    }
  ]
};
