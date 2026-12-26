import type { CatalogScrapedData } from "@/core/design-md";

export const starlingBankScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.starlingbank.com/",
      desktopImg: "/catalog/starling-bank/pages/home-desktop.webp",
      mobileImg: "/catalog/starling-bank/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "深紫透明顶部导航栏",
          nameEn: "Plum Top Navigation Bar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "72px 顶部导航承载洁白 STARLING 几何字标、个人/企业账户菜单与简洁操作按钮。",
          noteEn: "Crisp 72px header housing the white STARLING wordmark, account navigation, and subtle CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.91 },
            mobile: { topPct: 0, heightPct: 0.7 }
          }
        },
        {
          index: "02",
          nameZh: "纪实生活摄影首屏主视觉",
          nameEn: "Lifestyle Editorial Hero",
          layoutZh: "满幅摄影屏",
          layoutEn: "Full-Bleed Hero",
          noteZh: "暖光生活摄影承载 48px Avantt 中粗体白字标题与醒目 #50FFEB 电光青绿点缀。",
          noteEn: "Warm editorial lifestyle photography beneath a 48px Avantt headline accented by electric #50FFEB turquoise.",
          bounds: {
            desktop: { topPct: 0.91, heightPct: 10.09 },
            mobile: { topPct: 0.7, heightPct: 8.3 }
          }
        },
        {
          index: "03",
          nameZh: "核心功能网格与三卡展示",
          nameEn: "Features Grid & Bank Cards",
          layoutZh: "图标加三卡",
          layoutEn: "Grid + Cards",
          noteZh: "暖米纸（#F8F5F0）底板陈列日常记账特质与个人/联合/企业三张实体银行卡实拍。",
          noteEn: "Warm ivory #F8F5F0 section presenting banking icons above three crisp physical debit cards.",
          bounds: {
            desktop: { topPct: 11.0, heightPct: 16.0 },
            mobile: { topPct: 9.0, heightPct: 16.0 }
          }
        },
        {
          index: "04",
          nameZh: "深梅紫预算工具与储蓄卡",
          nameEn: "Plum Budgeting & Savings",
          layoutZh: "深紫图文带",
          layoutEn: "Plum + Photo",
          noteZh: "强力切入 #321E37 深梅紫舞台演示预算分桶界面，下方无缝衔接实拍储蓄账户卡片。",
          noteEn: "Rich #321E37 deep-plum showcase highlighting budgeting tools above warm savings-account cards.",
          bounds: {
            desktop: { topPct: 27.0, heightPct: 33.0 },
            mobile: { topPct: 25.0, heightPct: 33.0 }
          }
        },
        {
          index: "05",
          nameZh: "监管服务质量评分与转化",
          nameEn: "Service Survey & Join CTA",
          layoutZh: "白底排行带",
          layoutEn: "Rankings + CTA",
          noteZh: "纯净白画布展示英国银行服务独立测评条形榜与反诈声明，过渡至深紫开户引导带。",
          noteEn: "Clean white band displaying independent UK banking rankings and fraud-protection stats above a plum CTA.",
          bounds: {
            desktop: { topPct: 60.0, heightPct: 26.0 },
            mobile: { topPct: 58.0, heightPct: 27.0 }
          }
        },
        {
          index: "06",
          nameZh: "电光青巨标与深紫页脚",
          nameEn: "Turquoise Mark & Plum Footer",
          layoutZh: "巨标暗页脚",
          layoutEn: "Footer + Mark",
          noteZh: "#321E37 深梅紫多列页脚顶部铺开巨幅 #50FFEB 电光青绿 STARLING 品牌字标。",
          noteEn: "Grounded #321E37 plum footer crowned by a bold full-width #50FFEB turquoise STARLING wordmark.",
          bounds: {
            desktop: { topPct: 86.0, heightPct: 14.0 },
            mobile: { topPct: 85.0, heightPct: 15.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "starling-bank-sec-01",
      index: "01",
      nameZh: "暖光生活摄影首屏主视觉",
      nameEn: "Warm Editorial Banking Hero",
      selector: "<div>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/starling-bank/sections/01-div.webp",
      noteZh: "真实日常摄影与简洁 Avantt 标题结合，消除传统零售银行的冰冷疏离感。",
      noteEn: "Authentic daily-life photography beneath crisp Avantt copy bringing warmth to digital banking."
    },
    {
      id: "starling-bank-sec-02",
      index: "02",
      nameZh: "三张实体银行卡陈列区",
      nameEn: "Physical Debit Card Trio",
      selector: '<section class="cards">',
      bbox: "1440 × 880px (y: 1360px)",
      img: "/catalog/starling-bank/sections/03-cards.webp",
      noteZh: "暖米纸上整齐并排个人、联名与企业银行卡，色彩克制质感出众。",
      noteEn: "Personal, joint, and business cards aligned cleanly on a #F8F5F0 warm ivory surface."
    },
    {
      id: "starling-bank-sec-03",
      index: "03",
      nameZh: "深梅紫预算工具暗黑舞台",
      nameEn: "Deep Plum Budgeting Stage",
      selector: '<section class="budgets">',
      bbox: "1440 × 860px (y: 2240px)",
      img: "/catalog/starling-bank/sections/04-budgets.webp",
      noteZh: "#321E37 深梅紫承托清晰移动 App 预算分桶界面，品牌韵味十足。",
      noteEn: "Deep #321E37 plum stage spotlighting clear mobile spending-space previews."
    },
    {
      id: "starling-bank-sec-04",
      index: "04",
      nameZh: "多场景储蓄账户实拍卡片",
      nameEn: "Savings Account Photo Cards",
      selector: '<section class="savings">',
      bbox: "1440 × 900px (y: 3100px)",
      img: "/catalog/starling-bank/sections/05-savings.webp",
      noteZh: "纪实人像叠加简洁利率说明与 4px 锐利青绿按钮，层级清晰。",
      noteEn: "Editorial portraits framing straightforward savings products and crisp #50FFEB CTAs."
    },
    {
      id: "starling-bank-sec-05",
      index: "05",
      nameZh: "银行服务独立评分排行榜",
      nameEn: "Service Quality Ranking Strip",
      selector: '<section class="survey">',
      bbox: "1440 × 860px (y: 4820px)",
      img: "/catalog/starling-bank/sections/06-survey.webp",
      noteZh: "纯净白画布直观呈现权威第三方评分柱状图，强化合规信任度。",
      noteEn: "Clean white data graphic highlighting independent customer-service rankings."
    },
    {
      id: "starling-bank-sec-06",
      index: "06",
      nameZh: "电光青巨幅字标与梅紫页脚",
      nameEn: "Turquoise Wordmark & Footer",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 6856px)",
      img: "/catalog/starling-bank/sections/02-footer.webp",
      noteZh: "深梅紫底板压轴铺开 #50FFEB 巨幅 STARLING 字标，视觉冲击力极强。",
      noteEn: "Unmistakable oversized #50FFEB STARLING wordmark crowning the deep-plum footer."
    }
  ],
  measuredColors: [
    {
      roleZh: "暖米纸全局主画布",
      roleEn: "Warm Ivory Canvas",
      cssVar: "--sb-canvas",
      hex: "#F8F5F0",
      share: "40.4%"
    },
    {
      roleZh: "深梅紫品牌舞台与页脚",
      roleEn: "Deep Plum Brand Stage",
      cssVar: "--sb-plum",
      hex: "#321E37",
      share: "31.5%"
    },
    {
      roleZh: "纯净白数据对比底色",
      roleEn: "Pure White Surface",
      cssVar: "--sb-white",
      hex: "#FFFFFF",
      share: "26.5%"
    },
    {
      roleZh: "招牌电光青绿高亮色",
      roleEn: "Electric Turquoise",
      cssVar: "--sb-aqua",
      hex: "#50FFEB",
      share: "0.6%"
    },
    {
      roleZh: "暖灰紫细线分隔边框",
      roleEn: "Muted Plum Border",
      cssVar: "--sb-border",
      hex: "#D6D2D7",
      share: "0.5%"
    },
    {
      roleZh: "灰梅紫次级说明文字",
      roleEn: "Dusty Plum Muted",
      cssVar: "--sb-muted",
      hex: "#706273",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Avantt",
      freeAlternative: "Plus Jakarta Sans",
      size: "48px",
      weight: "550",
      lineHeight: "54px (1.13)",
      tracking: "-1.44px (-0.03em)",
      cssSnippet: 'font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 48px; font-weight: 600; line-height: 1.13; letter-spacing: -0.03em; color: #FFFFFF;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Avantt",
      freeAlternative: "Plus Jakarta Sans",
      size: "36px",
      weight: "550",
      lineHeight: "40px (1.11)",
      tracking: "-1.08px (-0.03em)",
      cssSnippet: 'font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 36px; font-weight: 600; line-height: 1.11; letter-spacing: -0.03em; color: #321E37;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Avantt",
      freeAlternative: "Inter",
      size: "18px",
      weight: "450",
      lineHeight: "24px (1.33)",
      tracking: "-0.36px (-0.02em)",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 18px; font-weight: 400; line-height: 1.33; color: #5E4D63;'
    },
    {
      level: "Code & Meta",
      detectedFamily: "monospace",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "500",
      lineHeight: "18px (1.38)",
      tracking: "0.02em",
      cssSnippet: 'font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 13px; font-weight: 500; font-variant-numeric: tabular-nums; color: #321E37;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "4px 微圆角电光青主按钮（Learn more）",
      targetEn: "4px Turquoise Primary CTA",
      radius: "4px",
      border: "1px solid #50FFEB",
      shadow: "none",
      extra: "height: 40px · ink #321E37",
      cssSnippet: "height: 40px; padding: 0 16px; border-radius: 4px; background: #50FFEB; border: 1px solid #50FFEB; color: #321E37; font-size: 14px; font-weight: 600;"
    },
    {
      targetZh: "暖米纸实体银行卡展示面板",
      targetEn: "Warm Ivory Card Showcase",
      radius: "12px",
      border: "1px solid #D6D2D7",
      shadow: "none",
      extra: "background: #F8F5F0 · clean flat",
      cssSnippet: "border-radius: 12px; background: #F8F5F0; border: 1px solid #D6D2D7; padding: 28px;"
    },
    {
      targetZh: "深梅紫移动端产品舞台",
      targetEn: "Deep Plum App Showcase",
      radius: "12px",
      border: "1px solid #4B3352",
      shadow: "none",
      extra: "background: #321E37 · crisp contrast",
      cssSnippet: "border-radius: 12px; background: #321E37; border: 1px solid #4B3352; padding: 32px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "电光青深梅紫字主按钮",
      targetEn: "Turquoise-Plum Primary CTA",
      restBg: "#50FFEB",
      restBorder: "#50FFEB",
      restColor: "#321E37",
      hoverBg: "#321E37",
      hoverBorder: "#50FFEB",
      hoverColor: "#50FFEB",
      transition: "160ms ease",
      cssSnippet: ".sb-btn { background: #50FFEB; color: #321E37; border-radius: 4px; transition: all 160ms ease; }\n.sb-btn:hover { background: #321E37; color: #50FFEB; }"
    },
    {
      targetZh: "浅底梅紫描边次级按钮",
      targetEn: "Plum Outline Secondary CTA",
      restBg: "transparent",
      restBorder: "#321E37",
      restColor: "#321E37",
      hoverBg: "#321E37",
      hoverBorder: "#321E37",
      hoverColor: "#F8F5F0",
      transition: "160ms ease",
      cssSnippet: ".sb-ghost { border: 1px solid #321E37; color: #321E37; border-radius: 4px; transition: all 160ms ease; }\n.sb-ghost:hover { background: #321E37; color: #F8F5F0; }"
    }
  ]
};
