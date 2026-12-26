import type { CatalogScrapedData } from "@/core/design-md";

export const koFiScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://ko-fi.com/",
      desktopImg: "/catalog/ko-fi/pages/home-desktop.webp",
      mobileImg: "/catalog/ko-fi/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "暖奶油首屏与插画徽标",
          nameEn: "Warm Cream Hero & Mascots",
          layoutZh: "居中主视觉",
          layoutEn: "Centered Hero",
          noteZh: "暖奶油纸感底色（#F4EFE7）承托粗体圆形展示标题、简短导语与手绘创作者小人插画。",
          noteEn: "Warm cream canvas (#F4EFE7) framing chunky display typography, short lead copy, and hand-drawn creator spot art.",
          bounds: {
            desktop: { topPct: 0, heightPct: 14.57 },
            mobile: { topPct: 0, heightPct: 8.79 }
          }
        },
        {
          index: "02",
          nameZh: "多渠道收款演示卡",
          nameEn: "Payday Your Way Showcase",
          layoutZh: "居中单卡",
          layoutEn: "Centered Card",
          noteZh: "高对比黑描边卡片直观展示打赏、会员与商品收益直接入账流程。",
          noteEn: "Crisp dark-stroked product frame illustrating direct tips, memberships, and digital shop payouts.",
          bounds: {
            desktop: { topPct: 14.57, heightPct: 17.6 },
            mobile: { topPct: 8.79, heightPct: 11.76 }
          }
        },
        {
          index: "03",
          nameZh: "创作者分类与真实人像墙",
          nameEn: "Creator Categories & Portraits",
          layoutZh: "标签加三列",
          layoutEn: "Pills + 3-Col",
          noteZh: "可切换的创作者类型胶囊标签配三列圆角实拍人像与真实作品案例。",
          noteEn: "Selectable creator niche pills paired with a 3-column rounded portrait gallery and community quotes.",
          bounds: {
            desktop: { topPct: 32.17, heightPct: 19.62 },
            mobile: { topPct: 20.55, heightPct: 19.61 }
          }
        },
        {
          index: "04",
          nameZh: "品牌故事与问答模块",
          nameEn: "Creative Joy Story & FAQ",
          layoutZh: "图文叠层",
          layoutEn: "Story + FAQ",
          noteZh: "结合手绘杯子吉祥物、纯白衬底叙事卡与晴空蓝常见问题折叠条。",
          noteEn: "Pairs line-art coffee cup mascots with a crisp white story card and sky-blue FAQ accordions.",
          bounds: {
            desktop: { topPct: 51.79, heightPct: 34.11 },
            mobile: { topPct: 40.16, heightPct: 30.65 }
          }
        },
        {
          index: "05",
          nameZh: "晴空蓝转化带与页脚",
          nameEn: "Sky-Blue CTA & Footer",
          layoutZh: "通栏收尾",
          layoutEn: "Banner + Footer",
          noteZh: "柔和晴空蓝（#AAC9F7）通栏横幅配黑色胶囊注册按钮，底部收束多列社区导航。",
          noteEn: "Soft sky-blue (#AAC9F7) conversion band with a black pill signup action above a compact community footer.",
          bounds: {
            desktop: { topPct: 85.9, heightPct: 14.1 },
            mobile: { topPct: 70.81, heightPct: 29.19 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://ko-fi.com/pricing",
      desktopImg: "/catalog/ko-fi/pages/pricing-desktop.webp",
      mobileImg: "/catalog/ko-fi/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "定价页浅色首屏",
          nameEn: "Pricing Hero Banner",
          layoutZh: "居中主视觉",
          layoutEn: "Centered Hero",
          noteZh: "简洁阐述零月费与透明抽成策略，下方直达收费明细卡片。",
          noteEn: "Lead statement highlighting zero monthly lock-in and transparent fees leading directly into plan cards.",
          bounds: {
            desktop: { topPct: 0, heightPct: 9 },
            mobile: { topPct: 0, heightPct: 5.85 }
          }
        },
        {
          index: "02",
          nameZh: "方案对比与功能清单",
          nameEn: "Plan Matrix & Fee Breakdown",
          layoutZh: "双列清单",
          layoutEn: "2-Col Matrix",
          noteZh: "温暖米白卡片对比标准版与 Plus 版权益，清晰列出平台手续费差异。",
          noteEn: "Warm off-white tier cards comparing standard and contributor plans with clear fee breakdowns.",
          bounds: {
            desktop: { topPct: 9, heightPct: 49.49 },
            mobile: { topPct: 5.85, heightPct: 59.69 }
          }
        },
        {
          index: "03",
          nameZh: "收费常见问答",
          nameEn: "Pricing FAQ Accordion",
          layoutZh: "单列折叠",
          layoutEn: "FAQ Stack",
          noteZh: "以柔和淡紫底衬出圆角问答折叠条，逐项解答打款周期与平台佣金。",
          noteEn: "Soft lavender band holding rounded FAQ rows detailing payout timing and transaction fees.",
          bounds: {
            desktop: { topPct: 58.49, heightPct: 23.92 },
            mobile: { topPct: 65.54, heightPct: 13.59 }
          }
        },
        {
          index: "04",
          nameZh: "转化横幅与页脚",
          nameEn: "Closing CTA & Footer",
          layoutZh: "居中加页脚",
          layoutEn: "CTA + Footer",
          noteZh: "保留品牌一致的号召按钮与社区帮助链接页脚。",
          noteEn: "Consistent closing conversion callout and multi-link creator footer.",
          bounds: {
            desktop: { topPct: 82.41, heightPct: 17.59 },
            mobile: { topPct: 79.13, heightPct: 20.87 }
          }
        }
      ]
    },
    {
      id: "features",
      titleZh: "核心特性",
      titleEn: "Features",
      path: "/features",
      url: "https://ko-fi.com/features",
      desktopImg: "/catalog/ko-fi/pages/features-desktop.webp",
      mobileImg: "/catalog/ko-fi/pages/features-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "特性总览首屏",
          nameEn: "Features Hero Banner",
          layoutZh: "居中主视觉",
          layoutEn: "Centered Hero",
          noteZh: "概括打赏、会员订阅、数字商店与约稿四类创作者变现能力。",
          noteEn: "Introduces tips, memberships, digital shops, and commissions for independent creators.",
          bounds: {
            desktop: { topPct: 0, heightPct: 9.82 },
            mobile: { topPct: 0, heightPct: 7.25 }
          }
        },
        {
          index: "02",
          nameZh: "彩色步骤便当格",
          nameEn: "Colored Feature Bento Grid",
          layoutZh: "双列彩卡",
          layoutEn: "2-Col Bento",
          noteZh: "蓝、粉、米、紫浅色调圆角功能卡串联建页、收款与分享步骤。",
          noteEn: "Pastel blue, blush, cream, and lilac rounded cards walking through page setup, payouts, and sharing.",
          bounds: {
            desktop: { topPct: 9.82, heightPct: 52.27 },
            mobile: { topPct: 7.25, heightPct: 57 }
          }
        },
        {
          index: "03",
          nameZh: "功能常见问答",
          nameEn: "Features FAQ Accordion",
          layoutZh: "单列折叠",
          layoutEn: "FAQ Stack",
          noteZh: "圆角白底折叠面板集中解答账号门槛与收款支持区域。",
          noteEn: "White rounded accordion stack covering account setup and supported payment regions.",
          bounds: {
            desktop: { topPct: 62.09, heightPct: 17.7 },
            mobile: { topPct: 64.25, heightPct: 12.36 }
          }
        },
        {
          index: "04",
          nameZh: "晴空蓝启动横幅与页脚",
          nameEn: "Get Started Band & Footer",
          layoutZh: "通栏收尾",
          layoutEn: "Banner + Footer",
          noteZh: "以圆形晴空蓝背景承接快速注册按钮与完整底部导航。",
          noteEn: "Soft sky-blue arch callout paired with the primary signup button and site footer.",
          bounds: {
            desktop: { topPct: 79.79, heightPct: 20.21 },
            mobile: { topPct: 76.61, heightPct: 23.39 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "ko-fi-sec-01",
      index: "01",
      nameZh: "暖奶油首屏与插画标题",
      nameEn: "Warm Cream Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/ko-fi/sections/01-section.webp",
      noteZh: "暖奶油纸感底色承载亲和圆润大标题与创作者插画，传递零抽成打赏社区温度。",
      noteEn: "Warm cream paper canvas framing friendly rounded display type and creator illustrations for zero-fee support."
    },
    {
      id: "ko-fi-sec-02",
      index: "02",
      nameZh: "创作者收款卡展示",
      nameEn: "Payday Card Showcase",
      selector: "<section>",
      bbox: "1440 × 840px (y: 955px)",
      img: "/catalog/ko-fi/sections/02-section.webp",
      noteZh: "纯白大圆角卡片直观演示粉丝打赏、会员订阅与即时到账界面。",
      noteEn: "Pure white rounded feature card showcasing instant supporter tips, memberships, and direct creator payouts."
    },
    {
      id: "ko-fi-sec-03",
      index: "03",
      nameZh: "创作者标签与人像墙",
      nameEn: "Creator Gallery",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2108px)",
      img: "/catalog/ko-fi/sections/03-section.webp",
      noteZh: "按插画、播客、开源等品类标签排布真实创作者肖像墙，强化社区信任感。",
      noteEn: "Real creator portrait mosaic grouped by discipline tags like illustration, podcasts, and open-source work."
    },
    {
      id: "ko-fi-sec-04",
      index: "04",
      nameZh: "品牌故事插画卡",
      nameEn: "Creative Joy Story",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3394px)",
      img: "/catalog/ko-fi/sections/04-section.webp",
      noteZh: "以柔和插画卡讲述独立创作者可持续变现理念，平衡工具理性与人文温度。",
      noteEn: "Softly illustrated narrative card articulating sustainable independent creativity without aggressive upsells."
    },
    {
      id: "ko-fi-sec-05",
      index: "05",
      nameZh: "晴空蓝常见问答区",
      nameEn: "Sky-Blue FAQ Block",
      selector: "<section>",
      bbox: "1440 × 840px (y: 4669px)",
      img: "/catalog/ko-fi/sections/05-section.webp",
      noteZh: "晴空蓝大色块切换视觉节奏，清晰解答平台费率、收款方式与账号迁移疑问。",
      noteEn: "Sky-blue tonal band breaking the cream rhythm to answer fee, payout, and onboarding FAQs cleanly."
    },
    {
      id: "ko-fi-sec-06",
      index: "06",
      nameZh: "居中转化行动带",
      nameEn: "Closing CTA Banner",
      selector: "<section>",
      bbox: "1440 × 496px (y: 5629px)",
      img: "/catalog/ko-fi/sections/06-section.webp",
      noteZh: "居中聚焦开页行动召唤与紧凑页脚链接，收尾利落不冗杂。",
      noteEn: "Centered final page-creation call to action paired with a compact, approachable footer link bar."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯白内容卡片底板",
      roleEn: "Pure White Card Surface",
      cssVar: "--brand-surface",
      hex: "#FFFFFF",
      share: "39.7%"
    },
    {
      roleZh: "暖奶油纸感主画布",
      roleEn: "Warm Cream Paper Canvas",
      cssVar: "--brand-canvas",
      hex: "#EDE6DD",
      share: "24.2%"
    },
    {
      roleZh: "浅晴空蓝问答底板",
      roleEn: "Light Sky-Blue Band",
      cssVar: "--brand-sky-soft",
      hex: "#C7DBFA",
      share: "17.3%"
    },
    {
      roleZh: "晴空蓝转化横幅底",
      roleEn: "Sky-Blue Banner Tint",
      cssVar: "--brand-sky-banner",
      hex: "#AAC9F7",
      share: "16.5%"
    },
    {
      roleZh: "暖米细线边框色",
      roleEn: "Warm Oat Border Rule",
      cssVar: "--brand-border",
      hex: "#E9DFD2",
      share: "1.6%"
    },
    {
      roleZh: "深炭黑主文字与胶囊",
      roleEn: "Charcoal Ink & Pill CTA",
      cssVar: "--brand-ink",
      hex: "#202020",
      share: "0.7%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "bogue-black",
      freeAlternative: "Bricolage Grotesque",
      size: "72px",
      weight: "400",
      lineHeight: "72px (1.00)",
      tracking: "normal",
      cssSnippet: "font-family: \"Bricolage Grotesque\", sans-serif; font-size: 72px; font-weight: 800; line-height: 1; color: #202020;"
    },
    {
      level: "H2 Section",
      detectedFamily: "bogue-black",
      freeAlternative: "Bricolage Grotesque",
      size: "60px",
      weight: "400",
      lineHeight: "60px (1.00)",
      tracking: "normal",
      cssSnippet: "font-family: \"Bricolage Grotesque\", sans-serif; font-size: 60px; font-weight: 800; line-height: 1; color: #202020;"
    },
    {
      level: "Body Copy",
      detectedFamily: "DM Sans",
      freeAlternative: "DM Sans",
      size: "30px",
      weight: "400",
      lineHeight: "36px (1.20)",
      tracking: "normal",
      cssSnippet: "font-family: \"DM Sans\", sans-serif; font-size: 18px; font-weight: 400; line-height: 1.5; color: #202020;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "深炭黑注册胶囊按钮",
      targetEn: "Charcoal Signup Pill CTA",
      radius: "9999px",
      border: "1px solid #202020",
      shadow: "none",
      extra: "height: 44px · padding: 0 20px",
      cssSnippet: "height: 44px; padding: 0 20px; border-radius: 9999px; background: #202020; color: #FFFFFF; font-weight: 600;"
    },
    {
      targetZh: "暖白创作者功能卡片",
      targetEn: "Rounded Feature Card",
      radius: "20px",
      border: "1px solid #E9DFD2",
      shadow: "none",
      extra: "background: #FFFFFF",
      cssSnippet: "background: #FFFFFF; border: 1px solid #E9DFD2; border-radius: 20px; padding: 28px;"
    },
    {
      targetZh: "晴空蓝折叠问答条目",
      targetEn: "Sky-Blue FAQ Item",
      radius: "16px",
      border: "1px solid #202020",
      shadow: "none",
      extra: "background: #C7DBFA",
      cssSnippet: "background: #C7DBFA; border: 1px solid #202020; border-radius: 16px; padding: 18px 24px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "主注册黑色胶囊按钮",
      targetEn: "Primary Pill Signup Button",
      restBg: "#202020",
      restBorder: "#202020",
      restColor: "#FFFFFF",
      hoverBg: "#333333",
      hoverBorder: "#333333",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".kofi-cta { background: #202020; color: #FFFFFF; border-radius: 9999px; transition: background-color 150ms ease; }\n.kofi-cta:hover { background: #333333; }"
    },
    {
      targetZh: "创作者分类切换标签",
      targetEn: "Creator Category Filter Pill",
      restBg: "#FFFFFF",
      restBorder: "#E9DFD2",
      restColor: "#202020",
      hoverBg: "#C7DBFA",
      hoverBorder: "#202020",
      hoverColor: "#202020",
      transition: "150ms ease",
      cssSnippet: ".kofi-pill { background: #FFFFFF; border: 1px solid #E9DFD2; color: #202020; transition: all 150ms ease; }\n.kofi-pill:hover { background: #C7DBFA; border-color: #202020; }"
    }
  ]
};
