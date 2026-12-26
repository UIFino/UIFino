import type { CatalogScrapedData } from "@/core/design-md";

export const wealthfrontScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.wealthfront.com/",
      desktopImg: "/catalog/wealthfront/pages/home-desktop.webp",
      mobileImg: "/catalog/wealthfront/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "深靛紫透明顶部导航栏",
          nameEn: "Deep Indigo Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "100px 深皇家紫顶部导航栏承载浅渐变 Wealthfront 翼标、精简财富品类菜单与紫色 Get started 主按钮。",
          noteEn: "100px royal-indigo top bar housing the Wealthfront winged wordmark, concise wealth links, and violet Get started CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.34 },
            mobile: { topPct: 0, heightPct: 0.79 }
          }
        },
        {
          index: "02",
          nameZh: "高收益 APY 深紫首屏舞台",
          nameEn: "4.70% APY Indigo Hero Stage",
          layoutZh: "左文右手机",
          layoutEn: "Split App Hero",
          noteZh: "深邃皇家靛紫（#230B59 → #3B2B7D）舞台突出 62px 粗体 4.70% APY 收益率与优雅细衬线副标，右侧斜置双手机界面。",
          noteEn: "Deep indigo gradient stage showcasing a bold 62px 4.70% APY claim, refined serif subhead, and tilted mobile app screens.",
          bounds: {
            desktop: { topPct: 1.34, heightPct: 14.16 },
            mobile: { topPct: 0.79, heightPct: 10.71 }
          }
        },
        {
          index: "03",
          nameZh: "薰衣草纸面储蓄与双路径卡",
          nameEn: "Savings & Dual-Path Cards",
          layoutZh: "双列财富卡",
          layoutEn: "2-Col Wealth Grid",
          noteZh: "切入柔和 #F8F7FC 淡薰衣草画布，通过左右并列卡片区分自动化托管与自主选股两大核心路径。",
          noteEn: "Soft #F8F7FC lavender canvas framing side-by-side automated portfolio and self-directed investing cards.",
          bounds: {
            desktop: { topPct: 15.5, heightPct: 13.5 },
            mobile: { topPct: 11.5, heightPct: 12.5 }
          }
        },
        {
          index: "04",
          nameZh: "全场景理财工具与收益曲线",
          nameEn: "Money Tools & Performance Band",
          layoutZh: "图文混排带",
          layoutEn: "Editorial Split",
          noteZh: "白底分区结合实拍生活质感插图与深紫投资组合表现舞台，平衡亲和力与机构专业度。",
          noteEn: "Pure-white wealth tool modules transitioning into a deep-indigo portfolio performance and award showcase.",
          bounds: {
            desktop: { topPct: 29.0, heightPct: 29.5 },
            mobile: { topPct: 24.0, heightPct: 18.0 }
          }
        },
        {
          index: "05",
          nameZh: "高频常见问题手风琴模块",
          nameEn: "5-Question FAQ Accordion",
          layoutZh: "左标右问答",
          layoutEn: "Split FAQ List",
          noteZh: "左侧紫调大标概括五分钟读懂理财，右侧整齐排布细线分隔的折叠问答清单。",
          noteEn: "Left headline paired with a clean hairline-divided accordion covering key cash and investing questions.",
          bounds: {
            desktop: { topPct: 58.5, heightPct: 11.5 },
            mobile: { topPct: 42.0, heightPct: 5.0 }
          }
        },
        {
          index: "06",
          nameZh: "午夜靛蓝页脚与监管披露区",
          nameEn: "Midnight Footer & Disclosures",
          layoutZh: "暗色披露脚",
          layoutEn: "Legal Footer",
          noteZh: "#18172B 午夜深蓝页脚承载多列财富产品导航与详尽的 FINRA / SIPC / FDIC 金融合规披露正文。",
          noteEn: "Grounded #18172B midnight footer pairing multi-column product links with complete FINRA, SIPC, and FDIC disclosures.",
          bounds: {
            desktop: { topPct: 70.0, heightPct: 30.0 },
            mobile: { topPct: 47.0, heightPct: 53.0 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "费率说明",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.wealthfront.com/pricing",
      desktopImg: "/catalog/wealthfront/pages/pricing-desktop.webp",
      mobileImg: "/catalog/wealthfront/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "暖米色费率首屏与 0.25% 算账卡",
          nameEn: "Warm Fee Hero & 0.25% Card",
          layoutZh: "居中算账卡",
          layoutEn: "Centered KPI",
          noteZh: "温暖米白渐变首屏突出 0.25% 年度顾问费与 $3.18 月成本示例，消除复杂金融收费焦虑。",
          noteEn: "Warm blush-cream hero foregrounding the transparent 0.25% advisory fee and illustrative $3.18 monthly cost.",
          bounds: {
            desktop: { topPct: 0, heightPct: 16.5 },
            mobile: { topPct: 0, heightPct: 11.5 }
          }
        },
        {
          index: "02",
          nameZh: "图文并茂零隐藏费用拆解",
          nameEn: "Illustrated Value Breakdown",
          layoutZh: "交替图文带",
          layoutEn: "Z-Pattern Split",
          noteZh: "三段轻盈白底交替排版拆解智能节税、无额外交易佣金与自动化调仓价值。",
          noteEn: "Three airy alternating white bands explaining tax-loss harvesting, zero commissions, and automated rebalancing.",
          bounds: {
            desktop: { topPct: 16.5, heightPct: 40.5 },
            mobile: { topPct: 11.5, heightPct: 37.5 }
          }
        },
        {
          index: "03",
          nameZh: "深蓝税务增益数据横幅",
          nameEn: "Tax Savings Impact Banner",
          layoutZh: "暗底指标带",
          layoutEn: "Dark KPI Band",
          noteZh: "深蓝紫色横幅高亮 4.2x 与 96% 实证对比数据，随后衔接零佣金股票投资转化卡。",
          noteEn: "Deep indigo-blue band highlighting 4.2x and 96% impact figures leading into the individual stock CTA.",
          bounds: {
            desktop: { topPct: 57.0, heightPct: 19.5 },
            mobile: { topPct: 49.0, heightPct: 15.0 }
          }
        },
        {
          index: "04",
          nameZh: "午夜靛蓝页脚与监管披露区",
          nameEn: "Midnight Footer & Disclosures",
          layoutZh: "暗色披露脚",
          layoutEn: "Legal Footer",
          noteZh: "复用首页 #18172B 午夜深蓝站点地图与完整费率脚注披露文本。",
          noteEn: "Reuses the home page's #18172B midnight sitemap and full regulatory fee disclosures.",
          bounds: {
            desktop: { topPct: 76.5, heightPct: 23.5 },
            mobile: { topPct: 64.0, heightPct: 36.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "wealthfront-sec-01",
      index: "01",
      nameZh: "深靛紫 APY 收益率首屏",
      nameEn: "Deep Indigo APY Hero",
      selector: '<section class="wf-hero">',
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/wealthfront/sections/01-hero.webp",
      noteZh: "Calibre 粗体数字与 GT Alpina 优雅细衬线反差混排，配皇家紫渐变与双手机界面。",
      noteEn: "Crisp pairing of bold Calibre numerals with fine GT Alpina serif over a rich royal-indigo gradient."
    },
    {
      id: "wealthfront-sec-02",
      index: "02",
      nameZh: "薰衣草底双路径理财卡片",
      nameEn: "Lavender Dual-Path Cards",
      selector: '<section class="wf-paths">',
      bbox: "1440 × 880px (y: 1040px)",
      img: "/catalog/wealthfront/sections/02-savings.webp",
      noteZh: "#F8F7FC 柔和浅紫画布承托圆角双栏托管与自主投资产品卡，色彩层级分明。",
      noteEn: "Airy #F8F7FC lavender canvas framing two clear product cards for automated and DIY portfolios."
    },
    {
      id: "wealthfront-sec-03",
      index: "03",
      nameZh: "日常财富管理图文模块",
      nameEn: "Everyday Wealth Showcase",
      selector: '<section class="wf-money">',
      bbox: "1440 × 880px (y: 2140px)",
      img: "/catalog/wealthfront/sections/03-money.webp",
      noteZh: "纯白底板搭配细腻暖调摄影与产品界面的组合，传达值得信赖的现代零售财富品牌温度。",
      noteEn: "Clean white band uniting warm lifestyle photography with approachable banking UI previews."
    },
    {
      id: "wealthfront-sec-04",
      index: "04",
      nameZh: "深紫智能投顾表现舞台",
      nameEn: "Indigo Smart Investing Band",
      selector: '<section class="wf-investing">',
      bbox: "1440 × 920px (y: 3220px)",
      img: "/catalog/wealthfront/sections/04-investing.webp",
      noteZh: "切换深紫背景凸显收益图表与权威评测背书，形成清晰的明暗节奏。",
      noteEn: "Dark violet stage spotlighting portfolio return visuals and third-party financial awards."
    },
    {
      id: "wealthfront-sec-05",
      index: "05",
      nameZh: "双栏细线常见问题手风琴",
      nameEn: "Split Hairline FAQ Module",
      selector: '<section class="wf-faq">',
      bbox: "1440 × 840px (y: 4340px)",
      img: "/catalog/wealthfront/sections/05-faq.webp",
      noteZh: "左紫标右白底问答的非对称布局，信息清晰且留白舒适。",
      noteEn: "Asymmetric editorial split placing a crisp purple heading beside hairline-ruled answers."
    },
    {
      id: "wealthfront-sec-06",
      index: "06",
      nameZh: "午夜靛蓝页脚与合规披露",
      nameEn: "Midnight Footer & Disclosures",
      selector: "<footer>",
      bbox: "1440 × 880px (y: 5220px)",
      img: "/catalog/wealthfront/sections/06-footer.webp",
      noteZh: "#18172B 午夜深蓝承载多列财富产品导航与细密有序的机构合规声明。",
      noteEn: "Disciplined #18172B midnight footer unifying sitemap navigation and clear regulatory fine print."
    }
  ],
  measuredColors: [
    {
      roleZh: "薰衣草浅紫全局画布",
      roleEn: "Lavender Tint Canvas",
      cssVar: "--wf-canvas",
      hex: "#F8F7FC",
      share: "39.5%"
    },
    {
      roleZh: "纯净白产品卡片底色",
      roleEn: "Pure White Surface",
      cssVar: "--wf-white",
      hex: "#FFFFFF",
      share: "26.3%"
    },
    {
      roleZh: "午夜靛蓝页脚与合规区",
      roleEn: "Midnight Slate Footer",
      cssVar: "--wf-midnight",
      hex: "#18172B",
      share: "20.9%"
    },
    {
      roleZh: "皇家深紫首屏主舞台",
      roleEn: "Royal Indigo Stage",
      cssVar: "--wf-indigo",
      hex: "#3B2B7D",
      share: "9.7%"
    },
    {
      roleZh: "茄紫品牌深文字色",
      roleEn: "Eggplant Brand Ink",
      cssVar: "--wf-eggplant",
      hex: "#230B59",
      share: "2.8%"
    },
    {
      roleZh: "电光蓝紫主按钮强调色",
      roleEn: "Violet Action Accent",
      cssVar: "--wf-accent",
      hex: "#4840BB",
      share: "0.8%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Calibre",
      freeAlternative: "DM Sans",
      size: "62px",
      weight: "700",
      lineHeight: "55.8px (0.90)",
      tracking: "-1.86px (-0.03em)",
      cssSnippet: 'font-family: "DM Sans", system-ui, sans-serif; font-size: 62px; font-weight: 700; line-height: 0.9; letter-spacing: -0.03em; color: #F0F0F2;'
    },
    {
      level: "H2 Section",
      detectedFamily: "GT Alpina",
      freeAlternative: "Newsreader",
      size: "59px",
      weight: "200",
      lineHeight: "70.8px (1.20)",
      tracking: "-2.95px (-0.05em)",
      cssSnippet: 'font-family: "Newsreader", Georgia, serif; font-size: 59px; font-weight: 300; line-height: 1.2; letter-spacing: -0.03em; color: #230B59;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Calibre",
      freeAlternative: "DM Sans",
      size: "18px",
      weight: "400",
      lineHeight: "27px (1.50)",
      tracking: "normal",
      cssSnippet: 'font-family: "DM Sans", system-ui, sans-serif; font-size: 18px; font-weight: 400; line-height: 1.5; color: #230B59;'
    },
    {
      level: "Code & Meta",
      detectedFamily: "Calibre",
      freeAlternative: "IBM Plex Mono",
      size: "13px",
      weight: "500",
      lineHeight: "19.5px (1.50)",
      tracking: "0.02em",
      cssSnippet: 'font-family: "IBM Plex Mono", ui-monospace, monospace; font-size: 13px; font-weight: 500; font-variant-numeric: tabular-nums; color: #52506B;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "6px 微圆角靛紫主按钮（Get started）",
      targetEn: "6px Violet Primary Button",
      radius: "6px",
      border: "none",
      shadow: "none",
      extra: "height: 46px · padding: 0 20px",
      cssSnippet: "height: 46px; padding: 0 20px; border-radius: 6px; background: #4840BB; color: #FFFFFF; font-size: 15px; font-weight: 600;"
    },
    {
      targetZh: "薰衣草白双路径财富卡片",
      targetEn: "Lavender Portfolio Path Card",
      radius: "12px",
      border: "1px solid #DCD9EC",
      shadow: "none",
      extra: "background: #FFFFFF · crisp hierarchy",
      cssSnippet: "border-radius: 12px; background: #FFFFFF; border: 1px solid #DCD9EC; padding: 28px;"
    },
    {
      targetZh: "深靛紫收益展示舞台卡",
      targetEn: "Royal Indigo Feature Stage",
      radius: "12px",
      border: "1px solid #4840BB",
      shadow: "none",
      extra: "background: #230B59 · serif + sans mix",
      cssSnippet: "border-radius: 12px; background: #230B59; border: 1px solid #4840BB; padding: 32px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "电光蓝紫主按钮",
      targetEn: "Violet Action Button",
      restBg: "#4840BB",
      restBorder: "#4840BB",
      restColor: "#FFFFFF",
      hoverBg: "#3B2B7D",
      hoverBorder: "#3B2B7D",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".wf-btn { background: #4840BB; color: #FFFFFF; border-radius: 6px; transition: background-color 150ms cubic-bezier(0.4, 0, 0.2, 1); }\n.wf-btn:hover { background: #3B2B7D; }"
    },
    {
      targetZh: "白底深紫描边次级按钮",
      targetEn: "Eggplant Outline Button",
      restBg: "#FFFFFF",
      restBorder: "#230B59",
      restColor: "#230B59",
      hoverBg: "#E5E2FF",
      hoverBorder: "#4840BB",
      hoverColor: "#230B59",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".wf-outline { background: #FFFFFF; border: 1px solid #230B59; color: #230B59; border-radius: 6px; transition: all 150ms cubic-bezier(0.4, 0, 0.2, 1); }\n.wf-outline:hover { background: #E5E2FF; border-color: #4840BB; }"
    }
  ]
};
