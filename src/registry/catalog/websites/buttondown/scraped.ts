import type { CatalogScrapedData } from "@/core/design-md";

export const buttondownScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://buttondown.com/",
      desktopImg: "/catalog/buttondown/pages/home-desktop.webp",
      mobileImg: "/catalog/buttondown/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "极简白底顶部导航栏",
          nameEn: "Minimal Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 56px，白底清爽排布蓝框信封图标与字标、产品文档链接及 Sign in / Sign up 入口。",
          noteEn: "56px white bar pairing the Buttondown inbox mark left, concise docs/pricing links center, and auth controls right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.99 },
            mobile: { topPct: 0, heightPct: 0.64 }
          }
        },
        {
          index: "02",
          nameZh: "粗黑首屏与插画主区",
          nameEn: "Bold Hero & Artwork",
          layoutZh: "居中加双插画",
          layoutEn: "Centered + Art",
          noteZh: "96px 超粗黑体主标题配手绘钴蓝下划线，左右点缀明快编辑风矢量人物插画与 #0069FF 全圆角按钮。",
          noteEn: "Monumental 96px/900 Auto Pro headline with blue brush underline, flanked by playful illustrations and a #0069FF pill CTA.",
          bounds: {
            desktop: { topPct: 0.99, heightPct: 10.01 },
            mobile: { topPct: 0.64, heightPct: 6.36 }
          }
        },
        {
          index: "03",
          nameZh: "便签体读者证言长文",
          nameEn: "Editorial Story & Notes",
          layoutZh: "单栏长文叙事",
          layoutEn: "Single-Col Essay",
          noteZh: "24px 舒适书卷体娓娓道来产品理念，穿插醒目的 #FEF9C3 暖黄便利贴式作者证言块。",
          noteEn: "24px editorial manifesto interleaved with warm #FEF9C3 sticky-note customer quotes.",
          bounds: {
            desktop: { topPct: 11, heightPct: 26 },
            mobile: { topPct: 7, heightPct: 26 }
          }
        },
        {
          index: "04",
          nameZh: "三栏优势与贴心支持",
          nameEn: "3-Col Value & Support",
          layoutZh: "三列配图格",
          layoutEn: "3-Col Value Grid",
          noteZh: "先以三列轻盈扁平插画阐述独立与长久承诺，下接真人客服团队与开发者支持亮点。",
          noteEn: "Three-column illustrated pillars followed by human concierge support and indie-friendly commitments.",
          bounds: {
            desktop: { topPct: 37, heightPct: 32 },
            mobile: { topPct: 33, heightPct: 38 }
          }
        },
        {
          index: "05",
          nameZh: "免费迁移表单与页脚",
          nameEn: "Migration Form & Footer",
          layoutZh: "表单加四列底",
          layoutEn: "Form + Footer",
          noteZh: "内嵌 #F3F4F6 浅灰卡片式一键人工迁移申请表，底部衔接蓝钮转化与四列极简页脚。",
          noteEn: "Inline #F3F4F6 concierge migration request card followed by closing blue CTA and 4-column gray footer.",
          bounds: {
            desktop: { topPct: 69, heightPct: 31 },
            mobile: { topPct: 71, heightPct: 29 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://buttondown.com/pricing",
      desktopImg: "/catalog/buttondown/pages/pricing-desktop.webp",
      mobileImg: "/catalog/buttondown/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "极简白底顶部导航栏",
          nameEn: "Minimal Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 56px，与首页保持一致的轻盈白底导航结构。",
          noteEn: "56px crisp white navigation bar consistent across marketing routes.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.61 },
            mobile: { topPct: 0, heightPct: 1.35 }
          }
        },
        {
          index: "02",
          nameZh: "订阅数滑块实时算价",
          nameEn: "Subscriber Calculator",
          layoutZh: "居中算价卡",
          layoutEn: "Centered Calc",
          noteZh: "放弃复杂多档卡片，改用单一居中订阅人数滑块实时计算价格与模块化功能加购清单。",
          noteEn: "Replaces multi-tier clutter with a single interactive subscriber slider and transparent add-on toggles.",
          bounds: {
            desktop: { topPct: 1.61, heightPct: 38.39 },
            mobile: { topPct: 1.35, heightPct: 32.65 }
          }
        },
        {
          index: "03",
          nameZh: "常见问题与便签好评",
          nameEn: "FAQ & Sticky Quotes",
          layoutZh: "单栏问答加卡",
          layoutEn: "FAQ + Yellow Notes",
          noteZh: "直白透明的定价问答列表，下方附两张 #FEF9C3 暖黄便利贴式用户好评卡片。",
          noteEn: "Straightforward plain-English pricing FAQ followed by two #FEF9C3 yellow testimonial cards.",
          bounds: {
            desktop: { topPct: 40, heightPct: 47 },
            mobile: { topPct: 34, heightPct: 48 }
          }
        },
        {
          index: "04",
          nameZh: "底部转化与浅灰页脚",
          nameEn: "Closing CTA & Footer",
          layoutZh: "横幅加四列底",
          layoutEn: "CTA + 4-Col Footer",
          noteZh: "高反差 #0069FF 按钮收束并落入标准 #F3F4F6 四列页脚。",
          noteEn: "Single #0069FF action pill above the calm #F3F4F6 four-column sitemap footer.",
          bounds: {
            desktop: { topPct: 87, heightPct: 13 },
            mobile: { topPct: 82, heightPct: 18 }
          }
        }
      ]
    },
    {
      id: "login",
      titleZh: "登录入口",
      titleEn: "Log in",
      path: "/login",
      url: "https://buttondown.com/login",
      desktopImg: "/catalog/buttondown/pages/login-desktop.webp",
      mobileImg: "/catalog/buttondown/pages/login-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "顶部绿色发布公告条",
          nameEn: "Release Notice Strip",
          layoutZh: "通栏公告条",
          layoutEn: "Notice Strip",
          noteZh: "顶部 66px 内置高对比翠绿更新通告胶囊条，直连最新 API 变更日志。",
          noteEn: "Top emerald release notification banner linking directly to recent API updates.",
          bounds: {
            desktop: { topPct: 0, heightPct: 5.5 },
            mobile: { topPct: 0, heightPct: 6.5 }
          }
        },
        {
          index: "02",
          nameZh: "居中快捷认证登录栈",
          nameEn: "Centered Auth Stack",
          layoutZh: "单列居中栈",
          layoutEn: "Centered 420px",
          noteZh: "纯白页面中央纵向排列蓝标、Apple/Google/Passkey 浅灰认证按钮与简洁账密表单。",
          noteEn: "Pure-white canvas centering the cobalt mark, Apple/Google/Passkey buttons, and clean credential inputs.",
          bounds: {
            desktop: { topPct: 5.5, heightPct: 94.5 },
            mobile: { topPct: 6.5, heightPct: 93.5 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "buttondown-sec-01",
      index: "01",
      nameZh: "96px 粗黑首屏与暖黄便签",
      nameEn: "96px Hero & Yellow Quote",
      selector: "<main>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/buttondown/sections/01-main.webp",
      noteZh: "超粗黑 96px 主标与手绘蓝线、左右人物插画、#0069FF 全圆角主钮及 #FEF9C3 便签好评同屏呈现。",
      noteEn: "96px/900 display type with blue underline, flanking illustrations, #0069FF pill button, and #FEF9C3 sticky quote."
    },
    {
      id: "buttondown-sec-02",
      index: "02",
      nameZh: "三栏独立理念插画区",
      nameEn: "3-Pillar Indie Features",
      selector: "<section>",
      bbox: "1440 × 620px (y: 2050px)",
      img: "/catalog/buttondown/sections/02-features.webp",
      noteZh: "纯白底板上三列扁平明彩插画配干练短段落与钴蓝内链，无多余边框修饰。",
      noteEn: "Borderless 3-column editorial feature grid with playful flat illustrations and inline #0069FF text links."
    },
    {
      id: "buttondown-sec-03",
      index: "03",
      nameZh: "浅灰卡片人工迁移表单",
      nameEn: "Concierge Migration Form",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3920px)",
      img: "/catalog/buttondown/sections/03-migration.webp",
      noteZh: "窄栏亲切文案下方嵌套 #F3F4F6 浅灰圆角表单卡，提供一键人工免费迁移通道。",
      noteEn: "Narrow-measure conversational copy above a calm #F3F4F6 rounded migration intake form."
    },
    {
      id: "buttondown-sec-04",
      index: "04",
      nameZh: "极简浅灰四列页脚",
      nameEn: "Minimal Gray Sitemap Footer",
      selector: "<footer>",
      bbox: "1440 × 420px (y: 5247px)",
      img: "/catalog/buttondown/sections/04-footer.webp",
      noteZh: "干净浅灰背景（#F3F4F6）承载品牌图标、社交小标与四列产品/竞品/资源导航。",
      noteEn: "Clean #F3F4F6 surface holding the Buttondown mark, social icons, and 4 compact sitemap columns."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白纸画布",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "57.4%"
    },
    {
      roleZh: "表单与页脚浅灰",
      roleEn: "Soft Neutral Surface",
      cssVar: "--brand-surface",
      hex: "#F3F4F6",
      share: "23.9%"
    },
    {
      roleZh: "证言便签暖黄",
      roleEn: "Sticky-Note Yellow",
      cssVar: "--brand-elevated",
      hex: "#FEF9C3",
      share: "14.7%"
    },
    {
      roleZh: "品牌主按钮钴蓝",
      roleEn: "Signature Cobalt Blue",
      cssVar: "--brand-accent",
      hex: "#0069FF",
      share: "2.2%"
    },
    {
      roleZh: "主文字深黑墨",
      roleEn: "Primary Ink Black",
      cssVar: "--brand-ink",
      hex: "#111827",
      share: "1.1%"
    },
    {
      roleZh: "正文说明石板灰",
      roleEn: "Secondary Slate Copy",
      cssVar: "--brand-muted",
      hex: "#4B5563",
      share: "0.7%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Auto Pro",
      freeAlternative: "DM Sans",
      size: "96px",
      weight: "900",
      lineHeight: "96px (1.00)",
      tracking: "-0.03em",
      cssSnippet: "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 96px; font-weight: 900; line-height: 1; letter-spacing: -0.03em; color: #000000;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Auto Pro",
      freeAlternative: "DM Sans",
      size: "42px",
      weight: "800",
      lineHeight: "48px (1.14)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 42px; font-weight: 800; line-height: 1.14; letter-spacing: -0.02em; color: #000000;"
    },
    {
      level: "Editorial Body",
      detectedFamily: "Auto Pro",
      freeAlternative: "DM Sans",
      size: "20px",
      weight: "400",
      lineHeight: "32px (1.60)",
      tracking: "0em",
      cssSnippet: "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 20px; font-weight: 400; line-height: 1.6; color: #111827;"
    },
    {
      level: "Pricing & API Meta",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "500",
      lineHeight: "20px (1.54)",
      tracking: "0em",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 13px; font-weight: 500; font-variant-numeric: tabular-nums; color: #4B5563;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "钴蓝主转化胶囊（Start your free newsletter）",
      targetEn: "Cobalt Pill CTA",
      radius: "9999px",
      border: "1px solid #0069FF",
      shadow: "none",
      extra: "height: 44px · padding: 0 24px · bg: #0069FF",
      cssSnippet: "height: 44px; padding: 0 24px; border-radius: 9999px; background: #0069FF; color: #FFFFFF; font-size: 15px; font-weight: 600;"
    },
    {
      targetZh: "暖黄便签用户证言块",
      targetEn: "Sticky-Note Quote Block",
      radius: "8px",
      border: "1px solid #FEF08A",
      shadow: "none",
      extra: "background: #FEF9C3 · padding: 28px 32px",
      cssSnippet: "background: #FEF9C3; border: 1px solid #FEF08A; border-radius: 8px; padding: 28px 32px; color: #111827;"
    },
    {
      targetZh: "浅灰迁移表单容器与输入框",
      targetEn: "Concierge Form Surface",
      radius: "12px",
      border: "1px solid #D1D5DC",
      shadow: "none",
      extra: "background: #F3F4F6 · input radius: 6px",
      cssSnippet: "background: #F3F4F6; border: 1px solid #D1D5DC; border-radius: 12px; padding: 28px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "钴蓝主按钮（Start your free newsletter）",
      targetEn: "Cobalt Primary Pill",
      restBg: "#0069FF",
      restBorder: "#0069FF",
      restColor: "#FFFFFF",
      hoverBg: "#0055D4",
      hoverBorder: "#0055D4",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".bd-cta { background: #0069FF; color: #FFFFFF; border-radius: 9999px; transition: background-color 150ms ease; }\n.bd-cta:hover { background: #0055D4; }"
    },
    {
      targetZh: "登录页快捷认证灰框按钮",
      targetEn: "Auth Provider Button",
      restBg: "#F3F4F6",
      restBorder: "#D1D5DC",
      restColor: "#111827",
      hoverBg: "#E5E7EB",
      hoverBorder: "#9CA3AF",
      hoverColor: "#000000",
      transition: "150ms ease",
      cssSnippet: ".bd-auth-btn { background: #F3F4F6; border: 1px solid #D1D5DC; color: #111827; border-radius: 6px; transition: all 150ms ease; }\n.bd-auth-btn:hover { background: #E5E7EB; border-color: #9CA3AF; }"
    }
  ]
};
