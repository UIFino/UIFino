import type { CatalogScrapedData } from "@/core/design-md";

export const bettermentScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.betterment.com/",
      desktopImg: "/catalog/betterment/pages/home-desktop.jpg",
      mobileImg: "/catalog/betterment/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "深蓝公告条与顶部导航栏",
          nameEn: "Banner & Transparent Navbar",
          layoutZh: "双层导航条",
          layoutEn: "Banner + Bar",
          noteZh: "顶部细条衔接 93px 透明顶栏，承载 Betterment 标志、零售理财导航与醒目明黄 Get started 按钮。",
          noteEn: "Compact strip above a 93px translucent navbar holding the Betterment wordmark and gold Get started button.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.39 },
            mobile: { topPct: 0, heightPct: 0.94 }
          }
        },
        {
          index: "02",
          nameZh: "宝蓝衬线 IRA 首屏主视觉",
          nameEn: "Cobalt Editorial IRA Hero",
          layoutZh: "居中宝蓝屏",
          layoutEn: "Centered Hero",
          noteZh: "醒目宝蓝天空画布上矗立 68px Season Mix 优雅衬线大标题与手机界面，底部紧接权威背书标志。",
          noteEn: "Vibrant cobalt-blue stage framing a 68px Season Mix editorial serif headline above subtle trust logos.",
          bounds: {
            desktop: { topPct: 1.39, heightPct: 11.61 },
            mobile: { topPct: 0.94, heightPct: 10.06 }
          }
        },
        {
          index: "03",
          nameZh: "产品路径网格与摄影插层",
          nameEn: "Investing Cards & Lifestyle Band",
          layoutZh: "卡片加摄影",
          layoutEn: "Cards + Photo",
          noteZh: "纯净白画布展示自动投顾、现金储蓄与退休规划卡片，再通过温暖生活摄影注入亲和力。",
          noteEn: "Clean white investing cards anchored by warm lifestyle photography for approachable retail finance.",
          bounds: {
            desktop: { topPct: 13.0, heightPct: 26.0 },
            mobile: { topPct: 11.0, heightPct: 25.0 }
          }
        },
        {
          index: "04",
          nameZh: "4.45% APY 收益率与资产规模",
          nameEn: "4.45% APY & Scale KPI Strip",
          layoutZh: "图文加指标",
          layoutEn: "Yield + KPIs",
          noteZh: "暖米纸（#F9F0E2）与白底突出 4.45% APY、$70B+ 管理规模、1M+ 客户与高安全保障数据。",
          noteEn: "Warm cream and white chapters spotlighting 4.45% APY, $70B+ assets, and 1M+ investors.",
          bounds: {
            desktop: { topPct: 39.0, heightPct: 20.0 },
            mobile: { topPct: 36.0, heightPct: 18.0 }
          }
        },
        {
          index: "05",
          nameZh: "常见问题与地平线插画转化带",
          nameEn: "FAQ & Horizon CTA Banner",
          layoutZh: "问答加横幅",
          layoutEn: "FAQ + Banner",
          noteZh: "深蓝细线问答衔接招牌金蓝地平线插画与 Ready to start building wealth 转化横幅。",
          noteEn: "Structured FAQ section leading into the signature gold-and-cobalt horizon illustration CTA.",
          bounds: {
            desktop: { topPct: 59.0, heightPct: 17.0 },
            mobile: { topPct: 54.0, heightPct: 16.0 }
          }
        },
        {
          index: "06",
          nameZh: "深藏青页脚与合规披露正文",
          nameEn: "Midnight Navy Legal Footer",
          layoutZh: "暗蓝披露脚",
          layoutEn: "Legal Footer",
          noteZh: "稳重 #000B50 深藏青底板整齐排布多列站点地图与详尽的 SIPC / FDIC 监管风险披露。",
          noteEn: "Grounded #000B50 midnight footer uniting multi-column links and complete regulatory disclosures.",
          bounds: {
            desktop: { topPct: 76.0, heightPct: 24.0 },
            mobile: { topPct: 70.0, heightPct: 30.0 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "费率说明",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.betterment.com/pricing",
      desktopImg: "/catalog/betterment/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/betterment/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "暖米底费率首屏与 $5 / 0.25%",
          nameEn: "Fee Hero & Transparent Cards",
          layoutZh: "居中费率卡",
          layoutEn: "Fee Hero",
          noteZh: "清爽暖白底板突出 A low fee that works for you 与直观的 $5 月费 / 0.25% 年费说明卡。",
          noteEn: "Clean pricing hero clearly comparing $5/mo and 0.25% annual automated-investing tiers.",
          bounds: {
            desktop: { topPct: 0, heightPct: 34.0 },
            mobile: { topPct: 0, heightPct: 30.0 }
          }
        },
        {
          index: "02",
          nameZh: "零佣金交易与现金账户对比",
          nameEn: "Zero-Commission & Cash Tiers",
          layoutZh: "交替图文带",
          layoutEn: "Z-Pattern",
          noteZh: "明黄与宝蓝重点色卡清晰拆解自主交易、4.45% 现金储蓄与 Premium 专属顾问权益。",
          noteEn: "High-contrast yellow and cobalt modules detailing DIY investing, cash reserve, and Premium perks.",
          bounds: {
            desktop: { topPct: 34.0, heightPct: 30.0 },
            mobile: { topPct: 30.0, heightPct: 26.0 }
          }
        },
        {
          index: "03",
          nameZh: "费率问答与深藏青监管页脚",
          nameEn: "Pricing FAQ & Legal Footer",
          layoutZh: "问答加页脚",
          layoutEn: "FAQ + Footer",
          noteZh: "复用 #000B50 深藏青底板呈现折叠问答与完整费率披露条款。",
          noteEn: "Reuses the #000B50 midnight footer for pricing FAQs and detailed fee disclosures.",
          bounds: {
            desktop: { topPct: 64.0, heightPct: 36.0 },
            mobile: { topPct: 56.0, heightPct: 44.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "betterment-sec-01",
      index: "01",
      nameZh: "透明顶部导航与品牌字标",
      nameEn: "Translucent Top Navbar",
      selector: "<header>",
      bbox: "1440 × 138px (y: 0px)",
      img: "/catalog/betterment/sections/01-header.webp",
      noteZh: "简洁顶栏承载 Betterment 字标、导航与 #FFC729 阳光黄主按钮。",
      noteEn: "Minimal header balancing the Betterment wordmark with a bright #FFC729 gold CTA."
    },
    {
      id: "betterment-sec-02",
      index: "02",
      nameZh: "温暖摄影与衬线品牌叙事带",
      nameEn: "Editorial Portrait & Serif Band",
      selector: "<article>",
      bbox: "1440 × 840px (y: 138px)",
      img: "/catalog/betterment/sections/02-article.webp",
      noteZh: "高质感人物握持手机实拍配合 Season Mix 衬线标题，温暖而专业。",
      noteEn: "Warm mobile photography paired with refined serif typography builds consumer confidence."
    },
    {
      id: "betterment-sec-03",
      index: "03",
      nameZh: "三列托管与自主投资方案卡",
      nameEn: "Automated & DIY Wealth Cards",
      selector: "<article>",
      bbox: "1440 × 840px (y: 2142px)",
      img: "/catalog/betterment/sections/03-article.webp",
      noteZh: "浅底卡片配宝蓝边框与醒目收益率徽标，帮助用户快速理解产品差异。",
      noteEn: "Crisp white and cobalt product cards clearly contrasting automated and self-directed options."
    },
    {
      id: "betterment-sec-04",
      index: "04",
      nameZh: "4.45% APY 收益率焦点区块",
      nameEn: "4.45% APY Highlight Band",
      selector: '<section class="apy-band">',
      bbox: "1440 × 880px (y: 3900px)",
      img: "/catalog/betterment/sections/05-apy.webp",
      noteZh: "暖米纸（#F9F0E2）大数字与真实人物场景对比呈现高息现金账户优势。",
      noteEn: "Warm cream #F9F0E2 display numerals highlighting high-yield cash management."
    },
    {
      id: "betterment-sec-05",
      index: "05",
      nameZh: "折叠问答与金蓝地平线转化带",
      nameEn: "FAQ & Horizon Illustration",
      selector: '<section class="faq-horizon">',
      bbox: "1440 × 880px (y: 6000px)",
      img: "/catalog/betterment/sections/06-faq.webp",
      noteZh: "细线问答下接品牌标志性日出黄与宝蓝插画横幅，情绪价值极佳。",
      noteEn: "Structured FAQ resolving into Betterment's iconic gold-and-cobalt horizon illustration."
    },
    {
      id: "betterment-sec-06",
      index: "06",
      nameZh: "深藏青页脚与合规披露区",
      nameEn: "Midnight Navy Legal Footer",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 7596px)",
      img: "/catalog/betterment/sections/04-footer.webp",
      noteZh: "#000B50 深藏青底色整洁承载多列产品链接与完整金融监管披露。",
      noteEn: "Disciplined #000B50 midnight footer unifying navigation and regulatory fine print."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白全局主画布",
      roleEn: "Pure White Canvas",
      cssVar: "--bm-canvas",
      hex: "#FFFFFF",
      share: "39.7%"
    },
    {
      roleZh: "暖米纸辅助内容底板",
      roleEn: "Warm Cream Surface",
      cssVar: "--bm-cream",
      hex: "#F9F0E2",
      share: "26.0%"
    },
    {
      roleZh: "柔和浅灰卡片底色",
      roleEn: "Soft Mist Surface",
      cssVar: "--bm-mist",
      hex: "#F5F5F5",
      share: "14.9%"
    },
    {
      roleZh: "深藏青页脚与标题墨色",
      roleEn: "Midnight Navy Ink",
      cssVar: "--bm-navy",
      hex: "#000B50",
      share: "14.8%"
    },
    {
      roleZh: "日出明黄主按钮高亮色",
      roleEn: "Sunrise Gold CTA",
      cssVar: "--bm-gold",
      hex: "#FFC729",
      share: "2.4%"
    },
    {
      roleZh: "亮宝蓝品牌强调主色",
      roleEn: "Cobalt Action Blue",
      cssVar: "--bm-cobalt",
      hex: "#1D6AE5",
      share: "2.2%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Season Mix",
      freeAlternative: "Newsreader",
      size: "68px",
      weight: "500",
      lineHeight: "68px (1.00)",
      tracking: "-0.02em",
      cssSnippet: 'font-family: "Newsreader", Georgia, serif; font-size: 68px; font-weight: 500; line-height: 1.0; letter-spacing: -0.02em; color: #000B50;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Season Mix",
      freeAlternative: "Newsreader",
      size: "48px",
      weight: "500",
      lineHeight: "54px (1.13)",
      tracking: "-0.015em",
      cssSnippet: 'font-family: "Newsreader", Georgia, serif; font-size: 48px; font-weight: 500; line-height: 1.13; letter-spacing: -0.015em; color: #000B50;'
    },
    {
      level: "Body Copy",
      detectedFamily: "GT America",
      freeAlternative: "Inter",
      size: "14px",
      weight: "400",
      lineHeight: "21px (1.50)",
      tracking: "normal",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 14px; font-weight: 400; line-height: 1.5; color: #4B5270;'
    },
    {
      level: "Code & Meta",
      detectedFamily: "GT America",
      freeAlternative: "IBM Plex Mono",
      size: "13px",
      weight: "500",
      lineHeight: "19.5px (1.50)",
      tracking: "0.02em",
      cssSnippet: 'font-family: "IBM Plex Mono", ui-monospace, monospace; font-size: 13px; font-weight: 500; font-variant-numeric: tabular-nums; color: #000B50;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "4px 微圆角日出黄主按钮（Get started）",
      targetEn: "4px Sunrise Gold CTA",
      radius: "4px",
      border: "1px solid #FFC729",
      shadow: "none",
      extra: "height: 50px · padding: 0 24px",
      cssSnippet: "height: 50px; padding: 0 24px; border-radius: 4px; background: #FFC729; border: 1px solid #FFC729; color: #000543; font-size: 15px; font-weight: 600;"
    },
    {
      targetZh: "暖米纸财富对比卡片",
      targetEn: "Warm Cream Wealth Card",
      radius: "8px",
      border: "1px solid #E8DEC9",
      shadow: "none",
      extra: "background: #F9F0E2 · editorial serif",
      cssSnippet: "border-radius: 8px; background: #F9F0E2; border: 1px solid #E8DEC9; padding: 28px;"
    },
    {
      targetZh: "深藏青费率披露与问答容器",
      targetEn: "Midnight Navy Disclosure Panel",
      radius: "8px",
      border: "1px solid #1E2B7A",
      shadow: "none",
      extra: "background: #000B50 · high contrast",
      cssSnippet: "border-radius: 8px; background: #000B50; border: 1px solid #1E2B7A; padding: 28px; color: #FFFFFF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "日出黄藏青字主按钮",
      targetEn: "Gold-Navy Primary CTA",
      restBg: "#FFC729",
      restBorder: "#FFC729",
      restColor: "#000543",
      hoverBg: "#FFB700",
      hoverBorder: "#FFB700",
      hoverColor: "#000543",
      transition: "180ms ease",
      cssSnippet: ".bm-btn { background: #FFC729; color: #000543; border-radius: 4px; transition: all 180ms ease; }\n.bm-btn:hover { background: #FFB700; }"
    },
    {
      targetZh: "浅底宝蓝描边次级按钮",
      targetEn: "Cobalt Outline Secondary",
      restBg: "transparent",
      restBorder: "#0052CC",
      restColor: "#0052CC",
      hoverBg: "#0052CC",
      hoverBorder: "#0052CC",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".bm-ghost { border: 1px solid #0052CC; color: #0052CC; border-radius: 4px; transition: all 180ms ease; }\n.bm-ghost:hover { background: #0052CC; color: #FFFFFF; }"
    }
  ]
};
