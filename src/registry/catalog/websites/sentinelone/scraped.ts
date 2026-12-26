import type { CatalogScrapedData } from "@/core/design-md";

export const sentineloneScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1377px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.sentinelone.com/",
      desktopImg: "/catalog/sentinelone/pages/home-desktop.jpg",
      mobileImg: "/catalog/sentinelone/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "顶部公告条与品牌导航栏",
          nameEn: "Announcement Strip & Navbar",
          layoutZh: "双层紫黑顶栏",
          layoutEn: "Strip + Navbar",
          noteZh: "122px 双层结构包含顶部白底公告条与极简品牌导航栏，右置 #6100FF 鲜紫体验钮。",
          noteEn: "122px two-tier bar combining a crisp promo strip with minimal navigation and violet CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.0 },
            mobile: { topPct: 0, heightPct: 0.77 }
          }
        },
        {
          index: "02",
          nameZh: "深紫黑主视觉与平台总览",
          nameEn: "Violet-Black AI Hero",
          layoutZh: "暗紫居中主屏",
          layoutEn: "Violet Hero Band",
          noteZh: "深邃 #0B0C1B 夜空幕布配电光紫光带与 58px 居中白字标题，下方承接客户徽标带。",
          noteEn: "Deep #0B0C1B night canvas energized by violet beams and a crisp 58px centered headline.",
          bounds: {
            desktop: { topPct: 1.0, heightPct: 8.14 },
            mobile: { topPct: 0.77, heightPct: 5.1 }
          }
        },
        {
          index: "03",
          nameZh: "AI 安全威胁演进深色专题",
          nameEn: "Threat Landscape Story",
          layoutZh: "暗紫双段叙事",
          layoutEn: "Dark Story Band",
          noteZh: "连续暗调视效渲染球体光晕与 AI 驱动防御叙事，自然过渡至浅色产品区。",
          noteEn: "Atmospheric #140D33 story band highlighting AI-driven defense before shifting to white.",
          bounds: {
            desktop: { topPct: 9.14, heightPct: 14.72 },
            mobile: { topPct: 5.87, heightPct: 11.34 }
          }
        },
        {
          index: "04",
          nameZh: "白底核心能力与评测背书",
          nameEn: "Capabilities & Proof Wall",
          layoutZh: "分栏图文加标",
          layoutEn: "Split + Proof",
          noteZh: "纯净白底展示终端与身份防护交互演示图，下接 Gartner / IDC 紫白背书卡片。",
          noteEn: "Bright white showcase pairing product UI screens with Gartner and IDC proof tiles.",
          bounds: {
            desktop: { topPct: 23.86, heightPct: 10.95 },
            mobile: { topPct: 17.21, heightPct: 9.96 }
          }
        },
        {
          index: "05",
          nameZh: "行业领导力与交互演示带",
          nameEn: "Leader Stats & Demo Strip",
          layoutZh: "交替黑白板块",
          layoutEn: "Proof + Demo CTA",
          noteZh: "串联六连冠评测数据与鲜亮电光紫演示行动带，维持长页强烈视觉节奏。",
          noteEn: "Pairs multi-year analyst accolades with a vibrant violet interactive demo banner.",
          bounds: {
            desktop: { topPct: 34.81, heightPct: 24.19 },
            mobile: { topPct: 27.17, heightPct: 22.83 }
          }
        },
        {
          index: "06",
          nameZh: "全球案例与客户证言矩阵",
          nameEn: "Customer Case Cards",
          layoutZh: "浅底卡片网格",
          layoutEn: "Light Card Grid",
          noteZh: "整洁排布客户证言、最新动态与多行业安全报告卡，保持一致细框留白。",
          noteEn: "Disciplined card grids unifying testimonials, product updates, and industry reports.",
          bounds: {
            desktop: { topPct: 59.0, heightPct: 21.0 },
            mobile: { topPct: 50.0, heightPct: 26.0 }
          }
        },
        {
          index: "07",
          nameZh: "末屏紫黑号召与多列页脚",
          nameEn: "Closing CTA & Mega Footer",
          layoutZh: "紫黑多列页脚",
          layoutEn: "Dark Footer",
          noteZh: "深紫黑末屏收束安全优势主张，底层完整展开产品、资源、支持与合规导航列。",
          noteEn: "Rich violet-black CTA banner concluding into a comprehensive enterprise sitemap footer.",
          bounds: {
            desktop: { topPct: 80.0, heightPct: 20.0 },
            mobile: { topPct: 76.0, heightPct: 24.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "sentinelone-sec-01",
      index: "01",
      nameZh: "顶部公告条与品牌导航",
      nameEn: "Promo Strip & Navbar",
      selector: "<header>",
      bbox: "1440 × 122px (y: 0px)",
      img: "/catalog/sentinelone/sections/01-header.webp",
      noteZh: "双层 122px 顶栏清楚承载活动公告条与极简产品导航。",
      noteEn: "Crisp 122px double-deck header separating announcement strip from core navigation."
    },
    {
      id: "sentinelone-sec-02",
      index: "02",
      nameZh: "暗紫主视觉与操作界面",
      nameEn: "Violet-Black AI Hero",
      selector: "<article>",
      bbox: "1440 × 840px (y: 122px)",
      img: "/catalog/sentinelone/sections/02-article.webp",
      noteZh: "#0B0C1B 夜空幕布借鲜紫光束烘托未来感 AI 安全控制台预览。",
      noteEn: "Deep #0B0C1B backdrop illuminated by sharp violet beams around the console preview."
    },
    {
      id: "sentinelone-sec-03",
      index: "03",
      nameZh: "全球品牌客户徽标横带",
      nameEn: "Enterprise Trust Bar",
      selector: "<section>",
      bbox: "1440 × 136px (y: 982px)",
      img: "/catalog/sentinelone/sections/03-section.webp",
      noteZh: "深底单色排列顶级客户徽标，稳固企业级可信第一印象。",
      noteEn: "Restrained monochrome customer row reinforcing enterprise authority over dark ground."
    },
    {
      id: "sentinelone-sec-04",
      index: "04",
      nameZh: "AI 安全威胁演进视觉区",
      nameEn: "Threat Landscape Visual",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1118px)",
      img: "/catalog/sentinelone/sections/04-div.webp",
      noteZh: "大幅紫色几何光影构建沉浸式威胁形势转场篇章。",
      noteEn: "Sculptural violet-lit sphere creating dramatic narrative tension mid-scroll."
    },
    {
      id: "sentinelone-sec-05",
      index: "05",
      nameZh: "核心价值白底过渡标题",
      nameEn: "White Section Transition",
      selector: "<section>",
      bbox: "1440 × 394px (y: 2918px)",
      img: "/catalog/sentinelone/sections/05-section.webp",
      noteZh: "由暗紫骤切至纯净白底大标题区，清晰重启产品能力板块。",
      noteEn: "Decisive contrast pivot back to stark white introducing core defensive capabilities."
    },
    {
      id: "sentinelone-sec-06",
      index: "06",
      nameZh: "终端与身份防护展示区",
      nameEn: "Endpoint UI Showcase",
      selector: "<section>",
      bbox: "1440 × 711px (y: 3312px)",
      img: "/catalog/sentinelone/sections/06-div.webp",
      noteZh: "锐利直角控制台截图与清晰左文右图说明组成核心卖点模块。",
      noteEn: "Clean split layout pairing dark console dashboards with disciplined white-ground copy."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白核心画布底色",
      roleEn: "Pure White Canvas",
      cssVar: "--s1-canvas",
      hex: "#FFFFFF",
      share: "39.8%"
    },
    {
      roleZh: "深紫黑主视觉幕布色",
      roleEn: "Deep Midnight Navy",
      cssVar: "--s1-midnight",
      hex: "#0B0C1B",
      share: "27.3%"
    },
    {
      roleZh: "暗紫过渡专题底色",
      roleEn: "Deep Indigo Surface",
      cssVar: "--s1-indigo",
      hex: "#140D33",
      share: "16.4%"
    },
    {
      roleZh: "纯墨黑对比与页脚色",
      roleEn: "Pure Black Base",
      cssVar: "--s1-black",
      hex: "#000000",
      share: "8.2%"
    },
    {
      roleZh: "浅灰卡片底色",
      roleEn: "Neutral Light Surface",
      cssVar: "--s1-surface",
      hex: "#F8F8F8",
      share: "7.8%"
    },
    {
      roleZh: "招牌电光紫强调色",
      roleEn: "Electric Violet Accent",
      cssVar: "--s1-violet",
      hex: "#6100FF",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "sentinelSans",
      freeAlternative: "Plus Jakarta Sans",
      size: "58px",
      weight: "500",
      lineHeight: "63.8px (1.10)",
      tracking: "0px",
      cssSnippet:
        'font-family: "Plus Jakarta Sans", sans-serif; font-size: 58px; font-weight: 500; line-height: 1.1; color: #FFFFFF;'
    },
    {
      level: "H2 Section",
      detectedFamily: "sentinelSans",
      freeAlternative: "Plus Jakarta Sans",
      size: "50px",
      weight: "400",
      lineHeight: "55px (1.10)",
      tracking: "0px",
      cssSnippet:
        'font-family: "Plus Jakarta Sans", sans-serif; font-size: 50px; font-weight: 400; line-height: 1.1; color: #FFFFFF;'
    },
    {
      level: "H3 Card Title",
      detectedFamily: "sentinelSans",
      freeAlternative: "Plus Jakarta Sans",
      size: "36px",
      weight: "400",
      lineHeight: "39.6px (1.10)",
      tracking: "0px",
      cssSnippet:
        'font-family: "Plus Jakarta Sans", sans-serif; font-size: 36px; font-weight: 400; line-height: 1.1; color: #080808;'
    },
    {
      level: "Body Copy",
      detectedFamily: "sentinelSans",
      freeAlternative: "Inter",
      size: "14px",
      weight: "400",
      lineHeight: "21px (1.50)",
      tracking: "0.08em",
      cssSnippet:
        'font-family: "Inter", sans-serif; font-size: 14px; font-weight: 400; line-height: 1.5; color: #5A5C76;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "锐利直角紫底主按钮",
      targetEn: "Sharp Violet Primary CTA",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 44px · #6100FF fill",
      cssSnippet:
        "height: 44px; padding: 0 22px; border-radius: 0px; background: #6100FF; color: #FFFFFF; font-weight: 500;"
    },
    {
      targetZh: "极细暗灰描边选项卡",
      targetEn: "Bordered Light Feature Tab",
      radius: "0px",
      border: "1px solid #E6E6EA",
      shadow: "none",
      extra: "background: #F8F8F8",
      cssSnippet:
        "padding: 16px; border-radius: 0px; background: #F8F8F8; border: 1px solid #E6E6EA; color: #6100FF;"
    },
    {
      targetZh: "白底权威报告数据卡",
      targetEn: "Analyst Proof Tile",
      radius: "0px",
      border: "1px solid #E6E6EA",
      shadow: "none",
      extra: "clean flat elevation",
      cssSnippet:
        "padding: 24px; border-radius: 0px; background: #FFFFFF; border: 1px solid #E6E6EA; box-shadow: none;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "电光紫直角主按钮",
      targetEn: "Primary Violet CTA",
      restBg: "#6100FF",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#4B00C7",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "background-color 180ms ease",
      cssSnippet:
        ".s1-btn { background: #6100FF; color: #FFFFFF; border-radius: 0px; transition: background-color 180ms ease; }\n.s1-btn:hover { background: #4B00C7; }"
    },
    {
      targetZh: "浅灰直角功能切换标签",
      targetEn: "Light Feature Tab",
      restBg: "#F8F8F8",
      restBorder: "#E6E6EA",
      restColor: "#080808",
      hoverBg: "#FFFFFF",
      hoverBorder: "#6100FF",
      hoverColor: "#6100FF",
      transition: "border-color 180ms ease, color 180ms ease",
      cssSnippet:
        ".s1-tab { background: #F8F8F8; border: 1px solid #E6E6EA; }\n.s1-tab:hover { background: #FFFFFF; border-color: #6100FF; color: #6100FF; }"
    }
  ]
};
