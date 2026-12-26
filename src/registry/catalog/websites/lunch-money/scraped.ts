import type { CatalogScrapedData } from "@/core/design-md";

export const lunchMoneyScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1100px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://lunchmoney.app/",
      desktopImg: "/catalog/lunch-money/pages/home-desktop.jpg",
      mobileImg: "/catalog/lunch-money/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "暗纹顶栏与导航胶囊",
          nameEn: "Icon-Pattern Top Bar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "素雅暗纹背景承载 serif 标志、下拉导航与白底描边/松石绿双胶囊按钮。",
          noteEn: "Clean top bar combining serif wordmark, grouped dropdowns, and twin pill actions.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.87 },
            mobile: { topPct: 0, heightPct: 0.52 }
          }
        },
        {
          index: "02",
          nameZh: "居中主标与产品预览",
          nameEn: "Centered Hero & Preview",
          layoutZh: "居中单列屏",
          layoutEn: "Centered Hero",
          noteZh: "福布斯推荐徽章引出 60px 主标题，微笑金币吉祥物轻靠多币种桌面与手机界面。",
          noteEn: "Award laurel leading into a 60px headline with the smiling coin mascot atop desktop/mobile previews.",
          bounds: {
            desktop: { topPct: 0.87, heightPct: 15.63 },
            mobile: { topPct: 0.52, heightPct: 12.98 }
          }
        },
        {
          index: "03",
          nameZh: "三步上手与功能分屏",
          nameEn: "Onboarding & Feature Splits",
          layoutZh: "交替图文带",
          layoutEn: "Alternating Flow",
          noteZh: "清晰拆解账单导入、自动规则与多币种净值看板，穿插暖奶油与薄荷色带。",
          noteEn: "Clear three-step onboarding and alternating feature rows across cream and sage bands.",
          bounds: {
            desktop: { topPct: 16.5, heightPct: 26.5 },
            mobile: { topPct: 13.5, heightPct: 28.5 }
          }
        },
        {
          index: "04",
          nameZh: "差异优势与用户证言",
          nameEn: "Highlights & Testimonials",
          layoutZh: "双栏加卡片",
          layoutEn: "Cards + Quotes",
          noteZh: "展示独立开发者产品优势、真实社区好评与行业奖项认可矩阵。",
          noteEn: "Independent-product differentiators paired with real community praise and press awards.",
          bounds: {
            desktop: { topPct: 43.0, heightPct: 31.5 },
            mobile: { topPct: 42.0, heightPct: 33.0 }
          }
        },
        {
          index: "05",
          nameZh: "常见问题与转化横幅",
          nameEn: "FAQ & Doodle CTA Band",
          layoutZh: "问答加横幅",
          layoutEn: "FAQ + Banner",
          noteZh: "手风琴问答衔接手绘图标环绕的暖奶油转化横幅与探头金币吉祥物。",
          noteEn: "Accordion FAQ resolving into a doodle-framed cream banner with the peeking coin mascot.",
          bounds: {
            desktop: { topPct: 74.5, heightPct: 14.0 },
            mobile: { topPct: 75.0, heightPct: 12.5 }
          }
        },
        {
          index: "06",
          nameZh: "薄荷细线多列页脚",
          nameEn: "Sage-Mint Sitemap Footer",
          layoutZh: "多列页脚区",
          layoutEn: "Multi-Col Footer",
          noteZh: "2px 松石绿分割线下方整齐陈列六列站点地图、订阅框与社交图标。",
          noteEn: "Six-column sitemap footer beneath a crisp 2px teal rule with newsletter signup and social links.",
          bounds: {
            desktop: { topPct: 88.5, heightPct: 11.5 },
            mobile: { topPct: 87.5, heightPct: 12.5 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://lunchmoney.app/pricing",
      desktopImg: "/catalog/lunch-money/pages/pricing-desktop.webp",
      mobileImg: "/catalog/lunch-money/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "暗纹顶栏与导航胶囊",
          nameEn: "Icon-Pattern Top Bar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "复用首页导航栏并展示金色微笑金币标志与货币切换入口。",
          noteEn: "Shared header displaying the full smiling coin emblem beside clean navigation.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.73 },
            mobile: { topPct: 0, heightPct: 0.86 }
          }
        },
        {
          index: "02",
          nameZh: "热敏小票定价双卡片",
          nameEn: "Receipt Pricing Cards",
          layoutZh: "双栏小票卡",
          layoutEn: "2-Col Receipts",
          noteZh: "极具巧思的纸质收据样式呈现月付方案与支持自主调价滑块的年付方案。",
          noteEn: "Playful paper-receipt cards showcasing monthly billing alongside a pay-what-you-want annual slider.",
          bounds: {
            desktop: { topPct: 1.73, heightPct: 32.27 },
            mobile: { topPct: 0.86, heightPct: 31.14 }
          }
        },
        {
          index: "03",
          nameZh: "全功能清单与常见问题",
          nameEn: "Included Features & FAQ",
          layoutZh: "清单加问答",
          layoutEn: "List + FAQ",
          noteZh: "完整罗列无差别全功能权益、价格锁定承诺与清晰常见问题。",
          noteEn: "Lists every included capability, price-lock guarantee notes, and clear billing FAQs.",
          bounds: {
            desktop: { topPct: 34.0, heightPct: 38.0 },
            mobile: { topPct: 32.0, heightPct: 39.0 }
          }
        },
        {
          index: "04",
          nameZh: "插画转化带与多列页脚",
          nameEn: "CTA Banner & Footer",
          layoutZh: "横幅加页脚",
          layoutEn: "Banner + Footer",
          noteZh: "暖奶油插画横幅收束试用转化，衔接统一薄荷多列页脚。",
          noteEn: "Warm cream doodle CTA banner followed by the shared sage sitemap footer.",
          bounds: {
            desktop: { topPct: 72.0, heightPct: 28.0 },
            mobile: { topPct: 71.0, heightPct: 29.0 }
          }
        }
      ]
    },
    {
      id: "features",
      titleZh: "功能总览",
      titleEn: "Features",
      path: "/features",
      url: "https://lunchmoney.app/features",
      desktopImg: "/catalog/lunch-money/pages/features-desktop.webp",
      mobileImg: "/catalog/lunch-money/pages/features-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "暗纹顶栏与导航胶囊",
          nameEn: "Icon-Pattern Top Bar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "统一顶部导航栏确保多页间流畅切换。",
          noteEn: "Consistent top navigation bar linking features, resources, and pricing.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.02 },
            mobile: { topPct: 0, heightPct: 0.94 }
          }
        },
        {
          index: "02",
          nameZh: "功能总览首屏与预览",
          nameEn: "Features Hero & Preview",
          layoutZh: "居中单列屏",
          layoutEn: "Centered Hero",
          noteZh: "简明标语引出清爽的多币种记账界面截图。",
          noteEn: "Concise headline opening onto a crisp preview of the budgeting workspace.",
          bounds: {
            desktop: { topPct: 2.02, heightPct: 22.98 },
            mobile: { topPct: 0.94, heightPct: 21.06 }
          }
        },
        {
          index: "03",
          nameZh: "多列彩色功能图标墙",
          nameEn: "Color Icon Feature Grid",
          layoutZh: "三列网格墙",
          layoutEn: "3-Col Grid",
          noteZh: "柔和圆底小图标规整排列账户同步、规则引擎、加密货币与开发者 API。",
          noteEn: "Pastel circular icons organizing bank sync, rules engine, crypto tracking, and developer API.",
          bounds: {
            desktop: { topPct: 25.0, heightPct: 48.0 },
            mobile: { topPct: 22.0, heightPct: 50.0 }
          }
        },
        {
          index: "04",
          nameZh: "插画转化带与多列页脚",
          nameEn: "CTA Banner & Footer",
          layoutZh: "横幅加页脚",
          layoutEn: "Banner + Footer",
          noteZh: "延续统一收尾插画横幅与六列站点地图页脚。",
          noteEn: "Closes with the signature doodle banner and six-column sitemap footer.",
          bounds: {
            desktop: { topPct: 73.0, heightPct: 27.0 },
            mobile: { topPct: 72.0, heightPct: 28.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "lunch-money-sec-01",
      index: "01",
      nameZh: "暗纹首屏与多端看板",
      nameEn: "Patterned Hero & Preview",
      selector: "<div>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/lunch-money/sections/01-div.webp",
      noteZh: "素白微暗纹画布承载福布斯推荐、主标、金币吉祥物与桌面/手机界面。",
      noteEn: "Subtle icon wallpaper framing the award laurel, headline, mascot, and product preview."
    },
    {
      id: "lunch-money-sec-02",
      index: "02",
      nameZh: "产品差异化亮点板块",
      nameEn: "Not Typical Budgeting",
      selector: "<div>",
      bbox: "1440 × 840px (y: 3576px)",
      img: "/catalog/lunch-money/sections/02-div.webp",
      noteZh: "干净利落的图文矩阵突出独立运营、无广告与 160+ 币种原生支持。",
      noteEn: "Clean capability grid emphasizing indie ethos, zero ads, and 160+ native currencies."
    },
    {
      id: "lunch-money-sec-03",
      index: "03",
      nameZh: "获奖背书与社区口碑",
      nameEn: "Awards & Community Praise",
      selector: "<div>",
      bbox: "1440 × 840px (y: 5660px)",
      img: "/catalog/lunch-money/sections/03-div.webp",
      noteZh: "柔和浅蓝/浅绿卡片整理真实用户评价与媒体榜单荣誉。",
      noteEn: "Softly tinted review cards pairing authentic user quotes with editorial awards."
    },
    {
      id: "lunch-money-sec-04",
      index: "04",
      nameZh: "松石绿细线多列页脚",
      nameEn: "Teal-Ruled Sitemap Footer",
      selector: "<footer>",
      bbox: "1440 × 571px (y: 7747px)",
      img: "/catalog/lunch-money/sections/04-footer.webp",
      noteZh: "淡薄荷背景配完整六列导航、邮件订阅与 Lunchbag Labs 版权行。",
      noteEn: "Soft sage footer with six sitemap columns, newsletter input, and Lunchbag Labs colophon."
    }
  ],
  measuredColors: [
    {
      roleZh: "温润素白全局主画布",
      roleEn: "Off-White Canvas",
      cssVar: "--lm-canvas",
      hex: "#FAFAFA",
      share: "69.1%"
    },
    {
      roleZh: "纯净白界面卡片背景",
      roleEn: "Pure White Card",
      cssVar: "--lm-white",
      hex: "#FFFFFF",
      share: "9.7%"
    },
    {
      roleZh: "鼠尾草淡薄荷分区底板",
      roleEn: "Sage Mint Surface",
      cssVar: "--lm-sage",
      hex: "#EEF4F2",
      share: "6.2%"
    },
    {
      roleZh: "暖奶油插画横幅背景",
      roleEn: "Warm Cream Band",
      cssVar: "--lm-cream",
      hex: "#FBF7EE",
      share: "4.6%"
    },
    {
      roleZh: "标志性松石绿主强调色",
      roleEn: "Pine Teal Accent",
      cssVar: "--lm-teal",
      hex: "#2C6A64",
      share: "5.2%"
    },
    {
      roleZh: "深墨绿高对比文字色",
      roleEn: "Deep Forest Ink",
      cssVar: "--lm-ink",
      hex: "#22302E",
      share: "5.2%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Avenir",
      freeAlternative: "DM Sans",
      size: "60px",
      weight: "600",
      lineHeight: "66px (1.10)",
      tracking: "normal",
      cssSnippet: 'font-family: "DM Sans", system-ui, sans-serif; font-size: 60px; font-weight: 600; line-height: 1.1; color: #22302E;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Avenir",
      freeAlternative: "DM Sans",
      size: "36px",
      weight: "600",
      lineHeight: "42px (1.17)",
      tracking: "normal",
      cssSnippet: 'font-family: "DM Sans", system-ui, sans-serif; font-size: 36px; font-weight: 600; line-height: 1.17; color: #22302E;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Avenir",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #4F5E5B;'
    },
    {
      level: "Code & Meta",
      detectedFamily: "monospace",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "500",
      lineHeight: "18px (1.38)",
      tracking: "0.02em",
      cssSnippet: 'font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 13px; font-weight: 500; font-variant-numeric: tabular-nums; color: #4F5E5B;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "松石绿全圆角主行动按钮",
      targetEn: "Pine Teal Pill CTA",
      radius: "999px",
      border: "1px solid #2C6A64",
      shadow: "0 8px 18px -10px rgba(44,106,100,0.8)",
      extra: "height: 40px · padding: 0 18px",
      cssSnippet: "height: 40px; padding: 0 18px; border-radius: 999px; background: #2C6A64; border: 1px solid #2C6A64; color: #FFFFFF;"
    },
    {
      targetZh: "热敏收据风格定价双卡片",
      targetEn: "Paper Receipt Pricing Card",
      radius: "8px",
      border: "1px dashed #D6E8E4",
      shadow: "0 12px 28px rgba(34,48,46,0.08)",
      extra: "tabular numerals · slider",
      cssSnippet: "border-radius: 8px; background: #FFFFFF; border: 1px dashed #D6E8E4; padding: 32px; box-shadow: 0 12px 28px rgba(34,48,46,0.08);"
    },
    {
      targetZh: "鼠尾草淡薄荷功能卡片",
      targetEn: "Sage Mint Feature Block",
      radius: "16px",
      border: "1px solid #D6E8E4",
      shadow: "none",
      extra: "background: #EEF4F2 · airy padding",
      cssSnippet: "border-radius: 16px; background: #EEF4F2; border: 1px solid #D6E8E4; padding: 28px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "松石绿胶囊主按钮",
      targetEn: "Pine Teal Pill CTA",
      restBg: "#2C6A64",
      restBorder: "#2C6A64",
      restColor: "#FFFFFF",
      hoverBg: "#22534E",
      hoverBorder: "#22534E",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".lm-btn { background: #2C6A64; color: #FFFFFF; border-radius: 999px; transition: background-color 150ms ease; }\n.lm-btn:hover { background: #22534E; }"
    },
    {
      targetZh: "白底细框胶囊次按钮",
      targetEn: "Sage Outline Pill Button",
      restBg: "#FFFFFF",
      restBorder: "#D6E8E4",
      restColor: "#22302E",
      hoverBg: "#EEF4F2",
      hoverBorder: "#2C6A64",
      hoverColor: "#22302E",
      transition: "150ms ease",
      cssSnippet: ".lm-ghost { background: #FFFFFF; border: 1px solid #D6E8E4; color: #22302E; border-radius: 999px; transition: all 150ms ease; }\n.lm-ghost:hover { background: #EEF4F2; border-color: #2C6A64; }"
    }
  ]
};
