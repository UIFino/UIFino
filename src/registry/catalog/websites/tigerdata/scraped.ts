import type { CatalogScrapedData } from "@/core/design-md";

export const tigerdataScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1360px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.tigerdata.com/",
      desktopImg: "/catalog/tigerdata/pages/home-desktop.webp",
      mobileImg: "/catalog/tigerdata/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "黑白简洁顶部导航栏",
          nameEn: "Minimal Light Topbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "70px 纯白无边框顶栏，承载方正 Tiger Data 徽标、产品与文档入口及黑底试用按钮。",
          noteEn: "Clean 70px borderless white header pairing the square Tiger Data badge with product links and a solid black CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.28 },
            mobile: { topPct: 0, heightPct: 0.76 }
          }
        },
        {
          index: "02",
          nameZh: "机器数据首屏与暗黑图",
          nameEn: "Hero & Dark Sensor Visual",
          layoutZh: "图文叠层区",
          layoutEn: "Hero + Banner",
          noteZh: "80px GeistSans 粗体紧字距（-2.4px）大标与下方 #101013 高对比传感数据实景视觉横幅。",
          noteEn: "Monumental 80px tight-tracked GeistSans headline floating above a stark #101013 machine-data banner.",
          bounds: {
            desktop: { topPct: 1.28, heightPct: 23.61 },
            mobile: { topPct: 0.76, heightPct: 16.12 }
          }
        },
        {
          index: "03",
          nameZh: "核心负载与技术特性",
          nameEn: "Machine-Data Capabilities",
          layoutZh: "双栏网格卡",
          layoutEn: "2-Col Grid",
          noteZh: "浅灰细边卡片拆解自动分区、高压缩列存与实时 PostgreSQL 聚合能力。",
          noteEn: "Hairline-bordered cards explaining automatic partitioning, columnar compression, and real-time PostgreSQL analytics.",
          bounds: {
            desktop: { topPct: 24.89, heightPct: 34.98 },
            mobile: { topPct: 16.88, heightPct: 33.19 }
          }
        },
        {
          index: "04",
          nameZh: "生态伙伴与迁移引导",
          nameEn: "Partners & Migrate CTA",
          layoutZh: "徽标加横幅",
          layoutEn: "Logos + CTA",
          noteZh: "展示生态合作伙伴矩阵与简洁“Start building or migrate today”黑白行动区。",
          noteEn: "Monochrome partner showcase leading into a crisp migration call-to-action band.",
          bounds: {
            desktop: { topPct: 59.87, heightPct: 25.26 },
            mobile: { topPct: 50.07, heightPct: 30.48 }
          }
        },
        {
          index: "05",
          nameZh: "霓虹黄黑巨标页脚",
          nameEn: "Volt-Yellow Brand Footer",
          layoutZh: "撞色多列尾",
          layoutEn: "Mega Footer",
          noteZh: "底端绽放标志性荧光黄（#F1FF5C）渐变与巨幅 Tiger Data 英文水印收尾。",
          noteEn: "Signature volt-yellow (#F1FF5C) gradient glow framing an oversized Tiger Data wordmark footer.",
          bounds: {
            desktop: { topPct: 85.13, heightPct: 14.87 },
            mobile: { topPct: 80.55, heightPct: 19.45 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.tigerdata.com/pricing",
      desktopImg: "/catalog/tigerdata/pages/pricing-desktop.webp",
      mobileImg: "/catalog/tigerdata/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "黑白简洁顶部导航栏",
          nameEn: "Minimal Light Topbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "复用全站统一白底顶栏。",
          noteEn: "Consistent white navigation header across pricing.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.05 },
            mobile: { topPct: 0, heightPct: 0.53 }
          }
        },
        {
          index: "02",
          nameZh: "定价方案与权益明细",
          nameEn: "Plans, Table & FAQs",
          layoutZh: "卡片加表格",
          layoutEn: "Tiers + Table",
          noteZh: "并排 Performance、Scale 与 Enterprise 三档方案，附暗色特性总表与 FAQ。",
          noteEn: "Three crisp tiers (Performance, Scale, Enterprise) paired with a dark feature matrix and FAQs.",
          bounds: {
            desktop: { topPct: 1.05, heightPct: 86.55 },
            mobile: { topPct: 0.53, heightPct: 85.76 }
          }
        },
        {
          index: "03",
          nameZh: "霓虹黄黑巨标页脚",
          nameEn: "Volt-Yellow Brand Footer",
          layoutZh: "撞色多列尾",
          layoutEn: "Mega Footer",
          noteZh: "复用标志性荧光黄渐变巨标页脚。",
          noteEn: "Consistent volt-yellow gradient footer.",
          bounds: {
            desktop: { topPct: 87.6, heightPct: 12.4 },
            mobile: { topPct: 86.29, heightPct: 13.71 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs",
      url: "https://www.tigerdata.com/docs",
      desktopImg: "/catalog/tigerdata/pages/docs-desktop.webp",
      mobileImg: "/catalog/tigerdata/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "文档顶部导航栏",
          nameEn: "Docs Topbar",
          layoutZh: "单行轻量栏",
          layoutEn: "Topbar",
          noteZh: "88px 白底文档分类顶栏配快捷搜索入口。",
          noteEn: "88px clean white docs bar with quick search.",
          bounds: {
            desktop: { topPct: 0, heightPct: 3.84 },
            mobile: { topPct: 0, heightPct: 1.87 }
          }
        },
        {
          index: "02",
          nameZh: "产品文档卡片导览",
          nameEn: "Documentation Hub Grid",
          layoutZh: "三栏文档框",
          layoutEn: "Docs Grid",
          noteZh: "以橙蓝黄彩色细条卡片引导 Tiger Cloud、TimescaleDB 与 PostgreSQL 指南。",
          noteEn: "Structured docs cards routing developers into Tiger Cloud, TimescaleDB, and core concepts.",
          bounds: {
            desktop: { topPct: 3.84, heightPct: 88.48 },
            mobile: { topPct: 1.87, heightPct: 94.17 }
          }
        },
        {
          index: "03",
          nameZh: "简洁文档页脚",
          nameEn: "Mini Docs Footer",
          layoutZh: "单行轻量尾",
          layoutEn: "Mini Footer",
          noteZh: "收束文档反馈与法律条款。",
          noteEn: "Streamlined docs footer closing out legal links.",
          bounds: {
            desktop: { topPct: 92.32, heightPct: 7.68 },
            mobile: { topPct: 96.04, heightPct: 3.96 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "tigerdata-sec-01",
      index: "01",
      nameZh: "黑白简洁顶部导航栏",
      nameEn: "Minimalist Light Header",
      selector: "<header>",
      bbox: "1440 × 70px (y: 0px)",
      img: "/catalog/tigerdata/sections/01-header.webp",
      noteZh: "清爽无边白底承载醒目方形 Tiger Data 图标与黑色试用主按钮。",
      noteEn: "Crisp borderless white topbar balancing the square Tiger Data mark and solid black CTA."
    },
    {
      id: "tigerdata-sec-02",
      index: "02",
      nameZh: "巨字时序数据库首屏",
      nameEn: "Oversized Geist Hero",
      selector: "<section>",
      bbox: "1440 × 623px (y: 70px)",
      img: "/catalog/tigerdata/sections/02-section.webp",
      noteZh: "80px GeistSans 700 超大紧字距标题配 4px 锐利直角黑色主按钮。",
      noteEn: "80px GeistSans 700 tight-tracked headline anchored by a sharp 4px obsidian button."
    },
    {
      id: "tigerdata-sec-03",
      index: "03",
      nameZh: "暗黑传感数据视觉带",
      nameEn: "Dark Sensor Data Visual",
      selector: "<section>",
      bbox: "1440 × 666px (y: 693px)",
      img: "/catalog/tigerdata/sections/03-section.webp",
      noteZh: "纯白排版无缝衔接深炭 #101013 高质感工业数据摄影。",
      noteEn: "Stark white hero transitioning abruptly into dramatic #101013 industrial imagery."
    },
    {
      id: "tigerdata-sec-04",
      index: "04",
      nameZh: "高频机器数据特性区",
      nameEn: "Machine-Data Feature Grid",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1359px)",
      img: "/catalog/tigerdata/sections/04-section.webp",
      noteZh: "简洁黑白灰卡片与 #CCCCD5 细线框架展现分区与实时聚合能力。",
      noteEn: "Restrained monochrome cards framed by #CCCCD5 rules showcasing partitioning and analytics."
    },
    {
      id: "tigerdata-sec-05",
      index: "05",
      nameZh: "客户背书与深黑引言带",
      nameEn: "Dark Testimonial Band",
      selector: "<section>",
      bbox: "1440 × 750px (y: 2519px)",
      img: "/catalog/tigerdata/sections/05-section.webp",
      noteZh: "深黑背景配荧光黄引号强化品牌个性与工业信任感。",
      noteEn: "Matte dark quote band accented by sharp volt-yellow quotation marks."
    },
    {
      id: "tigerdata-sec-06",
      index: "06",
      nameZh: "合作伙伴集成矩阵",
      nameEn: "Partners & Integrations",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3269px)",
      img: "/catalog/tigerdata/sections/06-section.webp",
      noteZh: "高密度单色展示云厂商、监控与数据生态集成标识。",
      noteEn: "Monochrome integration matrix spanning cloud providers, observability, and data tooling."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯白极简全局主画布",
      roleEn: "Pure White Canvas",
      cssVar: "--bg-canvas",
      hex: "#FFFFFF",
      share: "43.5%"
    },
    {
      roleZh: "深炭黑高对比穿插带",
      roleEn: "Obsidian Contrast Band",
      cssVar: "--bg-dark",
      hex: "#101013",
      share: "20.1%"
    },
    {
      roleZh: "柔和浅灰卡片表面",
      roleEn: "Soft Gray Surface",
      cssVar: "--bg-surface",
      hex: "#FAFAFA",
      share: "11.1%"
    },
    {
      roleZh: "暗灰功能演示容器",
      roleEn: "Elevated Dark Card",
      cssVar: "--bg-dark-surface",
      hex: "#1A1A1D",
      share: "7.3%"
    },
    {
      roleZh: "纯黑主按钮与主文字",
      roleEn: "Obsidian Ink & CTA",
      cssVar: "--color-accent",
      hex: "#0A0A0C",
      share: "6%"
    },
    {
      roleZh: "荧光黄标志性点睛线",
      roleEn: "Volt Yellow Highlight",
      cssVar: "--accent-volt",
      hex: "#F1FF5C",
      share: "1.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "GeistSans",
      freeAlternative: "Geist",
      size: "80px",
      weight: "700",
      lineHeight: "88px",
      tracking: "-2.4px",
      cssSnippet: "font-family: \"Geist\", sans-serif; font-size: 80px; font-weight: 700; letter-spacing: -2.4px; line-height: 1.1;"
    },
    {
      level: "H2 Section",
      detectedFamily: "GeistSans",
      freeAlternative: "Geist",
      size: "52px",
      weight: "600",
      lineHeight: "57.2px",
      tracking: "-1.56px",
      cssSnippet: "font-family: \"Geist\", sans-serif; font-size: 52px; font-weight: 600; letter-spacing: -1.56px;"
    },
    {
      level: "Body Copy",
      detectedFamily: "GeistSans",
      freeAlternative: "Geist",
      size: "20px",
      weight: "400",
      lineHeight: "28px",
      tracking: "normal",
      cssSnippet: "font-family: \"Geist\", sans-serif; font-size: 20px; font-weight: 400; line-height: 1.4;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "GeistMono",
      freeAlternative: "Geist Mono",
      size: "14px",
      weight: "500",
      lineHeight: "21px",
      tracking: "normal",
      cssSnippet: "font-family: \"Geist Mono\", monospace; font-size: 14px; font-weight: 500; line-height: 1.5;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "纯黑微圆角主按钮",
      targetEn: "Solid Black Primary CTA",
      radius: "4px",
      border: "1px solid #0A0A0C",
      shadow: "none",
      cssSnippet: "height: 43px; padding: 0 16px; border-radius: 4px; background: #0A0A0C; color: #FFFFFF;"
    },
    {
      targetZh: "精密冷灰细边卡片",
      targetEn: "Hairline Steel Card",
      radius: "4px",
      border: "1px solid #CCCCD5",
      shadow: "none",
      cssSnippet: "border-radius: 4px; background: #FAFAFA; border: 1px solid #CCCCD5;"
    },
    {
      targetZh: "暗底荧光黄重点框",
      targetEn: "Volt Focus Dark Panel",
      radius: "4px",
      border: "1px solid #F1FF5C",
      shadow: "none",
      cssSnippet: "border-radius: 4px; background: #101013; border: 1px solid #F1FF5C;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯黑主要行动按钮",
      targetEn: "Primary Black Button",
      restBg: "#0A0A0C",
      restBorder: "1px solid #0A0A0C",
      restColor: "#FFFFFF",
      hoverBg: "#27272A",
      hoverBorder: "1px solid #27272A",
      hoverColor: "#FFFFFF",
      transition: "all 200ms ease",
      cssSnippet: ".cta { background: #0A0A0C; color: #FFFFFF; } .cta:hover { background: #27272A; }"
    },
    {
      targetZh: "白底次级描边按钮",
      targetEn: "Outline Secondary Button",
      restBg: "#FFFFFF",
      restBorder: "1px solid #CCCCD5",
      restColor: "#0A0A0C",
      hoverBg: "#FAFAFA",
      hoverBorder: "1px solid #0A0A0C",
      hoverColor: "#000000",
      transition: "all 200ms ease",
      cssSnippet: ".btn:hover { background: #FAFAFA; border-color: #0A0A0C; }"
    }
  ]
};
