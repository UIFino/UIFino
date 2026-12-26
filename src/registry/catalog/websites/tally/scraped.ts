import type { CatalogScrapedData } from "@/core/design-md";

export const tallyScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "976px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://tally.so/",
      desktopImg: "/catalog/tally/pages/home-desktop.jpg",
      mobileImg: "/catalog/tally/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "极简纯白导航顶栏",
          nameEn: "Minimal White Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 60px，纯白底板左侧 Tally 星标字标，右侧排列 Pricing / Login 与 #0070D7 蓝色 Create form 小按钮。",
          noteEn: "60px crisp white header pairing the Tally mark, nav links, and a 7px-radius #0070D7 Create form CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.4 },
            mobile: { topPct: 0, heightPct: 0.34 }
          }
        },
        {
          index: "02",
          nameZh: "居中大字首屏与文档表单窗",
          nameEn: "Hero & Live Form Editor",
          layoutZh: "居中叠层",
          layoutEn: "Stacked Hero",
          noteZh: "64px 粗体 Inter 紧凑主标题配手绘彩色下划线，下方直接嵌套纯白带微细描边的真实表单编辑器界面。",
          noteEn: "64px bold tight-tracked Inter headline with playful sketch accents above a live doc-style form canvas.",
          bounds: {
            desktop: { topPct: 0.4, heightPct: 12.6 },
            mobile: { topPct: 0.34, heightPct: 10.66 }
          }
        },
        {
          index: "03",
          nameZh: "差异化理念与核心功能块",
          nameEn: "Builder Principles & Blocks",
          layoutZh: "单栏加双列",
          layoutEn: "Single + 2-Col",
          noteZh: "36px 章节标题配粉色/蓝绿色手绘圈点重点，展开逻辑跳转、支付收款与自定义字段演示卡。",
          noteEn: "36px headings accented by pink and teal hand-drawn strokes around logic, payments, and input block cards.",
          bounds: {
            desktop: { topPct: 13, heightPct: 26 },
            mobile: { topPct: 11, heightPct: 27 }
          }
        },
        {
          index: "04",
          nameZh: "智能化定制与嵌入分享区",
          nameEn: "Smart Forms & Sharing",
          layoutZh: "错位图文带",
          layoutEn: "2-Col Features",
          noteZh: "高留白 976px 主容器交替排布条件逻辑图解、无水印定制、多平台嵌入与实时统计卡片。",
          noteEn: "Airy 976px column alternating conditional logic, custom theming, embed previews, and analytics widgets.",
          bounds: {
            desktop: { topPct: 39, heightPct: 26 },
            mobile: { topPct: 38, heightPct: 25 }
          }
        },
        {
          index: "05",
          nameZh: "生态集成、口碑墙与问答",
          nameEn: "Integrations & Reviews",
          layoutZh: "徽标加卡片",
          layoutEn: "Logos + Cards",
          noteZh: "Notion / Make / Ghost 等生态集成横带衔接用户真实评价卡片与底部免费创建转化区。",
          noteEn: "Integration strips for Notion, Make, and Ghost paired with concise customer quotes and closing CTA.",
          bounds: {
            desktop: { topPct: 65, heightPct: 30.8 },
            mobile: { topPct: 63, heightPct: 28.06 }
          }
        },
        {
          index: "06",
          nameZh: "五栏轻盈站点地图页脚",
          nameEn: "5-Column Minimal Footer",
          layoutZh: "五列目录格",
          layoutEn: "5-Col Footer",
          noteZh: "高度 636px，纯白画布下方排布 Tally 标志与五组低饱和度灰字产品、模板和帮助索引。",
          noteEn: "636px white footer organizing the Tally mark and five clean columns of product and help links.",
          bounds: {
            desktop: { topPct: 95.8, heightPct: 4.2 },
            mobile: { topPct: 91.06, heightPct: 8.94 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://tally.so/pricing",
      desktopImg: "/catalog/tally/pages/pricing-desktop.webp",
      mobileImg: "/catalog/tally/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "极简纯白导航顶栏",
          nameEn: "Minimal White Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 60px，与首页完全一致的轻量纯白顶栏与右侧蓝色创建表单入口。",
          noteEn: "60px consistent white navbar with primary blue Create form action.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.1 },
            mobile: { topPct: 0, heightPct: 0.82 }
          }
        },
        {
          index: "02",
          nameZh: "免费核心权益与三档套餐",
          nameEn: "Free Pledge & Paid Tiers",
          layoutZh: "双列加三档",
          layoutEn: "2-Col + Tiers",
          noteZh: "先强调无限免费表单承诺，再以粉/蓝手绘高光区分 Pro 与 Business 两档进阶卡片。",
          noteEn: "Leads with unlimited free forms, then contrasts Pro and Business tiers with bright pink and blue highlights.",
          bounds: {
            desktop: { topPct: 1.1, heightPct: 40.9 },
            mobile: { topPct: 0.82, heightPct: 37.18 }
          }
        },
        {
          index: "03",
          nameZh: "转化召唤与折叠常见问题",
          nameEn: "CTA & FAQ Accordion",
          layoutZh: "居中加问答",
          layoutEn: "CTA + FAQ",
          noteZh: "手绘人物插画配免费创建按钮，下方以 1px 淡灰横线分隔清爽 FAQ 问答列表。",
          noteEn: "Playful line-art illustration and blue CTA button followed by clean hairline FAQ accordions.",
          bounds: {
            desktop: { topPct: 42, heightPct: 46.3 },
            mobile: { topPct: 38, heightPct: 40.12 }
          }
        },
        {
          index: "04",
          nameZh: "五栏轻盈站点地图页脚",
          nameEn: "5-Column Minimal Footer",
          layoutZh: "五列目录格",
          layoutEn: "5-Col Footer",
          noteZh: "与首页保持完全一致的五栏极简纯白页脚结构。",
          noteEn: "Consistent 5-column minimalist footer on pure #FFFFFF canvas.",
          bounds: {
            desktop: { topPct: 88.3, heightPct: 11.7 },
            mobile: { topPct: 78.12, heightPct: 21.88 }
          }
        }
      ]
    },
    {
      id: "login",
      titleZh: "登录入口",
      titleEn: "Log in",
      path: "/login",
      url: "https://tally.so/login",
      desktopImg: "/catalog/tally/pages/login-desktop.webp",
      mobileImg: "/catalog/tally/pages/login-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯白居中极简登录表单",
          nameEn: "Centered Minimal Login",
          layoutZh: "单列居中栈",
          layoutEn: "Centered Form",
          noteZh: "零冗余背景装饰，居中纵向排列 Google / Apple / SSO 快捷入口、邮箱密码输入框与黑色主按钮。",
          noteEn: "Clean white viewport with stacked SSO pills, minimal hairline inputs, and a crisp solid black Continue button.",
          bounds: {
            desktop: { topPct: 0, heightPct: 100 },
            mobile: { topPct: 0, heightPct: 100 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "tally-sec-01",
      index: "01",
      nameZh: "极简纯白顶栏",
      nameEn: "Minimal White Header",
      selector: "<header>",
      bbox: "1440 × 60px (y: 0px)",
      img: "/catalog/tally/sections/01-header.webp",
      noteZh: "实测高 60px，零投影纯白背景配 Tally 星标字标、紧凑导航链接与 7px 圆角 #0070D7 主按钮。",
      noteEn: "Measured 60px pure-white bar pairing the Tally mark, minimal nav links, and 7px-radius #0070D7 button."
    },
    {
      id: "tally-sec-02",
      index: "02",
      nameZh: "首屏宣言与文档表单窗",
      nameEn: "Hero & Doc-Style Form Stage",
      selector: "<section>",
      bbox: "1440 × 840px (y: 60px)",
      img: "/catalog/tally/sections/02-hero.webp",
      noteZh: "64px 粗体 Inter 紧凑大标题叠加粉彩手绘圈线，紧贴实时交互文档感表单界面预览。",
      noteEn: "64px tight-tracked Inter headline with sketch accents framing an interactive Notion-like form canvas."
    },
    {
      id: "tally-sec-03",
      index: "03",
      nameZh: "类文档表单构造演示",
      nameEn: "Form Builder Showcase",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1300px)",
      img: "/catalog/tally/sections/03-form-builder.webp",
      noteZh: "展示输入即建表的轻盈操作流，辅以粉色手绘标注箭头与 9% 暖黑透明细框卡片。",
      noteEn: "Illustrates type-to-build blocks annotated by playful pink sketch arrows inside 9%-ink hairline frames."
    },
    {
      id: "tally-sec-04",
      index: "04",
      nameZh: "智能逻辑与条件分支卡",
      nameEn: "Logic & Smart Features",
      selector: "<section>",
      bbox: "1440 × 840px (y: 4200px)",
      img: "/catalog/tally/sections/04-features.webp",
      noteZh: "以极简暖灰字色与细框条件卡片演示计算字段、跳转分支与自定义页面样式。",
      noteEn: "Clean hairline cards demonstrating conditional logic, calculated fields, and custom form styling."
    },
    {
      id: "tally-sec-05",
      index: "05",
      nameZh: "免费与进阶三档定价表",
      nameEn: "Free & Paid Pricing Tiers",
      selector: "<section>",
      bbox: "1440 × 840px (/pricing y: 60px)",
      img: "/catalog/tally/sections/05-pricing.webp",
      noteZh: "清晰呈现无限免费基础层与 Pro/Business 进阶权益，局部用高辨识度洋红与亮蓝手绘下划线导视。",
      noteEn: "Highlights unlimited free forms alongside Pro and Business tiers punctuated by pink and blue accents."
    },
    {
      id: "tally-sec-06",
      index: "06",
      nameZh: "五栏纯白极简页脚",
      nameEn: "5-Column Minimal Footer",
      selector: "<footer>",
      bbox: "1440 × 636px (y: 14539px)",
      img: "/catalog/tally/sections/06-footer.webp",
      noteZh: "纯白底板上均匀排布品牌星标与五列灰字（#5F5E5A）站点导航，延续文档级克制呼吸感。",
      noteEn: "Airy white footer balancing the Tally mark and five tidy sitemap columns in #5F5E5A muted ink."
    }
  ],
  measuredColors: [
    {
      roleZh: "全局纯白纸面底",
      roleEn: "Pure Paper Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "82%"
    },
    {
      roleZh: "轻量卡片微灰底",
      roleEn: "Subtle Surface Gray",
      cssVar: "--brand-surface",
      hex: "#F7F6F3",
      share: "8%"
    },
    {
      roleZh: "主文字暖墨黑",
      roleEn: "Warm Charcoal Ink",
      cssVar: "--brand-ink",
      hex: "#37352F",
      share: "4.5%"
    },
    {
      roleZh: "二级说明中性灰",
      roleEn: "Secondary Muted Gray",
      cssVar: "--brand-muted",
      hex: "#5F5E5A",
      share: "3%"
    },
    {
      roleZh: "9% 暖黑半透细框",
      roleEn: "Hairline Rule (9% Ink)",
      cssVar: "--brand-border",
      hex: "#E3E2DF",
      share: "1.5%"
    },
    {
      roleZh: "主操作清晰天蓝",
      roleEn: "Primary Action Blue",
      cssVar: "--brand-accent",
      hex: "#0070D7",
      share: "0.7%"
    },
    {
      roleZh: "手绘强调洋红粉",
      roleEn: "Sketch Highlight Pink",
      cssVar: "--brand-pink",
      hex: "#F81CE5",
      share: "0.3%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "64px",
      weight: "700",
      lineHeight: "64px (1.00)",
      tracking: "-2px (-0.031em)",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 64px; font-weight: 700; line-height: 1; letter-spacing: -0.031em; color: #000000;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "36px",
      weight: "700",
      lineHeight: "41.4px (1.15)",
      tracking: "-0.7px",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 36px; font-weight: 700; line-height: 1.15; letter-spacing: -0.02em; color: #000000;'
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "26px",
      weight: "800",
      lineHeight: "29.9px (1.15)",
      tracking: "-0.4px",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 26px; font-weight: 800; line-height: 1.15; color: #000000;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "22px",
      weight: "500",
      lineHeight: "27.5px (1.25)",
      tracking: "0px",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 22px; font-weight: 500; line-height: 1.25; color: #37352F;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "顶栏创建表单主按钮",
      targetEn: "Compact Primary Action Button",
      radius: "7px",
      border: "none",
      shadow: "none",
      extra: "height: 28px · padding: 0 10px",
      cssSnippet: "height: 28px; padding: 0 10px; border-radius: 7px; background: #0070D7; color: #FFFFFF; font-size: 14px; font-weight: 600;"
    },
    {
      targetZh: "类文档表单演示窗卡片",
      targetEn: "Doc-Style Form Preview Card",
      radius: "12px",
      border: "1px solid rgba(55, 53, 47, 0.09)",
      shadow: "0 12px 32px rgba(0, 0, 0, 0.05)",
      extra: "background: #FFFFFF · max-width: 976px",
      cssSnippet: "background: #FFFFFF; border: 1px solid rgba(55, 53, 47, 0.09); border-radius: 12px; box-shadow: 0 12px 32px rgba(0, 0, 0, 0.05);"
    },
    {
      targetZh: "极简登录与输入控件",
      targetEn: "Login Field & SSO Pill",
      radius: "8px",
      border: "1px solid #DFDFDE",
      shadow: "none",
      extra: "height: 40px · background: #FFFFFF",
      cssSnippet: "height: 40px; border-radius: 8px; border: 1px solid #DFDFDE; background: #FFFFFF; color: #37352F; font-size: 14px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "主蓝色创建按钮（Create form）",
      targetEn: "Primary Blue Button",
      restBg: "#0070D7",
      restBorder: "#0070D7",
      restColor: "#FFFFFF",
      hoverBg: "#005BB5",
      hoverBorder: "#005BB5",
      hoverColor: "#FFFFFF",
      transition: "100ms ease-in-out",
      cssSnippet: ".tally-btn { background: #0070D7; color: #FFFFFF; border-radius: 7px; transition: background-color 100ms ease-in-out; }\n.tally-btn:hover { background: #005BB5; }"
    },
    {
      targetZh: "顶栏与页脚文字导航",
      targetEn: "Minimal Nav Link",
      restBg: "#FFFFFF",
      restBorder: "#E3E2DF",
      restColor: "#37352F",
      hoverBg: "#F7F6F3",
      hoverBorder: "#D6D5D2",
      hoverColor: "#000000",
      transition: "100ms ease-in-out",
      cssSnippet: ".tally-link { color: #37352F; border-radius: 6px; transition: background-color 100ms ease-in-out; }\n.tally-link:hover { background: #F7F6F3; color: #000000; }"
    },
    {
      targetZh: "登录页黑色提交按钮（Continue）",
      targetEn: "Auth Solid Black Button",
      restBg: "#000000",
      restBorder: "#000000",
      restColor: "#FFFFFF",
      hoverBg: "#262522",
      hoverBorder: "#262522",
      hoverColor: "#FFFFFF",
      transition: "120ms ease",
      cssSnippet: ".tally-auth-btn { background: #000000; color: #FFFFFF; border-radius: 8px; transition: background-color 120ms ease; }\n.tally-auth-btn:hover { background: #262522; }"
    }
  ]
};
