import type { CatalogScrapedData } from "@/core/design-md";

export const sliteScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://slite.com/",
      desktopImg: "/catalog/slite/pages/home-desktop.jpg",
      mobileImg: "/catalog/slite/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "暖米白顶部导航栏",
          nameEn: "Warm Cream Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度约 92px，与 #FDF9F4 画布浑然一体，左置 Slite 字标、中排菜单、右置炭黑胶囊按钮。",
          noteEn: "92px seamless header on #FDF9F4 uniting the Slite wordmark, links, and charcoal pill CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.77 },
            mobile: { topPct: 0, heightPct: 0.53 }
          }
        },
        {
          index: "02",
          nameZh: "温暖编辑感首屏与按钮",
          nameEn: "Editorial Hero & CTAs",
          layoutZh: "居中叠排",
          layoutEn: "Centered Hero",
          noteZh: "56px Garnett 温润大标题搭配橙色与炭黑胶囊按钮，呈现友好可靠的团队知识库气质。",
          noteEn: "56px Garnett display headline paired with warm terracotta and charcoal pill CTAs.",
          bounds: {
            desktop: { topPct: 0.77, heightPct: 4.41 },
            mobile: { topPct: 0.53, heightPct: 4.11 }
          }
        },
        {
          index: "03",
          nameZh: "AI 校验、知识图谱与集成",
          nameEn: "AI Knowledge & Integrations",
          layoutZh: "长页叙事",
          layoutEn: "Feature Story",
          noteZh: "依次展开产品工作台演示、自动过期校验、工具集成网格、客户案例与安全背书。",
          noteEn: "Interactive editor previews, freshness verification, integration tiles, quotes, and security proof.",
          bounds: {
            desktop: { topPct: 5.18, heightPct: 89.8 },
            mobile: { topPct: 4.64, heightPct: 87.37 }
          }
        },
        {
          index: "04",
          nameZh: "多列站点地图页脚",
          nameEn: "Multi-Column Footer",
          layoutZh: "多列页脚",
          layoutEn: "4-Col Footer",
          noteZh: "暖灰分隔线收尾，规整陈列产品、方案、资源与合规链接。",
          noteEn: "Warm hairline footer structuring Product, Solutions, Resources, and Company columns.",
          bounds: {
            desktop: { topPct: 94.98, heightPct: 5.02 },
            mobile: { topPct: 92.01, heightPct: 7.99 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://slite.com/pricing",
      desktopImg: "/catalog/slite/pages/pricing-desktop.webp",
      mobileImg: "/catalog/slite/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "暖米白顶部导航栏",
          nameEn: "Warm Cream Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "与首页统一的 92px 顶部导航条。",
          noteEn: "Consistent 92px global navigation bar across routes.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.16 },
            mobile: { topPct: 0, heightPct: 0.8 }
          }
        },
        {
          index: "02",
          nameZh: "套餐卡片与全功能对比表",
          nameEn: "Plans, Matrix & FAQ",
          layoutZh: "对比加问答",
          layoutEn: "Plans + Matrix",
          noteZh: "呈现 Standard、Premium 与 Enterprise 档位、完整细线对照表、客户背书与常见问答。",
          noteEn: "Clear tier cards, exhaustive hairline feature matrix, customer badges, FAQs, and footer.",
          bounds: {
            desktop: { topPct: 1.16, heightPct: 98.84 },
            mobile: { topPct: 0.8, heightPct: 99.2 }
          }
        }
      ]
    },
    {
      id: "features",
      titleZh: "核心特性",
      titleEn: "Features",
      path: "/features",
      url: "https://slite.com/features",
      desktopImg: "/catalog/slite/pages/features-desktop.webp",
      mobileImg: "/catalog/slite/pages/features-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "暖米白顶部导航栏",
          nameEn: "Warm Cream Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "全站统一的 92px 导航栏。",
          noteEn: "Consistent 92px global top navigation bar.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.27 },
            mobile: { topPct: 0, heightPct: 0.64 }
          }
        },
        {
          index: "02",
          nameZh: "知识管理与 AI 特性目录",
          nameEn: "Feature Directory & Footer",
          layoutZh: "分组网格",
          layoutEn: "Feature Grid",
          noteZh: "按知识维护、协同编辑、检索问答、分析洞察与权限安全五大类清晰陈列。",
          noteEn: "Organized grid covering maintenance, collaboration, AI search, analytics, and security.",
          bounds: {
            desktop: { topPct: 1.27, heightPct: 98.73 },
            mobile: { topPct: 0.64, heightPct: 99.36 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "slite-sec-01",
      index: "01",
      nameZh: "暖米白顶部导航栏",
      nameEn: "Warm Cream Navbar",
      selector: "<header>",
      bbox: "1440 × 92px (y: 0px)",
      img: "/catalog/slite/sections/01-header.webp",
      noteZh: "柔和 #FDF9F4 底色与极简炭黑胶囊按钮构建亲切不失专业的入口。",
      noteEn: "Warm #FDF9F4 header bar paired with calm typography and a compact charcoal pill CTA."
    },
    {
      id: "slite-sec-02",
      index: "02",
      nameZh: "首屏标题与行动胶囊",
      nameEn: "Hero Headline & CTAs",
      selector: "<div>",
      bbox: "1440 × 525px (y: 92px)",
      img: "/catalog/slite/sections/02-div.webp",
      noteZh: "56px 友好无衬线大字搭配陶土橙强调按钮，明确传达可靠团队知识库定位。",
      noteEn: "56px approachable headline with terracotta pill CTA clarifying team AI knowledge accuracy."
    },
    {
      id: "slite-sec-03",
      index: "03",
      nameZh: "工作台实景预览区",
      nameEn: "Live Workspace Showcase",
      selector: "<div>",
      bbox: "1440 × 840px (y: 617px)",
      img: "/catalog/slite/sections/03-div.webp",
      noteZh: "细边浅色文档界面窗口直接演示知识库目录、验证状态与智能问答。",
      noteEn: "Hairline-framed light editor window demonstrating document structure, trust badges, and AI answers."
    },
    {
      id: "slite-sec-04",
      index: "04",
      nameZh: "知识保鲜与自动验证",
      nameEn: "Knowledge Verification Band",
      selector: "<section>",
      bbox: "1440 × 900px (y: 2600px)",
      img: "/catalog/slite/sections/04-knowledge.webp",
      noteZh: "浅杏色衬底突出过期提醒与自动校对工作流，降低信息陈旧焦虑。",
      noteEn: "Warm apricot wash framing stale-doc alerts and automated accuracy workflows."
    },
    {
      id: "slite-sec-05",
      index: "05",
      nameZh: "工具生态集成与评价",
      nameEn: "Integrations & Testimonials",
      selector: "<section>",
      bbox: "1440 × 900px (y: 5400px)",
      img: "/catalog/slite/sections/05-integrations.webp",
      noteZh: "简洁网格汇总 Slack、Linear、Notion 等联动生态与真实团队证言。",
      noteEn: "Clean grid uniting Slack, Linear, and Notion integrations alongside team endorsements."
    },
    {
      id: "slite-sec-06",
      index: "06",
      nameZh: "多列站点地图页脚",
      nameEn: "Multi-Column Footer",
      selector: "<footer>",
      bbox: "1440 × 597px (y: 11305px)",
      img: "/catalog/slite/sections/06-footer.webp",
      noteZh: "延续温暖纸感配色收束全页，层次分明且留白充裕。",
      noteEn: "Balanced multi-column footer preserving Slite's warm, calm paper palette."
    }
  ],
  measuredColors: [
    {
      roleZh: "全局暖米纸画布底",
      roleEn: "Warm Cream Canvas",
      cssVar: "--brand-canvas",
      hex: "#FDF9F4",
      share: "75.5%"
    },
    {
      roleZh: "极净白卡片表面",
      roleEn: "Clean White Surface",
      cssVar: "--brand-surface",
      hex: "#FDFDFD",
      share: "17.7%"
    },
    {
      roleZh: "陶土橙品牌强调色",
      roleEn: "Terracotta Orange",
      cssVar: "--brand-accent",
      hex: "#F67748",
      share: "1.9%"
    },
    {
      roleZh: "暖杏色高亮衬底",
      roleEn: "Soft Apricot Wash",
      cssVar: "--brand-elevated",
      hex: "#F9EFE4",
      share: "0.8%"
    },
    {
      roleZh: "深暖炭灰主文字",
      roleEn: "Warm Charcoal Ink",
      cssVar: "--brand-ink",
      hex: "#3F434A",
      share: "270 hits"
    },
    {
      roleZh: "石板灰辅助说明字",
      roleEn: "Slate Secondary Copy",
      cssVar: "--brand-muted",
      hex: "#5E646E",
      share: "20 hits"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Garnett",
      freeAlternative: "Plus Jakarta Sans",
      size: "56px",
      weight: "500",
      lineHeight: "67.2px (1.20)",
      tracking: "-0.02em",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 56px; font-weight: 500; line-height: 1.2; letter-spacing: -0.02em; color: #3F434A;"
    },
    {
      level: "H2 Section",
      detectedFamily: "UniversalSans",
      freeAlternative: "Inter",
      size: "21.75px",
      weight: "700",
      lineHeight: "28.28px (1.30)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 22px; font-weight: 700; line-height: 1.3; color: #3F434A;"
    },
    {
      level: "Body Copy",
      detectedFamily: "UniversalSans",
      freeAlternative: "Inter",
      size: "19.2px",
      weight: "400",
      lineHeight: "26.88px (1.40)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 19.2px; font-weight: 400; line-height: 1.4; color: #3F434A;"
    },
    {
      level: "UI Meta & Tag",
      detectedFamily: "ui-monospace",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "400",
      lineHeight: "20px (1.54)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 13px; line-height: 1.54;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "顶部无缝导航栏",
      targetEn: "Seamless Top Navbar",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 64px–92px · bg: #FDF9F4",
      cssSnippet:
        "height: 64px; background: #FDF9F4; display: flex; align-items: center;"
    },
    {
      targetZh: "炭黑主操作胶囊按钮",
      targetEn: "Charcoal Primary Pill",
      radius: "9999px",
      border: "none",
      shadow: "none",
      extra: "height: 38px · padding: 0 16px",
      cssSnippet:
        "height: 38px; padding: 0 16px; border-radius: 9999px; background: #2D2F34; color: #FDFDFD; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "知识库演示卡片",
      targetEn: "Knowledge Preview Card",
      radius: "12px",
      border: "1px solid #ECEDEF",
      shadow: "0 6px 20px rgba(45, 47, 52, 0.05)",
      extra: "background: #FFFFFF",
      cssSnippet:
        "background: #FFFFFF; border: 1px solid #ECEDEF; border-radius: 12px; box-shadow: 0 6px 20px rgba(45, 47, 52, 0.05);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "陶土橙实心胶囊按钮",
      targetEn: "Terracotta Pill Button",
      restBg: "#C44E20",
      restBorder: "#C44E20",
      restColor: "#FFFFFF",
      hoverBg: "#A63F18",
      hoverBorder: "#A63F18",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet:
        ".slite-btn { background: #C44E20; color: #FFFFFF; border-radius: 9999px; transition: background-color 150ms ease; }\n.slite-btn:hover { background: #A63F18; }"
    },
    {
      targetZh: "炭黑导航行动按钮",
      targetEn: "Charcoal Nav Pill",
      restBg: "#2D2F34",
      restBorder: "#2D2F34",
      restColor: "#FDFDFD",
      hoverBg: "#1A1B1E",
      hoverBorder: "#1A1B1E",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet:
        ".slite-nav-btn { background: #2D2F34; color: #FDFDFD; border-radius: 9999px; transition: background-color 150ms ease; }\n.slite-nav-btn:hover { background: #1A1B1E; }"
    }
  ]
};
