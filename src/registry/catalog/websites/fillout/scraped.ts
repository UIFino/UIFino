import type { CatalogScrapedData } from "@/core/design-md";

export const filloutScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1240px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.fillout.com/",
      desktopImg: "/catalog/fillout/pages/home-desktop.webp",
      mobileImg: "/catalog/fillout/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "透明轻量顶部导航栏",
          nameEn: "Lightweight Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 66px，悬浮于蓝天插画首屏之上，左侧品牌字标与右侧深炭圆角开始按钮清晰利落。",
          noteEn: "66px translucent bar floating above the sky hero with clean wordmark and crisp #333333 CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.07 },
            mobile: { topPct: 0, heightPct: 0.73 }
          }
        },
        {
          index: "02",
          nameZh: "蓝天插画首屏与交互表单",
          nameEn: "Cloud-Sky Hero & Form Stage",
          layoutZh: "上下叠层",
          layoutEn: "Stacked Stage",
          noteZh: "68px 紧凑黑体标题悬浮于柔和云海插画之上，下方衔接真实表单搭建界面与客户徽标横条。",
          noteEn: "68px Inter headline floating above soft painted clouds, anchored by a live builder preview and logo strip.",
          bounds: {
            desktop: { topPct: 1.07, heightPct: 27.28 },
            mobile: { topPct: 0.73, heightPct: 22.78 }
          }
        },
        {
          index: "03",
          nameZh: "核心构建能力分步展示",
          nameEn: "Form Builder Feature Tour",
          layoutZh: "双栏图文",
          layoutEn: "Split Tour",
          noteZh: "纯白画布辅以极浅灰细边框卡片，逐段呈现条件逻辑、主题定制与响应收集界面。",
          noteEn: "Pure-white surfaces with #EBEBEB hairline cards walking through logic flows, theming, and responses.",
          bounds: {
            desktop: { topPct: 28.35, heightPct: 32.24 },
            mobile: { topPct: 23.51, heightPct: 34.64 }
          }
        },
        {
          index: "04",
          nameZh: "全平台集成与使用场景",
          nameEn: "Integrations & Use Cases",
          layoutZh: "徽标加三列",
          layoutEn: "Logos + 3-Col",
          noteZh: "整齐排列第三方应用连接图标并附多行业评分背书与模板场景卡片。",
          noteEn: "Structured integration icon grid followed by verified review ratings and creator use-case cards.",
          bounds: {
            desktop: { topPct: 60.59, heightPct: 26.8 },
            mobile: { topPct: 58.15, heightPct: 26.55 }
          }
        },
        {
          index: "05",
          nameZh: "深炭转换横幅与多列页脚",
          nameEn: "Dark Callout & Sitemap Footer",
          layoutZh: "卡片加页脚",
          layoutEn: "CTA + Footer",
          noteZh: "纯白画布收束至 #1E1E1E 深色转化卡与多列网站索引页脚。",
          noteEn: "Closes with a crisp #1E1E1E callout card seated directly above an organized multi-column dark footer.",
          bounds: {
            desktop: { topPct: 87.39, heightPct: 12.61 },
            mobile: { topPct: 84.7, heightPct: 15.3 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.fillout.com/pricing",
      desktopImg: "/catalog/fillout/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/fillout/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "定价页顶部导航栏",
          nameEn: "Pricing Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 66px，跨页面延续极简无框导航体验。",
          noteEn: "66px borderless bar consistent with the homepage header.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.65 },
            mobile: { topPct: 0, heightPct: 0.87 }
          }
        },
        {
          index: "02",
          nameZh: "方案矩阵与权益明细",
          nameEn: "Tier Cards & Feature Matrix",
          layoutZh: "四列细表",
          layoutEn: "4-Col Matrix",
          noteZh: "极简浅灰细线对齐免费与团队套餐权益，数字清晰易扫读。",
          noteEn: "Hairline-aligned Free, Starter, Pro, and Business pricing columns with detailed feature rows.",
          bounds: {
            desktop: { topPct: 0.65, heightPct: 68.35 },
            mobile: { topPct: 0.87, heightPct: 60.13 }
          }
        },
        {
          index: "03",
          nameZh: "企业深色横幅与页脚",
          nameEn: "Enterprise Band & Footer",
          layoutZh: "深色加页脚",
          layoutEn: "Dark + Footer",
          noteZh: "深炭黑企业定制卡搭配暖琥珀黄按钮，下方衔接常见问答与完整深色页脚。",
          noteEn: "Dark enterprise banner accented with warm amber CTA, followed by FAQs and full dark sitemap footer.",
          bounds: {
            desktop: { topPct: 69, heightPct: 31 },
            mobile: { topPct: 61, heightPct: 39 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "fillout-sec-01",
      index: "01",
      nameZh: "透明轻量顶部导航",
      nameEn: "Lightweight Top Bar",
      selector: "<header>",
      bbox: "1440 × 66px (y: 0px)",
      img: "/catalog/fillout/sections/01-header.webp",
      noteZh: "66px 轻量透明导航栏，居中排布核心产品菜单并在右侧提供简洁登录与创建入口。",
      noteEn: "66px airy translucent header organizing product links centrally with clean sign-in and signup controls."
    },
    {
      id: "fillout-sec-02",
      index: "02",
      nameZh: "云海插画首屏舞台",
      nameEn: "Cloud-Sky Hero Stage",
      selector: "<section>",
      bbox: "1440 × 840px (y: 66px)",
      img: "/catalog/fillout/sections/02-div.webp",
      noteZh: "柔和云海插画与居中表单主视觉结合，突出零代码构建美观表单的轻松气质。",
      noteEn: "Soft cloud-sky backdrop framing a centered headline and interactive form preview with effortless clarity."
    },
    {
      id: "fillout-sec-03",
      index: "03",
      nameZh: "客户徽标与评分条",
      nameEn: "Logo & Rating Strip",
      selector: "<section>",
      bbox: "1440 × 295px (y: 1459px)",
      img: "/catalog/fillout/sections/03-div.webp",
      noteZh: "单色客户徽标阵列搭配产品评分标识，快速建立团队级表单工具背书。",
      noteEn: "Compact strip of monochrome customer wordmarks and review ratings establishing immediate product trust."
    },
    {
      id: "fillout-sec-04",
      index: "04",
      nameZh: "表单编辑器能力展示",
      nameEn: "Form Builder Showcase",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1754px)",
      img: "/catalog/fillout/sections/04-div.webp",
      noteZh: "直观拆解拖拽式条件逻辑、多步跳转与字段组件面板的高效工作流。",
      noteEn: "Interactive showcase highlighting drag-and-drop fields, conditional branching, and multi-page flows."
    },
    {
      id: "fillout-sec-05",
      index: "05",
      nameZh: "主题定制与品牌观感",
      nameEn: "Custom Styling Preview",
      selector: "<section>",
      bbox: "1440 × 831px (y: 2918px)",
      img: "/catalog/fillout/sections/05-div.webp",
      noteZh: "并列演示配色、圆角与背景定制效果，强调表单与官网视觉系统的无缝融合。",
      noteEn: "Side-by-side preview of custom palettes, typography, and radii seamlessly matching host brand systems."
    },
    {
      id: "fillout-sec-06",
      index: "06",
      nameZh: "全生态应用集成网格",
      nameEn: "App Integrations Grid",
      selector: "<section>",
      bbox: "1440 × 659px (y: 3749px)",
      img: "/catalog/fillout/sections/06-div.webp",
      noteZh: "规整图标网格汇总 Notion、Airtable、Slack 与支付插件的一键同步能力。",
      noteEn: "Structured icon grid highlighting native sync across Notion, Airtable, Slack, and payment processors."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯白主体画布底板",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "72.3%"
    },
    {
      roleZh: "极浅灰次级过渡背景",
      roleEn: "Near-White Surface",
      cssVar: "--brand-surface",
      hex: "#FBFBFB",
      share: "20.3%"
    },
    {
      roleZh: "柔和浅雾表单底色",
      roleEn: "Soft Mist Neutral",
      cssVar: "--brand-elevated",
      hex: "#FAFAFA",
      share: "6.3%"
    },
    {
      roleZh: "细线框浅灰分隔色",
      roleEn: "Hairline Border Grey",
      cssVar: "--brand-border",
      hex: "#EBEBEB",
      share: "0.4%"
    },
    {
      roleZh: "深炭黑主按钮底色",
      roleEn: "Charcoal Primary CTA",
      cssVar: "--brand-accent",
      hex: "#333333",
      share: "0.4%"
    },
    {
      roleZh: "纯黑大标题文字色",
      roleEn: "Pure Black Display Ink",
      cssVar: "--brand-ink",
      hex: "#000000",
      share: "0.3%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "inter",
      freeAlternative: "Inter",
      size: "68px",
      weight: "600",
      lineHeight: "68px (1.00)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 68px; font-weight: 600; line-height: 1; letter-spacing: -0.02em; color: #000000;"
    },
    {
      level: "H2 Section",
      detectedFamily: "blMelody",
      freeAlternative: "Plus Jakarta Sans",
      size: "40px",
      weight: "600",
      lineHeight: "44px (1.10)",
      tracking: "-0.015em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 40px; font-weight: 600; line-height: 1.1; color: #333333;"
    },
    {
      level: "Body Copy",
      detectedFamily: "inter",
      freeAlternative: "Inter",
      size: "22px",
      weight: "400",
      lineHeight: "26px (1.18)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #5C5C5C;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "深炭黑开始行动按钮",
      targetEn: "Charcoal Primary Button",
      radius: "8px",
      border: "1px solid rgba(0, 0, 0, 0.8)",
      shadow: "0 1px 3px rgba(0, 0, 0, 0.4), 1px 4px 8px rgba(0, 0, 0, 0.12)",
      extra: "height: 34px · padding: 0 14px",
      cssSnippet: "height: 34px; padding: 0 14px; border-radius: 8px; background: #333333; color: #FFFFFF; box-shadow: 0 0 0 1px rgba(0,0,0,0.8), 0 1px 3px rgba(0,0,0,0.4);"
    },
    {
      targetZh: "白底细框表单展示卡",
      targetEn: "Hairline Builder Card",
      radius: "12px",
      border: "1px solid #EBEBEB",
      shadow: "none",
      extra: "background: #FFFFFF",
      cssSnippet: "background: #FFFFFF; border: 1px solid #EBEBEB; border-radius: 12px; padding: 24px;"
    },
    {
      targetZh: "极简无框顶部导航条",
      targetEn: "Borderless Top Header",
      radius: "0px",
      border: "0px none",
      shadow: "none",
      extra: "height: 66px · background: transparent",
      cssSnippet: "height: 66px; background: transparent;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深炭圆角主行动按钮",
      targetEn: "Charcoal Primary Action",
      restBg: "#333333",
      restBorder: "#1A1A1A",
      restColor: "#FFFFFF",
      hoverBg: "#1A1A1A",
      hoverBorder: "#000000",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".fillout-cta { background: #333333; color: #FFFFFF; border-radius: 8px; transition: background-color 150ms cubic-bezier(0.4, 0, 0.2, 1); }\n.fillout-cta:hover { background: #1A1A1A; }"
    },
    {
      targetZh: "次级导航与功能链接",
      targetEn: "Secondary Nav Link",
      restBg: "#FFFFFF",
      restBorder: "#EBEBEB",
      restColor: "#5C5C5C",
      hoverBg: "#F3F3F3",
      hoverBorder: "#DEDEDE",
      hoverColor: "#111111",
      transition: "150ms ease",
      cssSnippet: ".fillout-link { color: #5C5C5C; transition: color 150ms ease; }\n.fillout-link:hover { color: #111111; }"
    }
  ]
};
