import type { CatalogScrapedData } from "@/core/design-md";

export const withingsScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.withings.com/",
      desktopImg: "/catalog/withings/pages/home-desktop.webp",
      mobileImg: "/catalog/withings/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "白底顶栏与公告黑条",
          nameEn: "Header & Promo Strip",
          layoutZh: "双层导航栏",
          layoutEn: "Header + Strip",
          noteZh: "桌面 113px（移动 133px）由干净白底品牌字标栏与下方圆角黑色 HSA/FSA 优惠公告胶囊条上下组成。",
          noteEn: "113px desktop (133px mobile) crisp white WITHINGS header stacked above a rounded black HSA/FSA announcement pill strip.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.16 },
            mobile: { topPct: 0, heightPct: 2.67 }
          }
        },
        {
          index: "02",
          nameZh: "暗黑体脂秤旗舰首屏",
          nameEn: "Dark Hardware Flagship Hero",
          layoutZh: "居中暗首屏",
          layoutEn: "Dark Center Hero",
          noteZh: "600px 纯黑影棚底板呈现精密健康秤硬件微距摄影，居中排布白字主标与高对比白底圆角 Shop now 按钮。",
          noteEn: "600px pure-black studio hero framing smart scale hardware photography with centered white type and crisp Shop now pill.",
          bounds: {
            desktop: { topPct: 2.16, heightPct: 11.48 },
            mobile: { topPct: 2.67, heightPct: 12.04 }
          }
        },
        {
          index: "03",
          nameZh: "健康改善数据双栏陈述",
          nameEn: "User Impact Stat Split",
          layoutZh: "双栏数据述",
          layoutEn: "2-Col Proof",
          noteZh: "白底双栏左置 87% 用户积极改善健康的核心结论，右列补充多维体征监测说明文案。",
          noteEn: "Clean white two-column statement balancing the 87% positive health impact metric with concise monitoring context.",
          bounds: {
            desktop: { topPct: 13.64, heightPct: 4.97 },
            mobile: { topPct: 14.71, heightPct: 6.26 }
          }
        },
        {
          index: "04",
          nameZh: "生态品类筛选标题",
          nameEn: "Ecosystem Filter Title",
          layoutZh: "标题加筛选",
          layoutEn: "Title + Filter",
          noteZh: "展示 Withings Ecosystem 大标与 Watches、Scales、BP Monitors、Vitals 四大硬件品类筛选栏。",
          noteEn: "Introduces the Withings Ecosystem heading paired with compact category filter tabs for watches, scales, and monitors.",
          bounds: {
            desktop: { topPct: 18.61, heightPct: 2.87 },
            mobile: { topPct: 20.97, heightPct: 3.33 }
          }
        },
        {
          index: "05",
          nameZh: "智能手表矩阵展示排",
          nameEn: "ScanWatch Product Row",
          layoutZh: "五列产品排",
          layoutEn: "5-Col Products",
          noteZh: "统一白底精修表盘摄影配合评分角标、HSA/FSA 标签与极简参数价格行。",
          noteEn: "Studio-cut ScanWatch product lineup aligned with subtle ratings, HSA/FSA badges, and concise pricing captions.",
          bounds: {
            desktop: { topPct: 21.48, heightPct: 8.89 },
            mobile: { topPct: 24.3, heightPct: 8.95 }
          }
        },
        {
          index: "06",
          nameZh: "黑底履约服务保障横条",
          nameEn: "Black Service Trust Strip",
          layoutZh: "五列保障条",
          layoutEn: "Trust Icon Bar",
          noteZh: "75px 高纯黑通栏以线性图标列出免运费、HSA/FSA 支持、30 天退货、2 年保修与会员试用权益。",
          noteEn: "75px pure-black horizontal strip detailing free shipping, HSA/FSA eligibility, 30-day returns, and 2-year warranty.",
          bounds: {
            desktop: { topPct: 30.37, heightPct: 1.43 },
            mobile: { topPct: 33.25, heightPct: 1.29 }
          }
        },
        {
          index: "07",
          nameZh: "畅销硬件精选卡片栏",
          nameEn: "Best Sellers Product Grid",
          layoutZh: "多列精选卡",
          layoutEn: "Featured Grid",
          noteZh: "暖沙米（#F2EEEA）与纯白穿插承接热卖手表、体脂秤与血压计大图。",
          noteEn: "Curated best-seller hardware cards alternating crisp studio frames with subtle warm-stone (#F2EEEA) backdrops.",
          bounds: {
            desktop: { topPct: 31.8, heightPct: 10.08 },
            mobile: { topPct: 34.54, heightPct: 7.66 }
          }
        },
        {
          index: "08",
          nameZh: "心电功能、会员与合作长卷",
          nameEn: "ECG, Withings+ & Reviews",
          layoutZh: "混合内容墙",
          layoutEn: "Editorial Mix",
          noteZh: "纵向串联健康场景网格、Withings+ 紫色数据订阅带、ECG 演示图、用户好评与医疗伙伴背书。",
          noteEn: "Combines health-goal tiles, the Withings+ subscription highlight, ECG demonstrations, customer reviews, and partners.",
          bounds: {
            desktop: { topPct: 41.88, heightPct: 47.58 },
            mobile: { topPct: 42.2, heightPct: 44.62 }
          }
        },
        {
          index: "09",
          nameZh: "纯黑多栏硬件品牌页脚",
          nameEn: "Obsidian Sitemap Footer",
          layoutZh: "黑底多列脚",
          layoutEn: "Dark Footer",
          noteZh: "全幅 #000000 黑底完整收束邮件订阅表单、地区货币选择、多栏售后链接与版权法务。",
          noteEn: "Full-bleed #000000 footer unifying newsletter signup, locale selector, product/support columns, and legal links.",
          bounds: {
            desktop: { topPct: 89.46, heightPct: 10.54 },
            mobile: { topPct: 86.82, heightPct: 13.18 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "withings-sec-01",
      index: "01",
      nameZh: "极简顶栏与圆角公告黑条",
      nameEn: "Minimal Header & Promo Pill",
      selector: "<header>",
      bbox: "1440 × 113px (y: 0px)",
      img: "/catalog/withings/sections/01-header.webp",
      noteZh: "纯白导航栏高亮 Withings+ 紫蓝字标，下方紧贴全宽圆角黑底优惠提醒。",
      noteEn: "Crisp white navbar highlighting Withings+ above a full-width rounded black promo announcement pill."
    },
    {
      id: "withings-sec-02",
      index: "02",
      nameZh: "黑底影棚智能硬件主首屏",
      nameEn: "Studio Black Hardware Hero",
      selector: "<div>",
      bbox: "1440 × 600px (y: 113px)",
      img: "/catalog/withings/sections/02-div.webp",
      noteZh: "高反差微距暗调摄影突显精密医疗感，居中纯白标题搭配实心白按钮。",
      noteEn: "Dramatic dark hardware photography framed by centered white copy and a crisp solid-white Shop now button."
    },
    {
      id: "withings-sec-03",
      index: "03",
      nameZh: "87% 健康改善数据双栏",
      nameEn: "87% User Impact Statement",
      selector: "<div>",
      bbox: "1440 × 260px (y: 713px)",
      img: "/catalog/withings/sections/03-div.webp",
      noteZh: "左大右小清爽排版将临床调研结论与品牌长期主义理念直观传达。",
      noteEn: "Balanced white editorial band linking an 87% impact metric directly to continuous health-tracking context."
    },
    {
      id: "withings-sec-04",
      index: "04",
      nameZh: "生态品类标题与切换标签",
      nameEn: "Ecosystem Section Header",
      selector: "<div>",
      bbox: "1440 × 150px (y: 973px)",
      img: "/catalog/withings/sections/04-div.webp",
      noteZh: "干净 Aeonik 几何字型引导用户横向切换四大智能监测品类。",
      noteEn: "Clean Aeonik typography introducing the hardware ecosystem category switcher."
    },
    {
      id: "withings-sec-05",
      index: "05",
      nameZh: "五列精修智能手表矩阵",
      nameEn: "ScanWatch Studio Product Row",
      selector: "<section>",
      bbox: "1440 × 465px (y: 1123px)",
      img: "/catalog/withings/sections/05-section.webp",
      noteZh: "白底去杂念产品卡齐列展示表盘细节、星级评分与简洁价格文案。",
      noteEn: "Clean studio-white ScanWatch grid displaying dial craftsmanship, HSA tags, and star ratings."
    },
    {
      id: "withings-sec-06",
      index: "06",
      nameZh: "黑底履约承诺与售后图标条",
      nameEn: "Black Warranty & Trust Strip",
      selector: "<div>",
      bbox: "1440 × 75px (y: 1588px)",
      img: "/catalog/withings/sections/06-div.webp",
      noteZh: "五枚白线图标整齐横排，强化医疗级硬件的购买保障心智。",
      noteEn: "Five crisp white outline icons reinforcing shipping, warranty, and HSA/FSA purchase confidence."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白画廊主背景",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "47.7%"
    },
    {
      roleZh: "纯黑影棚与页脚底",
      roleEn: "Pure Black Studio",
      cssVar: "--brand-black",
      hex: "#000000",
      share: "38.9%"
    },
    {
      roleZh: "暖沙米硬件辅助底",
      roleEn: "Warm Stone Surface",
      cssVar: "--brand-surface",
      hex: "#F2EEEA",
      share: "12.6%"
    },
    {
      roleZh: "深炭黑核心标题墨",
      roleEn: "Charcoal Primary Ink",
      cssVar: "--brand-ink",
      hex: "#0F0F0F",
      share: "0.5%"
    },
    {
      roleZh: "科蓝科技主按钮色",
      roleEn: "Periwinkle Tech Accent",
      cssVar: "--brand-accent",
      hex: "#6784FE",
      share: "0.5%"
    },
    {
      roleZh: "深海军蓝过渡暗色",
      roleEn: "Deep Navy Tint",
      cssVar: "--brand-navy",
      hex: "#1B2B3A",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Aeonik",
      freeAlternative: "Space Grotesk",
      size: "72px",
      weight: "400",
      lineHeight: "86.4px (1.20)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Space Grotesk\", system-ui, sans-serif; font-size: 72px; font-weight: 400; line-height: 1.2; color: #0F0F0F;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Aeonik",
      freeAlternative: "Space Grotesk",
      size: "20px",
      weight: "500",
      lineHeight: "23px (1.15)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Space Grotesk\", system-ui, sans-serif; font-size: 20px; font-weight: 500; line-height: 1.15; color: #0F0F0F;"
    },
    {
      level: "H3 Product Title",
      detectedFamily: "Aeonik",
      freeAlternative: "Inter",
      size: "14px",
      weight: "500",
      lineHeight: "18.2px (1.30)",
      tracking: "-0.28px",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 14px; font-weight: 500; letter-spacing: -0.02em; color: #0F0F0F;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Aeonik",
      freeAlternative: "Inter",
      size: "14px",
      weight: "400",
      lineHeight: "16.8px (1.20)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 14px; font-weight: 400; line-height: 1.2; color: #000000;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "圆角蓝底主按钮（Start measuring）",
      targetEn: "Rounded Primary CTA",
      radius: "16px",
      border: "none",
      shadow: "inset 0 0 0 1px #6784FE",
      extra: "height: 51px · padding: 0 24px · bg #6784FE",
      cssSnippet:
        "height: 51px; padding: 0 24px; border-radius: 16px; background: #3B5BFD; color: #FFFFFF; transition: background-color 125ms ease-in-out;"
    },
    {
      targetZh: "顶栏与黑色圆角公告条",
      targetEn: "Header & Promo Bar",
      radius: "16px",
      border: "none",
      shadow: "none",
      extra: "header 113px · black promo pill",
      cssSnippet:
        "height: 113px; background: #FFFFFF; /* inner pill: background #000000; border-radius: 16px; color: #FFFFFF; */"
    },
    {
      targetZh: "暖沙底智能硬件产品卡",
      targetEn: "Studio Hardware Tile",
      radius: "12px",
      border: "none",
      shadow: "none",
      extra: "bg #FFFFFF / #F2EEEA · clean studio crop",
      cssSnippet:
        "background: #F2EEEA; border-radius: 12px; padding: 20px; border: none; box-shadow: none;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "科蓝科技主行动按钮",
      targetEn: "Primary Tech Action CTA",
      restBg: "#3B5BFD",
      restBorder: "#3B5BFD",
      restColor: "#FFFFFF",
      hoverBg: "#2644DB",
      hoverBorder: "#2644DB",
      hoverColor: "#FFFFFF",
      transition: "125ms ease-in-out",
      cssSnippet:
        ".wth-cta { background: #3B5BFD; color: #FFFFFF; border-radius: 16px; transition: background-color 125ms ease-in-out; }\n.wth-cta:hover { background: #2644DB; }"
    },
    {
      targetZh: "暗黑首屏白底圆角按钮",
      targetEn: "Dark Hero Shop Pill",
      restBg: "#FFFFFF",
      restBorder: "#FFFFFF",
      restColor: "#0F0F0F",
      hoverBg: "#F2EEEA",
      hoverBorder: "#F2EEEA",
      hoverColor: "#000000",
      transition: "150ms ease",
      cssSnippet:
        ".wth-hero-btn { background: #FFFFFF; color: #0F0F0F; border-radius: 16px; transition: background-color 150ms ease; }\n.wth-hero-btn:hover { background: #F2EEEA; }"
    }
  ]
};
