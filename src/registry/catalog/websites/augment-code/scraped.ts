import type { CatalogScrapedData } from "@/core/design-md";

export const augmentCodeScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1116px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.augmentcode.com/",
      desktopImg: "/catalog/augment-code/pages/home-desktop.jpg",
      mobileImg: "/catalog/augment-code/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纯黑公告条与吸顶顶栏",
          nameEn: "Dark Strip & Top Navbar",
          layoutZh: "通栏加三段",
          layoutEn: "Strip + Navbar",
          noteZh: "顶部极细终端绿公告通栏衔接纯黑导航栏，左侧 augment code 字标，右侧登录与 0px 直角白框按钮。",
          noteEn: "Whisper-thin emerald announcement bar above a pure-black navbar pairing the wordmark with sharp CTAs.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.2 },
            mobile: { topPct: 0, heightPct: 0.85 }
          }
        },
        {
          index: "02",
          nameZh: "软件工厂双栏轨道首屏",
          nameEn: "Software Factory Orbital Hero",
          layoutZh: "左文右轨道",
          layoutEn: "Split Orbital",
          noteZh: "纯黑网格底配 54.7px 标题（software factory 终端绿斜体）与右侧 Ticket/Code/Review/Deploy/Monitor 环形闭环图。",
          noteEn: "Black grid field pairing 54.7px headline (italic green accent) with an orbital SDLC state diagram.",
          bounds: {
            desktop: { topPct: 1.2, heightPct: 18.8 },
            mobile: { topPct: 0.85, heightPct: 17.15 }
          }
        },
        {
          index: "03",
          nameZh: "Cosmos 平台交互工作台",
          nameEn: "Cosmos Platform Showcase",
          layoutZh: "居中暗舞台",
          layoutEn: "Dark Stage",
          noteZh: "深炭黑 1px #343434 细框舞台呈现上下文引擎、代码审查与多仓库编排界面。",
          noteEn: "Hairline #343434 stage spotlighting the context engine, automated review, and orchestration flows.",
          bounds: {
            desktop: { topPct: 20, heightPct: 24 },
            mobile: { topPct: 18, heightPct: 28 }
          }
        },
        {
          index: "04",
          nameZh: "终端绿指标与企业部署区",
          nameEn: "Emerald Metrics & Enterprise",
          layoutZh: "多格网格带",
          layoutEn: "Bento Grid",
          noteZh: "以 IBM Plex Mono 等宽大写绿标引导企业级安全性、客户案例与开发生态集成。",
          noteEn: "Uppercase IBM Plex Mono green kickers framing enterprise security, customer proof, and toolchains.",
          bounds: {
            desktop: { topPct: 44, heightPct: 40.82 },
            mobile: { topPct: 46, heightPct: 38.39 }
          }
        },
        {
          index: "05",
          nameZh: "收尾转化与四栏纯黑页脚",
          nameEn: "Closing CTA & Black Footer",
          layoutZh: "横幅加四列",
          layoutEn: "CTA + Footer",
          noteZh: "纯黑底板配清晰终端绿转化入口及紧凑四栏 Product / Resources / Company 目录。",
          noteEn: "Minimal black closing callout anchored by a crisp 4-column sitemap footer.",
          bounds: {
            desktop: { topPct: 84.82, heightPct: 15.18 },
            mobile: { topPct: 84.39, heightPct: 15.61 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.augmentcode.com/pricing",
      desktopImg: "/catalog/augment-code/pages/pricing-desktop.webp",
      mobileImg: "/catalog/augment-code/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "三档核心定价直角卡片",
          nameEn: "3-Tier Sharp Pricing Cards",
          layoutZh: "三列细框卡",
          layoutEn: "3-Col Tiers",
          noteZh: "纯黑底板以 1px #343434 细线分隔 $20 / $100 / Custom 三档，主推档仅以终端绿按钮突出。",
          noteEn: "Sharp 0px-radius 3-tier pricing grid separated by 1px #343434 borders with #1AA049 primary emphasis.",
          bounds: {
            desktop: { topPct: 0, heightPct: 30 },
            mobile: { topPct: 0, heightPct: 32 }
          }
        },
        {
          index: "02",
          nameZh: "对比矩阵与常见问答",
          nameEn: "Feature Matrix & FAQ",
          layoutZh: "表加折叠区",
          layoutEn: "Table + FAQ",
          noteZh: "深炭细线能力对账表衔接简洁手风琴账单答疑与行动横幅。",
          noteEn: "Dark hairline capability comparison table above an expandable FAQ and closing CTA.",
          bounds: {
            desktop: { topPct: 30, heightPct: 57.85 },
            mobile: { topPct: 32, heightPct: 53.87 }
          }
        },
        {
          index: "03",
          nameZh: "四栏纯黑站点页脚",
          nameEn: "4-Column Black Footer",
          layoutZh: "四列目录格",
          layoutEn: "4-Col Footer",
          noteZh: "全站统一的 #0A0A0A 暗黑四栏页脚。",
          noteEn: "Unified #0A0A0A 4-column sitemap footer.",
          bounds: {
            desktop: { topPct: 87.85, heightPct: 12.15 },
            mobile: { topPct: 85.87, heightPct: 14.13 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新日志",
      titleEn: "Changelog",
      path: "/changelog",
      url: "https://www.augmentcode.com/changelog",
      desktopImg: "/catalog/augment-code/pages/changelog-desktop.webp",
      mobileImg: "/catalog/augment-code/pages/changelog-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "更新日志频道标题区",
          nameEn: "Changelog Hero Title",
          layoutZh: "单栏左对齐",
          layoutEn: "Title Header",
          noteZh: "纯黑底配终端绿 Latest 眉标与 What's New 主标题。",
          noteEn: "Dark release header pairing the green mono Latest kicker with What's New.",
          bounds: {
            desktop: { topPct: 0, heightPct: 16.39 },
            mobile: { topPct: 0, heightPct: 9.35 }
          }
        },
        {
          index: "02",
          nameZh: "Auggie CLI 版本更新流",
          nameEn: "CLI Release Notes Stream",
          layoutZh: "单栏时间轴",
          layoutEn: "Release Feed",
          noteZh: "高密度罗列 CLI 版本变更说明、修复条目与等宽代码片段。",
          noteEn: "Dense engineering release timeline documenting CLI features, fixes, and snippets.",
          bounds: {
            desktop: { topPct: 16.39, heightPct: 70.52 },
            mobile: { topPct: 9.35, heightPct: 75.91 }
          }
        },
        {
          index: "03",
          nameZh: "四栏纯黑站点页脚",
          nameEn: "4-Column Black Footer",
          layoutZh: "四列目录格",
          layoutEn: "4-Col Footer",
          noteZh: "统一暗黑四栏目录收尾。",
          noteEn: "Consistent dark 4-column sitemap footer.",
          bounds: {
            desktop: { topPct: 86.91, heightPct: 13.09 },
            mobile: { topPct: 85.26, heightPct: 14.74 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/guides",
      url: "https://www.augmentcode.com/guides",
      desktopImg: "/catalog/augment-code/pages/docs-desktop.webp",
      mobileImg: "/catalog/augment-code/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "工程指南目录与反差尾屏",
          nameEn: "Guides List & Light CTA",
          layoutZh: "列表加白块",
          layoutEn: "List + CTA",
          noteZh: "暗黑底列表陈列多篇工程指南条目，下方突发切入纯白转化卡片形成强烈视觉反差。",
          noteEn: "Dark engineering guide directory breaking into a stark white closing callout card.",
          bounds: {
            desktop: { topPct: 0, heightPct: 83.12 },
            mobile: { topPct: 0, heightPct: 77.1 }
          }
        },
        {
          index: "02",
          nameZh: "四栏纯黑站点页脚",
          nameEn: "4-Column Black Footer",
          layoutZh: "四列目录格",
          layoutEn: "4-Col Footer",
          noteZh: "与首页统一的暗黑四栏页脚。",
          noteEn: "Unified dark 4-column sitemap footer.",
          bounds: {
            desktop: { topPct: 83.12, heightPct: 16.88 },
            mobile: { topPct: 77.1, heightPct: 22.9 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "augment-code-sec-01",
      index: "01",
      nameZh: "软件工厂轨道首屏舞台",
      nameEn: "Software Factory Orbital Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/augment-code/sections/01-div.webp",
      noteZh: "纯黑网格底配斜体终端绿关键词与 Ticket-Code-Review-Deploy-Monitor 轨道闭环图。",
      noteEn: "Obsidian grid stage with italic green display type and an orbital autonomous SDLC diagram."
    },
    {
      id: "augment-code-sec-02",
      index: "02",
      nameZh: "Cosmos 上下文平台展示",
      nameEn: "Cosmos Context Engine Stage",
      selector: "<section>",
      bbox: "1440 × 927px (y: 2874px)",
      img: "/catalog/augment-code/sections/04-cosmos.webp",
      noteZh: "高密度暗色工作台卡片以 1px #343434 细边与微量终端绿指示灯凸显精准工程感。",
      noteEn: "Dark hairline-framed Cosmos dashboard showcasing multi-repo orchestration and status lamps."
    },
    {
      id: "augment-code-sec-03",
      index: "03",
      nameZh: "收尾行动横幅区块",
      nameEn: "Closing Action Banner",
      selector: "<section>",
      bbox: "1440 × 814px (y: 7866px)",
      img: "/catalog/augment-code/sections/02-div.webp",
      noteZh: "克制暗底配 0px 直角终端绿主按钮与细线预约演示按钮，简洁有力。",
      noteEn: "Restrained dark closing band pairing a sharp 0px emerald CTA with a hairline demo button."
    },
    {
      id: "augment-code-sec-04",
      index: "04",
      nameZh: "四栏纯黑建筑页脚",
      nameEn: "4-Column Obsidian Footer",
      selector: "<footer>",
      bbox: "1440 × 594px (y: 8680px)",
      img: "/catalog/augment-code/sections/03-footer.webp",
      noteZh: "实测 594px 纯黑页脚，等宽大写分类标题清晰划分四列目录。",
      noteEn: "Measured 594px black footer ruled by uppercase mono column headers across four sitemap groups."
    }
  ],
  measuredColors: [
    {
      roleZh: "主黑曜石画布底",
      roleEn: "Obsidian Dark Canvas",
      cssVar: "--aug-canvas",
      hex: "#0A0A0A",
      share: "71.8%"
    },
    {
      roleZh: "纯黑首屏与深井底",
      roleEn: "True Black Hero Field",
      cssVar: "--aug-black",
      hex: "#000000",
      share: "28%"
    },
    {
      roleZh: "卡片 1px 深灰描边",
      roleEn: "Hairline Slate Border",
      cssVar: "--aug-border",
      hex: "#343434",
      share: "1.2%"
    },
    {
      roleZh: "次级微透边框线",
      roleEn: "Subtle Inner Rule",
      cssVar: "--aug-border-dim",
      hex: "#282828",
      share: "0.8%"
    },
    {
      roleZh: "主标题暖白文字",
      roleEn: "Warm Cream Primary Ink",
      cssVar: "--aug-ink",
      hex: "#F7F3EF",
      share: "0.6%"
    },
    {
      roleZh: "辅助冷灰说明字",
      roleEn: "Secondary Muted Gray",
      cssVar: "--aug-muted",
      hex: "#A1A1A1",
      share: "0.5%"
    },
    {
      roleZh: "终端信号绿主色",
      roleEn: "Terminal Emerald Accent",
      cssVar: "--aug-accent",
      hex: "#1AA049",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "-apple-system",
      freeAlternative: "Inter",
      size: "54.72px",
      weight: "500",
      lineHeight: "59.1px (1.08)",
      tracking: "-1.37px (-0.025em)",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 55px; font-weight: 500; line-height: 1.08; letter-spacing: -0.025em; color: #F7F3EF;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "-apple-system",
      freeAlternative: "Inter",
      size: "24px",
      weight: "500",
      lineHeight: "26.88px (1.12)",
      tracking: "-0.6px (-0.025em)",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 24px; font-weight: 500; line-height: 1.12; color: #F7F3EF;"
    },
    {
      level: "Kicker & Status Mono",
      detectedFamily: "IBM Plex Mono",
      freeAlternative: "IBM Plex Mono",
      size: "11px",
      weight: "400",
      lineHeight: "15px (1.36)",
      tracking: "1px (0.09em)",
      cssSnippet:
        "font-family: \"IBM Plex Mono\", ui-monospace, monospace; font-size: 11px; letter-spacing: 0.09em; text-transform: uppercase; color: #1AA049;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "0px 直角终端绿主按钮",
      targetEn: "0px Sharp Emerald CTA",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 40px · padding: 0 16px · bg: #1AA049",
      cssSnippet:
        "height: 40px; padding: 0 16px; border-radius: 0px; background: #1AA049; color: #06140B; font-size: 14px; font-weight: 600;"
    },
    {
      targetZh: "纯黑 1px 细框次级按钮",
      targetEn: "Hairline Dark Ghost Button",
      radius: "0px",
      border: "1px solid #343434",
      shadow: "none",
      extra: "height: 40px · padding: 0 16px",
      cssSnippet:
        "height: 40px; padding: 0 16px; border-radius: 0px; background: #0A0A0A; border: 1px solid #343434; color: #F7F3EF;"
    },
    {
      targetZh: "暗炭直角定价与功能卡",
      targetEn: "Dark Sharp Feature Card",
      radius: "0px",
      border: "1px solid #282828",
      shadow: "none",
      extra: "background: #0A0A0A",
      cssSnippet:
        "background: #0A0A0A; border: 1px solid #282828; border-radius: 0px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "终端信号绿主行动按钮",
      targetEn: "Emerald Primary Action CTA",
      restBg: "#1AA049",
      restBorder: "#1AA049",
      restColor: "#06140B",
      hoverBg: "#22B857",
      hoverBorder: "#22B857",
      hoverColor: "#06140B",
      transition: "200ms cubic-bezier(0.16, 1, 0.3, 1)",
      cssSnippet:
        ".aug-cta { background: #1AA049; color: #06140B; border-radius: 0px; transition: background-color 200ms ease; }\n.aug-cta:hover { background: #22B857; }"
    },
    {
      targetZh: "细框次级操作按钮",
      targetEn: "Hairline Dark Secondary Button",
      restBg: "#0A0A0A",
      restBorder: "#343434",
      restColor: "#F7F3EF",
      hoverBg: "#181818",
      hoverBorder: "#525252",
      hoverColor: "#FFFFFF",
      transition: "200ms ease",
      cssSnippet:
        ".aug-ghost { background: #0A0A0A; border: 1px solid #343434; color: #F7F3EF; border-radius: 0px; transition: all 200ms ease; }\n.aug-ghost:hover { background: #181818; border-color: #525252; }"
    }
  ]
};
