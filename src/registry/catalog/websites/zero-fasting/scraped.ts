import type { CatalogScrapedData } from "@/core/design-md";

export const zeroFastingScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://zerolongevity.com/",
      desktopImg: "/catalog/zero-fasting/pages/home-desktop.webp",
      mobileImg: "/catalog/zero-fasting/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "朱红大字首屏与双机展示",
          nameEn: "Coral-Red Hero & Dual Phones",
          layoutZh: "满幅红屏叠机",
          layoutEn: "Coral Hero",
          noteZh: "饱和朱红（#FF4130）铺满首屏，居中 100px 窄体超粗白标（Join the #1 Fasting & Protein App）配双端商店按钮与双手机断食计时器实景。",
          noteEn: "Saturated #FF4130 coral-red hero centering a 100px condensed white headline, app store badges, and dual fasting-timer phone mockups.",
          bounds: {
            desktop: { topPct: 0, heightPct: 19.6 },
            mobile: { topPct: 0, heightPct: 14.5 }
          }
        },
        {
          index: "02",
          nameZh: "权威媒体背书单行徽标条",
          nameEn: "Press Logo Strip",
          layoutZh: "单行徽标条",
          layoutEn: "Logo Strip",
          noteZh: "在 #F3F0EE 暖灰过渡带上横向排布 Fortune、Good Housekeeping 等单色媒体徽标。",
          noteEn: "Centered monochrome media marks spanning a subtle #F3F0EE warm stone transition strip.",
          bounds: {
            desktop: { topPct: 19.6, heightPct: 2.2 },
            mobile: { topPct: 14.5, heightPct: 1.5 }
          }
        },
        {
          index: "03",
          nameZh: "深炭黑核心断食功能交替流",
          nameEn: "Obsidian Feature Showcase Flow",
          layoutZh: "暗底交替分栏",
          layoutEn: "Dark Zig-Zag",
          noteZh: "全幅 #1A1A1A 深炭黑底依次以左右交替图文展示断食计时器、智能饮食拍照、蛋白质评分与饮水追踪四组深色 UI 手机图。",
          noteEn: "Full-bleed #1A1A1A obsidian section alternating copy and UI mockups across fasting timers, AI meal logging, protein score, and hydration.",
          bounds: {
            desktop: { topPct: 21.8, heightPct: 43.2 },
            mobile: { topPct: 16, heightPct: 46 }
          }
        },
        {
          index: "04",
          nameZh: "纯白用户口碑与五星评价带",
          nameEn: "Reviews & Trust Strip",
          layoutZh: "三列评价卡",
          layoutEn: "3-Col Reviews",
          noteZh: "切换回 #FFFFFF 纯净白底，居中呈现信任标题与横向五星用户证言卡片组。",
          noteEn: "Shifts cleanly to #FFFFFF showcasing verified 5-star member testimonials in a balanced horizontal row.",
          bounds: {
            desktop: { topPct: 65, heightPct: 10 },
            mobile: { topPct: 62, heightPct: 9 }
          }
        },
        {
          index: "05",
          nameZh: "暖灰问答折叠与转化横幅",
          nameEn: "FAQ Accordion & Coral CTA",
          layoutZh: "问答加红横幅",
          layoutEn: "FAQ + Red CTA",
          noteZh: "在 #F3F0EE 暖石底排布极简横线分隔的 FAQ 折叠清单，底部嵌套朱红圆角大卡承载 App Store / Google Play 下载转化。",
          noteEn: "Minimal hairline FAQ accordion over #F3F0EE stone leading into a rounded #FF4130 coral download card.",
          bounds: {
            desktop: { topPct: 75, heightPct: 18 },
            mobile: { topPct: 71, heightPct: 17 }
          }
        },
        {
          index: "06",
          nameZh: "深炭灰多栏品牌页脚",
          nameEn: "Dark Slate Sitemap Footer",
          layoutZh: "暗底多列脚",
          layoutEn: "Dark Footer",
          noteZh: "底部以深炭灰（#1A1A1A / #353535）收束白色 ZERO 字标、多栏功能/支持链接与社媒版权信息。",
          noteEn: "Deep charcoal footer anchoring the white ZERO condensed wordmark, clean sitemap columns, social links, and legal copyright.",
          bounds: {
            desktop: { topPct: 93, heightPct: 7 },
            mobile: { topPct: 88, heightPct: 12 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "zero-fasting-sec-01",
      index: "01",
      nameZh: "朱红大字首屏与双机展示",
      nameEn: "Coral-Red Hero & Dual Phones",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/zero-fasting/sections/01-hero.webp",
      noteZh: "满幅 #FF4130 朱红配 100px 窄体超粗白标，以高能量运动感直击核心卖点。",
      noteEn: "Full-bleed #FF4130 coral-red canvas framing a 100px condensed white headline and crisp store buttons."
    },
    {
      id: "zero-fasting-sec-02",
      index: "02",
      nameZh: "深炭黑断食与饮食功能分栏",
      nameEn: "Obsidian Fasting Feature Split",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2000px)",
      img: "/catalog/zero-fasting/sections/02-features.webp",
      noteZh: "纯暗 #1A1A1A 底板凸显环形计时器 UI 与高亮绿/橙状态圆环，阅读对比度极高。",
      noteEn: "Deep #1A1A1A charcoal backing highlighting circular fasting timer graphics with crisp glowing ring accents."
    },
    {
      id: "zero-fasting-sec-03",
      index: "03",
      nameZh: "纯白五星口碑与评价卡片",
      nameEn: "White Reviews & Testimonials",
      selector: "<section>",
      bbox: "1440 × 840px (y: 4850px)",
      img: "/catalog/zero-fasting/sections/03-reviews.webp",
      noteZh: "切换回明亮 #FFFFFF 纯白底色，以暖橙星标与精炼引语强化产品公信力。",
      noteEn: "Crisp #FFFFFF light interlude showcasing verified star ratings and concise member stories."
    },
    {
      id: "zero-fasting-sec-04",
      index: "04",
      nameZh: "朱红转化大卡与深炭页脚",
      nameEn: "Coral CTA Slab & Dark Footer",
      selector: "<footer>",
      bbox: "1440 × 921px (y: 6540px)",
      img: "/catalog/zero-fasting/sections/04-footer.webp",
      noteZh: "高反差朱红圆角下载横幅衔接深炭灰多栏页脚，完成从情绪号召到站内导航的收束。",
      noteEn: "Vibrant #FF4130 closing download slab anchored directly over the matte dark multi-column footer."
    }
  ],
  measuredColors: [
    {
      roleZh: "标志性朱红主视觉底",
      roleEn: "Signature Coral-Red Primary",
      cssVar: "--brand-accent",
      hex: "#FF4130",
      share: "62.7%"
    },
    {
      roleZh: "深炭黑功能模块画布",
      roleEn: "Obsidian Dark Surface",
      cssVar: "--brand-ink",
      hex: "#1A1A1A",
      share: "22.1%"
    },
    {
      roleZh: "纯净白口碑评价底板",
      roleEn: "Crisp White Surface",
      cssVar: "--brand-surface",
      hex: "#FFFFFF",
      share: "6.9%"
    },
    {
      roleZh: "暖石灰问答背景底板",
      roleEn: "Warm Stone FAQ Canvas",
      cssVar: "--brand-canvas",
      hex: "#F3F0EE",
      share: "6.4%"
    },
    {
      roleZh: "柔白次级卡片表面色",
      roleEn: "Soft Off-White Card",
      cssVar: "--brand-elevated",
      hex: "#FAFAFA",
      share: "0.9%"
    },
    {
      roleZh: "石墨灰正文说明文字",
      roleEn: "Graphite Muted Copy",
      cssVar: "--brand-muted",
      hex: "#474747",
      share: "0.5%"
    },
    {
      roleZh: "深曜石底层强调底色",
      roleEn: "Deep Charcoal Accent",
      cssVar: "--brand-deep",
      hex: "#151515",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Graphik Cond Web Semibold",
      freeAlternative: "Archivo",
      size: "100px",
      weight: "600",
      lineHeight: "100px (1.00)",
      tracking: "-1px (-0.01em)",
      cssSnippet:
        "font-family: \"Archivo\", system-ui, sans-serif; font-size: 100px; font-weight: 600; line-height: 1.0; letter-spacing: -0.01em; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Graphik Cond Web Semibold",
      freeAlternative: "Archivo",
      size: "68px",
      weight: "600",
      lineHeight: "68px (1.00)",
      tracking: "-0.68px (-0.01em)",
      cssSnippet:
        "font-family: \"Archivo\", system-ui, sans-serif; font-size: 68px; font-weight: 600; line-height: 1.0; letter-spacing: -0.01em; color: #FFFFFF;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Helvetica",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #C4C4C4;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "朱红全幅下载转化大卡",
      targetEn: "Coral Conversion Banner Card",
      radius: "20px",
      border: "none",
      shadow: "none",
      extra: "background: #FF4130 · ink #FFFFFF",
      cssSnippet:
        "border-radius: 20px; background: #FF4130; color: #FFFFFF; padding: 48px; box-shadow: none;"
    },
    {
      targetZh: "黑底双端商店下载徽章",
      targetEn: "App Store Download Badge",
      radius: "10px",
      border: "1px solid rgba(255, 255, 255, 0.25)",
      shadow: "none",
      extra: "height: 44px · bg #151515 · ink #FFFFFF",
      cssSnippet:
        "height: 44px; padding: 0 18px; border-radius: 10px; background: #151515; border: 1px solid rgba(255,255,255,0.25); color: #FFFFFF;"
    },
    {
      targetZh: "FAQ 极简横线折叠项",
      targetEn: "Hairline FAQ Row",
      radius: "0px",
      border: "1px solid #DFDAD6",
      shadow: "none",
      extra: "background: transparent on #F3F0EE",
      cssSnippet:
        "border-bottom: 1px solid #DFDAD6; padding: 20px 0; background: transparent;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "黑底官方下载按钮（Download on App Store）",
      targetEn: "Dark Store Download Pill",
      restBg: "#151515",
      restBorder: "#2E2E2E",
      restColor: "#FFFFFF",
      hoverBg: "#2E2E2E",
      hoverBorder: "#525252",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet:
        ".zero-store-btn { background: #151515; color: #FFFFFF; border-radius: 10px; transition: background-color 180ms ease; }\n.zero-store-btn:hover { background: #2E2E2E; }"
    },
    {
      targetZh: "朱红强调操作按钮（Get Zero）",
      targetEn: "Coral Primary Action",
      restBg: "#FF4130",
      restBorder: "#FF4130",
      restColor: "#1A1A1A",
      hoverBg: "#FF5C4D",
      hoverBorder: "#FF5C4D",
      hoverColor: "#1A1A1A",
      transition: "180ms ease",
      cssSnippet:
        ".zero-coral-btn { background: #FF4130; color: #1A1A1A; border-radius: 9999px; transition: background-color 180ms ease; }\n.zero-coral-btn:hover { background: #FF5C4D; }"
    }
  ]
};
