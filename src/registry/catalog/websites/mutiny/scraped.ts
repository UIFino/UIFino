import type { CatalogScrapedData } from "@/core/design-md";

export const mutinyScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1376px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.mutinyhq.com/",
      desktopImg: "/catalog/mutiny/pages/home-desktop.jpg",
      mobileImg: "/catalog/mutiny/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "奶油白简洁单行顶栏",
          nameEn: "Cream White Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "约 72px 温暖米白顶栏，左侧 Mutiny 标志，居中轻简菜单，右侧深黑与淡紫按钮。",
          noteEn: "72px warm-cream header anchoring the Mutiny mark left and crisp dark/lavender actions right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.71 },
            mobile: { topPct: 0, heightPct: 0.52 }
          }
        },
        {
          index: "02",
          nameZh: "暖纸衬线首屏与界面",
          nameEn: "Editorial Serif Hero Stage",
          layoutZh: "居中叠层图",
          layoutEn: "Hero + App Mock",
          noteZh: "84px 窄体人文衬线大标题配浅薰衣草高亮词（deals），下方嵌入深墨实景会议纪要看板。",
          noteEn: "84px condensed serif headline with lavender highlight over a sleek dark meeting-brief console.",
          bounds: {
            desktop: { topPct: 0.71, heightPct: 16.29 },
            mobile: { topPct: 0.52, heightPct: 15.48 }
          }
        },
        {
          index: "03",
          nameZh: "糖果色叙事功能章节",
          nameEn: "Color-Blocked Story Bands",
          layoutZh: "撞色卡片叠",
          layoutEn: "Story Card Deck",
          noteZh: "以薰衣紫（#EED7FA）、冰天蓝（#BCEEFD）、珊瑚粉（#FF9987）与荧光青柠（#D2FD78）交替拆解 AI 跟进流。",
          noteEn: "Vibrant lilac, sky, coral, and lime bands breaking down daily briefs, follow-ups, and live notes.",
          bounds: {
            desktop: { topPct: 17.0, heightPct: 59.0 },
            mobile: { topPct: 16.0, heightPct: 60.0 }
          }
        },
        {
          index: "04",
          nameZh: "暗底故事带与青柠页脚",
          nameEn: "Dark Band & Lime Footer",
          layoutZh: "青柠插画脚",
          layoutEn: "CTA + Lime Foot",
          noteZh: "深墨视频精选过渡至海蓝插画天际线与标志性荧光青柠（#D2FD78）多列目录页脚。",
          noteEn: "Pitch-black customer reel leading into an illustrated skyline and signature #D2FD78 lime footer.",
          bounds: {
            desktop: { topPct: 76.0, heightPct: 24.0 },
            mobile: { topPct: 76.0, heightPct: 24.0 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.mutinyhq.com/pricing",
      desktopImg: "/catalog/mutiny/pages/pricing-desktop.webp",
      mobileImg: "/catalog/mutiny/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "奶油白简洁单行顶栏",
          nameEn: "Cream White Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "保持 72px 统一顶栏结构，清晰链接至免费试用与产品首页。",
          noteEn: "Persistent 72px warm header keeping plan navigation snappy across viewports.",
          bounds: {
            desktop: { topPct: 0, heightPct: 3.32 },
            mobile: { topPct: 0, heightPct: 1.73 }
          }
        },
        {
          index: "02",
          nameZh: "冰蓝标题带与三档卡片",
          nameEn: "Pricing Hero & 3 Tiers",
          layoutZh: "三等列卡片",
          layoutEn: "3-Col Tier Grid",
          noteZh: "清爽冰蓝横带下并列 Free、Business 与 Enterprise 三档方案，亮紫标出推荐套餐。",
          noteEn: "Sky-blue banner above side-by-side Free, Business, and Enterprise cards with crisp ink rules.",
          bounds: {
            desktop: { topPct: 3.32, heightPct: 54.68 },
            mobile: { topPct: 1.73, heightPct: 60.27 }
          }
        },
        {
          index: "03",
          nameZh: "插画天际线与青柠页脚",
          nameEn: "Skyline & Lime Directory",
          layoutZh: "青柠插画脚",
          layoutEn: "Skyline Footer",
          noteZh: "与首页复用标志性天际线插画、Mutiny 大字标与多列荧光青柠导航页脚。",
          noteEn: "Signature illustrated skyline closing into the bold #D2FD78 multi-column footer.",
          bounds: {
            desktop: { topPct: 58.0, heightPct: 42.0 },
            mobile: { topPct: 62.0, heightPct: 38.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "mutiny-sec-01",
      index: "01",
      nameZh: "暖纸窄体衬线首屏舞台",
      nameEn: "Cream Condensed Serif Hero",
      selector: "<article>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/mutiny/sections/01-article.webp",
      noteZh: "温暖奶油底（#FFF8F2）承载 84px 窄体衬线大标题与浅紫焦点词。",
      noteEn: "Warm #FFF8F2 cream canvas presenting 84px condensed serif type and lilac highlight."
    },
    {
      id: "mutiny-sec-02",
      index: "02",
      nameZh: "薰衣紫智能跟进卡片带",
      nameEn: "Lilac Follow-Up Card Band",
      selector: "<article>",
      bbox: "1440 × 840px (y: 3401px)",
      img: "/catalog/mutiny/sections/02-article.webp",
      noteZh: "冰蓝与淡紫撞色框直观拆解会后纪要生成与 CRM 字段自动回填。",
      noteEn: "Playful sky and lilac frames illustrating post-call notes and automated CRM sync."
    },
    {
      id: "mutiny-sec-03",
      index: "03",
      nameZh: "珊瑚粉会前简报叙事块",
      nameEn: "Coral Pre-Call Brief Band",
      selector: "<article>",
      bbox: "1440 × 840px (y: 4366px)",
      img: "/catalog/mutiny/sections/03-article.webp",
      noteZh: "明朗珊瑚粉（#FF9987）全幅衬底托举清爽白底通话准备预览窗。",
      noteEn: "Warm coral (#FF9987) frame surrounding crisp call-prep cards and agendas."
    },
    {
      id: "mutiny-sec-04",
      index: "04",
      nameZh: "青柠绿全局同步卡片区",
      nameEn: "Lime Sync & Digest Band",
      selector: "<article>",
      bbox: "1440 × 840px (y: 5510px)",
      img: "/catalog/mutiny/sections/04-article.webp",
      noteZh: "柔和荧光青柠底面搭配极细深色描边卡片，维持高对比趣味秩序。",
      noteEn: "Fresh lime backdrop paired with crisp hairline-bordered team digest cards."
    },
    {
      id: "mutiny-sec-05",
      index: "05",
      nameZh: "幽默实拍与成效数据卡",
      nameEn: "Story Card & Time-Saved KPI",
      selector: "<article>",
      bbox: "1440 × 840px (y: 6544px)",
      img: "/catalog/mutiny/sections/05-article.webp",
      noteZh: "俏皮生活摄影结合 10 hrs 与 25% 大字指标卡片，打造高记忆度品牌个性。",
      noteEn: "Wry lifestyle photography anchored by bold 10 hrs and 25% efficiency KPI cards."
    }
  ],
  measuredColors: [
    { roleZh: "温暖奶油主画布", roleEn: "Warm Cream Canvas", cssVar: "--brand-canvas", hex: "#FFF8F2", share: "64.0%" },
    { roleZh: "纯净白内容卡片", roleEn: "Pure White Card Fill", cssVar: "--brand-elevated", hex: "#FFFFFF", share: "16.2%" },
    { roleZh: "荧光青柠页脚色", roleEn: "Neon Lime Highlight", cssVar: "--brand-lime", hex: "#D2FD78", share: "4.0%" },
    { roleZh: "亮晴天蓝功能带", roleEn: "Bright Sky Accent", cssVar: "--brand-sky", hex: "#96ECFF", share: "3.4%" },
    { roleZh: "珊瑚粉暖调色块", roleEn: "Warm Coral Block", cssVar: "--brand-coral", hex: "#FF9987", share: "3.1%" },
    { roleZh: "极浅米白缓冲底", roleEn: "Soft Off-White Surface", cssVar: "--brand-surface", hex: "#FBFBFA", share: "3.0%" },
    { roleZh: "浅冰蓝标题底带", roleEn: "Pale Ice-Blue Wash", cssVar: "--brand-ice", hex: "#BCEEFD", share: "2.7%" },
    { roleZh: "柔雾薰衣紫点缀", roleEn: "Soft Lilac Highlight", cssVar: "--brand-accent", hex: "#EED7FA", share: "2.4%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Reckless Condensed S-TRIAL Regular",
      freeAlternative: "Instrument Serif",
      size: "84px",
      weight: "400",
      lineHeight: "100.8px (1.20)",
      tracking: "normal",
      cssSnippet: "font-family: \"Instrument Serif\", Georgia, serif; font-size: 84px; font-weight: 400; line-height: 1.2; color: #000000;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Reckless Condensed S Regular",
      freeAlternative: "Instrument Serif",
      size: "65px",
      weight: "400",
      lineHeight: "71.5px (1.10)",
      tracking: "normal",
      cssSnippet: "font-family: \"Instrument Serif\", Georgia, serif; font-size: 65px; font-weight: 400; line-height: 1.1; color: #000000;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Affix Regular",
      freeAlternative: "DM Sans",
      size: "16px",
      weight: "500",
      lineHeight: "19.2px (1.20)",
      tracking: "normal",
      cssSnippet: "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 16px; font-weight: 500; line-height: 1.2; color: #1B1726;"
    },
    {
      level: "Body Copy",
      detectedFamily: "KMR Waldenburg Normal",
      freeAlternative: "Inter",
      size: "18px",
      weight: "400",
      lineHeight: "27.9px (1.55)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 18px; font-weight: 400; line-height: 1.55; color: #1D1D1F;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "深墨黑高对比按钮",
      targetEn: "Ink Primary Button",
      radius: "8px",
      border: "1px solid #111111",
      shadow: "none",
      extra: "height: 44px · bg: #111111 · color: #FFFFFF",
      cssSnippet: "height: 44px; padding: 0 20px; border-radius: 8px; background: #111111; color: #FFFFFF; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "细黑边撞色叙事卡",
      targetEn: "Outlined Story Card",
      radius: "12px",
      border: "1px solid #1B1726",
      shadow: "none",
      extra: "bg: #FFFFFF / #EED7FA / #BCEEFD",
      cssSnippet: "background: #FFFFFF; border: 1px solid #1B1726; border-radius: 12px;"
    },
    {
      targetZh: "荧光青柠底部导航",
      targetEn: "Neon Lime Footer Band",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "bg: #D2FD78 · color: #111111",
      cssSnippet: "background: #D2FD78; color: #111111;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "碳黑行动主按钮",
      targetEn: "Solid Ink CTA",
      restBg: "#111111",
      restBorder: "#111111",
      restColor: "#FFFFFF",
      hoverBg: "#2B2638",
      hoverBorder: "#2B2638",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".mt-btn { background: #111111; color: #FFFFFF; border-radius: 8px; transition: background-color 180ms ease; }\n.mt-btn:hover { background: #2B2638; }"
    },
    {
      targetZh: "撞色细框叙事卡片",
      targetEn: "Color-Block Story Card",
      restBg: "#FFFFFF",
      restBorder: "#ECEAEE",
      restColor: "#1B1726",
      hoverBg: "#FFF8F2",
      hoverBorder: "#111111",
      hoverColor: "#111111",
      transition: "180ms ease",
      cssSnippet: ".mt-card { background: #FFFFFF; border: 1px solid #ECEAEE; border-radius: 12px; transition: all 180ms ease; }\n.mt-card:hover { background: #FFF8F2; border-color: #111111; }"
    }
  ]
};
