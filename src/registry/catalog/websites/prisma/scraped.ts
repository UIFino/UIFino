import type { CatalogScrapedData } from "@/core/design-md";

export const prismaScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1376px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.prisma.io/",
      desktopImg: "/catalog/prisma/pages/home-desktop.jpg",
      mobileImg: "/catalog/prisma/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纯净白底吸顶导航栏",
          nameEn: "Clean White Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 68px，纯白底配三角棱镜 Prisma 标志、居中产品菜单与高反差纯黑胶囊注册入口。",
          noteEn: "68px white header pairing the prism logo, centered nav links, and solid #151515 pill CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.63 },
            mobile: { topPct: 0, heightPct: 0.43 }
          }
        },
        {
          index: "02",
          nameZh: "棱镜光晕首屏与工作台",
          nameEn: "Prism Hero & Deploy Frame",
          layoutZh: "居中主视觉",
          layoutEn: "Centered Hero",
          noteZh: "62px Sora 500 居中标题配底部彩光渐变条，衬托一体化 TypeScript 部署与数据库管理界面。",
          noteEn: "62px Sora 500 headline underscored by a pastel prism ribbon framing a unified TypeScript + Postgres console.",
          bounds: {
            desktop: { topPct: 0.63, heightPct: 12.68 },
            mobile: { topPct: 0.43, heightPct: 10.51 }
          }
        },
        {
          index: "03",
          nameZh: "单命令与多厂商架构对比",
          nameEn: "Vendor Split vs Unified CLI",
          layoutZh: "双列对比区",
          layoutEn: "2-Col Compare",
          noteZh: "左侧罗列拼接多个云厂商的复杂度，右侧以清晰单命令工作流突出集成优势。",
          noteEn: "Contrasts multi-vendor wiring friction against a single-command Prisma deployment flow.",
          bounds: {
            desktop: { topPct: 13.31, heightPct: 8.83 },
            mobile: { topPct: 10.94, heightPct: 9.15 }
          }
        },
        {
          index: "04",
          nameZh: "三步上线流程展示带",
          nameEn: "3-Step Production Flow",
          layoutZh: "三列步骤卡",
          layoutEn: "3-Col Steps",
          noteZh: "清晰拆解初始化、迁移数据库与上线托管三个开发节点。",
          noteEn: "Structured 3-step horizontal guide from local schema setup to hosted deployment.",
          bounds: {
            desktop: { topPct: 22.14, heightPct: 7.07 },
            mobile: { topPct: 20.09, heightPct: 9.33 }
          }
        },
        {
          index: "05",
          nameZh: "一体化全栈技术矩阵",
          nameEn: "Integrated TypeScript Stack",
          layoutZh: "便当网格区",
          layoutEn: "Bento Grid",
          noteZh: "串联 ORM、Postgres 与 Compute 运行态的浅灰细线功能卡片群，局部辅以珊瑚红与青蓝高亮。",
          noteEn: "Hairline feature cards integrating ORM, Postgres, and Compute runtimes with restrained pastel accents.",
          bounds: {
            desktop: { topPct: 29.21, heightPct: 32.5 },
            mobile: { topPct: 29.42, heightPct: 36.42 }
          }
        },
        {
          index: "06",
          nameZh: "弹性定价摘要与团队证言",
          nameEn: "Pricing Summary & Team Stories",
          layoutZh: "摘要加证言",
          layoutEn: "Plans + Quotes",
          noteZh: "简洁展示起步免费档位与真实全栈开发团队评价卡片。",
          noteEn: "Concise pricing tier preview followed by developer build testimonials.",
          bounds: {
            desktop: { topPct: 61.71, heightPct: 24.29 },
            mobile: { topPct: 65.84, heightPct: 24.16 }
          }
        },
        {
          index: "07",
          nameZh: "彩虹横幅与巨字白底页脚",
          nameEn: "Prism CTA & Wordmark Footer",
          layoutZh: "横幅加水印",
          layoutEn: "Banner + Mark",
          noteZh: "柔和棱镜渐变行动条衔接规整多栏白底页脚与撑满底部的 Prisma 粗体字标。",
          noteEn: "Soft pastel prism CTA band flowing into a clean sitemap footer anchored by a bold Prisma wordmark.",
          bounds: {
            desktop: { topPct: 86.0, heightPct: 14.0 },
            mobile: { topPct: 90.0, heightPct: 10.0 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs",
      url: "https://www.prisma.io/docs",
      desktopImg: "/catalog/prisma/pages/docs-desktop.webp",
      mobileImg: "/catalog/prisma/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "文档搜索与频道顶栏",
          nameEn: "Docs Search Navbar",
          layoutZh: "双层导航条",
          layoutEn: "Search Header",
          noteZh: "高度 108px，整合 Prisma 标、快速检索条与产品子导航。",
          noteEn: "108px documentation bar featuring instant search and product sub-tabs.",
          bounds: {
            desktop: { topPct: 0, heightPct: 3.95 },
            mobile: { topPct: 0, heightPct: 2.1 }
          }
        },
        {
          index: "02",
          nameZh: "快速入门引导卡组",
          nameEn: "Getting Started Intro",
          layoutZh: "单栏引导区",
          layoutEn: "Intro Band",
          noteZh: "清晰介绍 Get started with Prisma 并提供核心栈快捷入口。",
          noteEn: "Clear onboarding introduction linking directly into ORM, Postgres, and Compute docs.",
          bounds: {
            desktop: { topPct: 3.95, heightPct: 9.84 },
            mobile: { topPct: 2.1, heightPct: 6.81 }
          }
        },
        {
          index: "03",
          nameZh: "构建与部署文档矩阵",
          nameEn: "Build & Deploy Card Matrix",
          layoutZh: "多列入口格",
          layoutEn: "Card Directory",
          noteZh: "按 Build、Deploy、Scale 分组呈现清晰的浅灰细线文档导航卡。",
          noteEn: "Grouped hairline card grids organizing Build, Deploy, and SDK reference documentation.",
          bounds: {
            desktop: { topPct: 13.79, heightPct: 86.21 },
            mobile: { topPct: 8.91, heightPct: 91.09 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "prisma-sec-01",
      index: "01",
      nameZh: "棱镜渐变首屏与控制台",
      nameEn: "Prism Hero & Console Preview",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/prisma/sections/01-section.webp",
      noteZh: "纯白底配 62px Sora 500 标题与柔和珊瑚/青蓝/琥珀棱镜光带，衬托简洁应用预览框。",
      noteEn: "Crisp white hero with 62px Sora 500 type and subtle coral/cyan/amber prism ribbon framing the console."
    },
    {
      id: "prisma-sec-02",
      index: "02",
      nameZh: "生态徽标与框架信任条",
      nameEn: "Framework & Ecosystem Strip",
      selector: "<section>",
      bbox: "1440 × 200px (y: 1238px)",
      img: "/catalog/prisma/sections/02-section.webp",
      noteZh: "单色轻量排布 TypeScript 生态兼容框架与数据库伙伴徽标。",
      noteEn: "Restrained monochrome strip listing compatible TypeScript runtimes and ecosystem partners."
    },
    {
      id: "prisma-sec-03",
      index: "03",
      nameZh: "多厂商与单命令架构对比",
      nameEn: "Multi-Vendor vs Unified Stack",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1438px)",
      img: "/catalog/prisma/sections/03-section.webp",
      noteZh: "48px Sora 标题搭配清晰左右对比布局，用真实配置成本差阐释一体化价值。",
      noteEn: "48px Sora section headline anchoring a clean side-by-side vendor complexity comparison."
    },
    {
      id: "prisma-sec-04",
      index: "04",
      nameZh: "三步生产部署指引",
      nameEn: "3-Step Ship Flow",
      selector: "<section>",
      bbox: "1440 × 764px (y: 2391px)",
      img: "/catalog/prisma/sections/04-section.webp",
      noteZh: "留白充沛的三步水平进度区，仅靠微细边线与编号区分流程阶段。",
      noteEn: "Airy 3-step horizontal production workflow delineated strictly by subtle hairlines and numerals."
    },
    {
      id: "prisma-sec-05",
      index: "05",
      nameZh: "全栈集成能力便当格",
      nameEn: "Integrated Stack Bento Grid",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3155px)",
      img: "/catalog/prisma/sections/05-section.webp",
      noteZh: "统一白底与暖白 #F9FAF5 分层卡片组合展示 ORM、Postgres 与 Compute 协作。",
      noteEn: "Pure white and #F9FAF5 layered cards illustrating ORM, Postgres, and Compute synergy."
    },
    {
      id: "prisma-sec-06",
      index: "06",
      nameZh: "协作提效结果对比区",
      nameEn: "Unified Workflow Benefits",
      selector: "<section>",
      bbox: "1440 × 840px (y: 5761px)",
      img: "/catalog/prisma/sections/06-section.webp",
      noteZh: "以极简网格与低饱和棱镜微点缀展示部署速度与运维成本收益。",
      noteEn: "Minimalist grid accented by subtle prism tokens detailing deployment speed and operational wins."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净全局主画布",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "84.8%"
    },
    {
      roleZh: "微暖白卡片底色",
      roleEn: "Warm Paper Surface",
      cssVar: "--brand-surface",
      hex: "#F9FAF5",
      share: "4.2%"
    },
    {
      roleZh: "柔雾珊瑚粉光晕",
      roleEn: "Prism Coral Wash",
      cssVar: "--brand-coral",
      hex: "#FF9FA3",
      share: "2.3%"
    },
    {
      roleZh: "冰晶青蓝光带",
      roleEn: "Prism Cyan Accent",
      cssVar: "--brand-cyan",
      hex: "#7CE7EF",
      share: "2.3%"
    },
    {
      roleZh: "琥珀暖金光带",
      roleEn: "Prism Amber Wash",
      cssVar: "--brand-amber",
      hex: "#F8DA85",
      share: "1.3%"
    },
    {
      roleZh: "深墨黑主按钮与字",
      roleEn: "Deep Ink CTA & Title",
      cssVar: "--brand-ink",
      hex: "#151515",
      share: "2.5%"
    },
    {
      roleZh: "中性石板灰副文案",
      roleEn: "Slate Muted Copy",
      cssVar: "--brand-muted",
      hex: "#646567",
      share: "1.8%"
    },
    {
      roleZh: "1px 浅灰细分割线",
      roleEn: "Hairline Gray Border",
      cssVar: "--brand-border",
      hex: "#E5E5E5",
      share: "0.8%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Sora",
      freeAlternative: "Sora",
      size: "62px",
      weight: "500",
      lineHeight: "65.72px (1.06)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Sora\", system-ui, sans-serif; font-size: 62px; font-weight: 500; line-height: 1.06; letter-spacing: -0.02em; color: #151515;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Sora",
      freeAlternative: "Sora",
      size: "48px",
      weight: "500",
      lineHeight: "52.8px (1.10)",
      tracking: "-0.015em",
      cssSnippet: "font-family: \"Sora\", system-ui, sans-serif; font-size: 48px; font-weight: 500; line-height: 1.1; letter-spacing: -0.015em; color: #151515;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "0em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #3A3B3C;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "Inter",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "400",
      lineHeight: "20px (1.54)",
      tracking: "0em",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 13px; line-height: 20px; font-variant-numeric: tabular-nums; color: #151515;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "纯黑全圆角胶囊主按钮",
      targetEn: "Solid Ink Pill Button",
      radius: "9999px",
      border: "none",
      shadow: "none",
      extra: "height: 36px · padding: 0 16px",
      cssSnippet: "height: 36px; padding: 0 16px; border-radius: 9999px; background: #151515; color: #F9FAF5; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "极简浅灰细线特性卡片",
      targetEn: "Crisp Hairline Feature Card",
      radius: "12px",
      border: "1px solid #E5E5E5",
      shadow: "none",
      extra: "background: #FFFFFF",
      cssSnippet: "background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 12px;"
    },
    {
      targetZh: "暖白棱镜光带转化框",
      targetEn: "Prism Gradient CTA Band",
      radius: "16px",
      border: "1px solid rgba(0, 0, 0, 0.06)",
      shadow: "none",
      extra: "background: #F9FAF5 + pastel prism wash",
      cssSnippet: "background: #F9FAF5; border: 1px solid rgba(0, 0, 0, 0.06); border-radius: 16px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯黑胶囊主行动按钮",
      targetEn: "Solid Ink Pill CTA",
      restBg: "#151515",
      restBorder: "#151515",
      restColor: "#F9FAF5",
      hoverBg: "#2D3748",
      hoverBorder: "#2D3748",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".prisma-cta { background: #151515; color: #F9FAF5; border-radius: 9999px; transition: background-color 150ms ease; }\n.prisma-cta:hover { background: #2D3748; }"
    },
    {
      targetZh: "文档与特性浅灰描边卡",
      targetEn: "Hairline Docs & Stack Card",
      restBg: "#FFFFFF",
      restBorder: "#E5E5E5",
      restColor: "#151515",
      hoverBg: "#F9FAF5",
      hoverBorder: "#0B6B74",
      hoverColor: "#0B6B74",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".prisma-card { background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 12px; transition: all 150ms ease; }\n.prisma-card:hover { background: #F9FAF5; border-color: #0B6B74; }"
    }
  ]
};
