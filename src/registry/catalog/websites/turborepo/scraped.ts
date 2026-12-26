import type { CatalogScrapedData } from "@/core/design-md";

export const turborepoScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://turborepo.com/",
      desktopImg: "/catalog/turborepo/pages/home-desktop.webp",
      mobileImg: "/catalog/turborepo/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "极简浅灰顶部导航栏",
          nameEn: "Minimal Geist Topbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "64px #FAFAFA 顶栏无底边框，左侧 Vercel 与 Turborepo 双标、中间文档导航、右侧 ⌘K 搜索。",
          noteEn: "Borderless 64px #FAFAFA topbar featuring the Turborepo mark, centered docs links, and a crisp ⌘K search pill.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.35 },
            mobile: { topPct: 0, heightPct: 0.73 }
          }
        },
        {
          index: "02",
          nameZh: "极速构建首屏与仪表盘",
          nameEn: "Hero & Gauge Metrics",
          layoutZh: "左文右图区",
          layoutEn: "Hero + Stats",
          noteZh: "GeistSans 超紧字距（-3.84px）64px 标题配蓝红渐变弧形仪表盘，下方一排等宽数字指标（29.1M+ 下载）。",
          noteEn: "Ultra-tight (-3.84px) 64px GeistSans title paired with a blue-to-red arc gauge and tabular mono stats row.",
          bounds: {
            desktop: { topPct: 1.35, heightPct: 17.65 },
            mobile: { topPct: 0.73, heightPct: 16.27 }
          }
        },
        {
          index: "03",
          nameZh: "工作流扩展与三栏特性",
          nameEn: "Workflows & Agent Grid",
          layoutZh: "三列网格卡",
          layoutEn: "3-Col Bento",
          noteZh: "以 #FFFFFF 纯白细边卡展示分布式远程缓存、编码代理兼容与跨供应商适配能力。",
          noteEn: "Hairline-bordered #FFFFFF cards showcasing remote caching, coding-agent workflows, and multi-provider support.",
          bounds: {
            desktop: { topPct: 19, heightPct: 37 },
            mobile: { topPct: 17, heightPct: 38 }
          }
        },
        {
          index: "04",
          nameZh: "简洁配置与开发者口碑",
          nameEn: "Simple Setup & Quotes",
          layoutZh: "卡片加评价",
          layoutEn: "Code + Quotes",
          noteZh: "呈现极简 turbo.json 配置示例、知名团队背书引言与部署行动入口。",
          noteEn: "Presents concise turbo.json setup code, engineering testimonials, and the deploy call-to-action band.",
          bounds: {
            desktop: { topPct: 56, heightPct: 27.02 },
            mobile: { topPct: 55, heightPct: 23.44 }
          }
        },
        {
          index: "05",
          nameZh: "Vercel 生态巨型页脚",
          nameEn: "Ecosystem Link Footer",
          layoutZh: "多列索引尾",
          layoutEn: "Mega Footer",
          noteZh: "以整洁多列导航矩阵列出 Agent Stack、核心产品、开发文档与社区链接。",
          noteEn: "Structured multi-column footer directory linking Agent Stack, core tools, docs, and legal resources.",
          bounds: {
            desktop: { topPct: 83.02, heightPct: 16.98 },
            mobile: { topPct: 78.44, heightPct: 21.56 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs",
      url: "https://turborepo.com/docs",
      desktopImg: "/catalog/turborepo/pages/docs-desktop.webp",
      mobileImg: "/catalog/turborepo/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "极简浅灰顶部导航栏",
          nameEn: "Minimal Geist Topbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "复用 64px 全站统一顶栏与快捷搜索入口。",
          noteEn: "Shared 64px Geist topbar and command search trigger across docs.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.14 },
            mobile: { topPct: 0, heightPct: 1.38 }
          }
        },
        {
          index: "02",
          nameZh: "三栏文档简介与指南",
          nameEn: "Docs Introduction Body",
          layoutZh: "三栏文档框",
          layoutEn: "3-Col Docs",
          noteZh: "以克制黑白灰排版阐述 Monorepo 痛点、解决方案与快速上手指南。",
          noteEn: "Calm monochrome documentation layout explaining monorepo problems, caching solutions, and quickstart paths.",
          bounds: {
            desktop: { topPct: 2.14, heightPct: 71.02 },
            mobile: { topPct: 1.38, heightPct: 57.91 }
          }
        },
        {
          index: "03",
          nameZh: "Vercel 生态巨型页脚",
          nameEn: "Ecosystem Link Footer",
          layoutZh: "多列索引尾",
          layoutEn: "Mega Footer",
          noteZh: "复用统一多列生态索引页脚。",
          noteEn: "Consistent multi-column ecosystem directory footer.",
          bounds: {
            desktop: { topPct: 73.16, heightPct: 26.84 },
            mobile: { topPct: 59.29, heightPct: 40.71 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "turborepo-sec-01",
      index: "01",
      nameZh: "极简浅灰顶部导航栏",
      nameEn: "Minimalist Geist Header",
      selector: "<header>",
      bbox: "1440 × 64px (y: 0px)",
      img: "/catalog/turborepo/sections/01-header.webp",
      noteZh: "轻柔 #FAFAFA 表面承载几何徽标、精简导航与 1px 细环搜索框。",
      noteEn: "Soft #FAFAFA bar hosting geometric emblems, terse navigation, and a 1px ringed search trigger."
    },
    {
      id: "turborepo-sec-02",
      index: "02",
      nameZh: "渐变仪表盘首屏与统计",
      nameEn: "Hero Arc Gauge & KPIs",
      selector: "<section>",
      bbox: "1440 × 840px (y: 64px)",
      img: "/catalog/turborepo/sections/02-div.webp",
      noteZh: "黑白灰建筑感画布上以蓝红渐进弧形图表成为唯一高饱和视觉焦点。",
      noteEn: "Blue-to-crimson arc gauge serves as the sole chromatic focal point against stark architectural grayscale."
    },
    {
      id: "turborepo-sec-03",
      index: "03",
      nameZh: "工作流扩展卡片矩阵",
      nameEn: "Workflow Scaling Grid",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1400px)",
      img: "/catalog/turborepo/sections/03-features.webp",
      noteZh: "纯白 #FFFFFF 卡片以 1px #E6E6E6 边界呈现精准工程秩序。",
      noteEn: "Pure #FFFFFF cards bounded by whisper-thin 1px #E6E6E6 rules framing scaling features."
    },
    {
      id: "turborepo-sec-04",
      index: "04",
      nameZh: "配置示例与团队证言",
      nameEn: "Setup & Testimonials",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2700px)",
      img: "/catalog/turborepo/sections/04-workflows.webp",
      noteZh: "以 GeistMono 展示简明任务编排与一线团队反馈卡片。",
      noteEn: "Combines crisp GeistMono configuration examples with understated engineering quote cards."
    },
    {
      id: "turborepo-sec-05",
      index: "05",
      nameZh: "多列生态索引大页脚",
      nameEn: "Multi-Column Mega Footer",
      selector: "<footer>",
      bbox: "1440 × 804px (y: 3932px)",
      img: "/catalog/turborepo/sections/05-footer.webp",
      noteZh: "规整分栏索引整个 Vercel Agent Stack 生态文档与工具入口。",
      noteEn: "Disciplined multi-column directory organizing the broader Vercel Agent Stack ecosystem."
    }
  ],
  measuredColors: [
    {
      roleZh: "极简浅灰全局主画布",
      roleEn: "Architectural Light Canvas",
      cssVar: "--bg-canvas",
      hex: "#FAFAFA",
      share: "91.6%"
    },
    {
      roleZh: "纯白卡片与按钮表面",
      roleEn: "Crisp White Surface",
      cssVar: "--bg-surface",
      hex: "#FFFFFF",
      share: "8.3%"
    },
    {
      roleZh: "墨黑主标题与强调按钮",
      roleEn: "Obsidian Ink Primary",
      cssVar: "--text-primary",
      hex: "#0A0A0A",
      share: "6%"
    },
    {
      roleZh: "深灰正文阅读色",
      roleEn: "Neutral Charcoal Copy",
      cssVar: "--text-body",
      hex: "#4D4D4D",
      share: "5%"
    },
    {
      roleZh: "卡片发丝细边框",
      roleEn: "Subtle Hairline Rule",
      cssVar: "--border-rule",
      hex: "#E6E6E6",
      share: "3%"
    },
    {
      roleZh: "浅灰交互悬停底色",
      roleEn: "Hover Wash Gray",
      cssVar: "--bg-hover",
      hex: "#EBEBEB",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "GeistSans",
      freeAlternative: "Geist",
      size: "64px",
      weight: "450",
      lineHeight: "64px",
      tracking: "-3.84px",
      cssSnippet: "font-family: \"Geist\", sans-serif; font-size: 64px; font-weight: 500; line-height: 1; letter-spacing: -3.84px;"
    },
    {
      level: "H2 Section",
      detectedFamily: "GeistSans",
      freeAlternative: "Geist",
      size: "40px",
      weight: "450",
      lineHeight: "48px",
      tracking: "-2.4px",
      cssSnippet: "font-family: \"Geist\", sans-serif; font-size: 40px; font-weight: 500; line-height: 1.2; letter-spacing: -2.4px;"
    },
    {
      level: "Body Copy",
      detectedFamily: "GeistMono",
      freeAlternative: "Geist Mono",
      size: "12px",
      weight: "400",
      lineHeight: "16px",
      tracking: "0.6px",
      cssSnippet: "font-family: \"Geist Mono\", monospace; font-size: 12px; font-weight: 400; letter-spacing: 0.6px;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "GeistSans",
      freeAlternative: "Geist",
      size: "12px",
      weight: "400",
      lineHeight: "20.4px",
      tracking: "normal",
      cssSnippet: "font-family: \"Geist\", sans-serif; font-size: 12px; font-weight: 400; line-height: 1.7;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "无边界极简顶部导航",
      targetEn: "Borderless Header Bar",
      radius: "0px",
      border: "none",
      shadow: "none",
      cssSnippet: "height: 64px; background: #FAFAFA; border: none;"
    },
    {
      targetZh: "细环白底快捷搜索框",
      targetEn: "Ringed Search Trigger",
      radius: "6px",
      border: "1px solid #EAEAEA",
      shadow: "0 0 0 1px rgba(0, 0, 0, 0.06)",
      cssSnippet: "height: 32px; padding: 0 6px; border-radius: 6px; background: #FFFFFF; box-shadow: 0 0 0 1px #EAEAEA;"
    },
    {
      targetZh: "纯白特性细边卡片",
      targetEn: "Monochrome Feature Card",
      radius: "8px",
      border: "1px solid #E6E6E6",
      shadow: "none",
      cssSnippet: "border-radius: 8px; background: #FFFFFF; border: 1px solid #E6E6E6;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "墨黑主行动按钮",
      targetEn: "Primary Monochrome CTA",
      restBg: "#171717",
      restBorder: "none",
      restColor: "#FFFFFF",
      hoverBg: "#333333",
      hoverBorder: "none",
      hoverColor: "#FFFFFF",
      transition: "background-color 150ms ease",
      cssSnippet: ".cta { background: #171717; color: #FFFFFF; } .cta:hover { background: #333333; }"
    },
    {
      targetZh: "浅灰描边次级按钮",
      targetEn: "Outline Search Pill",
      restBg: "#FFFFFF",
      restBorder: "1px solid #E6E6E6",
      restColor: "#4D4D4D",
      hoverBg: "#EBEBEB",
      hoverBorder: "1px solid #D4D4D4",
      hoverColor: "#0A0A0A",
      transition: "all 150ms ease",
      cssSnippet: ".pill:hover { background: #EBEBEB; color: #0A0A0A; }"
    }
  ]
};
