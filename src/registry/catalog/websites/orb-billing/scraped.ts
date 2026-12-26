import type { CatalogScrapedData } from "@/core/design-md";

export const orbBillingScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1320px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.withorb.com/",
      desktopImg: "/catalog/orb-billing/pages/home-desktop.jpg",
      mobileImg: "/catalog/orb-billing/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "公告横幅与极简暖纸顶栏",
          nameEn: "Announcement Strip & Cream Navbar",
          layoutZh: "通告加单栏",
          layoutEn: "Banner + Nav",
          noteZh: "顶部 71px 深色/强调活动公告条衔接 78px #FBF8F0 燕麦纸感导航栏，左置 orb 徽标，右侧配细框 Contact Sales 与深墨按钮。",
          noteEn: "71px top announcement strip above a 78px #FBF8F0 oat-paper navbar pairing the Orb wordmark with hairline outline Contact Sales controls.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.59 },
            mobile: { topPct: 0, heightPct: 1.22 }
          }
        },
        {
          index: "02",
          nameZh: "人文衬线首屏与版画山脊",
          nameEn: "Editorial Serif Hero & Engraving",
          layoutZh: "居中衬线屏",
          layoutEn: "Serif + Sketch",
          noteZh: "72px ABC Marist 人文衬线大标题居中排版于温润燕麦纸画布，下方紧接复古雕刻山脊插画与客户单色徽标横条。",
          noteEn: "Centered 72px ABC Marist serif headline on warm oat paper above an intricate woodcut mountain range illustration and monochrome partner rail.",
          bounds: {
            desktop: { topPct: 1.59, heightPct: 8.18 },
            mobile: { topPct: 1.22, heightPct: 5.89 }
          }
        },
        {
          index: "03",
          nameZh: "增速数据带与定价画布展示",
          nameEn: "Velocity KPIs & Pricing Canvas",
          layoutZh: "指标加分栏",
          layoutEn: "KPIs + Canvas",
          noteZh: "左侧衬线阐述 AI 定价迭代速度，右侧突出 50% / 5.6 days 核心数据，下方以清爽线框画布与几何天体图拆解实时计费规则。",
          noteEn: "Concise velocity lead beside bold 50% / 5.6 days stats flowing into a clean interactive pricing canvas and geometric orbital illustration.",
          bounds: {
            desktop: { topPct: 9.77, heightPct: 25.5 },
            mobile: { topPct: 7.11, heightPct: 20.75 }
          }
        },
        {
          index: "04",
          nameZh: "收入设计方法论与能力分栏",
          nameEn: "Revenue Design & Billing Split",
          layoutZh: "交替分栏带",
          layoutEn: "Editorial Split",
          noteZh: "纯白与燕麦纸交替呈现灵活计费、用量计量、财务对账与预测报表四大核心模块，辅以真实团队纪实摄影。",
          noteEn: "Alternates white and oat-paper sections detailing usage metering, hybrid invoicing, and revenue reporting paired with warm team photography.",
          bounds: {
            desktop: { topPct: 35.27, heightPct: 35.73 },
            mobile: { topPct: 27.86, heightPct: 43.14 }
          }
        },
        {
          index: "05",
          nameZh: "薄荷柔绿转化带与燕麦页脚",
          nameEn: "Sage Mint CTA & Cream Footer",
          layoutZh: "柔绿加页脚",
          layoutEn: "Mint CTA + Foot",
          noteZh: "以柔和鼠尾草淡绿渐变通栏承载 Ready to try a billing platform? 衬线标题，底部落入规整四列燕麦纸站点地图。",
          noteEn: "Soft sage-mint gradient conversion band framing a centered serif headline above a crisp multi-column oat-paper sitemap footer.",
          bounds: {
            desktop: { topPct: 71.0, heightPct: 29.0 },
            mobile: { topPct: 71.0, heightPct: 29.0 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.withorb.com/pricing",
      desktopImg: "/catalog/orb-billing/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/orb-billing/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "公告横幅与极简暖纸顶栏",
          nameEn: "Announcement Strip & Cream Navbar",
          layoutZh: "通告加单栏",
          layoutEn: "Banner + Nav",
          noteZh: "跨定价页延续 71px 公告条与 78px 燕麦纸极简顶栏。",
          noteEn: "Consistent 71px announcement strip and 78px oat-paper navbar across pricing.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.71 },
            mobile: { topPct: 0, heightPct: 1.11 }
          }
        },
        {
          index: "02",
          nameZh: "双档计费卡与企业支持包",
          nameEn: "2-Tier Plans & Support Bundle",
          layoutZh: "双卡加横条",
          layoutEn: "2-Tier + Bundle",
          noteZh: "衬线主标题下并排 Growth 与 Enterprise 细框卡片，其下以淡鼠尾草绿卡片突出 Enterprise Support Bundle。",
          noteEn: "Serif pricing header above side-by-side Growth and Enterprise hairline cards paired with a soft sage-green Enterprise Support Bundle card.",
          bounds: {
            desktop: { topPct: 1.71, heightPct: 20.49 },
            mobile: { topPct: 1.11, heightPct: 23.48 }
          }
        },
        {
          index: "03",
          nameZh: "全量细线计费功能对比表",
          nameEn: "Explore Features Hairline Matrix",
          layoutZh: "三列对比表",
          layoutEn: "Feature Matrix",
          noteZh: "极简水平细线逐项比对用量摄入、定价模型、ERP 同步与安全合规。",
          noteEn: "Clean hairline comparison table covering event ingestion, pricing flexibility, ERP sync, and SOC 2 compliance.",
          bounds: {
            desktop: { topPct: 22.2, heightPct: 39.59 },
            mobile: { topPct: 24.59, heightPct: 44.85 }
          }
        },
        {
          index: "04",
          nameZh: "客户证言卡与常见问题列表",
          nameEn: "Stytch Case Study & FAQs",
          layoutZh: "证言加问答",
          layoutEn: "Quote + FAQs",
          noteZh: "以天青色 Stytch 客户标与 75% time saved 案例切入，下方以窄栏细线手风琴解答账单与合约疑问。",
          noteEn: "Highlights Stytch (75% time saved) directly above a crisp hairline-ruled FAQ accordion.",
          bounds: {
            desktop: { topPct: 61.79, heightPct: 18.86 },
            mobile: { topPct: 69.44, heightPct: 13.9 }
          }
        },
        {
          index: "05",
          nameZh: "柔绿转化横幅与暖纸页脚",
          nameEn: "Sage Mint CTA & Cream Footer",
          layoutZh: "柔绿加页脚",
          layoutEn: "Mint CTA + Foot",
          noteZh: "复用首页柔绿转化带与燕麦白底站点地图页脚收尾。",
          noteEn: "Reuses the home page's sage-mint gradient conversion banner and cream sitemap footer.",
          bounds: {
            desktop: { topPct: 80.65, heightPct: 19.35 },
            mobile: { topPct: 83.34, heightPct: 16.66 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "orb-billing-sec-01",
      index: "01",
      nameZh: "公告条与燕麦纸顶栏导航",
      nameEn: "Announcement Strip & Cream Nav",
      selector: "<header>",
      bbox: "1440 × 149px (y: 0px)",
      img: "/catalog/orb-billing/sections/01-header.webp",
      noteZh: "顶部活动公告条与暖燕麦纸导航栏自然衔接，黑色细框按钮强化出版物级精致度。",
      noteEn: "Top event strip stacked over the oat-paper navbar with crisp 1px charcoal-outlined triggers."
    },
    {
      id: "orb-billing-sec-02",
      index: "02",
      nameZh: "人文衬线主标题首屏",
      nameEn: "Editorial Serif Hero Title",
      selector: '<section class="hero-copy">',
      bbox: "1440 × 421px (y: 149px)",
      img: "/catalog/orb-billing/sections/02-section.webp",
      noteZh: "72px ABC Marist 纤细人文衬线在 #FBF8F0 暖纸底上展现极高辨识度的编辑金融品格。",
      noteEn: "72px fine-weight serif headline bringing editorial poise to AI usage-based billing."
    },
    {
      id: "orb-billing-sec-03",
      index: "03",
      nameZh: "雕刻风格山脊线稿插画",
      nameEn: "Woodcut Mountain Engraving Band",
      selector: '<section class="engraving-art">',
      bbox: "1440 × 279px (y: 570px)",
      img: "/catalog/orb-billing/sections/03-section.webp",
      noteZh: "以精细木刻版画风山脊取代千篇一律的科技紫渐变插图，奠定复古现代纸媒气韵。",
      noteEn: "Detailed woodcut mountain artwork replacing generic SaaS gradients with tactile print warmth."
    },
    {
      id: "orb-billing-sec-04",
      index: "04",
      nameZh: "AI 定价迭代速度指标带",
      nameEn: "Pricing Velocity KPI Strip",
      selector: '<section class="kpi-strip">',
      bbox: "1440 × 408px (y: 913px)",
      img: "/catalog/orb-billing/sections/05-section.webp",
      noteZh: "左列衬线主张与右侧 50% / 5.6 days 纤细大数字形成克制而有力的数据对比。",
      noteEn: "Balanced editorial thesis paired with clean 50% and 5.6 days velocity indicators."
    },
    {
      id: "orb-billing-sec-05",
      index: "05",
      nameZh: "收入设计画布介绍模块",
      nameEn: "Revenue Design Canvas Section",
      selector: '<section class="design-canvas">',
      bbox: "1440 × 840px (y: 1321px)",
      img: "/catalog/orb-billing/sections/06-section.webp",
      noteZh: "纯白底板上左侧陈述可变定价哲学，右侧嵌放细腻几何示意卡片。",
      noteEn: "White canvas pairing product positioning copy with clean geometric pricing architecture cards."
    },
    {
      id: "orb-billing-sec-06",
      index: "06",
      nameZh: "鼠尾草柔绿渐变转化横幅",
      nameEn: "Sage Mint Gradient CTA Banner",
      selector: '<section class="cta-mint">',
      bbox: "1440 × 840px (y: 7400px)",
      img: "/catalog/orb-billing/sections/07-cta.webp",
      noteZh: "柔绿淡雾背景承托居中衬线号召语与深墨色锐利按钮，收尾温润却不失果断。",
      noteEn: "Airy sage-mint wash framing a centered serif headline and decisive charcoal CTA button."
    },
    {
      id: "orb-billing-sec-07",
      index: "07",
      nameZh: "燕麦纸感四列站点页脚",
      nameEn: "Cream Paper 4-Column Footer",
      selector: "<footer>",
      bbox: "1440 × 1107px (y: 8240px)",
      img: "/catalog/orb-billing/sections/08-footer.webp",
      noteZh: "高留白多列站点地图延续全站纸面秩序，收束清爽。",
      noteEn: "Generously spaced multi-column footer maintaining tactile paper clarity."
    }
  ],
  measuredColors: [
    {
      roleZh: "温润燕麦纸主画布",
      roleEn: "Warm Oat Paper Canvas",
      cssVar: "--orb-canvas",
      hex: "#FBF8F0",
      share: "51.2%"
    },
    {
      roleZh: "纯净白卡片与表格底",
      roleEn: "Crisp White Content Surface",
      cssVar: "--orb-surface",
      hex: "#FFFFFF",
      share: "42.6%"
    },
    {
      roleZh: "浓缩咖啡深墨主文字",
      roleEn: "Espresso Ink Primary",
      cssVar: "--orb-ink",
      hex: "#130F0B",
      share: "3.1%"
    },
    {
      roleZh: "鼠尾草淡绿转化洗底",
      roleEn: "Sage Mint CTA Wash",
      cssVar: "--orb-sage",
      hex: "#BCE4CA",
      share: "1.5%"
    },
    {
      roleZh: "暖褐灰次级说明文字",
      roleEn: "Warm Umber Muted Ink",
      cssVar: "--orb-muted",
      hex: "#5B5448",
      share: "1.0%"
    },
    {
      roleZh: "暖米细线边框色",
      roleEn: "Warm Sand Hairline Border",
      cssVar: "--orb-border",
      hex: "#DDD6C7",
      share: "0.6%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "abcMarist",
      freeAlternative: "Newsreader",
      size: "72px",
      weight: "400",
      lineHeight: "72px (1.00)",
      tracking: "-0.72px (-0.010em)",
      cssSnippet: 'font-family: "Newsreader", Georgia, serif; font-size: 72px; font-weight: 400; line-height: 1; letter-spacing: -0.01em; color: #130F0B;'
    },
    {
      level: "H2 Section",
      detectedFamily: "abcMarist",
      freeAlternative: "Newsreader",
      size: "52px",
      weight: "400",
      lineHeight: "62.4px (1.20)",
      tracking: "-0.52px (-0.010em)",
      cssSnippet: 'font-family: "Newsreader", Georgia, serif; font-size: 52px; font-weight: 400; line-height: 1.2; letter-spacing: -0.01em; color: #130F0B;'
    },
    {
      level: "Body Copy",
      detectedFamily: "abcDiatype",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #5B5448;'
    },
    {
      level: "Code & Meta",
      detectedFamily: "abcDiatypeSemiMono",
      freeAlternative: "IBM Plex Mono",
      size: "12px",
      weight: "400",
      lineHeight: "15px (1.25)",
      tracking: "1.2px (0.10em)",
      cssSnippet: 'font-family: "IBM Plex Mono", ui-monospace, monospace; font-size: 12px; font-weight: 400; letter-spacing: 0.1em; text-transform: uppercase; color: #5B5448;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "深炭黑边框联系按钮（Contact Sales）",
      targetEn: "Hairline Charcoal Outline Button",
      radius: "8px",
      border: "1px solid #130F0B",
      shadow: "none",
      extra: "height: 44px · padding: 0 20px",
      cssSnippet: "height: 44px; padding: 0 20px; border-radius: 8px; background: #FFFFFF; border: 1px solid #130F0B; color: #130F0B; font-size: 14px;"
    },
    {
      targetZh: "实心深墨主按钮（Get started）",
      targetEn: "Solid Espresso Primary Button",
      radius: "8px",
      border: "1px solid #130F0B",
      shadow: "none",
      extra: "height: 44px · padding: 0 20px",
      cssSnippet: "height: 44px; padding: 0 20px; border-radius: 8px; background: #130F0B; color: #FFFFFF; font-size: 14px;"
    },
    {
      targetZh: "暖纸细框定价与对比卡片",
      targetEn: "Oat Paper Hairline Plan Card",
      radius: "8px",
      border: "1px solid #DDD6C7",
      shadow: "none",
      extra: "background: #FFFFFF · flat print feel",
      cssSnippet: "border-radius: 8px; background: #FFFFFF; border: 1px solid #DDD6C7; padding: 28px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深墨线框联系按钮（Contact Sales）",
      targetEn: "Outline Contact Button",
      restBg: "#FFFFFF",
      restBorder: "#130F0B",
      restColor: "#130F0B",
      hoverBg: "#130F0B",
      hoverBorder: "#130F0B",
      hoverColor: "#FBF8F0",
      transition: "180ms ease",
      cssSnippet: ".orb-outline { background: #FFFFFF; border: 1px solid #130F0B; color: #130F0B; border-radius: 8px; transition: all 180ms ease; }\n.orb-outline:hover { background: #130F0B; color: #FBF8F0; }"
    },
    {
      targetZh: "实心深墨主行动按钮",
      targetEn: "Solid Espresso CTA",
      restBg: "#130F0B",
      restBorder: "#130F0B",
      restColor: "#FFFFFF",
      hoverBg: "#2B241D",
      hoverBorder: "#2B241D",
      hoverColor: "#FBF8F0",
      transition: "180ms ease",
      cssSnippet: ".orb-primary { background: #130F0B; color: #FFFFFF; border-radius: 8px; transition: background-color 180ms ease; }\n.orb-primary:hover { background: #2B241D; color: #FBF8F0; }"
    }
  ]
};
