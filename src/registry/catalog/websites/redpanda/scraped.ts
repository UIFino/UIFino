import type { CatalogScrapedData } from "@/core/design-md";

export const redpandaScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1234px",
  pages: [
    {
      id: "home",
      titleZh: "官网首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.redpanda.com/",
      desktopImg: "/catalog/redpanda/pages/home-desktop.webp",
      mobileImg: "/catalog/redpanda/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "公告与顶栏导航",
          nameEn: "Banner & Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "顶部活动公告条衔接透明导航，左侧朱红狐狸标志，右侧双行动按钮。",
          noteEn: "Top event bar over clean navbar with vermilion logo and dual CTAs.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.4 },
            mobile: { topPct: 0, heightPct: 0.7 }
          }
        },
        {
          index: "02",
          nameZh: "深色峰会首屏",
          nameEn: "Event Hero Band",
          layoutZh: "双栏图文",
          layoutEn: "2-Col Split",
          noteZh: "深棕暗色峰会主视觉，左栏细衬线标题与报名胶囊按钮，右栏圆角视频缩略。",
          noteEn: "Dark summit banner with light serif title, pill CTA, and video preview.",
          bounds: {
            desktop: { topPct: 1.4, heightPct: 11.6 },
            mobile: { topPct: 0.7, heightPct: 8.3 }
          }
        },
        {
          index: "03",
          nameZh: "实时上下文宣言",
          nameEn: "Value Proposition",
          layoutZh: "居中大排版",
          layoutEn: "Centered Type",
          noteZh: "冰灰蓝画布大面积留白承载 86px 细体衬线主句与双胶囊操作按钮。",
          noteEn: "Ice-grey canvas frames the 86px light serif headline and dual pills.",
          bounds: {
            desktop: { topPct: 13, heightPct: 9 },
            mobile: { topPct: 9, heightPct: 14 }
          }
        },
        {
          index: "04",
          nameZh: "智能体数据拓扑",
          nameEn: "Agent Data Hub",
          layoutZh: "放射架构图",
          layoutEn: "Radial Diagram",
          noteZh: "中心朱红标识向外辐射橙紫光晕连接企业数据源与 AI 智能体。",
          noteEn: "Central vermilion hub radiates soft arcs connecting data sources to agents.",
          bounds: {
            desktop: { topPct: 22, heightPct: 15 },
            mobile: { topPct: 23, heightPct: 11 }
          }
        },
        {
          index: "05",
          nameZh: "双核平台对比带",
          nameEn: "Dual Platform",
          layoutZh: "深浅撞色双栏",
          layoutEn: "Contrast 2-Col",
          noteZh: "深海蓝背板引入 Agentic Data Plane 与核心平台两张高对比白卡。",
          noteEn: "Midnight backdrop anchors two crisp white cards comparing core platforms.",
          bounds: {
            desktop: { topPct: 37, heightPct: 21 },
            mobile: { topPct: 34, heightPct: 20 }
          }
        },
        {
          index: "06",
          nameZh: "客户证言与能力网格",
          nameEn: "Quote & Pillars",
          layoutZh: "引述接三列",
          layoutEn: "Quote + 3-Col",
          noteZh: "人像引述搭配红色引号，下方展开治理、安全与可观测性能力矩阵。",
          noteEn: "Portrait testimonial with red quotes leads into governance and security grids.",
          bounds: {
            desktop: { topPct: 58, heightPct: 20 },
            mobile: { topPct: 54, heightPct: 23 }
          }
        },
        {
          index: "07",
          nameZh: "治理白皮书与行动带",
          nameEn: "Guide & Closing",
          layoutZh: "图文接居中",
          layoutEn: "Split + CTA",
          noteZh: "左侧白皮书下载卡接居中转化标题，以朱红胶囊按钮收束全页。",
          noteEn: "Governance guide card leads into centered final conversion callout.",
          bounds: {
            desktop: { topPct: 78, heightPct: 13 },
            mobile: { topPct: 77, heightPct: 10 }
          }
        },
        {
          index: "08",
          nameZh: "多列索引页脚",
          nameEn: "Site Footer",
          layoutZh: "多列矩阵",
          layoutEn: "Multi-Col Grid",
          noteZh: "纯白底色整齐排列产品、方案、资源与法务链接，配红色品牌徽章。",
          noteEn: "White footer organizes product, solution, and legal links with red mark.",
          bounds: {
            desktop: { topPct: 91, heightPct: 9 },
            mobile: { topPct: 87, heightPct: 13 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "header",
      index: "01",
      nameZh: "顶部导航栏",
      nameEn: "Top Navbar",
      selector: "<header>",
      bbox: "1440 × 100px (y: 0px)",
      img: "/catalog/redpanda/sections/01-header.webp",
      noteZh: "包含顶部活动通栏、朱红品牌字标、多级下拉导航及双转化胶囊按钮。",
      noteEn: "Event ticker over vermilion wordmark, dropdown links, and dual pill CTAs."
    },
    {
      id: "hero",
      index: "02",
      nameZh: "暗色主视觉首屏",
      nameEn: "Dark Event Hero",
      selector: "<div>",
      bbox: "1440 × 840px (y: 100px)",
      img: "/catalog/redpanda/sections/02-div.webp",
      noteZh: "暖黑峰会背景与客户标识滚播条自然衔接，建立鲜明的企业级首屏张力。",
      noteEn: "Warm dark summit hero paired seamlessly with enterprise customer logos."
    },
    {
      id: "diagram",
      index: "03",
      nameZh: "智能体架构拓扑",
      nameEn: "Agent Data Hub",
      selector: "<div>",
      bbox: "1440 × 840px (y: 1551px)",
      img: "/catalog/redpanda/sections/03-div.webp",
      noteZh: "以朱红中心节点与放射弧线可视化呈现流数据与 AI 智能体之间的连接。",
      noteEn: "Central vermilion hub with glowing arcs mapping agent-to-data flows."
    },
    {
      id: "footer",
      index: "04",
      nameZh: "站点矩阵页脚",
      nameEn: "Site Footer",
      selector: "<footer>",
      bbox: "1440 × 635px (y: 6437px)",
      img: "/catalog/redpanda/sections/04-footer.webp",
      noteZh: "纯白多列结构清晰划分产品、开发者与合规入口，底部收束简洁版权行。",
      noteEn: "Crisp white multi-column footer sorting product, developer, and legal links."
    }
  ],
  measuredColors: [
    { roleZh: "主背景底色", roleEn: "Canvas", cssVar: "--bg-canvas", hex: "#F2F5F9", share: "49.8%" },
    { roleZh: "卡片纯白表层", roleEn: "Surface", cssVar: "--bg-surface", hex: "#FFFFFF", share: "27.1%" },
    { roleZh: "深海撞色背板", roleEn: "Contrast Band", cssVar: "--bg-navy", hex: "#121827", share: "22.2%" },
    { roleZh: "品牌朱红强调", roleEn: "Brand Accent", cssVar: "--accent-red", hex: "#E2401B", share: "0.5%" },
    { roleZh: "主文字墨色", roleEn: "Primary Ink", cssVar: "--text-ink", hex: "#000000", share: "—" },
    { roleZh: "结构细分割线", roleEn: "Hairline Border", cssVar: "--border-line", hex: "#D6DDE7", share: "—" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Items",
      freeAlternative: "Fraunces",
      size: "86.36px",
      weight: "300",
      lineHeight: "84.63px",
      tracking: "-2.59px",
      cssSnippet: "font: 300 86px/0.98 'Fraunces', serif; letter-spacing: -0.03em;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Items",
      freeAlternative: "Fraunces",
      size: "53.97px",
      weight: "300",
      lineHeight: "53.97px",
      tracking: "normal",
      cssSnippet: "font: 300 54px/1 'Fraunces', serif;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Space Grotesk",
      freeAlternative: "Space Grotesk",
      size: "19.28px",
      weight: "400",
      lineHeight: "19.28px",
      tracking: "normal",
      cssSnippet: "font: 400 19px/1 'Space Grotesk', sans-serif;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Space Grotesk",
      freeAlternative: "Space Grotesk",
      size: "14.65px",
      weight: "400",
      lineHeight: "22px",
      tracking: "normal",
      cssSnippet: "font: 400 15px/1.5 'Space Grotesk', sans-serif;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "Space Mono",
      freeAlternative: "Space Mono",
      size: "23.13px",
      weight: "400",
      lineHeight: "28.91px",
      tracking: "normal",
      cssSnippet: "font: 400 23px/1.25 'Space Mono', monospace;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "顶部导航栏",
      targetEn: "Header Bar",
      radius: "0px",
      border: "0px none",
      shadow: "none",
      extra: "height: 100px",
      cssSnippet: "height: 100px; background: transparent;"
    },
    {
      targetZh: "朱红主按钮",
      targetEn: "Primary Pill CTA",
      radius: "1440px",
      border: "1px solid #E2401B",
      shadow: "none",
      extra: "height: 43px, pad: 0 17px",
      cssSnippet: "height: 43px; padding: 0 17px; border-radius: 9999px; background: #E2401B; color: #FFFFFF;"
    },
    {
      targetZh: "平台对比白卡",
      targetEn: "Platform Card",
      radius: "8px",
      border: "1px solid #D6DDE7",
      shadow: "none",
      cssSnippet: "background: #FFFFFF; border: 1px solid #D6DDE7; border-radius: 8px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "朱红主按钮",
      targetEn: "Primary Pill CTA",
      restBg: "#E2401B",
      restBorder: "1px solid #E2401B",
      restColor: "#FFFFFF",
      hoverBg: "#C83513",
      hoverBorder: "1px solid #C83513",
      hoverColor: "#FFFFFF",
      transition: "background-color 0.5s",
      cssSnippet: "transition: background-color 0.5s ease; &:hover { background: #C83513; }"
    },
    {
      targetZh: "导航下拉项",
      targetEn: "Nav Dropdown Link",
      restBg: "transparent",
      restBorder: "none",
      restColor: "#121827",
      hoverBg: "rgba(18,24,39,0.05)",
      hoverBorder: "none",
      hoverColor: "#E2401B",
      transition: "color 0.2s ease",
      cssSnippet: "transition: color 0.2s ease; &:hover { color: #E2401B; }"
    }
  ]
};
