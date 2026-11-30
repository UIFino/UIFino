import type { CatalogScrapedData } from "@/core/design-md";

export const hasuraScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-30",
  containerMaxWidth: "1240px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://hasura.io/",
      desktopImg: "/catalog/hasura/pages/home-desktop.jpg",
      mobileImg: "/catalog/hasura/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "60px 极简浅白顶栏与纯黑胶囊键",
          nameEn: "60px Minimal White Header & Obsidian Pill CTA",
          layoutZh: "左 Hasura 标志 + 居中产品入口 + 右 40px 胶囊 Get started",
          layoutEn: "Left Hasura Mark + Center Links + Right 40px Pill Get Started",
          noteZh: "60px 极简纯白顶栏零冗余装饰，精准引导至双核心产品入口。",
          noteEn: "Minimal 60px pure white header keeping focus entirely on the dual-product gateway below.",
          bounds: {
            desktop: { topPct: 0, heightPct: 5.45 },
            mobile: { topPct: 0, heightPct: 5.5 }
          }
        },
        {
          index: "02",
          nameZh: "40px Archivo 极简入口页与双大卡片产品分流（PromptQL + Hasura）",
          nameEn: "40px Archivo Minimal Portal & Dual Gradient Product Cards (PromptQL + Hasura)",
          layoutZh: "浅蓝眉标 + 40px Archivo 居中宣言 + 左右对称 16px 双大产品卡（薄荷绿 PromptQL / 雾蓝 Hasura）",
          layoutEn: "Blue Eyebrow + 40px Archivo Centered Headline + Symmetrical Mint/Periwinkle Product Cards",
          noteZh: "一改冗长营销长页，以单屏建筑画廊布局居中排布 40px Archivo 主标，下方左右并列两张极具质感的柔和渐变大卡片：左侧薄荷青白 PromptQL for AI，右侧雾蓝银灰 Hasura for APIs and GraphQL。",
          noteEn: "Replaces cluttered SaaS scrolling with a serene single-viewport gallery pairing a 40px Archivo statement with two luminous cards: mint-wash PromptQL for AI and cool periwinkle Hasura for APIs & GraphQL.",
          bounds: {
            desktop: { topPct: 5.45, heightPct: 94.55 },
            mobile: { topPct: 5.5, heightPct: 94.5 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://hasura.io/pricing",
      desktopImg: "/catalog/hasura/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/hasura/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "品牌顶部导航栏",
          nameEn: "Global Navigation Bar",
          layoutZh: "60px 纯白顶栏 + 主导航 + 注册入口",
          layoutEn: "60px White Header + Nav + Sign Up",
          noteZh: "60px 顶部导航承接产品切换、文档与起步入口。",
          noteEn: "60px header linking products, documentation, and sign-up.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.77 },
            mobile: { topPct: 0, heightPct: 6.67 }
          }
        },
        {
          index: "02",
          nameZh: "云端与私有部署分层报价卡与规格对比",
          nameEn: "Cloud & Dedicated Pricing Tier Cards & Matrix",
          layoutZh: "多档数据访问层报价卡 + 细线规格对照表 + 页脚",
          layoutEn: "Tiered Data-Layer Cards + Hairline Feature Matrix + Footer",
          noteZh: "透明呈现免费开发版、云专业版与企业级私有部署在并发查询、权限治理及 SLA 上的梯度。",
          noteEn: "Breaks down Free, Cloud Pro, and Enterprise Dedicated plans across query concurrency, RBAC governance, and SLA.",
          bounds: {
            desktop: { topPct: 0.77, heightPct: 99.23 },
            mobile: { topPct: 6.67, heightPct: 93.33 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "hasura-sec-01",
      index: "01",
      nameZh: "单屏极简双产品门户（PromptQL + Hasura）",
      nameEn: "Single-Viewport Dual-Product Gallery (PromptQL + Hasura)",
      selector: "<section>",
      bbox: "1440 × 820px (y: 0px)",
      img: "/catalog/hasura/sections/hero.jpg",
      noteZh: "#FFFFFF 纯白单屏极简架构，以薄荷青白与雾蓝银灰双渐变大卡片优雅承接 AI 与 GraphQL 双产品线。",
      noteEn: "Serene #FFFFFF single-viewport architecture pairing a mint-wash PromptQL card and a periwinkle Hasura GraphQL card."
    },
    {
      id: "hasura-sec-02",
      index: "02",
      nameZh: "PromptQL for AI 柔和薄荷光晕产品卡",
      nameEn: "PromptQL for AI Mint-Wash Product Card",
      selector: "<section>",
      bbox: "1440 × 760px (y: 286px)",
      img: "/catalog/hasura/sections/features.jpg",
      noteZh: "以柔和清透的薄荷绿渐变与大留白呈现面向企业上下文的 AI 数据引擎入口。",
      noteEn: "Frames the AI data engine gateway in a soft luminous mint gradient with generous breathing room."
    },
    {
      id: "hasura-sec-03",
      index: "03",
      nameZh: "Hasura GraphQL & APIs 雾蓝工业卡片",
      nameEn: "Hasura GraphQL & APIs Periwinkle Card",
      selector: "<section>",
      bbox: "1440 × 760px (y: 341px)",
      img: "/catalog/hasura/sections/showcase.jpg",
      noteZh: "采用冷静克制的 #ACB7D4 雾蓝灰阶与深墨字色凸显历经实战检验的实时数据访问层。",
      noteEn: "Uses calm #ACB7D4 cool periwinkle tones and dark ink to convey battle-tested API infrastructure."
    },
    {
      id: "hasura-sec-04",
      index: "04",
      nameZh: "极净单屏底部收束",
      nameEn: "Minimal Single-Screen Footer Band",
      selector: "<footer>",
      bbox: "1440 × 660px (y: 441px)",
      img: "/catalog/hasura/sections/footer.jpg",
      noteZh: "保持极低噪音的纯白底边与克制链接索引，不打断双产品分流体验。",
      noteEn: "Maintains a quiet white footer line without distracting from the two-card product gateway."
    }
  ],
  measuredColors: [
    { roleZh: "纯净亮白主画布", roleEn: "Pure Bright White Canvas", cssVar: "--brand-canvas", hex: "#FFFFFF", share: "62.0%" },
    { roleZh: "极浅灰辅助底面", roleEn: "Soft Neutral Surface", cssVar: "--brand-surface", hex: "#F5F5F5", share: "11.5%" },
    { roleZh: "雾蓝银灰 Hasura 卡片色", roleEn: "Cool Periwinkle Card Tone", cssVar: "--brand-periwinkle", hex: "#ACB7D4", share: "9.2%" },
    { roleZh: "清透薄荷 PromptQL 卡片色", roleEn: "Soft Mint PromptQL Tone", cssVar: "--brand-mint", hex: "#B7F5C7", share: "6.8%" },
    { roleZh: "深宝蓝主强调色", roleEn: "Deep Cobalt Accent", cssVar: "--brand-accent", hex: "#1863DC", share: "3.4%" },
    { roleZh: "近黑纯墨主标色", roleEn: "Near-Black Headline Ink", cssVar: "--brand-ink", hex: "#0A0A0A", share: "3.2%" },
    { roleZh: "深灰副文阅读色", roleEn: "Dark Neutral Body Ink", cssVar: "--brand-muted", hex: "#4B5563", share: "2.1%" },
    { roleZh: "柔和浅灰细边框", roleEn: "Subtle Hairline Border", cssVar: "--brand-border", hex: "#D0D0D0", share: "1.8%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Archivo",
      freeAlternative: "Archivo",
      size: "40px",
      weight: "500",
      lineHeight: "48px (1.20)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Archivo\", system-ui, sans-serif; font-size: 40px; font-weight: 500; line-height: 1.2; letter-spacing: -0.02em; color: #0A0A0A;"
    },
    {
      level: "Card Title",
      detectedFamily: "Archivo",
      freeAlternative: "Archivo",
      size: "22px",
      weight: "600",
      lineHeight: "28px (1.27)",
      tracking: "-0.015em",
      cssSnippet: "font-family: \"Archivo\", system-ui, sans-serif; font-size: 22px; font-weight: 600; line-height: 1.27; color: #0A0A0A;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #333333;"
    },
    {
      level: "Eyebrow & API Mono",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "500",
      lineHeight: "16px (1.33)",
      tracking: "0.08em",
      cssSnippet: "font-family: \"JetBrains Mono\", monospace; font-size: 12px; font-weight: 500; letter-spacing: 0.08em; color: #1863DC;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "双产品对称 16px 渐变门户大卡片",
      targetEn: "Symmetrical 16px Dual-Product Portal Card",
      radius: "16px",
      border: "1px solid #E5E7EB",
      shadow: "0 10px 30px rgba(10, 10, 10, 0.05)",
      extra: "soft radial mint (#B7F5C7) vs cool periwinkle (#ACB7D4) wash",
      cssSnippet: "border-radius: 16px; border: 1px solid #E5E7EB; padding: 32px; min-height: 360px;"
    },
    {
      targetZh: "40px 全圆角暗黑起步胶囊键（Get started）",
      targetEn: "40px Pill Obsidian Header CTA",
      radius: "40px",
      border: "none",
      shadow: "none",
      extra: "background: #0A0A0A · color: #FFFFFF",
      cssSnippet: "padding: 8px 18px; border-radius: 40px; background: #0A0A0A; color: #FFFFFF; font-size: 14px;"
    },
    {
      targetZh: "高留白单屏居中叙事容器",
      targetEn: "Single-Viewport Centered Gallery Container",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "max-width: 1080px · ultra-calm 2-column split",
      cssSnippet: "max-width: 1080px; margin: 0 auto; display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "双产品渐变入口大卡",
      targetEn: "Dual-Product Portal Card",
      restBg: "#F5F5F5",
      restBorder: "#E5E7EB",
      restColor: "#0A0A0A",
      hoverBg: "#FFFFFF",
      hoverBorder: "#1863DC",
      hoverColor: "#000615",
      transition: "200ms ease",
      cssSnippet: ".hs-portal-card { border: 1px solid #E5E7EB; border-radius: 16px; transition: transform 200ms ease, border-color 200ms ease; }\n.hs-portal-card:hover { transform: translateY(-2px); border-color: #1863DC; }"
    },
    {
      targetZh: "顶栏炭黑胶囊按钮",
      targetEn: "Obsidian Pill CTA",
      restBg: "#0A0A0A",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#1863DC",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".hs-btn-pill { background: #0A0A0A; color: #FFFFFF; border-radius: 40px; transition: background-color 150ms ease; }\n.hs-btn-pill:hover { background: #1863DC; }"
    }
  ]
};
