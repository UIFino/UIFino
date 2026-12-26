import type { CatalogScrapedData } from "@/core/design-md";

export const flexibitsScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1024px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://flexibits.com/",
      desktopImg: "/catalog/flexibits/pages/home-desktop.webp",
      mobileImg: "/catalog/flexibits/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "三款苹果生态应用首屏",
          nameEn: "App Suite Hero Grid",
          layoutZh: "多卡网格",
          layoutEn: "App Grid",
          noteZh: "鲜明彩色图标呈现 Fantastical、Cardhop 与 Scheduling 协同矩阵。",
          noteEn: "Vibrant app-icon bento spotlighting Fantastical, Cardhop, and Scheduling.",
          bounds: {
            desktop: { topPct: 0, heightPct: 32.37 },
            mobile: { topPct: 0, heightPct: 34.17 }
          }
        },
        {
          index: "02",
          nameZh: "品牌理念声明区",
          nameEn: "Maker Philosophy Band",
          layoutZh: "居中宣言",
          layoutEn: "Statement",
          noteZh: "暖奶油黄点缀传达打造愉悦、灵活效率软件的初心。",
          noteEn: "Warm amber-accented statement highlighting joyful, flexible software craft.",
          bounds: {
            desktop: { topPct: 32.37, heightPct: 22.65 },
            mobile: { topPct: 34.17, heightPct: 15.79 }
          }
        },
        {
          index: "03",
          nameZh: "Flexireads 博客与动态",
          nameEn: "Flexireads Blog Cards",
          layoutZh: "双列图文",
          layoutEn: "Blog Cards",
          noteZh: "鲜活配图展示年度回顾与重点功能更新文章。",
          noteEn: "Colorful editorial cards showcasing product updates and year-in-review posts.",
          bounds: {
            desktop: { topPct: 55.02, heightPct: 31.73 },
            mobile: { topPct: 49.96, heightPct: 31.76 }
          }
        },
        {
          index: "04",
          nameZh: "纯黑极简站点地图页脚",
          nameEn: "Minimal Dark Footer",
          layoutZh: "暗底页脚",
          layoutEn: "Dark Footer",
          noteZh: "375px 简洁纯黑页脚规整排列产品、支持与公司链接。",
          noteEn: "Crisp obsidian footer organizing Products, Support, Account, and Contact columns.",
          bounds: {
            desktop: { topPct: 86.75, heightPct: 13.25 },
            mobile: { topPct: 81.72, heightPct: 18.28 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://flexibits.com/pricing",
      desktopImg: "/catalog/flexibits/pages/pricing-desktop.webp",
      mobileImg: "/catalog/flexibits/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "磨砂顶部导航栏",
          nameEn: "Frosted Top Bar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "44px 苹果风半透明磨砂顶栏，提供全套产品切换与免费试用入口。",
          noteEn: "44px Apple-style frosted bar linking products, blog, and free trial.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.09 },
            mobile: { topPct: 0, heightPct: 0.66 }
          }
        },
        {
          index: "02",
          nameZh: "Flexibits Premium 标题区",
          nameEn: "Premium Hero Intro",
          layoutZh: "居中标题",
          layoutEn: "Page Header",
          noteZh: "简洁明快地说明一次订阅覆盖全套效率应用。",
          noteEn: "Clear masthead explaining unified access across all Flexibits apps.",
          bounds: {
            desktop: { topPct: 1.09, heightPct: 8.17 },
            mobile: { topPct: 0.66, heightPct: 3.78 }
          }
        },
        {
          index: "03",
          nameZh: "订阅档位卡片组",
          nameEn: "Subscription Plan Cards",
          layoutZh: "四列定价卡",
          layoutEn: "Tier Cards",
          noteZh: "对比 Free、Individual、Family 与 Teams 四档方案与 #408FFF 蓝色按钮。",
          noteEn: "Clear Free, Individual, Family, and Teams cards with rounded blue CTAs.",
          bounds: {
            desktop: { topPct: 9.26, heightPct: 17.18 },
            mobile: { topPct: 4.44, heightPct: 26.28 }
          }
        },
        {
          index: "04",
          nameZh: "功能细线对照与常见问答",
          nameEn: "Feature Matrix & FAQs",
          layoutZh: "对比加问答",
          layoutEn: "Matrix + FAQ",
          noteZh: "细致核对日历、联系人、跨端同步与团队权限。",
          noteEn: "Clean hairline feature matrix paired with concise subscription FAQs.",
          bounds: {
            desktop: { topPct: 26.44, heightPct: 64.3 },
            mobile: { topPct: 30.72, heightPct: 58.95 }
          }
        },
        {
          index: "05",
          nameZh: "纯黑极简站点地图页脚",
          nameEn: "Minimal Dark Footer",
          layoutZh: "暗底页脚",
          layoutEn: "Dark Footer",
          noteZh: "与首页一致的简洁纯黑收尾页脚。",
          noteEn: "Consistent obsidian footer matching the homepage.",
          bounds: {
            desktop: { topPct: 90.74, heightPct: 9.26 },
            mobile: { topPct: 89.67, heightPct: 10.33 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "flexibits-sec-01",
      index: "01",
      nameZh: "应用套件彩绘首屏",
      nameEn: "Colorful App Suite Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/flexibits/sections/01-div.webp",
      noteZh: "洁净纯白衬托鲜亮 macOS/iOS 拟物应用图标与简洁胶囊按钮。",
      noteEn: "Crisp white backdrop showcasing joyful app icons and compact blue pill CTAs."
    },
    {
      id: "flexibits-sec-02",
      index: "02",
      nameZh: "品牌理念声明带",
      nameEn: "Brand Philosophy Band",
      selector: "<section>",
      bbox: "1440 × 641px (y: 916px)",
      img: "/catalog/flexibits/sections/02-section.webp",
      noteZh: "以柔和奶油黄衬托“愉悦且灵活”的产品设计宣言。",
      noteEn: "Warm amber-tinted highlight anchoring the joyful-software mission statement."
    },
    {
      id: "flexibits-sec-03",
      index: "03",
      nameZh: "产品动态与博客画廊",
      nameEn: "Flexireads Blog Gallery",
      selector: "<div>",
      bbox: "1440 × 840px (y: 1557px)",
      img: "/catalog/flexibits/sections/03-div.webp",
      noteZh: "鲜明彩色缩略图呈现最新更新故事与实用技巧。",
      noteEn: "Bright editorial thumbnails highlighting product news and usage tips."
    },
    {
      id: "flexibits-sec-04",
      index: "04",
      nameZh: "纯黑极简收尾页脚",
      nameEn: "Minimal Dark Footer",
      selector: "<footer>",
      bbox: "1440 × 375px (y: 2455px)",
      img: "/catalog/flexibits/sections/04-footer.webp",
      noteZh: "纯黑底色干净利落收束全页导航与版权信息。",
      noteEn: "Compact obsidian footer delivering crisp multi-column utility links."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白主画布底色",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "81.1%"
    },
    {
      roleZh: "纯黑收尾页脚底色",
      roleEn: "Obsidian Footer Base",
      cssVar: "--brand-ink",
      hex: "#000000",
      share: "11.8%"
    },
    {
      roleZh: "柔暖奶油黄衬底",
      roleEn: "Soft Buttercream Wash",
      cssVar: "--brand-elevated",
      hex: "#FFEECC",
      share: "4.4%"
    },
    {
      roleZh: "清新水青色点缀",
      roleEn: "Bright Aqua Accent",
      cssVar: "--brand-surface",
      hex: "#73E6E6",
      share: "2.2%"
    },
    {
      roleZh: "明快天青主按钮色",
      roleEn: "Flexibits Sky Blue",
      cssVar: "--brand-accent",
      hex: "#408FFF",
      share: "0.5%"
    },
    {
      roleZh: "柔和浅灰细线边框",
      roleEn: "Subtle Hairline Border",
      cssVar: "--brand-border",
      hex: "#EBEBEB",
      share: "1 hit"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Effra",
      freeAlternative: "Plus Jakarta Sans",
      size: "44px",
      weight: "500",
      lineHeight: "48px (1.09)",
      tracking: "-1.18px (-0.027em)",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 44px; font-weight: 500; line-height: 48px; letter-spacing: -0.027em; color: #3C3C43;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Effra",
      freeAlternative: "Plus Jakarta Sans",
      size: "32px",
      weight: "500",
      lineHeight: "38px (1.19)",
      tracking: "-0.02em",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 32px; font-weight: 500; line-height: 38px; color: #1D1E1F;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Effra",
      freeAlternative: "Inter",
      size: "20px",
      weight: "400",
      lineHeight: "28px (1.40)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 20px; font-weight: 400; line-height: 28px; color: #3C3C43;"
    },
    {
      level: "UI Meta & Price",
      detectedFamily: "ui-monospace",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "500",
      lineHeight: "18px (1.38)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 13px; font-weight: 500; line-height: 1.38;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "半透明磨砂顶栏",
      targetEn: "Frosted Glass Header",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 44px · blur(20px)",
      cssSnippet:
        "height: 44px; background: rgba(255, 255, 255, 0.8); backdrop-filter: saturate(1.8) blur(20px);"
    },
    {
      targetZh: "天青蓝圆角胶囊按钮",
      targetEn: "Sky Blue Pill CTA",
      radius: "24px",
      border: "none",
      shadow: "none",
      extra: "height: 32px · padding: 0 19px",
      cssSnippet:
        "height: 32px; padding: 0 19px; border-radius: 24px; background: #1C64DB; color: #FFFFFF; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "应用卡片展示框",
      targetEn: "App Feature Card",
      radius: "20px",
      border: "1px solid #EBEBEB",
      shadow: "0 8px 24px rgba(0, 0, 0, 0.05)",
      extra: "background: #FFFFFF",
      cssSnippet:
        "background: #FFFFFF; border: 1px solid #EBEBEB; border-radius: 20px; box-shadow: 0 8px 24px rgba(0, 0, 0, 0.05);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "天青蓝胶囊主按钮",
      targetEn: "Primary Blue Pill",
      restBg: "#1C64DB",
      restBorder: "#1C64DB",
      restColor: "#FFFFFF",
      hoverBg: "#154FB0",
      hoverBorder: "#154FB0",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet:
        ".flex-btn { background: #1C64DB; color: #FFFFFF; border-radius: 24px; transition: background-color 150ms ease; }\n.flex-btn:hover { background: #154FB0; }"
    },
    {
      targetZh: "博客与产品卡片",
      targetEn: "App Card Hover",
      restBg: "#FFFFFF",
      restBorder: "#EBEBEB",
      restColor: "#1D1E1F",
      hoverBg: "#F7F8FA",
      hoverBorder: "#408FFF",
      hoverColor: "#1D1E1F",
      transition: "180ms ease-out",
      cssSnippet:
        ".flex-card { background: #FFFFFF; border: 1px solid #EBEBEB; border-radius: 20px; transition: border-color 180ms ease-out; }\n.flex-card:hover { border-color: #408FFF; }"
    }
  ]
};
