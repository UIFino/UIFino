import type { CatalogScrapedData } from "@/core/design-md";

export const typesenseScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1376px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://typesense.org/",
      desktopImg: "/catalog/typesense/pages/home-desktop.jpg",
      mobileImg: "/catalog/typesense/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "荧光酸橙首屏与实时搜索",
          nameEn: "Acid-Lime Hero & Demo",
          layoutZh: "撞色分屏带",
          layoutEn: "Bold Hero Band",
          noteZh: "大面积荧光酸橙（#CFFC75）铺底托起黑色大标题、带 -4px 4px 硬阴影的胶囊按钮与实时搜索演示。",
          noteEn: "Electric #CFFC75 lime canvas pairing display black type, hard-shadow pill CTAs, and live search demos.",
          bounds: {
            desktop: { topPct: 0, heightPct: 48.2 },
            mobile: { topPct: 0, heightPct: 45.84 }
          }
        },
        {
          index: "02",
          nameZh: "开箱即用开发体验代码块",
          nameEn: "Developer Experience Band",
          layoutZh: "酸橙代码卡",
          layoutEn: "Lime Code Band",
          noteZh: "延续高饱和酸橙背景，以纯白卡片内嵌 Docker 一键启动与 API 示例。",
          noteEn: "High-energy lime section framing crisp white code and Docker quickstart cards.",
          bounds: {
            desktop: { topPct: 48.2, heightPct: 12.93 },
            mobile: { topPct: 45.84, heightPct: 10.26 }
          }
        },
        {
          index: "03",
          nameZh: "多语言生态与平台集成矩阵",
          nameEn: "Platform Integrations Grid",
          layoutZh: "浅灰集成墙",
          layoutEn: "Integration Wall",
          noteZh: "切换至 #FAFAFA 浅灰阅读带，以皇家靛蓝（#353FD7）小标题与多端 SDK 徽标矩阵清晰收拢。",
          noteEn: "Shifts onto quiet #FAFAFA gray with royal indigo #353FD7 accents and framework integration cards.",
          bounds: {
            desktop: { topPct: 61.13, heightPct: 34.7 },
            mobile: { topPct: 56.1, heightPct: 36.02 }
          }
        },
        {
          index: "04",
          nameZh: "纯白四栏文档索引与页脚",
          nameEn: "White Directory Footer",
          layoutZh: "纯白四栏脚",
          layoutEn: "4-Col Footer",
          noteZh: "纯白 #FFFFFF 四栏结构陈列 typesense| 字标、Pages/Libraries/Support 索引、酸橙 Slack 徽章与商标声明。",
          noteEn: "Crisp #FFFFFF 4-column footer with typesense| mark, Pages/Libraries/Support links, lime Slack badge, and trademark notice.",
          bounds: {
            desktop: { topPct: 95.83, heightPct: 4.17 },
            mobile: { topPct: 92.12, heightPct: 7.88 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs",
      url: "https://typesense.org/docs",
      desktopImg: "/catalog/typesense/pages/docs-desktop.webp",
      mobileImg: "/catalog/typesense/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "精简纯白文档顶部导航栏",
          nameEn: "Docs Top Navigation",
          layoutZh: "单行导航栏",
          layoutEn: "64px Topbar",
          noteZh: "64px 高纯净白底文档栏，内含版本切换、搜索触发器与外链图标。",
          noteEn: "Clean 64px white VitePress header housing version switcher, search trigger, and repo links.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.42 },
            mobile: { topPct: 0, heightPct: 1.93 }
          }
        },
        {
          index: "02",
          nameZh: "双栏技术文档与版本索引",
          nameEn: "Docs Body & Version List",
          layoutZh: "双栏文档体",
          layoutEn: "Docs Shell",
          noteZh: "左侧常驻导航目录，右侧舒展排版快速开始指南、API 入口、历史版本与底部编辑栏。",
          noteEn: "Left persistent sidebar paired with quickstart guides, API index, release versions, and compact mobile footer.",
          bounds: {
            desktop: { topPct: 2.42, heightPct: 97.58 },
            mobile: { topPct: 1.93, heightPct: 98.07 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "hero",
      index: "01",
      nameZh: "荧光酸橙首屏与实时检索",
      nameEn: "Acid-Lime Hero & Search",
      selector: "<div>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/typesense/sections/01-div.webp",
      noteZh: "大面积荧光酸橙 #CFFC75 铺底托起黑色大标题、带 -4px 4px 硬偏移阴影的 Quick Start 胶囊按钮与实时检索演示。",
      noteEn: "Electric #CFFC75 lime hero pairing display black type, a -4px 4px hard-shadow Quick Start pill, and a live search demo."
    },
    {
      id: "devex",
      index: "02",
      nameZh: "酸橙底开发体验与代码卡",
      nameEn: "Developer Experience Card",
      selector: "<section>",
      bbox: "1440 × 840px (y: 8191px)",
      img: "/catalog/typesense/sections/02-section.webp",
      noteZh: "酸橙背景上嵌套纯白圆角容器，清晰展示 Docker 一键启动与开箱即用 API 代码示例。",
      noteEn: "High-energy lime band framing crisp white cards with Docker quickstart and developer API snippets."
    },
    {
      id: "integrations",
      index: "03",
      nameZh: "皇家靛蓝平台集成徽标墙",
      nameEn: "Platform Integrations",
      selector: "<div>",
      bbox: "1440 × 840px (y: 10389px)",
      img: "/catalog/typesense/sections/03-div.webp",
      noteZh: "切换至 #FAFAFA 浅灰阅读带，以皇家靛蓝 #353FD7 标题与多语言框架集成徽标网格收拢。",
      noteEn: "Calm #FAFAFA section anchored by royal indigo #353FD7 headings and multi-framework SDK integration cards."
    },
    {
      id: "footer",
      index: "04",
      nameZh: "纯白四栏站点页脚与版权",
      nameEn: "White Directory Footer",
      selector: "<footer>",
      bbox: "1440 × 709px (y: 16286px)",
      img: "/catalog/typesense/sections/04-footer.webp",
      noteZh: "纯白 #FFFFFF 四栏结构呈现 typesense| 字标、Pages/Libraries/Support 索引、酸橙 Slack 图标与商标声明。",
      noteEn: "Crisp #FFFFFF 4-column directory footer with the typesense| mark, Pages/Libraries/Support links, lime Slack badge, and trademark notice."
    }
  ],
  measuredColors: [
    {
      roleZh: "标志性荧光酸橙叙事底",
      roleEn: "Signature Acid-Lime Band",
      cssVar: "--brand-elevated",
      hex: "#CFFC75",
      share: "40.4%"
    },
    {
      roleZh: "清爽浅灰技术阅读区块",
      roleEn: "Soft Gray Reading Surface",
      cssVar: "--brand-surface",
      hex: "#FAFAFA",
      share: "34.0%"
    },
    {
      roleZh: "柔和灰阶卡片分割衬底",
      roleEn: "Muted Neutral Gray",
      cssVar: "--brand-neutral",
      hex: "#F1F1F1",
      share: "10.6%"
    },
    {
      roleZh: "纯白文档与四栏页脚底",
      roleEn: "Pure White Docs & Footer",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "8.3%"
    },
    {
      roleZh: "高对比亮酸橙胶囊按钮",
      roleEn: "Electric Lime CTA Fill",
      cssVar: "--brand-lime-cta",
      hex: "#C0FF58",
      share: "2.3%"
    },
    {
      roleZh: "皇家靛蓝品牌强调锚点",
      roleEn: "Royal Indigo Brand Accent",
      cssVar: "--brand-accent",
      hex: "#353FD7",
      share: "1.0%"
    },
    {
      roleZh: "纯黑正文与硬偏移阴影",
      roleEn: "Pure Black Ink & Shadow",
      cssVar: "--brand-ink",
      hex: "#000000",
      share: "0.9%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Oddval",
      freeAlternative: "Space Grotesk",
      size: "56px",
      weight: "500",
      lineHeight: "67.2px (1.20)",
      tracking: "-0.025em",
      cssSnippet: "font-family: \"Space Grotesk\", system-ui, sans-serif; font-size: 56px; font-weight: 500; line-height: 1.2; letter-spacing: -0.025em; color: #000000;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Oddval",
      freeAlternative: "Space Grotesk",
      size: "48px",
      weight: "500",
      lineHeight: "57.6px (1.20)",
      tracking: "-0.03em",
      cssSnippet: "font-family: \"Space Grotesk\", system-ui, sans-serif; font-size: 48px; font-weight: 500; line-height: 1.2; letter-spacing: -0.03em; color: #000000;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Oddval",
      freeAlternative: "Space Grotesk",
      size: "18px",
      weight: "500",
      lineHeight: "23.4px (1.30)",
      tracking: "-0.018em",
      cssSnippet: "font-family: \"Space Grotesk\", system-ui, sans-serif; font-size: 18px; font-weight: 500; line-height: 1.3; color: #2D2D45;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "16px",
      weight: "300",
      lineHeight: "28.8px (1.80)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 300; line-height: 1.8; color: #4D4D4D;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "Consolas",
      freeAlternative: "JetBrains Mono",
      size: "16px",
      weight: "300",
      lineHeight: "19.2px (1.20)",
      tracking: "0em",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 16px; line-height: 1.2; color: #FFFFFF;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "酸橙硬阴影胶囊主按钮",
      targetEn: "Acid-Lime Hard-Shadow CTA",
      radius: "9999px",
      border: "1px solid #000000",
      shadow: "-4px 4px 0px 0px #000000",
      extra: "height: 40px · padding: 0 24px",
      cssSnippet: "height: 40px; padding: 0 24px; border-radius: 9999px; background: #C0FF58; color: #000000; border: 1px solid #000000; box-shadow: -4px 4px 0px 0px #000000;"
    },
    {
      targetZh: "白色描边次级胶囊按钮",
      targetEn: "White Outlined Pill CTA",
      radius: "9999px",
      border: "1px solid #000000",
      shadow: "none",
      extra: "background: #FFFFFF",
      cssSnippet: "background: #FFFFFF; color: #000000; border: 1px solid #000000; border-radius: 9999px;"
    },
    {
      targetZh: "实时搜索交互演示卡片",
      targetEn: "Live Search Demo Card",
      radius: "12px",
      border: "1px solid rgba(0, 0, 0, 0.1)",
      shadow: "0 12px 32px rgba(0, 0, 0, 0.08)",
      extra: "background: #FFFFFF",
      cssSnippet: "background: #FFFFFF; border: 1px solid rgba(0, 0, 0, 0.1); border-radius: 12px; box-shadow: 0 12px 32px rgba(0, 0, 0, 0.08);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "酸橙硬阴影主要按钮",
      targetEn: "Acid-Lime Primary CTA",
      restBg: "#C0FF58",
      restBorder: "#000000",
      restColor: "#000000",
      hoverBg: "#AEF044",
      hoverBorder: "#000000",
      hoverColor: "#000000",
      transition: "150ms ease",
      cssSnippet: ".ts-cta { background: #C0FF58; color: #000000; border: 1px solid #000000; border-radius: 9999px; box-shadow: -4px 4px 0 #000000; transition: all 150ms ease; }\n.ts-cta:hover { background: #AEF044; transform: translate(-1px, 1px); box-shadow: -3px 3px 0 #000000; }"
    },
    {
      targetZh: "皇家靛蓝文档链接按钮",
      targetEn: "Royal Indigo Accent Link",
      restBg: "#353FD7",
      restBorder: "#353FD7",
      restColor: "#FFFFFF",
      hoverBg: "#2830B0",
      hoverBorder: "#2830B0",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".ts-indigo { background: #353FD7; color: #FFFFFF; border-radius: 9999px; transition: background-color 150ms ease; }\n.ts-indigo:hover { background: #2830B0; }"
    }
  ]
};
