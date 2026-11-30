import type { CatalogScrapedData } from "@/core/design-md";

export const xataScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-30",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://xata.io/",
      desktopImg: "/catalog/xata/pages/home-desktop.jpg",
      mobileImg: "/catalog/xata/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纯白公告条与 93px 炭黑建筑网格顶栏",
          nameEn: "White Ticker & 93px Charcoal Grid Navbar",
          layoutZh: "白顶公告 + 1px 网格黑顶栏 + GitHub 12.4k 星标",
          layoutEn: "White Strip + 1px Grid Header + 12.4k Stars",
          noteZh: "顶部纯白公告条发布加入 ClickHouse 消息，下方深炭黑 #111113 网格顶栏以 1px 细线切分导航项、GitHub 星标与 0px 锐角描边 Sign up 按钮。",
          noteEn: "White announcement banner above a #111113 dark architectural grid navbar with 1px cell borders, GitHub star counter, and sharp 0px Sign up button.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.27 },
            mobile: { topPct: 0, heightPct: 1.19 }
          }
        },
        {
          index: "02",
          nameZh: "衬线配像素点阵首屏与实时数据库分支树",
          nameEn: "Serif-Meets-Pixel Hero & Live Postgres Branch Tree",
          layoutZh: "左 72px 混排主标 + 右实时分支状态拓扑卡",
          layoutEn: "Left 72px Hybrid Headline + Right Branch Tree Panel",
          noteZh: "极富辨识度的混排首屏：72px Season Mix 优雅衬线与发光像素点阵体“agentic”碰撞，右侧深黑方格图纸实时演示 cursor/claude/codex 智能体按需克隆的生产级 Postgres 分支树。",
          noteEn: "Unmistakable 72px Season Mix serif colliding with a pixel-dot 'agentic' wordmark beside an interactive branch tree showing instant Postgres clones for Cursor and Claude runs.",
          bounds: {
            desktop: { topPct: 1.27, heightPct: 10.14 },
            mobile: { topPct: 1.19, heightPct: 11.41 }
          }
        },
        {
          index: "03",
          nameZh: "人机协同研发标杆团队徽标矩阵",
          nameEn: "Agents & Humans Customer Logo Matrix",
          layoutZh: "1px 细线两行五列等宽标志网格",
          layoutEn: "1px Hairline 2×5 Monospace Logo Grid",
          noteZh: "在细线单元格中克制呈现 MotherDuck、Flo、Numeric 与 Grid 等前沿团队标志。",
          noteEn: "Frames MotherDuck, Flo, Numeric, and Grid inside crisp 1px grid cells.",
          bounds: {
            desktop: { topPct: 11.41, heightPct: 13.07 },
            mobile: { topPct: 12.6, heightPct: 12.8 }
          }
        },
        {
          index: "04",
          nameZh: "瞬间零拷贝克隆生产数据库机制段",
          nameEn: "Instant Zero-Copy Postgres Cloning Architecture",
          layoutZh: "48px 衬线标题 + 分支生命周期演示",
          layoutEn: "48px Serif Heading + Branch Lifecycle Demo",
          noteZh: "展示按每次 Pull Request 与智能体执行自动创建隔离副本、用完即休眠的底层存储克隆机制。",
          noteEn: "Illustrates copy-on-write branching that spins up isolated Postgres environments per PR or agent task and hibernates automatically.",
          bounds: {
            desktop: { topPct: 24.48, heightPct: 22.47 },
            mobile: { topPct: 25.4, heightPct: 22.6 }
          }
        },
        {
          index: "05",
          nameZh: "零迁移接入与生产级 Postgres 架构保障",
          nameEn: "Zero-Migration Adoption & Production Postgres Stack",
          layoutZh: "架构流程图 + 细线特性卡片网格",
          layoutEn: "Adoption Flow + Hairline Capability Grid",
          noteZh: "说明如何在不迁离现有生产库的前提下接入 Xata 分支，并兼顾脱敏匿名化与高可用 SLA。",
          noteEn: "Details adopting Xata branching without moving production databases, complete with PII anonymization and enterprise SLAs.",
          bounds: {
            desktop: { topPct: 46.95, heightPct: 31.85 },
            mobile: { topPct: 48, heightPct: 30.5 }
          }
        },
        {
          index: "06",
          nameZh: "开发者快速上手转化带与深炭网格页脚",
          nameEn: "Developer Quickstart CTA & Dark Grid Footer",
          layoutZh: "双按钮转化区 + 细线多栏页脚",
          layoutEn: "Dual CTA Strip + Hairline Dark Footer",
          noteZh: "以 GitHub 开源入口、文档与云端试用收束全站，网格边界贯穿至底。",
          noteEn: "Closes with GitHub, documentation, and cloud quickstart actions framed by the continuous dark grid.",
          bounds: {
            desktop: { topPct: 78.8, heightPct: 21.2 },
            mobile: { topPct: 78.5, heightPct: 21.5 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://xata.io/pricing",
      desktopImg: "/catalog/xata/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/xata/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "定价首屏与开源/云端双轨档位",
          nameEn: "Pricing Hero & Open-Source vs Cloud Tiers",
          layoutZh: "衬线标题 + 网格报价卡",
          layoutEn: "Serif Header + Grid Tier Cards",
          noteZh: "明确区分开源自托管与云端按区域计费档位，延续 1px 暗黑方格秩序。",
          noteEn: "Distinguishes open-source self-hosting from regional cloud tiers inside the 1px dark architectural grid.",
          bounds: {
            desktop: { topPct: 0, heightPct: 26.04 },
            mobile: { topPct: 0, heightPct: 28 }
          }
        },
        {
          index: "02",
          nameZh: "按区域算价器、常见问答与深炭页脚",
          nameEn: "Regional Pricing Calculator, FAQ & Dark Footer",
          layoutZh: "区域单价表 + 交互算价器 + 问答 + 页脚",
          layoutEn: "Region Matrix + Calculator + FAQ + Footer",
          noteZh: "提供交互式存储与分支算价器、企业定制评估通道与标准页脚。",
          noteEn: "Provides interactive storage and branch cost estimation, enterprise scoping, and sitemap footer.",
          bounds: {
            desktop: { topPct: 26.04, heightPct: 73.96 },
            mobile: { topPct: 28, heightPct: 72 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "xata-sec-01",
      index: "01",
      nameZh: "衬线混像素点阵首屏与分支树实景",
      nameEn: "Serif-Pixel Hero & Live Branch Tree",
      selector: "<section>",
      bbox: "1440 × 820px (y: 0px)",
      img: "/catalog/xata/sections/hero.jpg",
      noteZh: "#111113 深炭画布由 1px #242429 建筑细线划分，左侧 72px Season Mix 衬线与像素点阵词碰撞，右侧展示靛紫与翠绿状态点的实时分支树。",
      noteEn: "#111113 dark canvas partitioned by 1px #242429 hairlines pairing 72px Season Mix serif + pixel type with a live indigo/emerald branch tree."
    },
    {
      id: "xata-sec-02",
      index: "02",
      nameZh: "零拷贝数据库克隆工作流模块",
      nameEn: "Zero-Copy Database Cloning Workflow",
      selector: "<section>",
      bbox: "1440 × 760px (y: 1926px)",
      img: "/catalog/xata/sections/features.jpg",
      noteZh: "采用 48px 优雅衬线章节标题搭配等宽命令行与暗灰分支状态卡片，清晰解释写时复制原理。",
      noteEn: "Pairs 48px editorial serif headings with monospace commands and charcoal branch-state panels explaining copy-on-write cloning."
    },
    {
      id: "xata-sec-03",
      index: "03",
      nameZh: "生产级 Postgres 隔离与安全架构区",
      nameEn: "Production-Ready Postgres Architecture Grid",
      selector: "<section>",
      bbox: "1440 × 760px (y: 4147px)",
      img: "/catalog/xata/sections/showcase.jpg",
      noteZh: "以极克制的暗灰单色细线单元格组织扩展生态、数据脱敏与合规能力。",
      noteEn: "Organizes Postgres extensions, anonymization, and compliance inside restrained monochrome hairline grid cells."
    },
    {
      id: "xata-sec-04",
      index: "04",
      nameZh: "深炭网格收束页脚",
      nameEn: "Charcoal Hairline Grid Footer",
      selector: "<footer>",
      bbox: "1440 × 660px (y: 6746px)",
      img: "/catalog/xata/sections/footer.jpg",
      noteZh: "延续顶部贯穿全站的细线框架，收束产品、开源仓库与文档索引。",
      noteEn: "Extends the site-wide 1px hairline structure down through product, GitHub, and documentation columns."
    }
  ],
  measuredColors: [
    { roleZh: "深炭黑建筑主画布", roleEn: "Deep Charcoal Canvas", cssVar: "--brand-canvas", hex: "#111113", share: "62.0%" },
    { roleZh: "暗石墨分支卡片底", roleEn: "Graphite Panel Surface", cssVar: "--brand-surface", hex: "#19191D", share: "18.5%" },
    { roleZh: "深靛紫主分支高亮底", roleEn: "Indigo Active Branch Tint", cssVar: "--brand-indigo-bg", hex: "#28224A", share: "6.0%" },
    { roleZh: "电光靛紫品牌焦点色", roleEn: "Electric Indigo Accent", cssVar: "--brand-accent", hex: "#7C5CFF", share: "4.2%" },
    { roleZh: "活跃分支翠绿状态点", roleEn: "Active Branch Emerald Dot", cssVar: "--brand-emerald", hex: "#22C55E", share: "2.3%" },
    { roleZh: "纯白高对比主标与按钮", roleEn: "Crisp White Ink & CTA", cssVar: "--brand-ink", hex: "#F5F5F7", share: "3.1%" },
    { roleZh: "冷灰辅助说明文字", roleEn: "Cool Gray Muted Ink", cssVar: "--brand-muted", hex: "#9A9AA6", share: "2.2%" },
    { roleZh: "建筑暗线 1px 分隔边框", roleEn: "1px Dark Hairline Grid", cssVar: "--brand-border", hex: "#27272D", share: "1.7%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero (Serif)",
      detectedFamily: "seasonMix",
      freeAlternative: "Newsreader",
      size: "72px",
      weight: "400",
      lineHeight: "76px (1.06)",
      tracking: "-0.025em",
      cssSnippet: "font-family: \"Newsreader\", Georgia, serif; font-size: 72px; font-weight: 400; line-height: 1.06; letter-spacing: -1.8px; color: #F5F5F7;"
    },
    {
      level: "H2 Section (Serif)",
      detectedFamily: "seasonMix",
      freeAlternative: "Newsreader",
      size: "48px",
      weight: "400",
      lineHeight: "54px (1.13)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Newsreader\", Georgia, serif; font-size: 48px; font-weight: 400; line-height: 1.13; color: #F5F5F7;"
    },
    {
      level: "Body & Navigation",
      detectedFamily: "GeistSans",
      freeAlternative: "Geist",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"Geist\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #9A9AA6;"
    },
    {
      level: "Branch IDs & Pixel Meta",
      detectedFamily: "GeistMono",
      freeAlternative: "Geist Mono",
      size: "13px",
      weight: "400",
      lineHeight: "18px (1.38)",
      tracking: "0.04em",
      cssSnippet: "font-family: \"Geist Mono\", monospace; font-size: 13px; font-weight: 400; line-height: 1.38; color: #F5F5F7;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "0px 锐角反白主行动键（Get started）",
      targetEn: "0px Sharp White Primary CTA",
      radius: "0px",
      border: "1px solid #F5F5F7",
      shadow: "none",
      extra: "background: #F5F5F7 · color: #111113 · pixel arrow glyph",
      cssSnippet: "padding: 10px 18px; border-radius: 0px; background: #F5F5F7; color: #111113; font-weight: 500;"
    },
    {
      targetZh: "0px 细白描边次级按钮（Star on GitHub）",
      targetEn: "0px Hairline Border Secondary CTA",
      radius: "0px",
      border: "1px solid #3A3A44",
      shadow: "none",
      extra: "background: transparent · color: #F5F5F7",
      cssSnippet: "padding: 10px 18px; border-radius: 0px; background: transparent; border: 1px solid #3A3A44; color: #F5F5F7;"
    },
    {
      targetZh: "1px 细线分支拓扑行卡片",
      targetEn: "1px Hairline Branch Tree Row",
      radius: "0px",
      border: "1px solid #27272D",
      shadow: "none",
      extra: "active row border: #7C5CFF · active fill: #28224A",
      cssSnippet: "background: #19191D; border: 1px solid #27272D; border-radius: 0px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "反白锐角主按钮（Get started）",
      targetEn: "Sharp White Primary CTA",
      restBg: "#F5F5F7",
      restBorder: "#F5F5F7",
      restColor: "#111113",
      hoverBg: "#FFFFFF",
      hoverBorder: "#7C5CFF",
      hoverColor: "#111113",
      transition: "160ms ease",
      cssSnippet: ".xt-btn-primary { background: #F5F5F7; border: 1px solid #F5F5F7; color: #111113; border-radius: 0px; transition: all 160ms ease; }\n.xt-btn-primary:hover { background: #FFFFFF; border-color: #7C5CFF; }"
    },
    {
      targetZh: "暗炭细线分支行",
      targetEn: "Dark Hairline Branch Row",
      restBg: "#19191D",
      restBorder: "#27272D",
      restColor: "#F5F5F7",
      hoverBg: "#28224A",
      hoverBorder: "#7C5CFF",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".xt-branch { background: #19191D; border: 1px solid #27272D; color: #F5F5F7; transition: all 180ms ease; }\n.xt-branch:hover { background: #28224A; border-color: #7C5CFF; }"
    }
  ]
};
