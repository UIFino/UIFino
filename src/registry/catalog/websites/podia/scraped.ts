import type { CatalogScrapedData } from "@/core/design-md";

export const podiaScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1312px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.podia.com/",
      desktopImg: "/catalog/podia/pages/home-desktop.jpg",
      mobileImg: "/catalog/podia/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "明黄黑字单行顶栏",
          nameEn: "Yellow & Ink Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 58px（移动 60px），轻巧高对比顶栏左置手写体 Podia 标志，右置纯黑试用按钮。",
          noteEn: "58px desktop (60px mobile) high-contrast navbar framing the script Podia mark left and solid #1B1A18 trial CTA right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.63 },
            mobile: { topPct: 0, heightPct: 0.69 }
          }
        },
        {
          index: "02",
          nameZh: "超大无衬线宣言首屏",
          nameEn: "Oversized Editorial Hero",
          layoutZh: "标题加人像",
          layoutEn: "Hero + Portrait",
          noteZh: "96px 紧凑字距 GT Standard 大标题搭配创作者纪实摄影与硬朗核心收益数据带。",
          noteEn: "Tightly tracked 96px GT Standard display headline paired with candid creator photography and bold revenue proof metrics.",
          bounds: {
            desktop: { topPct: 0.63, heightPct: 18.89 },
            mobile: { topPct: 0.69, heightPct: 13.82 }
          }
        },
        {
          index: "03",
          nameZh: "糖果色块创作者模块墙",
          nameEn: "Pastel Product Showcase",
          layoutZh: "交替彩块流",
          layoutEn: "Pastel Blocks",
          noteZh: "温暖米白底色上铺陈雾蓝、薄荷、柠檬黄与青绿四色面板，分别呈现课程、邮件、社群与咨询工作流。",
          noteEn: "Warm #FDFDFC canvas alternating powder-blue, aqua, butter-yellow, and mint showcase blocks for Courses, Email, Events, and Community.",
          bounds: {
            desktop: { topPct: 19.52, heightPct: 50.6 },
            mobile: { topPct: 14.51, heightPct: 58.24 }
          }
        },
        {
          index: "04",
          nameZh: "创作者故事与深墨页脚",
          nameEn: "Creator Stories & Dark Footer",
          layoutZh: "故事加页脚",
          layoutEn: "Stories + Footer",
          noteZh: "蓝色与暖灰创作者引言卡过渡至大字号尾屏号召与沉稳 #1B1A18 多栏导航页脚。",
          noteEn: "Candid creator testimonials flowing into a bold closing prompt and grounded #1B1A18 multi-column footer.",
          bounds: {
            desktop: { topPct: 70.12, heightPct: 29.88 },
            mobile: { topPct: 72.75, heightPct: 27.25 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.podia.com/pricing",
      desktopImg: "/catalog/podia/pages/pricing-desktop.webp",
      mobileImg: "/catalog/podia/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "极简顶栏导航",
          nameEn: "Compact Top Navbar",
          layoutZh: "单行导航栏",
          layoutEn: "Top Navbar",
          noteZh: "复用首页 58px 顶栏（移动 60px），保持全站一致性。",
          noteEn: "Shared 58px desktop (60px mobile) navigation bar connecting pricing cleanly with the homepage.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.55 },
            mobile: { topPct: 0, heightPct: 1.34 }
          }
        },
        {
          index: "02",
          nameZh: "三档黑框订阅卡片",
          nameEn: "Mover & Shaker Plan Cards",
          layoutZh: "三列卡片排",
          layoutEn: "3-Col Plans",
          noteZh: "清晰呈现 Mover、Shaker 与 Earthquaker 三档方案与 14 天免费试用切换。",
          noteEn: "Crisp pricing tiers contrasting Mover, Shaker, and Earthquaker with clean billing toggles.",
          bounds: {
            desktop: { topPct: 1.55, heightPct: 39.42 },
            mobile: { topPct: 1.34, heightPct: 33.42 }
          }
        },
        {
          index: "03",
          nameZh: "全员标配与 FAQ 页脚",
          nameEn: "Included Checklist & Footer",
          layoutZh: "清单加页脚",
          layoutEn: "FAQ + Footer",
          noteZh: "以简洁对勾列表展示零交易抽成基础权益，紧接常见问题折叠与深墨页脚。",
          noteEn: "Clean checklist of included creator essentials above a hairline FAQ accordion and #1B1A18 footer.",
          bounds: {
            desktop: { topPct: 40.97, heightPct: 59.03 },
            mobile: { topPct: 34.76, heightPct: 65.24 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "pd-sec-01",
      index: "01",
      nameZh: "明黄底撞纯黑顶栏",
      nameEn: "Butter-Yellow Top Navbar",
      selector: "<header>",
      bbox: "1440 × 58px (y: 0px)",
      img: "/catalog/podia/sections/01-header.webp",
      noteZh: "58px 明快暖黄导航条配利落手写标志与 #1B1A18 实体试用按钮。",
      noteEn: "58px bright butter-yellow navbar paired with the script wordmark and stark #1B1A18 trial button."
    },
    {
      id: "pd-sec-02",
      index: "02",
      nameZh: "96px 紧凑大标首屏",
      nameEn: "96px Editorial Display Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 58px)",
      img: "/catalog/podia/sections/02-section.webp",
      noteZh: "紧凑字距（-0.03em）超大号人文无衬线直击创作者课程一体化痛点。",
      noteEn: "Tightly tracked (-0.03em) display headline immediately frames the all-in-one course platform."
    },
    {
      id: "pd-sec-03",
      index: "03",
      nameZh: "核心创作者规模数字带",
      nameEn: "Creator Scale KPI Strip",
      selector: "<div>",
      bbox: "1440 × 257px (y: 1535px)",
      img: "/catalog/podia/sections/03-div.webp",
      noteZh: "高对比三大核心数字（15,000+ / 40M+ / $900M+）奠定平台交易规模背书。",
      noteEn: "Three bold KPI numerals anchor immediate commercial credibility on warm off-white space."
    },
    {
      id: "pd-sec-04",
      index: "04",
      nameZh: "创作者工作台场景分栏",
      nameEn: "Studio Workflow Feature Band",
      selector: "<div>",
      bbox: "1440 × 840px (y: 1792px)",
      img: "/catalog/podia/sections/04-div.webp",
      noteZh: "轻松的生活化创作者肖像与干净说明文字形成杂志般自然节奏。",
      noteEn: "Candid creator portrait balanced against calm structured copy introduces the unified workspace."
    },
    {
      id: "pd-sec-05",
      index: "05",
      nameZh: "大字号过渡章节导标",
      nameEn: "Section Chapter Headline",
      selector: "<div>",
      bbox: "1440 × 208px (y: 2663px)",
      img: "/catalog/podia/sections/05-div.webp",
      noteZh: "干净 72px 章节标题自然引出下方彩色产品功能展示墙。",
      noteEn: "Oversized 72px chapter title creates a crisp pause ahead of the pastel product deck."
    },
    {
      id: "pd-sec-06",
      index: "06",
      nameZh: "青绿底在线课程模块卡",
      nameEn: "Online Courses Pastel Card",
      selector: "<div>",
      bbox: "1440 × 840px (y: 2871px)",
      img: "/catalog/podia/sections/06-div.webp",
      noteZh: "鲜明柔和糖果色块承载真实课程界面截图，视觉活泼却不失结构秩序。",
      noteEn: "Soft pastel mint/aqua framing stages real course-builder previews with playful clarity."
    }
  ],
  measuredColors: [
    {
      roleZh: "暖白纸感主画布",
      roleEn: "Warm Alabaster Canvas",
      cssVar: "--pd-canvas",
      hex: "#FDFDFC",
      share: "56.4%"
    },
    {
      roleZh: "浅燕麦次级表面",
      roleEn: "Oat Surface Tint",
      cssVar: "--pd-surface",
      hex: "#F4F3F1",
      share: "20.1%"
    },
    {
      roleZh: "深炭黑主按钮墨",
      roleEn: "Deep Ink Primary",
      cssVar: "--pd-ink",
      hex: "#1B1A18",
      share: "4.0%"
    },
    {
      roleZh: "晴空雾蓝功能块",
      roleEn: "Sky Blue Pastel Block",
      cssVar: "--pd-blue",
      hex: "#97B6F9",
      share: "2.3%"
    },
    {
      roleZh: "湖水薄荷青色块",
      roleEn: "Aqua Mint Block",
      cssVar: "--pd-aqua",
      hex: "#57E6DD",
      share: "2.3%"
    },
    {
      roleZh: "明黄琥珀高光色",
      roleEn: "Butter Yellow Accent",
      cssVar: "--pd-yellow",
      hex: "#F5CA56",
      share: "2.3%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "GT Standard",
      freeAlternative: "Plus Jakarta Sans",
      size: "96px",
      weight: "400",
      lineHeight: "91.2px (0.95)",
      tracking: "-0.03em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 96px; font-weight: 500; line-height: 0.95; letter-spacing: -0.03em; color: #1B1A18;"
    },
    {
      level: "H2 Section",
      detectedFamily: "GT Standard",
      freeAlternative: "Plus Jakarta Sans",
      size: "72px",
      weight: "400",
      lineHeight: "68.4px (0.95)",
      tracking: "-0.025em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 72px; font-weight: 500; line-height: 0.95; letter-spacing: -0.025em; color: #1B1A18;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "GT Standard",
      freeAlternative: "Plus Jakarta Sans",
      size: "52px",
      weight: "400",
      lineHeight: "52px (1.00)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 52px; font-weight: 500; line-height: 1.0; letter-spacing: -0.02em; color: #1B1A18;"
    },
    {
      level: "Body Copy",
      detectedFamily: "GT Standard",
      freeAlternative: "Inter",
      size: "18px",
      weight: "400",
      lineHeight: "24.2px (1.35)",
      tracking: "0.01em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 18px; font-weight: 400; line-height: 1.35; color: #1B1A18;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "深炭黑实体试用主按钮",
      targetEn: "Solid Ink Trial Button",
      radius: "8px",
      border: "1px solid #1B1A18",
      shadow: "none",
      extra: "height: 42px · bg: #1B1A18 · ink: #FDFDFC",
      cssSnippet: "background: #1B1A18; color: #FDFDFC; border: 1px solid #1B1A18; border-radius: 8px; height: 42px; padding: 0 16px;"
    },
    {
      targetZh: "糖果色块功能展示面板",
      targetEn: "Pastel Showcase Block",
      radius: "16px",
      border: "1px solid rgba(27, 26, 24, 0.14)",
      shadow: "none",
      extra: "bg: #9DE0B7 / #97B6F9 / #F5CA56",
      cssSnippet: "border-radius: 16px; border: 1px solid rgba(27, 26, 24, 0.14); padding: 32px;"
    },
    {
      targetZh: "细黑边定价方案卡片",
      targetEn: "Ink-Bordered Plan Card",
      radius: "12px",
      border: "1px solid #1B1A18",
      shadow: "none",
      extra: "bg: #FFFFFF · crisp print edge",
      cssSnippet: "background: #FFFFFF; border: 1px solid #1B1A18; border-radius: 12px; padding: 28px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯黑试用行动按钮（Start free trial）",
      targetEn: "Solid Ink Trial CTA",
      restBg: "#1B1A18",
      restBorder: "#1B1A18",
      restColor: "#FDFDFC",
      hoverBg: "#33312D",
      hoverBorder: "#33312D",
      hoverColor: "#FFFFFF",
      transition: "120ms ease",
      cssSnippet: ".pd-btn { background: #1B1A18; color: #FDFDFC; border-radius: 8px; transition: background 120ms ease; }\n.pd-btn:hover { background: #33312D; }"
    },
    {
      targetZh: "明黄高对比辅助按钮",
      targetEn: "Butter-Yellow Accent CTA",
      restBg: "#F5CA56",
      restBorder: "#1B1A18",
      restColor: "#1B1A18",
      hoverBg: "#FDC837",
      hoverBorder: "#1B1A18",
      hoverColor: "#1B1A18",
      transition: "120ms ease",
      cssSnippet: ".pd-yellow { background: #F5CA56; border: 1px solid #1B1A18; color: #1B1A18; border-radius: 8px; transition: background 120ms ease; }\n.pd-yellow:hover { background: #FDC837; }"
    }
  ]
};
