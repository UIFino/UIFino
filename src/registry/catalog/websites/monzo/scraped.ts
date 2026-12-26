import type { CatalogScrapedData } from "@/core/design-md";

export const monzoScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1377px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://monzo.com/",
      desktopImg: "/catalog/monzo/pages/home-desktop.jpg",
      mobileImg: "/catalog/monzo/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "珊瑚红字标极简顶栏",
          nameEn: "Hot Coral Brand Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 87px，纯白底板上左置招牌 Hot Coral 珊瑚红 monzo 徽标与 Personal / Business 切换胶囊，右侧放置深海军蓝 Sign up 胶囊按钮。",
          noteEn: "87px crisp white navbar pairing the Hot Coral Monzo mark and Personal/Business toggle with a bold #091723 Sign up pill.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.63 },
            mobile: { topPct: 0, heightPct: 0.35 }
          }
        },
        {
          index: "02",
          nameZh: "生活感手持珊瑚卡首屏",
          nameEn: "Lifestyle Hot Coral Card Hero",
          layoutZh: "满幅摄影屏",
          layoutEn: "Full-Bleed Hero",
          noteZh: "温暖自然光人物与 Hot Coral 实体银行卡全幅摄影，叠排 49px 800 字重圆润标题与深海军蓝大圆角开户胶囊。",
          noteEn: "Warm sunlit portrait holding the signature Hot Coral card behind an 800-weight 49px headline and rounded #091723 account pill.",
          bounds: {
            desktop: { topPct: 0.63, heightPct: 6.33 },
            mobile: { topPct: 0.35, heightPct: 4.62 }
          }
        },
        {
          index: "03",
          nameZh: "四列账户能力入口画廊",
          nameEn: "4-Column Account Hub Grid",
          layoutZh: "四列图文卡",
          layoutEn: "4-Col Card Grid",
          noteZh: "围绕 Get the most out of Monzo 并排展示个人账户、储蓄罐、信用卡与投资四类圆角图文卡片，直观呈现数字银行全景。",
          noteEn: "Four crisp rounded cards spanning Current accounts, Savings, Credit, and Investments to orient consumer banking at a glance.",
          bounds: {
            desktop: { topPct: 6.96, heightPct: 7.12 },
            mobile: { topPct: 4.97, heightPct: 5.83 }
          }
        },
        {
          index: "04",
          nameZh: "浅鼠尾草绿日常功能拆解",
          nameEn: "Mint-Mist Banking Features",
          layoutZh: "交错图文卡",
          layoutEn: "Card Carousel",
          noteZh: "柔和 #F2F8F3 薄荷雾白画布承托工资分账、Hot Coral 四档套餐卡（Personal / Extra / Perks / Max）、海外无手续费旅行与高息储蓄。",
          noteEn: "Soft #F2F8F3 mint-mist surfaces showcasing salary sorting, Hot Coral plan cards, fee-free travel banking, and high-yield Pots.",
          bounds: {
            desktop: { topPct: 14.08, heightPct: 37.92 },
            mobile: { topPct: 10.8, heightPct: 43.2 }
          }
        },
        {
          index: "05",
          nameZh: "深海蓝口碑奖章与安全区",
          nameEn: "Navy Awards & Security Band",
          layoutZh: "奖章加手机",
          layoutEn: "Awards + Safety",
          noteZh: "展示连续斩获 Which? 推荐银行奖章、十分钟极速开户流程、App 端防诈骗确认与生物识别保障模块。",
          noteEn: "Highlights consecutive Which? awards, 10-minute account signup, call-verification safety, and mobile biometric protection.",
          bounds: {
            desktop: { topPct: 52.0, heightPct: 23.0 },
            mobile: { topPct: 54.0, heightPct: 21.0 }
          }
        },
        {
          index: "06",
          nameZh: "服务质量与反诈排名榜单",
          nameEn: "Service Quality & Fraud Ranks",
          layoutZh: "横向条形榜",
          layoutEn: "Ranking Bars",
          noteZh: "以珊瑚红胶囊横向进度条透明对比英国主流银行推荐率与 APP 反欺诈赔付数据，视觉诚实直观。",
          noteEn: "Transparent coral bar charts benchmarking Monzo against major UK banks on customer service quality and APP fraud performance.",
          bounds: {
            desktop: { topPct: 75.0, heightPct: 13.5 },
            mobile: { topPct: 75.0, heightPct: 14.5 }
          }
        },
        {
          index: "07",
          nameZh: "巨幅珊瑚红字标暗底页脚",
          nameEn: "Oversized Coral Wordmark Footer",
          layoutZh: "巨标暗底脚",
          layoutEn: "Mega Dark Footer",
          noteZh: "#112231 深海军蓝页脚整齐排布多列帮助、安全与监管信息，底部以满幅巨号 Hot Coral monzo 字标收尾，记忆点极强。",
          noteEn: "#112231 deep-navy sitemap footer punctuated by a monumental edge-to-edge Hot Coral Monzo wordmark across the base.",
          bounds: {
            desktop: { topPct: 88.5, heightPct: 11.5 },
            mobile: { topPct: 89.5, heightPct: 10.5 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "monzo-sec-01",
      index: "01",
      nameZh: "珊瑚红字标极简顶栏",
      nameEn: "Hot Coral Brand Navbar",
      selector: "<header>",
      bbox: "1440 × 87px (y: 0px)",
      img: "/catalog/monzo/sections/01-header.webp",
      noteZh: "87px 纯白顶栏清晰划分 Personal / Business 双视角，右侧深海蓝胶囊入口利落明确。",
      noteEn: "87px crisp white navbar separating Personal/Business modes beside a high-contrast Sign up pill."
    },
    {
      id: "monzo-sec-02",
      index: "02",
      nameZh: "生活感手持珊瑚卡首屏",
      nameEn: "Lifestyle Hot Coral Card Hero",
      selector: '<section class="hero-stage">',
      bbox: "1440 × 840px (y: 87px)",
      img: "/catalog/monzo/sections/02-section.webp",
      noteZh: "以真实人物手持标志性 Hot Coral 银行卡照片取代冰冷图标，第一时间建立消费银行亲和力。",
      noteEn: "Warm lifestyle photography holding the iconic Hot Coral debit card immediately humanizes consumer banking."
    },
    {
      id: "monzo-sec-03",
      index: "03",
      nameZh: "账户功能全景引导标题",
      nameEn: "Account Hub Section Header",
      selector: '<section class="hub-intro">',
      bbox: "1440 × 311px (y: 955px)",
      img: "/catalog/monzo/sections/03-div.webp",
      noteZh: "800 字重圆润粗体大标题搭配清爽浅白留白，利落引出四大核心产品线。",
      noteEn: "Bold 800-weight display heading framed in airy white space introducing four core banking tracks."
    },
    {
      id: "monzo-sec-04",
      index: "04",
      nameZh: "四列账户能力入口卡片",
      nameEn: "4-Column Account Entry Cards",
      selector: '<article class="account-grid">',
      bbox: "1440 × 666px (y: 1266px)",
      img: "/catalog/monzo/sections/04-article.webp",
      noteZh: "四列等宽圆角卡片配生活场景摄影与简明标题，快速引导个人账户、储蓄与投资。",
      noteEn: "Four balanced rounded lifestyle cards routing users into current accounts, savings, credit, and investing."
    },
    {
      id: "monzo-sec-05",
      index: "05",
      nameZh: "浅薄荷雾工资分账展示",
      nameEn: "Mint-Mist Salary Sorting Stage",
      selector: '<section class="juggling-act">',
      bbox: "1440 × 840px (y: 1932px)",
      img: "/catalog/monzo/sections/05-div.webp",
      noteZh: "#F2F8F3 清爽薄荷雾底承托多卡片移动理财交互，视觉轻松明快。",
      noteEn: "#F2F8F3 soft mint-mist band presenting mobile salary sorting and bill-splitting cards."
    },
    {
      id: "monzo-sec-06",
      index: "06",
      nameZh: "Hot Coral 银行卡章节横标",
      nameEn: "Hot Coral Card Section Intro",
      selector: '<section class="hot-coral-intro">',
      bbox: "1440 × 239px (y: 2936px)",
      img: "/catalog/monzo/sections/06-section.webp",
      noteZh: "高对比深海蓝标题直接点出品牌图腾 Hot Coral 实体卡，简洁有力。",
      noteEn: "Centered deep-navy display lead anchoring the signature Hot Coral card tier carousel."
    }
  ],
  measuredColors: [
    {
      roleZh: "全局洁白内容画布",
      roleEn: "Pure White Canvas",
      cssVar: "--monzo-canvas",
      hex: "#FFFFFF",
      share: "58.4%"
    },
    {
      roleZh: "薄荷浅雾卡片底色",
      roleEn: "Mint Mist Section Surface",
      cssVar: "--monzo-mint-mist",
      hex: "#F2F8F3",
      share: "32.4%"
    },
    {
      roleZh: "深海蓝页脚与主容器",
      roleEn: "Deep Navy Footer Canvas",
      cssVar: "--monzo-navy-footer",
      hex: "#112231",
      share: "5.8%"
    },
    {
      roleZh: "午夜墨蓝主文字与主按钮",
      roleEn: "Midnight Ink & Primary Pill",
      cssVar: "--monzo-ink",
      hex: "#091723",
      share: "1.9%"
    },
    {
      roleZh: "标志性 Hot Coral 珊瑚红",
      roleEn: "Signature Hot Coral Accent",
      cssVar: "--monzo-coral",
      hex: "#FF4D3F",
      share: "1.5%"
    }
  ,
    {
      roleZh: "冷灰蓝次级辅助说明色",
      roleEn: "Slate Gray Secondary Ink",
      cssVar: "--monzo-muted",
      hex: "#4D5B66",
      share: "1.0%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "MonzoSansDisplay",
      freeAlternative: "Plus Jakarta Sans",
      size: "49px",
      weight: "800",
      lineHeight: "58.59px (1.20)",
      tracking: "-0.02em",
      cssSnippet: 'font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 49px; font-weight: 800; line-height: 1.2; letter-spacing: -0.02em; color: #FFFFFF;'
    },
    {
      level: "H2 Section",
      detectedFamily: "MonzoSansDisplay",
      freeAlternative: "Plus Jakarta Sans",
      size: "39px",
      weight: "800",
      lineHeight: "46.87px (1.20)",
      tracking: "-0.015em",
      cssSnippet: 'font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 39px; font-weight: 800; line-height: 1.2; letter-spacing: -0.015em; color: #091723;'
    },
    {
      level: "H3 Card Title",
      detectedFamily: "MonzoSansDisplay",
      freeAlternative: "Plus Jakarta Sans",
      size: "25px",
      weight: "700",
      lineHeight: "35px (1.40)",
      tracking: "normal",
      cssSnippet: 'font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 25px; font-weight: 700; line-height: 1.4; color: #091723;'
    },
    {
      level: "Body Copy",
      detectedFamily: "MonzoSansText",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "22.4px (1.40)",
      tracking: "normal",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.4; color: #4D5B66;'
    },
    {
      level: "Code & Meta",
      detectedFamily: "MonzoSansText",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "600",
      lineHeight: "18px (1.38)",
      tracking: "normal",
      cssSnippet: 'font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 13px; font-weight: 600; font-variant-numeric: tabular-nums; color: #091723;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "深海蓝全圆角开户胶囊按钮",
      targetEn: "Midnight Navy Full-Pill CTA",
      radius: "500px",
      border: "1px solid #091723",
      shadow: "none",
      extra: "height: 51px · padding: 0 24px",
      cssSnippet: "height: 51px; padding: 0 24px; border-radius: 500px; background: #091723; color: #FFFFFF; font-size: 16px; font-weight: 600;"
    },
    {
      targetZh: "服务质量与反诈排名圆角卡",
      targetEn: "Ranking Benchmark Rounded Card",
      radius: "16px",
      border: "1px solid #D6DDD8",
      shadow: "none",
      extra: "background: #F2F8F3 · coral progress bar",
      cssSnippet: "border-radius: 16px; background: #F2F8F3; border: 1px solid #D6DDD8; padding: 24px;"
    },
    {
      targetZh: "四列生活场景账户卡片",
      targetEn: "Lifestyle Account Card Frame",
      radius: "20px",
      border: "none",
      shadow: "0 4px 16px rgba(9, 23, 35, 0.06)",
      extra: "overflow: hidden · warm photo crop",
      cssSnippet: "border-radius: 20px; overflow: hidden; background: #FFFFFF; box-shadow: 0 4px 16px rgba(9, 23, 35, 0.06);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深海蓝主开户胶囊按钮",
      targetEn: "Primary Navy Pill Button",
      restBg: "#091723",
      restBorder: "#091723",
      restColor: "#FFFFFF",
      hoverBg: "#1B3246",
      hoverBorder: "#1B3246",
      hoverColor: "#FFFFFF",
      transition: "200ms ease-in-out",
      cssSnippet: ".monzo-btn { background: #091723; color: #FFFFFF; border-radius: 500px; transition: background-color 200ms ease-in-out; }\n.monzo-btn:hover { background: #1B3246; }"
    },
    {
      targetZh: "浅底线框次级操作按钮",
      targetEn: "Light Outline Pill Button",
      restBg: "#FFFFFF",
      restBorder: "#091723",
      restColor: "#091723",
      hoverBg: "#091723",
      hoverBorder: "#091723",
      hoverColor: "#FFFFFF",
      transition: "200ms ease-in-out",
      cssSnippet: ".monzo-ghost { background: #FFFFFF; border: 1px solid #091723; color: #091723; border-radius: 500px; transition: all 200ms ease-in-out; }\n.monzo-ghost:hover { background: #091723; color: #FFFFFF; }"
    }
  ]
};
