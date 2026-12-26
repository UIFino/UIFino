import type { CatalogScrapedData } from "@/core/design-md";

export const latticeScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1299px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://lattice.com/",
      desktopImg: "/catalog/lattice/pages/home-desktop.webp",
      mobileImg: "/catalog/lattice/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纯净白三段式单行顶栏",
          nameEn: "Clean White Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "约 72px 白底顶栏，左侧三色几何 Lattice 标志，居中产品菜单，右侧登录与森林绿演示按钮。",
          noteEn: "72px crisp white top navbar with tri-color Lattice mark left, menus center, and emerald CTA right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.02 },
            mobile: { topPct: 0, heightPct: 0.73 }
          }
        },
        {
          index: "02",
          nameZh: "极光柔晕首屏与演示框",
          nameEn: "Pastel Aurora Hero Stage",
          layoutZh: "左右分栏图",
          layoutEn: "Hero + Product",
          noteZh: "72px 紧凑大标题左侧排布，右侧叠加薄荷与天蓝极光卡片呈现 AI 绩效界面。",
          noteEn: "Bold 72px Matter-style headline opposite an airy mint-and-sky product interface preview.",
          bounds: {
            desktop: { topPct: 1.02, heightPct: 11.2 },
            mobile: { topPct: 0.73, heightPct: 10.67 }
          }
        },
        {
          index: "03",
          nameZh: "糖果粉彩 HR 套件网格",
          nameEn: "Pastel HR Suite Matrix",
          layoutZh: "分色卡片墙",
          layoutEn: "Color Card Grid",
          noteZh: "以 #E2F5FE 冰蓝、#E4FDE7 薄荷、#FEEDED 蜜桃与 #FEECF6 樱粉区分绩效、目标、薪酬与入职模块。",
          noteEn: "Soft pastel tiles coding Performance, Goals, Engagement, Compensation, and HRIS into scannable modules.",
          bounds: {
            desktop: { topPct: 12.22, heightPct: 48.78 },
            mobile: { topPct: 11.4, heightPct: 48.6 }
          }
        },
        {
          index: "04",
          nameZh: "靛紫集成横幅与客户证言",
          nameEn: "Indigo Strip & Social Proof",
          layoutZh: "彩带加证言",
          layoutEn: "Strip + Quotes",
          noteZh: "高对比靛紫全幅横带展示 Slack、Jira 等生态图标，下方接组织效能报告与企业客户卡片。",
          noteEn: "Saturated indigo integration bar above analyst insights and authentic people-team stories.",
          bounds: {
            desktop: { topPct: 61.0, heightPct: 24.5 },
            mobile: { topPct: 60.0, heightPct: 24.0 }
          }
        },
        {
          index: "05",
          nameZh: "薄荷转化带与多列页脚",
          nameEn: "Mint Banner & Footer Grid",
          layoutZh: "横幅加五列",
          layoutEn: "Banner + Footer",
          noteZh: "柔和浅绿号召卡片衔接清晰五列白底站点目录与版权信息。",
          noteEn: "Airy mint closing callout leading into a balanced 5-column white directory footer.",
          bounds: {
            desktop: { topPct: 85.5, heightPct: 14.5 },
            mobile: { topPct: 84.0, heightPct: 16.0 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://lattice.com/pricing",
      desktopImg: "/catalog/lattice/pages/pricing-desktop.webp",
      mobileImg: "/catalog/lattice/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯净白三段式单行顶栏",
          nameEn: "Clean White Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "保持 72px 统一顶栏，突出森林绿预约演示主按钮。",
          noteEn: "Consistent 72px header carrying the signature #027653 Request a demo CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.37 },
            mobile: { topPct: 0, heightPct: 0.9 }
          }
        },
        {
          index: "02",
          nameZh: "核心套餐与自定义叠加包",
          nameEn: "Base Tiers & Add-On Grid",
          layoutZh: "分色卡片列",
          layoutEn: "Tier + Add-Ons",
          noteZh: "Foundations 与 Enterprise 基础方案下展开可自由组合的 AI、薪酬、敬业度等模块卡片。",
          noteEn: "Foundations and Enterprise plans paired with color-coded modular add-on tiles.",
          bounds: {
            desktop: { topPct: 1.37, heightPct: 45.63 },
            mobile: { topPct: 0.9, heightPct: 49.1 }
          }
        },
        {
          index: "03",
          nameZh: "客户信任墙、问答与页脚",
          nameEn: "Trust Badges, FAQs & Foot",
          layoutZh: "问答加目录",
          layoutEn: "FAQs + Footer",
          noteZh: "2000+ 客户数据徽章、折叠问答矩阵与薄荷绿行动横幅收束底部五列目录。",
          noteEn: "Enterprise trust metrics, expandable pricing FAQs, mint CTA, and full footer sitemap.",
          bounds: {
            desktop: { topPct: 47.0, heightPct: 53.0 },
            mobile: { topPct: 50.0, heightPct: 50.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "lattice-sec-01",
      index: "01",
      nameZh: "People + AI 极光首屏",
      nameEn: "People + AI Aurora Hero",
      selector: "<section>",
      bbox: "1440 × 722px (y: 0px)",
      img: "/catalog/lattice/sections/01-header.webp",
      noteZh: "紧凑负字距展示大标题配薄荷绿圆角按钮与柔晕产品视窗，传递温暖现代感。",
      noteEn: "Tight display typography beside a vibrant mint-and-sky UI preview with rounded geometry."
    },
    {
      id: "lattice-sec-02",
      index: "02",
      nameZh: "高绩效团队粉彩能力带",
      nameEn: "Pastel Performance Suite",
      selector: "<section>",
      bbox: "1440 × 840px (y: 722px)",
      img: "/catalog/lattice/sections/02-section.webp",
      noteZh: "采用柔和天蓝与薄荷绿浅底分区，层次分明地呈现绩效评估与目标追踪。",
      noteEn: "Color-coded sky and mint blocks organizing goals, reviews, and manager dashboards."
    },
    {
      id: "lattice-sec-03",
      index: "03",
      nameZh: "个人 AI 智能体互动展板",
      nameEn: "Personal AI Agent Stage",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1857px)",
      img: "/catalog/lattice/sections/03-section.webp",
      noteZh: "纯白大留白背景托举轻量渐变边框 AI 对话界面，清晰呈现分析与建议卡。",
      noteEn: "Generous white space framing the AI agent workspace and structured insight cards."
    },
    {
      id: "lattice-sec-04",
      index: "04",
      nameZh: "日常习惯与反馈循环带",
      nameEn: "Everyday Habits Band",
      selector: "<section>",
      bbox: "1440 × 694px (y: 3027px)",
      img: "/catalog/lattice/sections/04-section.webp",
      noteZh: "暖灰白（#FAF8F8）柔底结合糖果色标签区分 1:1 会议、表扬与即时反馈。",
      noteEn: "Warm off-white (#FAF8F8) stage highlighting 1:1s, praise, and continuous feedback."
    },
    {
      id: "lattice-sec-05",
      index: "05",
      nameZh: "标杆企业客户实名证言",
      nameEn: "Top Performers Reviews",
      selector: "<section>",
      bbox: "1440 × 780px (y: 3721px)",
      img: "/catalog/lattice/sections/05-section.webp",
      noteZh: "三列真人头像证言卡片配合品牌标志与量化成效指标，结构克制可读。",
      noteEn: "Three-column executive quotes with portrait thumbnails and measurable HR outcomes."
    },
    {
      id: "lattice-sec-06",
      index: "06",
      nameZh: "靛紫全幅生态集成横带",
      nameEn: "Indigo Integration Strip",
      selector: "<section>",
      bbox: "1440 × 548px (y: 4501px)",
      img: "/catalog/lattice/sections/06-section.webp",
      noteZh: "全站唯一高饱和靛紫渐变横幅集中陈列常用办公集成图标，制造强烈节奏锚点。",
      noteEn: "Signature saturated indigo band clustering ecosystem icons as a bold visual anchor."
    }
  ],
  measuredColors: [
    { roleZh: "纯净白主画布", roleEn: "Pure White Canvas", cssVar: "--brand-canvas", hex: "#FFFFFF", share: "82.0%" },
    { roleZh: "柔雾冰蓝模块底", roleEn: "Soft Ice-Blue Tile", cssVar: "--brand-ice", hex: "#E2F5FE", share: "4.5%" },
    { roleZh: "暖米白次级背景", roleEn: "Warm Off-White Surface", cssVar: "--brand-surface", hex: "#FAF8F8", share: "3.9%" },
    { roleZh: "薄荷青模块浅底", roleEn: "Mint Wash Tile", cssVar: "--brand-mint", hex: "#E4FDE7", share: "2.5%" },
    { roleZh: "蜜桃粉模块浅底", roleEn: "Blush Peach Tile", cssVar: "--brand-peach", hex: "#FEEDED", share: "2.2%" },
    { roleZh: "樱花粉模块浅底", roleEn: "Rose Pink Tile", cssVar: "--brand-rose", hex: "#FEECF6", share: "2.2%" },
    { roleZh: "柠檬草模块浅底", roleEn: "Soft Lime Tile", cssVar: "--brand-lime", hex: "#F3FAD5", share: "2.2%" },
    { roleZh: "森林绿品牌主强调", roleEn: "Forest Emerald Accent", cssVar: "--brand-accent", hex: "#027653", share: "0.5%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Matter",
      freeAlternative: "Plus Jakarta Sans",
      size: "72px",
      weight: "500",
      lineHeight: "65px (0.90)",
      tracking: "-1.73px (-0.024em)",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 72px; font-weight: 500; line-height: 0.9; letter-spacing: -0.024em; color: #1A1F2E;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Matter",
      freeAlternative: "Plus Jakarta Sans",
      size: "47px",
      weight: "500",
      lineHeight: "42px (0.90)",
      tracking: "-1.13px (-0.024em)",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 47px; font-weight: 500; line-height: 0.9; letter-spacing: -0.024em; color: #1A1F2E;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Matter",
      freeAlternative: "Plus Jakarta Sans",
      size: "22px",
      weight: "500",
      lineHeight: "24px (1.10)",
      tracking: "-0.52px (-0.024em)",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 22px; font-weight: 500; line-height: 1.1; letter-spacing: -0.024em; color: #0160C1;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Matter",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "-0.01em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #50565D;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "森林绿圆角主按钮",
      targetEn: "Emerald Primary Button",
      radius: "13px",
      border: "none",
      shadow: "none",
      extra: "height: 45px · bg: #027653 · color: #C4F7CA",
      cssSnippet: "height: 45px; padding: 0 26px; border-radius: 13px; background: #027653; color: #C4F7CA; font-size: 15px; font-weight: 500;"
    },
    {
      targetZh: "粉彩分色模块容器",
      targetEn: "Pastel Suite Tile",
      radius: "16px",
      border: "1px solid rgba(26, 26, 51, 0.08)",
      shadow: "none",
      extra: "bg: #E2F5FE / #E4FDE7 / #FEEDED / #FEECF6",
      cssSnippet: "border-radius: 16px; border: 1px solid rgba(26, 26, 51, 0.08); background: #E2F5FE;"
    },
    {
      targetZh: "纯净白悬浮导航条",
      targetEn: "Clean Flat Header",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 72px · bg: #FFFFFF",
      cssSnippet: "height: 72px; background: #FFFFFF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "森林绿演示主按钮",
      targetEn: "Emerald Demo CTA",
      restBg: "#027653",
      restBorder: "#027653",
      restColor: "#C4F7CA",
      hoverBg: "#015D41",
      hoverBorder: "#015D41",
      hoverColor: "#FFFFFF",
      transition: "240ms cubic-bezier(0.22, 0.61, 0.36, 1)",
      cssSnippet: ".lt-btn { background: #027653; color: #C4F7CA; border-radius: 13px; transition: all 240ms cubic-bezier(0.22, 0.61, 0.36, 1); }\n.lt-btn:hover { background: #015D41; color: #FFFFFF; }"
    },
    {
      targetZh: "粉彩 HR 模块卡片",
      targetEn: "Pastel Module Card",
      restBg: "#E2F5FE",
      restBorder: "rgba(26, 26, 51, 0.08)",
      restColor: "#1A1F2E",
      hoverBg: "#D2EEFD",
      hoverBorder: "#0160C1",
      hoverColor: "#1A1F2E",
      transition: "220ms ease",
      cssSnippet: ".lt-card { background: #E2F5FE; border: 1px solid rgba(26, 26, 51, 0.08); border-radius: 16px; transition: all 220ms ease; }\n.lt-card:hover { background: #D2EEFD; border-color: #0160C1; }"
    }
  ]
};
