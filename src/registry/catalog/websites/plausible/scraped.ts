import type { CatalogScrapedData } from "@/core/design-md";

export const plausibleScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1120px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://plausible.io/",
      desktopImg: "/catalog/plausible/pages/home-desktop.webp",
      mobileImg: "/catalog/plausible/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "浅灰清爽单行导航栏",
          nameEn: "Clean Light Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "约 72px 极简顶栏，左侧渐变柱状 Plausible 标志，居中文字链接，右侧登录与靛紫试用按钮。",
          noteEn: "72px Tailwind-clean navbar anchoring the Plausible mark left and indigo CTA right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.1 },
            mobile: { topPct: 0, heightPct: 0.65 }
          }
        },
        {
          index: "02",
          nameZh: "居中大字首屏与波形图",
          nameEn: "Hero Headline & Live Graph",
          layoutZh: "居中叠层图",
          layoutEn: "Hero + Chart UI",
          noteZh: "48px 粗体标题与亮靛紫（#5850EC）高亮词下方嵌入极简单页流量折线统计仪表盘。",
          noteEn: "Bold 48px headline accented in #5850EC indigo directly above a calm single-page analytics chart.",
          bounds: {
            desktop: { topPct: 1.1, heightPct: 24.9 },
            mobile: { topPct: 0.65, heightPct: 23.35 }
          }
        },
        {
          index: "03",
          nameZh: "优势拆解、规模与口碑",
          nameEn: "Benefits, Metrics & Proof",
          layoutZh: "双栏加指标",
          layoutEn: "Stats + Stories",
          noteZh: "依次展开与 GA 对比特性、23k/332B/99.99% 关键数据及真实独立开发者证言。",
          noteEn: "Clean white sections comparing lightweight setup, 23k/332B/99.99% scale metrics, and community quotes.",
          bounds: {
            desktop: { topPct: 26.0, heightPct: 45.0 },
            mobile: { topPct: 24.0, heightPct: 46.0 }
          }
        },
        {
          index: "04",
          nameZh: "流量定价卡与深青页脚",
          nameEn: "Pricing Band & Dark Footer",
          layoutZh: "暗底五列格",
          layoutEn: "Plans + Footer",
          noteZh: "深石板（#252F3F）流量档位卡衔接试用行动条与清爽多列深色目录页脚。",
          noteEn: "Deep slate (#252F3F) pricing card leading into the trial strip and multi-column dark footer.",
          bounds: {
            desktop: { topPct: 71.0, heightPct: 29.0 },
            mobile: { topPct: 70.0, heightPct: 30.0 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs",
      url: "https://plausible.io/docs",
      desktopImg: "/catalog/plausible/pages/docs-desktop.webp",
      mobileImg: "/catalog/plausible/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "浅灰清爽单行导航栏",
          nameEn: "Clean Light Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "保持 72px 统一顶栏结构，清晰链接至文档主页与控制台。",
          noteEn: "Consistent 72px top navbar connecting documentation back to the main site.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.95 },
            mobile: { topPct: 0, heightPct: 0.9 }
          }
        },
        {
          index: "02",
          nameZh: "双栏开源文档索引阅读",
          nameEn: "2-Col Docs Directory",
          layoutZh: "左目录右文",
          layoutEn: "Docs Shell",
          noteZh: "极简左侧章节目录配宽裕右侧分类索引卡片，检索效率极高。",
          noteEn: "Clean left sidebar tree paired with airy categorized documentation index cards.",
          bounds: {
            desktop: { topPct: 1.95, heightPct: 75.05 },
            mobile: { topPct: 0.9, heightPct: 77.1 }
          }
        },
        {
          index: "03",
          nameZh: "深石板多列目录页脚",
          nameEn: "Deep Slate Footer Grid",
          layoutZh: "暗底五列格",
          layoutEn: "5-Col Dark Foot",
          noteZh: "延续深石板蓝灰底色收束文档导览与开源链接。",
          noteEn: "Unified #252F3F dark footer organizing product, docs, and community links.",
          bounds: {
            desktop: { topPct: 77.0, heightPct: 23.0 },
            mobile: { topPct: 78.0, heightPct: 22.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "plausible-sec-01",
      index: "01",
      nameZh: "极简浅底首屏核心标题",
      nameEn: "Privacy Analytics Hero",
      selector: "<div>",
      bbox: "1440 × 562px (y: 0px)",
      img: "/catalog/plausible/sections/01-div.webp",
      noteZh: "高对比深石板大标题与靛紫（#5850EC）高亮按钮清晰传递轻量化定位。",
      noteEn: "Crisp bold hero framing privacy-first positioning with the signature #5850EC CTA."
    },
    {
      id: "plausible-sec-02",
      index: "02",
      nameZh: "单页统计折线仪表盘图",
      nameEn: "Live Traffic Graph Preview",
      selector: "<div>",
      bbox: "1440 × 419px (y: 562px)",
      img: "/catalog/plausible/sections/02-div.webp",
      noteZh: "柔雾阴影托起极简单页流量波形图，一眼看懂核心指标。",
      noteEn: "Lightly shadowed single-page dashboard preview visualizing real-time analytics."
    },
    {
      id: "plausible-sec-03",
      index: "03",
      nameZh: "核心优势说明与品牌背书",
      nameEn: "Why Plausible Overview",
      selector: "<div>",
      bbox: "1440 × 840px (y: 981px)",
      img: "/catalog/plausible/sections/03-div.webp",
      noteZh: "简洁排版搭配清晰功能要点与社区信赖标识。",
      noteEn: "Scannable editorial overview highlighting lightweight, cookie-free tracking."
    },
    {
      id: "plausible-sec-04",
      index: "04",
      nameZh: "开源规模数据与评价墙",
      nameEn: "Scale KPIs & Quotes Wall",
      selector: "<div>",
      bbox: "1440 × 840px (y: 2273px)",
      img: "/catalog/plausible/sections/04-div.webp",
      noteZh: "高亮靛紫展示 23k、332B 与 99.99% 运营数据，辅以真实用户推文卡。",
      noteEn: "Indigo-accented 23k/332B/99.99% scale stats anchored above real user quotes."
    },
    {
      id: "plausible-sec-05",
      index: "05",
      nameZh: "告别繁杂统计优势对比",
      nameEn: "Ditch Complex Analytics",
      selector: "<div>",
      bbox: "1440 × 840px (y: 3193px)",
      img: "/catalog/plausible/sections/05-div.webp",
      noteZh: "图文并列突出极速脚本体积、免 Cookie 弹窗与 GDPR 合规体验。",
      noteEn: "Side-by-side breakdown contrasting tiny script footprint and zero cookie banners."
    },
    {
      id: "plausible-sec-06",
      index: "06",
      nameZh: "深石板按量成长定价带",
      nameEn: "Traffic-Based Pricing Band",
      selector: "<div>",
      bbox: "1440 × 838px (y: 4693px)",
      img: "/catalog/plausible/sections/06-div.webp",
      noteZh: "高对比深石板（#252F3F）卡片直观展示按流量阶梯计费滑块与权益清单。",
      noteEn: "Bold #252F3F pricing showcase featuring interactive traffic tiers and clear perks."
    }
  ],
  measuredColors: [
    { roleZh: "纯净白主内容底", roleEn: "Pure White Surface", cssVar: "--brand-canvas", hex: "#FFFFFF", share: "59.1%" },
    { roleZh: "浅灰冷调辅助底", roleEn: "Cool Light Gray Wash", cssVar: "--brand-mist", hex: "#F4F5F7", share: "15.3%" },
    { roleZh: "微白极净画布底", roleEn: "Crisp Off-White Canvas", cssVar: "--brand-surface", hex: "#F9FAFB", share: "12.6%" },
    { roleZh: "深石板蓝灰暗底", roleEn: "Deep Slate Dark Base", cssVar: "--brand-dark", hex: "#252F3F", share: "11.0%" },
    { roleZh: "暗夜午夜蓝标题", roleEn: "Midnight Ink Base", cssVar: "--brand-ink", hex: "#161E2E", share: "1.4%" },
    { roleZh: "亮靛紫品牌强调", roleEn: "Indigo Primary Accent", cssVar: "--brand-accent", hex: "#5850EC", share: "0.6%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "system-ui",
      freeAlternative: "Inter",
      size: "48px",
      weight: "800",
      lineHeight: "48px (1.00)",
      tracking: "-1.2px (-0.025em)",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 48px; font-weight: 800; line-height: 1; letter-spacing: -0.025em; color: #161E2E;"
    },
    {
      level: "H2 Section",
      detectedFamily: "system-ui",
      freeAlternative: "Inter",
      size: "30px",
      weight: "800",
      lineHeight: "36px (1.20)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 30px; font-weight: 800; line-height: 1.2; color: #161E2E;"
    },
    {
      level: "Body Copy",
      detectedFamily: "system-ui",
      freeAlternative: "Inter",
      size: "16px",
      weight: "500",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 500; line-height: 1.5; color: #161E2E;"
    },
    {
      level: "Meta Caption",
      detectedFamily: "system-ui",
      freeAlternative: "Inter",
      size: "14px",
      weight: "500",
      lineHeight: "20px (1.43)",
      tracking: "0.35px",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 14px; font-weight: 500; letter-spacing: 0.025em; color: #6B7280;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "亮靛紫微圆主按钮",
      targetEn: "Indigo Primary Button",
      radius: "6px",
      border: "none",
      shadow: "none",
      extra: "height: 58px · padding: 0 40px · bg: #5850EC",
      cssSnippet: "height: 58px; padding: 0 40px; border-radius: 6px; background: #5850EC; color: #FFFFFF; font-size: 16px; font-weight: 600;"
    },
    {
      targetZh: "细灰框文档与评价卡",
      targetEn: "Hairline Review Card",
      radius: "8px",
      border: "1px solid #E5E7EB",
      shadow: "none",
      extra: "bg: #FFFFFF / #F4F5F7",
      cssSnippet: "background: #FFFFFF; border: 1px solid #E5E7EB; border-radius: 8px;"
    },
    {
      targetZh: "深石板蓝灰定价卡",
      targetEn: "Dark Slate Pricing Box",
      radius: "12px",
      border: "none",
      shadow: "none",
      extra: "bg: #252F3F · color: #FFFFFF",
      cssSnippet: "background: #252F3F; border-radius: 12px; color: #FFFFFF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "亮靛紫免费试用按钮",
      targetEn: "Indigo Trial CTA",
      restBg: "#5850EC",
      restBorder: "#5850EC",
      restColor: "#FFFFFF",
      hoverBg: "#4B44D6",
      hoverBorder: "#4B44D6",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".pl-btn { background: #5850EC; color: #FFFFFF; border-radius: 6px; transition: background-color 150ms ease; }\n.pl-btn:hover { background: #4B44D6; }"
    },
    {
      targetZh: "浅灰描边推文卡片",
      targetEn: "Light Outline Card",
      restBg: "#FFFFFF",
      restBorder: "#E5E7EB",
      restColor: "#252F3F",
      hoverBg: "#F9FAFB",
      hoverBorder: "#5850EC",
      hoverColor: "#161E2E",
      transition: "150ms ease",
      cssSnippet: ".pl-card { background: #FFFFFF; border: 1px solid #E5E7EB; border-radius: 8px; transition: all 150ms ease; }\n.pl-card:hover { background: #F9FAFB; border-color: #5850EC; }"
    }
  ]
};
