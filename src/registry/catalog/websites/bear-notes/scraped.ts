import type { CatalogScrapedData } from "@/core/design-md";

export const bearNotesScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://bear.app/",
      desktopImg: "/catalog/bear-notes/pages/home-desktop.jpg",
      mobileImg: "/catalog/bear-notes/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "熊红首屏与多端界面预览",
          nameEn: "Hero Headline & App Showcase",
          layoutZh: "居中叠排",
          layoutEn: "Hero + App",
          noteZh: "51px 柔和人文大标题配小红熊标志、App Store 徽章与 Mac/iPhone 双端笔记窗口。",
          noteEn: "51px refined headline paired with the Bear emblem, store badge, and live desktop/mobile app frames.",
          bounds: {
            desktop: { topPct: 0, heightPct: 13.53 },
            mobile: { topPct: 0, heightPct: 5.92 }
          }
        },
        {
          index: "02",
          nameZh: "荣誉奖项横带",
          nameEn: "Apple Award Strip",
          layoutZh: "横向徽章",
          layoutEn: "Award Strip",
          noteZh: "轻量单色呈现 Apple Design Award 与编辑精选荣誉。",
          noteEn: "Subtle monochrome strip showcasing Apple Design Award and App of the Year honors.",
          bounds: {
            desktop: { topPct: 13.53, heightPct: 1.23 },
            mobile: { topPct: 5.92, heightPct: 1.1 }
          }
        },
        {
          index: "03",
          nameZh: "自然书写宣言转场",
          nameEn: "Write Naturally Statement",
          layoutZh: "居中宣言",
          layoutEn: "Statement",
          noteZh: "大留白衬托有机粉彩波浪与“Write naturally”主题。",
          noteEn: "Generous white space framing organic pastel shapes behind the Write Naturally statement.",
          bounds: {
            desktop: { topPct: 14.76, heightPct: 5.32 },
            mobile: { topPct: 7.02, heightPct: 2.71 }
          }
        },
        {
          index: "04",
          nameZh: "无缝 Markdown 与主题预览",
          nameEn: "Markdown, Themes & Privacy",
          layoutZh: "彩色插画",
          layoutEn: "Feature Story",
          noteZh: "以有机薄荷/薰衣草/珊瑚色块穿插实时 Markdown 编辑、标签整理与多套精美主题。",
          noteEn: "Organic pastel washes frame Markdown editing, nested tags, privacy, and theme galleries.",
          bounds: {
            desktop: { topPct: 20.08, heightPct: 25.92 },
            mobile: { topPct: 9.73, heightPct: 23.26 }
          }
        },
        {
          index: "05",
          nameZh: "跨端同步与进阶特性网格",
          nameEn: "More Features & Pro Grid",
          layoutZh: "双列网格",
          layoutEn: "Feature Grid",
          noteZh: "规整展示 Web 版、iCloud 同步、图表公式、手写草图与离线模式。",
          noteEn: "Structured grid highlighting Bear Web, iCloud sync, math, diagrams, sketching, and offline work.",
          bounds: {
            desktop: { topPct: 46.0, heightPct: 20.85 },
            mobile: { topPct: 32.99, heightPct: 30.22 }
          }
        },
        {
          index: "06",
          nameZh: "简洁定价与 Pro 对比",
          nameEn: "Free vs Bear Pro Pricing",
          layoutZh: "双栏对比",
          layoutEn: "Dual Pricing",
          noteZh: "清晰呈现免费版与 Bear Pro 订阅权益与 #DD4C4F 绯红行动按钮。",
          noteEn: "Transparent Free vs Bear Pro comparison paired with #DD4C4F crimson action buttons.",
          bounds: {
            desktop: { topPct: 66.85, heightPct: 10.67 },
            mobile: { topPct: 63.21, heightPct: 17.07 }
          }
        },
        {
          index: "07",
          nameZh: "社区插画与通讯订阅页脚",
          nameEn: "Community & Newsletter Footer",
          layoutZh: "插画加页脚",
          layoutEn: "Footer Block",
          noteZh: "手绘熊耳装饰过渡至社区链接、通讯订阅与精简底部版权。",
          noteEn: "Playful community callout flowing cleanly into the newsletter signup and minimal footer.",
          bounds: {
            desktop: { topPct: 77.52, heightPct: 22.48 },
            mobile: { topPct: 80.28, heightPct: 19.72 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "bear-notes-sec-01",
      index: "01",
      nameZh: "多端笔记首屏英雄区",
      nameEn: "Hero & Multi-Device Preview",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/bear-notes/sections/01-section.webp",
      noteZh: "简洁留白配经典小熊图标与绯红点缀，直白呈现 Mac/iOS/Web 全端写作界面。",
      noteEn: "Clean white stage with crimson Bear mark spotlighting native Mac, iOS, and web apps."
    },
    {
      id: "bear-notes-sec-02",
      index: "02",
      nameZh: "设计奖项背书带",
      nameEn: "Apple Award Laurel Strip",
      selector: "<section>",
      bbox: "1440 × 131px (y: 1440px)",
      img: "/catalog/bear-notes/sections/02-section.webp",
      noteZh: "极简低饱和徽章展现苹果设计奖等口碑荣誉。",
      noteEn: "Subtle monochrome laurel strip honoring Apple Design Award recognition."
    },
    {
      id: "bear-notes-sec-03",
      index: "03",
      nameZh: "自然书写宣言区",
      nameEn: "Write Naturally Banner",
      selector: "<section>",
      bbox: "1440 × 567px (y: 1571px)",
      img: "/catalog/bear-notes/sections/03-section.webp",
      noteZh: "轻快有机粉彩色带衬托舒缓的写作节奏。",
      noteEn: "Soft pastel curved accents introducing Bear's distraction-free writing philosophy."
    },
    {
      id: "bear-notes-sec-04",
      index: "04",
      nameZh: "Markdown 编辑与标签管理",
      nameEn: "Seamless Markdown & Tags",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2138px)",
      img: "/catalog/bear-notes/sections/04-section.webp",
      noteZh: "柔和浅灰底叠加有机色块演示所见即所得排版与多级标签。",
      noteEn: "Cool mist backdrops paired with playful shapes highlighting Markdown and nested tags."
    },
    {
      id: "bear-notes-sec-05",
      index: "05",
      nameZh: "全功能亮点矩阵",
      nameEn: "Advanced Feature Grid",
      selector: "<section>",
      bbox: "1440 × 840px (y: 4897px)",
      img: "/catalog/bear-notes/sections/05-section.webp",
      noteZh: "双列卡片条理清晰地列出同步、手绘、公式与 Web 版特性。",
      noteEn: "Clean two-column grid covering sync, sketching, math formulas, and Bear Web."
    },
    {
      id: "bear-notes-sec-06",
      index: "06",
      nameZh: "免费与 Pro 套餐对比",
      nameEn: "Free vs Bear Pro Pricing",
      selector: "<section>",
      bbox: "1440 × 840px (y: 7117px)",
      img: "/catalog/bear-notes/sections/06-section.webp",
      noteZh: "透明朴素的双栏对照，搭配醒目的绯红色订阅标签。",
      noteEn: "Honest dual-plan comparison anchored by crimson Bear Pro badges and clear pricing."
    }
  ],
  measuredColors: [
    {
      roleZh: "柔和冷灰画布底",
      roleEn: "Soft Cool Mist Canvas",
      cssVar: "--brand-surface",
      hex: "#F3F5F7",
      share: "51.2%"
    },
    {
      roleZh: "纯净白主编辑底面",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "36.5%"
    },
    {
      roleZh: "标志性熊红品牌色",
      roleEn: "Bear Crimson Red",
      cssVar: "--brand-accent",
      hex: "#DD4C4F",
      share: "0.5%"
    },
    {
      roleZh: "深墨灰主文字",
      roleEn: "Graphite Text Ink",
      cssVar: "--brand-ink",
      hex: "#444444",
      share: "141 hits"
    },
    {
      roleZh: "柔和中灰辅助字",
      roleEn: "Warm Grey Muted",
      cssVar: "--brand-muted",
      hex: "#888888",
      share: "10 hits"
    },
    {
      roleZh: "柔和浅灰分隔底",
      roleEn: "Light Neutral Band",
      cssVar: "--brand-elevated",
      hex: "#F7F7F7",
      share: "4%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "bearsansheadline",
      freeAlternative: "DM Sans",
      size: "51.2px",
      weight: "400",
      lineHeight: "56.32px (1.10)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 51px; font-weight: 400; line-height: 1.1; color: #333333;"
    },
    {
      level: "H2 Section",
      detectedFamily: "bearsansheadline",
      freeAlternative: "DM Sans",
      size: "42px",
      weight: "400",
      lineHeight: "48px (1.14)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 42px; font-weight: 400; line-height: 1.14; color: #333333;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "bearsansheadline",
      freeAlternative: "DM Sans",
      size: "26px",
      weight: "400",
      lineHeight: "33.8px (1.30)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 26px; font-weight: 400; line-height: 1.3; color: #333333;"
    },
    {
      level: "Body Copy",
      detectedFamily: "bearsans",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "26px (1.62)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.62; color: #5E6266;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "绯红主订阅按钮",
      targetEn: "Crimson Primary CTA",
      radius: "12px",
      border: "none",
      shadow: "none",
      extra: "height: 52px · padding: 0 27px",
      cssSnippet:
        "height: 52px; padding: 0 27px; border-radius: 12px; background: #C63134; color: #FFFFFF; font-size: 16px; font-weight: 500;"
    },
    {
      targetZh: "多端笔记界面窗口",
      targetEn: "Native App Showcase",
      radius: "14px",
      border: "1px solid #E2E6EA",
      shadow: "0 16px 40px rgba(0, 0, 0, 0.08)",
      extra: "background: #FFFFFF",
      cssSnippet:
        "background: #FFFFFF; border: 1px solid #E2E6EA; border-radius: 14px; box-shadow: 0 16px 40px rgba(0, 0, 0, 0.08);"
    },
    {
      targetZh: "Bear Pro 徽章标签",
      targetEn: "Bear Pro Tag Badge",
      radius: "6px",
      border: "none",
      shadow: "none",
      extra: "background: #C63134 · color: #FFFFFF",
      cssSnippet:
        "background: #C63134; color: #FFFFFF; border-radius: 6px; padding: 2px 8px; font-size: 12px; font-weight: 600;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "绯红主操作按钮",
      targetEn: "Primary Crimson Button",
      restBg: "#C63134",
      restBorder: "#C63134",
      restColor: "#FFFFFF",
      hoverBg: "#A82629",
      hoverBorder: "#A82629",
      hoverColor: "#FFFFFF",
      transition: "160ms ease",
      cssSnippet:
        ".bear-btn { background: #C63134; color: #FFFFFF; border-radius: 12px; transition: background-color 160ms ease; }\n.bear-btn:hover { background: #A82629; }"
    },
    {
      targetZh: "底部文字链接",
      targetEn: "Footer Link Hover",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#5E6266",
      hoverBg: "transparent",
      hoverBorder: "transparent",
      hoverColor: "#C63134",
      transition: "150ms ease",
      cssSnippet:
        ".bear-link { color: #5E6266; transition: color 150ms ease; }\n.bear-link:hover { color: #C63134; }"
    }
  ]
};
