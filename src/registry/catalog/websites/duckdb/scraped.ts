import type { CatalogScrapedData } from "@/core/design-md";

export const duckdbScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1150px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://duckdb.org/",
      desktopImg: "/catalog/duckdb/pages/home-desktop.webp",
      mobileImg: "/catalog/duckdb/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "公告栏与顶栏",
          nameEn: "Banner & Nav",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "顶置亮黄活动公告条（#FFF100）紧接紧凑 62px 导航栏，含 DuckDB 圆鸭标、搜索触发器与胶囊 Support 按钮。",
          noteEn: "Signal-yellow event announcement banner above the compact 62px header with duck emblem, search, and Support pill.",
          bounds: {
            desktop: { topPct: 0, heightPct: 3.37 },
            mobile: { topPct: 0, heightPct: 3.41 }
          }
        },
        {
          index: "02",
          nameZh: "主标题首屏区",
          nameEn: "Hero Stage",
          layoutZh: "居中双按钮",
          layoutEn: "Centered Hero",
          noteZh: "浅灰白底上以紧凑 44px SuisseIntl 半粗体直陈产品定位，配亮黄主按钮与描边次按钮。",
          noteEn: "Clean off-white stage presenting the 44px headline flanked by yellow primary and outlined secondary pills.",
          bounds: {
            desktop: { topPct: 3.37, heightPct: 9.79 },
            mobile: { topPct: 3.41, heightPct: 5.98 }
          }
        },
        {
          index: "03",
          nameZh: "架构流程图解",
          nameEn: "Diagram Band",
          layoutZh: "满宽示意框",
          layoutEn: "Wide Diagram",
          noteZh: "细线条交互流程图展示 SQL/Python/Parquet/S3 在 DuckDB 内核中的零拷贝分析链路。",
          noteEn: "Crisp hairline flow diagram illustrating DuckDB's in-process analytical data pipeline.",
          bounds: {
            desktop: { topPct: 13.16, heightPct: 13.22 },
            mobile: { topPct: 9.39, heightPct: 5.7 }
          }
        },
        {
          index: "04",
          nameZh: "核心特性生态",
          nameEn: "Features & Stack",
          layoutZh: "卡片叠徽标",
          layoutEn: "Cards + Logos",
          noteZh: "桌面端呈三栏能力卡并接技术栈生态标识墙；移动端自动折叠徽标墙，聚焦紧凑特性卡片。",
          noteEn: "Desktop pairs feature cards with the stack logo wall; mobile collapses the logo wall into focused cards.",
          bounds: {
            desktop: { topPct: 26.38, heightPct: 28.83 },
            mobile: { topPct: 15.09, heightPct: 13.79 }
          }
        },
        {
          index: "05",
          nameZh: "多端安装切换",
          nameEn: "Install Block",
          layoutZh: "标签命令行",
          layoutEn: "CLI Switcher",
          noteZh: "内置 CLI、Python、R、Java、Node 等语言切换标签，展示等宽 pip install 命令与一键复制。",
          noteEn: "Multi-language tab switcher (CLI, Python, R, Java) displaying copyable monospace install commands.",
          bounds: {
            desktop: { topPct: 55.21, heightPct: 9.14 },
            mobile: { topPct: 28.88, heightPct: 10.93 }
          }
        },
        {
          index: "06",
          nameZh: "工程博客列表",
          nameEn: "Blog Grid",
          layoutZh: "三列亮黄卡",
          layoutEn: "3-Col Blog",
          noteZh: "醒目的亮黄（#FFF100）几何插画封面整齐排列三篇最新工程博客；移动端切换为单列纵向瀑布。",
          noteEn: "Three engineering posts framed by bold #FFF100 graphic covers, stacking vertically on mobile.",
          bounds: {
            desktop: { topPct: 64.35, heightPct: 13.97 },
            mobile: { topPct: 39.81, heightPct: 30.51 }
          }
        },
        {
          index: "07",
          nameZh: "社区与多栏底",
          nameEn: "Community Foot",
          layoutZh: "横幅接多栏",
          layoutEn: "Banner + Foot",
          noteZh: "顶部铺设亮黄社区号召横幅，下方衔接到浅灰底多栏文档、源码与基金会版权页脚。",
          noteEn: "Bright yellow community CTA banner flowing into the neutral multi-column sitemap and foundation footer.",
          bounds: {
            desktop: { topPct: 78.32, heightPct: 21.68 },
            mobile: { topPct: 70.32, heightPct: 29.68 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs/",
      url: "https://duckdb.org/docs/",
      desktopImg: "/catalog/duckdb/pages/docs-desktop.webp",
      mobileImg: "/catalog/duckdb/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "公告栏与顶栏",
          nameEn: "Banner & Nav",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "复用主站顶部黄条与紧凑导航，保持跨路由一致的搜索入口与 Support 按钮。",
          noteEn: "Consistent yellow announcement bar and compact navigation linking global search and Support.",
          bounds: {
            desktop: { topPct: 0, heightPct: 6.84 },
            mobile: { topPct: 0, heightPct: 3.97 }
          }
        },
        {
          index: "02",
          nameZh: "文档总览标题",
          nameEn: "Docs Hero",
          layoutZh: "左侧纯字头",
          layoutEn: "Left Header",
          noteZh: "克制的 Documentation 标题与一句导览副标，无多余装饰背景图。",
          noteEn: "Minimal Documentation heading paired with a concise one-line overview.",
          bounds: {
            desktop: { topPct: 6.84, heightPct: 11.16 },
            mobile: { topPct: 3.97, heightPct: 8.03 }
          }
        },
        {
          index: "03",
          nameZh: "分类目录索引",
          nameEn: "Docs Index Grid",
          layoutZh: "多组图标格",
          layoutEn: "Icon Card Grid",
          noteZh: "按 Start Here、Client APIs、SQL、Lakehouse Formats 分组陈列细框卡片，移动端平滑折为单列。",
          noteEn: "Hairline-bordered cards grouped by Start Here, Client APIs, SQL, and Lakehouse Formats; stacked on mobile.",
          bounds: {
            desktop: { topPct: 18.0, heightPct: 60.0 },
            mobile: { topPct: 12.0, heightPct: 77.0 }
          }
        },
        {
          index: "04",
          nameZh: "页脚与开源链",
          nameEn: "Footer & Legal",
          layoutZh: "精简版权栏",
          layoutEn: "Compact Footer",
          noteZh: "收敛开源仓库、行为准则、商标说明与基金会版权信息。",
          noteEn: "Compact footer hosting repository links, code of conduct, trademarks, and foundation copyright.",
          bounds: {
            desktop: { topPct: 78.0, heightPct: 22.0 },
            mobile: { topPct: 89.0, heightPct: 11.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "duck-sec-01",
      index: "01",
      nameZh: "公告黄条与紧凑顶栏",
      nameEn: "Announcement Bar & Header",
      selector: "<header>",
      bbox: "1440 × 113px (y: 0px)",
      img: "/catalog/duckdb/sections/01-header.webp",
      noteZh: "113px 高的头部融合亮黄活动条与 DuckDB 圆鸭标导航栏。",
      noteEn: "113px header stacking the signal-yellow announcement bar over the DuckDB nav."
    },
    {
      id: "duck-sec-02",
      index: "02",
      nameZh: "主标题首屏与双按钮",
      nameEn: "Centered Hero Headline",
      selector: "<section>",
      bbox: "1440 × 329px (y: 113px)",
      img: "/catalog/duckdb/sections/02-section.webp",
      noteZh: "44px SuisseIntl 半粗体标题居中落于纯净灰白底，搭配亮黄主按钮。",
      noteEn: "44px SuisseIntl headline centered over off-white paper with yellow pill CTA."
    },
    {
      id: "duck-sec-03",
      index: "03",
      nameZh: "内核架构与数据流程图",
      nameEn: "In-Process Architecture Diagram",
      selector: "<section>",
      bbox: "1440 × 444px (y: 442px)",
      img: "/catalog/duckdb/sections/03-section.webp",
      noteZh: "极简线框示意图阐明 SQL、Python 与 Parquet 的零拷贝分析路径。",
      noteEn: "Minimal hairline diagram mapping SQL, Python, and Parquet pipelines."
    },
    {
      id: "duck-sec-04",
      index: "04",
      nameZh: "核心特性三栏卡片组",
      nameEn: "Core Feature Cards",
      selector: "<section>",
      bbox: "1440 × 383px (y: 886px)",
      img: "/catalog/duckdb/sections/04-section.webp",
      noteZh: "平铺无阴影 #FAFAFA 卡片配 1px #D9D9D9 边线呈现引擎特性。",
      noteEn: "Flat #FAFAFA cards framed by 1px #D9D9D9 borders summarizing key strengths."
    },
    {
      id: "duck-sec-05",
      index: "05",
      nameZh: "技术栈生态集成墙",
      nameEn: "Ecosystem Logo Matrix",
      selector: "<section>",
      bbox: "1440 × 585px (y: 1269px)",
      img: "/catalog/duckdb/sections/05-section.webp",
      noteZh: "规整单色网格展示与 DuckDB 无缝衔接的开源工具与云平台徽标。",
      noteEn: "Disciplined monochrome grid showcasing tools and platforms built around DuckDB."
    },
    {
      id: "duck-sec-06",
      index: "06",
      nameZh: "多语言一键安装切换块",
      nameEn: "Multi-Language Install Block",
      selector: "<section>",
      bbox: "1440 × 307px (y: 1854px)",
      img: "/catalog/duckdb/sections/06-section.webp",
      noteZh: "标签切换 pip、CLI、R、Java 与 Node 命令，辅以等宽字体高亮复制。",
      noteEn: "Tabbed switcher presenting copyable monospace snippets for pip, CLI, R, Java, and Node."
    }
  ],
  measuredColors: [
    {
      roleZh: "页面主画布底色",
      roleEn: "Primary Canvas",
      cssVar: "--duck-canvas",
      hex: "#FCFCFC",
      share: "60.9%"
    },
    {
      roleZh: "浅灰分区与底板",
      roleEn: "Muted Band Tint",
      cssVar: "--duck-band",
      hex: "#E6E6E6",
      share: "19.2%"
    },
    {
      roleZh: "细框卡片表面",
      roleEn: "Card Surface",
      cssVar: "--duck-surface",
      hex: "#FAFAFA",
      share: "16.6%"
    },
    {
      roleZh: "信号黄核心强调",
      roleEn: "Signal Yellow",
      cssVar: "--duck-yellow",
      hex: "#FFF100",
      share: "3.2%"
    },
    {
      roleZh: "深炭主文字墨色",
      roleEn: "Primary Ink",
      cssVar: "--duck-ink",
      hex: "#0D0D0D",
      share: "119 nodes"
    },
    {
      roleZh: "正文说明次墨色",
      roleEn: "Body Ink",
      cssVar: "--duck-body",
      hex: "#333333",
      share: "76 nodes"
    },
    {
      roleZh: "1px 结构细边框",
      roleEn: "Hairline Border",
      cssVar: "--duck-border",
      hex: "#D9D9D9",
      share: "51 nodes"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "SuisseIntl",
      freeAlternative: "Inter",
      size: "44px",
      weight: "600",
      lineHeight: "48.4px (1.10)",
      tracking: "-0.165px",
      cssSnippet:
        'font-family: "Inter", system-ui, sans-serif; font-size: 44px; font-weight: 600; line-height: 1.1; letter-spacing: -0.165px; color: #0D0D0D;'
    },
    {
      level: "H2 Section",
      detectedFamily: "SuisseIntl",
      freeAlternative: "Inter",
      size: "34px",
      weight: "600",
      lineHeight: "37.4px (1.10)",
      tracking: "0.034px",
      cssSnippet:
        'font-family: "Inter", system-ui, sans-serif; font-size: 34px; font-weight: 600; line-height: 1.1; letter-spacing: 0.034px; color: #0D0D0D;'
    },
    {
      level: "H3 Card Title",
      detectedFamily: "SuisseIntl",
      freeAlternative: "Inter",
      size: "15px",
      weight: "600",
      lineHeight: "19.5px (1.30)",
      tracking: "0.015px",
      cssSnippet:
        'font-family: "Inter", system-ui, sans-serif; font-size: 15px; font-weight: 600; line-height: 1.3; color: #050505;'
    },
    {
      level: "Body Copy",
      detectedFamily: "SuisseIntl",
      freeAlternative: "Inter",
      size: "13px",
      weight: "400",
      lineHeight: "19.5px (1.50)",
      tracking: "0.065px",
      cssSnippet:
        'font-family: "Inter", system-ui, sans-serif; font-size: 13px; font-weight: 400; line-height: 1.5; letter-spacing: 0.065px; color: #333333;'
    },
    {
      level: "Code & Meta",
      detectedFamily: "monospace",
      freeAlternative: "JetBrains Mono",
      size: "15px",
      weight: "400",
      lineHeight: "22.5px (1.50)",
      tracking: "0.0375px",
      cssSnippet:
        'font-family: "JetBrains Mono", monospace; font-size: 15px; font-weight: 400; line-height: 1.5; color: #0D0D0D;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "顶部导航栏",
      targetEn: "Top Navbar",
      radius: "0px",
      border: "0px none",
      shadow: "none",
      extra: "height: 62px · background: transparent",
      cssSnippet: "height: 62px; background: transparent; border: none;"
    },
    {
      targetZh: "亮黄主胶囊按钮（Support）",
      targetEn: "Support Pill CTA",
      radius: "999px",
      border: "1px solid #EDDD0C",
      shadow: "none",
      extra: "height: 33px · padding: 0 16px · bg: #FFF100",
      cssSnippet:
        "height: 33px; padding: 0 16px; border-radius: 999px; background: #FFF100; color: #000000; border: 1px solid #EDDD0C;"
    },
    {
      targetZh: "中心工程内容容器",
      targetEn: "Content Container",
      radius: "0px",
      border: "0px none",
      shadow: "none",
      extra: "max-width: 1150px · background: #FCFCFC",
      cssSnippet:
        "max-width: 1150px; margin: 0 auto; padding: 0 24px; background: #FCFCFC;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "亮黄主胶囊按钮（Support）",
      targetEn: "Support Pill Button",
      restBg: "#FFF100",
      restBorder: "#EDDD0C",
      restColor: "#000000",
      hoverBg: "#F2E300",
      hoverBorder: "#D9CA00",
      hoverColor: "#000000",
      transition: "300ms ease",
      cssSnippet:
        ".duck-cta { background: #FFF100; color: #000000; border: 1px solid #EDDD0C; border-radius: 999px; transition: background-color 300ms ease; }\n.duck-cta:hover { background: #F2E300; }"
    },
    {
      targetZh: "文档分类细框卡",
      targetEn: "Docs Index Card",
      restBg: "#FAFAFA",
      restBorder: "#D9D9D9",
      restColor: "#0D0D0D",
      hoverBg: "#F2F2F2",
      hoverBorder: "#0D0D0D",
      hoverColor: "#0D0D0D",
      transition: "200ms ease",
      cssSnippet:
        ".duck-card { background: #FAFAFA; border: 1px solid #D9D9D9; transition: border-color 200ms ease; }\n.duck-card:hover { border-color: #0D0D0D; }"
    }
  ]
};
