import type { CatalogScrapedData } from "@/core/design-md";

export const hevyAppScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1140px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.hevyapp.com/",
      desktopImg: "/catalog/hevy-app/pages/home-desktop.jpg",
      mobileImg: "/catalog/hevy-app/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纯净白简洁导航栏",
          nameEn: "Clean White Topbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "实测高 72px，左置 Hevy 黑标字徽，中列产品与指南导航，右置钴蓝（#267FE8）注册圆角钮。",
          noteEn: "Measured 72px white navigation bar with the Hevy wordmark, concise links, and cobalt-blue (#267FE8) rounded Sign Up button.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.8 },
            mobile: { topPct: 0, heightPct: 0.5 }
          }
        },
        {
          index: "02",
          nameZh: "左右分栏训练应用首屏",
          nameEn: "App Split Hero",
          layoutZh: "双栏图文",
          layoutEn: "2-Col Split",
          noteZh: "左侧 64px 紧凑粗黑主标配双商店下载钮，右侧并排展示浅色与深色两台真实训练记录 iPhone 界面。",
          noteEn: "Bold left-aligned workout headline with store badges balanced against dual light/dark iOS gym-log mockups.",
          bounds: {
            desktop: { topPct: 0.8, heightPct: 9.7 },
            mobile: { topPct: 0.5, heightPct: 8.5 }
          }
        },
        {
          index: "03",
          nameZh: "核心功能交替展示带",
          nameEn: "Alternating Feature Bands",
          layoutZh: "交替双栏",
          layoutEn: "Z-Pattern Grid",
          noteZh: "围绕记录训练、进度追踪、社区互动与 Apple Watch 同步四组主题交替图文排版，穿插浅灰云白底色。",
          noteEn: "Alternating two-column showcase covering workout logging, analytics charts, social feed, and Apple Watch sync.",
          bounds: {
            desktop: { topPct: 10.5, heightPct: 41 },
            mobile: { topPct: 9, heightPct: 37 }
          }
        },
        {
          index: "04",
          nameZh: "常见问题与媒体背书",
          nameEn: "FAQ & Press Wall",
          layoutZh: "折角问答表",
          layoutEn: "FAQ Accordion",
          noteZh: "简洁细线折叠 FAQ 解答设备兼容与付费疑问，衔接媒体徽标与高分用户评价卡片。",
          noteEn: "Minimal hairline FAQ accordion paired with press publications and user review quote cards.",
          bounds: {
            desktop: { topPct: 51.5, heightPct: 16.5 },
            mobile: { topPct: 46, heightPct: 12.5 }
          }
        },
        {
          index: "05",
          nameZh: "训练指南文章卡片墙",
          nameEn: "Workout Guides Grid",
          layoutZh: "多列文章卡",
          layoutEn: "Guide Card Grid",
          noteZh: "以真实健身摄影封面横向陈列三分化、增肌次数与引体向上进阶等实用指南卡片。",
          noteEn: "Photography-led article grid presenting practical guides on workout splits, rep ranges, and pull-up progressions.",
          bounds: {
            desktop: { topPct: 68, heightPct: 15.42 },
            mobile: { topPct: 58.5, heightPct: 16.03 }
          }
        },
        {
          index: "06",
          nameZh: "下载转化与全站页脚",
          nameEn: "CTA & Full Footer",
          layoutZh: "转化接五列",
          layoutEn: "CTA + 5-Col",
          noteZh: "底部浅灰画布呈现扫码下载转化区与五列细粒度健身工具、动作库及指南链接。",
          noteEn: "Soft slate closing section combining the QR download callout with a detailed 5-column product and exercise directory.",
          bounds: {
            desktop: { topPct: 83.42, heightPct: 16.58 },
            mobile: { topPct: 74.53, heightPct: 25.47 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "训练指南",
      titleEn: "Docs",
      path: "/guides/",
      url: "https://www.hevyapp.com/guides/",
      desktopImg: "/catalog/hevy-app/pages/docs-desktop.webp",
      mobileImg: "/catalog/hevy-app/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "全局白底导航栏",
          nameEn: "Global White Topbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "实测高 72px，与首页保持完全统一的标志与注册胶囊按钮布局。",
          noteEn: "Measured 72px consistent global navigation bar.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.49 },
            mobile: { topPct: 0, heightPct: 1.09 }
          }
        },
        {
          index: "02",
          nameZh: "分类指南图文矩阵",
          nameEn: "Guides Article Matrix",
          layoutZh: "四列卡片墙",
          layoutEn: "4-Col Card Grid",
          noteZh: "干净白底上以高对比健身实拍图排布训练指南目录，层次紧凑明确。",
          noteEn: "Crisp white catalog of photography-led training guides organized into a dense multi-column matrix.",
          bounds: {
            desktop: { topPct: 2.49, heightPct: 58.51 },
            mobile: { topPct: 1.09, heightPct: 48.91 }
          }
        },
        {
          index: "03",
          nameZh: "下载转化与页脚",
          nameEn: "Download CTA & Footer",
          layoutZh: "转化接五列",
          layoutEn: "CTA + 5-Col",
          noteZh: "底端复用扫码下载与全站五列索引页脚收口。",
          noteEn: "Shared QR download card and 5-column sitemap footer.",
          bounds: {
            desktop: { topPct: 61, heightPct: 39 },
            mobile: { topPct: 50, heightPct: 50 }
          }
        }
      ]
    },
    {
      id: "features",
      titleZh: "核心特性",
      titleEn: "Features",
      path: "/product/",
      url: "https://www.hevyapp.com/product/",
      desktopImg: "/catalog/hevy-app/pages/features-desktop.webp",
      mobileImg: "/catalog/hevy-app/pages/features-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "全局白底导航栏",
          nameEn: "Global White Topbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "实测高 72px，延续全站统一导航规范。",
          noteEn: "Measured 72px shared navigation bar.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.25 },
            mobile: { topPct: 0, heightPct: 1.23 }
          }
        },
        {
          index: "02",
          nameZh: "产品场景与功能拆解",
          nameEn: "Product Use Case Bands",
          layoutZh: "交替双栏",
          layoutEn: "2-Col Alternating",
          noteZh: "以手机样机与健身实拍交替呈现 Product、Use Cases 与 Features 三大产品维度。",
          noteEn: "Alternating app-mockup and gym-photography bands detailing Product, Use Cases, and Features.",
          bounds: {
            desktop: { topPct: 2.25, heightPct: 52.75 },
            mobile: { topPct: 1.23, heightPct: 43.77 }
          }
        },
        {
          index: "03",
          nameZh: "下载转化与页脚",
          nameEn: "Download CTA & Footer",
          layoutZh: "转化接五列",
          layoutEn: "CTA + 5-Col",
          noteZh: "统一扫码下载卡与五列全站目录页脚。",
          noteEn: "Consistent QR download block and 5-column sitemap footer.",
          bounds: {
            desktop: { topPct: 55, heightPct: 45 },
            mobile: { topPct: 45, heightPct: 55 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "topbar",
      index: "01",
      nameZh: "简洁白底导航条",
      nameEn: "Clean White Header",
      selector: "<header>",
      bbox: "1440 × 72px (y: 0px)",
      img: "/catalog/hevy-app/sections/01-header.webp",
      noteZh: "72px 纯白通栏左置 Hevy 几何字标，右配钴蓝（#267FE8）12px 圆角注册按钮，克制清爽。",
      noteEn: "72px crisp white topbar pairing the bold Hevy mark with a cobalt-blue (#267FE8) 12px-radius Sign Up button."
    },
    {
      id: "hero",
      index: "02",
      nameZh: "双机样机健身首屏",
      nameEn: "Dual-Phone Workout Hero",
      selector: "<article>",
      bbox: "1440 × 840px (y: 72px)",
      img: "/catalog/hevy-app/sections/02-article.webp",
      noteZh: "左列强对比粗体价值主张与双商店徽章，右列直观呈现明暗双模手机训练日志界面。",
      noteEn: "Bold left-hand value proposition with app store badges opposite side-by-side light and dark gym-log screens."
    },
    {
      id: "recent-articles",
      index: "03",
      nameZh: "训练计划文章横排",
      nameEn: "Workout Split Article Row",
      selector: "<article>",
      bbox: "1440 × 555px (y: 5819px)",
      img: "/catalog/hevy-app/sections/03-article.webp",
      noteZh: "纯白底以圆角健身实拍图排布最新训练分化文章，信息密度清晰易扫读。",
      noteEn: "Clean white band displaying rounded photography-backed workout split articles for rapid scanning."
    },
    {
      id: "rep-guide",
      index: "04",
      nameZh: "增肌次数指南条",
      nameEn: "Rep Range Guide Card",
      selector: "<article>",
      bbox: "1440 × 164px (y: 6374px)",
      img: "/catalog/hevy-app/sections/04-article.webp",
      noteZh: "左图右文紧凑水平列表项，突出实用健身干货与高可读 Inter 标题。",
      noteEn: "Compact horizontal thumbnail-and-title row presenting actionable strength guidance in crisp Inter type."
    },
    {
      id: "leg-guide",
      index: "05",
      nameZh: "腿部训练入门条目",
      nameEn: "Beginner Leg Plan Row",
      selector: "<article>",
      bbox: "1440 × 163px (y: 6538px)",
      img: "/catalog/hevy-app/sections/05-article.webp",
      noteZh: "同系列水平卡片节奏统一，以一致的 16px 间距构建整洁内容列表。",
      noteEn: "Consistent horizontal article row rhythm keeping generous white margins around practical fitness content."
    },
    {
      id: "faq-and-cta",
      index: "06",
      nameZh: "引体进阶与常见问题",
      nameEn: "Progression & FAQ Band",
      selector: "<article>",
      bbox: "1440 × 840px (y: 6701px)",
      img: "/catalog/hevy-app/sections/06-article.webp",
      noteZh: "指南列表顺畅衔接细线折叠 FAQ 问答区，保持无边框冗余的极简实用风格。",
      noteEn: "Smooth transition from guide rows into a clean hairline FAQ accordion focused on utility over decoration."
    }
  ],
  measuredColors: [
    { roleZh: "纯净主画布", roleEn: "Primary White Canvas", cssVar: "--canvas", hex: "#FFFFFF", share: "74.6%" },
    { roleZh: "云白次级底", roleEn: "Cloud Tint Surface", cssVar: "--surface", hex: "#F7F9FB", share: "21.6%" },
    { roleZh: "浅灰卡片层", roleEn: "Light Gray Layer", cssVar: "--elevated", hex: "#F2F4F7", share: "3.6%" },
    { roleZh: "品牌钴蓝强调", roleEn: "Cobalt Action Blue", cssVar: "--accent", hex: "#267FE8", share: "0.5%" },
    { roleZh: "炭黑主墨色", roleEn: "Charcoal Body Ink", cssVar: "--ink", hex: "#191A1B", share: "0.5%" },
    { roleZh: "浅灰分割边框", roleEn: "Hairline Slate Border", cssVar: "--border", hex: "#D9DEE5", share: "0.5%" }
  ],
  measuredTypography: [
    {
      level: "H1 Display",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "64px",
      weight: "600",
      lineHeight: "76.8px (1.20)",
      tracking: "-0.02em",
      cssSnippet: 'font-family: "Inter", sans-serif; font-size: 64px; font-weight: 600; line-height: 1.2; letter-spacing: -0.02em; color: #191A1B;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "44px",
      weight: "600",
      lineHeight: "52px (1.18)",
      tracking: "-0.02em",
      cssSnippet: 'font-family: "Inter", sans-serif; font-size: 44px; font-weight: 600; line-height: 1.18; letter-spacing: -0.02em; color: #191A1B;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "18px",
      weight: "400",
      lineHeight: "26px (1.44)",
      tracking: "-0.01em",
      cssSnippet: 'font-family: "Inter", sans-serif; font-size: 18px; font-weight: 400; line-height: 1.44; letter-spacing: -0.01em; color: #4A515B;'
    },
    {
      level: "Workout Stats Meta",
      detectedFamily: "Inter",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "500",
      lineHeight: "18px (1.50)",
      tracking: "0.02em",
      cssSnippet: 'font-family: "JetBrains Mono", monospace; font-size: 12px; font-weight: 500; line-height: 1.5; color: #4A515B;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "全局白底导航栏（72px）",
      targetEn: "Global White Header",
      radius: "0px",
      border: "0px none",
      shadow: "none",
      extra: "height: 72px · max-width: 1140px",
      cssSnippet: "height: 72px; max-width: 1140px; margin: 0 auto; background: #FFFFFF;"
    },
    {
      targetZh: "钴蓝圆角注册按钮（Sign Up）",
      targetEn: "Cobalt Rounded Sign Up Button",
      radius: "12px",
      border: "0px none",
      shadow: "none",
      extra: "height: 49px · padding: 0 20px · bg: #267FE8",
      cssSnippet: "height: 49px; padding: 0 20px; border-radius: 12px; background: #267FE8; color: #FFFFFF; font-weight: 600;"
    },
    {
      targetZh: "云白文章与指南卡片",
      targetEn: "Cloud Tint Article Card",
      radius: "16px",
      border: "1px solid #D9DEE5",
      shadow: "none",
      extra: "padding: 20px · bg: #F7F9FB",
      cssSnippet: "padding: 20px; border-radius: 16px; border: 1px solid #D9DEE5; background: #F7F9FB;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "钴蓝主行动按钮",
      targetEn: "Cobalt Primary Action Button",
      restBg: "#267FE8",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#1A65C2",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "200ms ease",
      cssSnippet: ".hevy-btn { background: #267FE8; color: #FFFFFF; border-radius: 12px; transition: background-color 200ms ease; }\n.hevy-btn:hover { background: #1A65C2; }"
    },
    {
      targetZh: "指南目录卡片链接",
      targetEn: "Guide Article Card Link",
      restBg: "#FFFFFF",
      restBorder: "#D9DEE5",
      restColor: "#191A1B",
      hoverBg: "#F7F9FB",
      hoverBorder: "#267FE8",
      hoverColor: "#267FE8",
      transition: "180ms ease",
      cssSnippet: ".hevy-card { background: #FFFFFF; border: 1px solid #D9DEE5; color: #191A1B; transition: all 180ms ease; }\n.hevy-card:hover { background: #F7F9FB; border-color: #267FE8; color: #267FE8; }"
    }
  ]
};
