import type { CatalogScrapedData } from "@/core/design-md";

export const gongScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.gong.io/",
      desktopImg: "/catalog/gong/pages/home-desktop.webp",
      mobileImg: "/catalog/gong/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "紫白渐变三段式顶栏",
          nameEn: "Plum-Light Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "约 76px 单行导航栏置于极浅紫雾通告条之下，左侧 Gong 标志，右侧洋红胶囊演示按钮。",
          noteEn: "76px navbar sitting below a thin announcement strip, pairing the Gong mark left and magenta Book a demo pill right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.93 },
            mobile: { topPct: 0, heightPct: 0.58 }
          }
        },
        {
          index: "02",
          nameZh: "大字营收首屏与客户墙",
          nameEn: "Revenue AI Hero & Logos",
          layoutZh: "左右分栏图",
          layoutEn: "Hero + Logos",
          noteZh: "84px 深梅紫粗体标题（MORE WINS, LESS WORK）搭配柔和薰衣草光晕卡片与 5000+ 团队标志墙。",
          noteEn: "84px deep-plum display type beside a glowing lavender AI stage and monochrome enterprise logo bar.",
          bounds: {
            desktop: { topPct: 0.93, heightPct: 19.07 },
            mobile: { topPct: 0.58, heightPct: 19.42 }
          }
        },
        {
          index: "03",
          nameZh: "AI 营收引擎功能矩阵",
          nameEn: "Revenue Engine Capabilities",
          layoutZh: "卡片网格墙",
          layoutEn: "Feature Grid",
          noteZh: "白底搭配紫细边框（#8237E1）与高饱和深紫横带，清晰拆解预测、教练与自动跟进。",
          noteEn: "White canvas alternating with purple-outlined modules and deep-violet capability bands across the funnel.",
          bounds: {
            desktop: { topPct: 20.0, heightPct: 35.0 },
            mobile: { topPct: 20.0, heightPct: 36.0 }
          }
        },
        {
          index: "04",
          nameZh: "客户证言、洋红转化带",
          nameEn: "Reviews, CTA & Resources",
          layoutZh: "暗带加资源",
          layoutEn: "Proof + CTA",
          noteZh: "深梅紫（#1D0254）证言区与电紫 CTA 横带衔接三列精选资源卡片。",
          noteEn: "Deep plum (#1D0254) customer proof and high-contrast violet CTA strip above editorial resources.",
          bounds: {
            desktop: { topPct: 55.0, heightPct: 31.0 },
            mobile: { topPct: 56.0, heightPct: 29.0 }
          }
        },
        {
          index: "05",
          nameZh: "深梅紫五列站点地图",
          nameEn: "Deep Plum 5-Col Footer",
          layoutZh: "暗底五列格",
          layoutEn: "5-Col Dark Foot",
          noteZh: "全幅深梅紫底板整齐陈列五列目录链接、法律声明与声波品牌标识。",
          noteEn: "Full-bleed #1D0254 footer organizing 5 sitemap columns, regional toggles, and the Gong crest.",
          bounds: {
            desktop: { topPct: 86.0, heightPct: 14.0 },
            mobile: { topPct: 85.0, heightPct: 15.0 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.gong.io/pricing",
      desktopImg: "/catalog/gong/pages/pricing-desktop.webp",
      mobileImg: "/catalog/gong/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "深梅紫极简导航顶栏",
          nameEn: "Deep Plum Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "报价页切换至深紫头部栏，保持与首页一致的全局入口与洋红按钮。",
          noteEn: "Compact dark-plum header aligning global links and magenta action pill across routes.",
          bounds: {
            desktop: { topPct: 0, heightPct: 6.12 },
            mobile: { topPct: 0, heightPct: 3.03 }
          }
        },
        {
          index: "02",
          nameZh: "双栏定制报价与徽章墙",
          nameEn: "Quote Form & Award Badges",
          layoutZh: "左说明右表",
          layoutEn: "Split Quote Form",
          noteZh: "左侧阐述席位与模块计费机制，右侧嵌套白底团队规模选择表单与权威评分徽章。",
          noteEn: "Clear licensing bullets beside an interactive team-size quote selector and verified G2/Gartner badges.",
          bounds: {
            desktop: { topPct: 6.12, heightPct: 58.88 },
            mobile: { topPct: 3.03, heightPct: 68.97 }
          }
        },
        {
          index: "03",
          nameZh: "深梅紫紧凑品牌页脚",
          nameEn: "Deep Plum Compact Footer",
          layoutZh: "暗底单层脚",
          layoutEn: "Compact Footer",
          noteZh: "收束于标志性 Gong 星芒字标、语言切换与合规隐私条。",
          noteEn: "Minimal #1D0254 closing footer displaying the Gong wordmark, locale switcher, and legal links.",
          bounds: {
            desktop: { topPct: 65.0, heightPct: 35.0 },
            mobile: { topPct: 72.0, heightPct: 28.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "gong-sec-01",
      index: "01",
      nameZh: "薰衣草首屏与洋红主按钮",
      nameEn: "Lavender Hero & Magenta CTA",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/gong/sections/01-header.webp",
      noteZh: "84px 深梅紫大字配浅薰衣草科技光晕画面，电洋红胶囊按钮成为全场视觉焦点。",
      noteEn: "84px plum headline balanced by glowing lavender visuals and the signature #FD63FE pill."
    },
    {
      id: "gong-sec-02",
      index: "02",
      nameZh: "五千团队客户标识横条",
      nameEn: "5,000+ Revenue Teams Logos",
      selector: "<section>",
      bbox: "1440 × 164px (y: 848px)",
      img: "/catalog/gong/sections/02-section.webp",
      noteZh: "纯白底面等距陈列 Shopify、LinkedIn 等企业标志，节奏紧凑克制。",
      noteEn: "Tidy monochrome customer strip validating enterprise scale across revenue teams."
    },
    {
      id: "gong-sec-03",
      index: "03",
      nameZh: "深梅紫标语过渡横带",
      nameEn: "GTM Teams Statement Band",
      selector: "<section>",
      bbox: "1440 × 149px (y: 1012px)",
      img: "/catalog/gong/sections/03-section.webp",
      noteZh: "高对比深梅紫横条引出下方量化成效卡片与人物视频。",
      noteEn: "Crisp dark-plum title strip introducing customer ROI cards and video stories."
    },
    {
      id: "gong-sec-04",
      index: "04",
      nameZh: "成效数据与高管视频双栏",
      nameEn: "KPI Cards & Video Split",
      selector: "<section>",
      bbox: "1440 × 706px (y: 1161px)",
      img: "/catalog/gong/sections/04-section.webp",
      noteZh: "大号紫色百分比数字搭配实拍高管访谈封面，强化真实业务回报感知。",
      noteEn: "Bold percentage metrics paired with executive video thumbnails for high trust."
    },
    {
      id: "gong-sec-05",
      index: "05",
      nameZh: "AI 营收引擎标题区块",
      nameEn: "Revenue Engine Heading",
      selector: "<section>",
      bbox: "1440 × 369px (y: 1867px)",
      img: "/catalog/gong/sections/05-section.webp",
      noteZh: "居中大字标题配合充沛紫雾呼吸感，流畅衔接到多列产品矩阵。",
      noteEn: "Centered plum display statement framing the multi-column AI platform grid."
    },
    {
      id: "gong-sec-06",
      index: "06",
      nameZh: "端到端智能模块卡片墙",
      nameEn: "AI Workflow Module Cards",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2236px)",
      img: "/catalog/gong/sections/06-section.webp",
      noteZh: "规整圆角紫框卡片分别呈现线索挖掘、对话洞察与交易预测界面预览。",
      noteEn: "Structured cards combining crisp #8237E1 outlines with workflow previews."
    }
  ],
  measuredColors: [
    { roleZh: "纯净白主画布", roleEn: "Pure White Canvas", cssVar: "--brand-canvas", hex: "#FFFFFF", share: "69.3%" },
    { roleZh: "极浅薰衣紫底面", roleEn: "Soft Lilac-White Wash", cssVar: "--brand-surface", hex: "#FCFBFD", share: "22.5%" },
    { roleZh: "深梅紫暗段与页脚", roleEn: "Deep Plum Dark Canvas", cssVar: "--brand-dark", hex: "#1D0254", share: "5.2%" },
    { roleZh: "暗紫罗兰次级容器", roleEn: "Midnight Violet Surface", cssVar: "--brand-violet", hex: "#2E0165", share: "1.3%" },
    { roleZh: "皇室紫功能强调色", roleEn: "Royal Purple Accent", cssVar: "--brand-accent", hex: "#5F1DAA", share: "1.0%" },
    { roleZh: "淡雾紫微卡片底色", roleEn: "Mist Lavender Card", cssVar: "--brand-mist", hex: "#F6F5F8", share: "0.7%" },
    { roleZh: "电洋红胶囊按钮色", roleEn: "Electric Magenta CTA", cssVar: "--brand-magenta", hex: "#FD63FE", share: "0.5%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Grotesk",
      freeAlternative: "Plus Jakarta Sans",
      size: "84px",
      weight: "700",
      lineHeight: "84px (1.00)",
      tracking: "0.84px (+0.01em)",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 84px; font-weight: 700; line-height: 1; letter-spacing: 0.01em; color: #1D0254;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter Tight",
      freeAlternative: "DM Sans",
      size: "36px",
      weight: "700",
      lineHeight: "40px (1.11)",
      tracking: "-0.72px (-0.02em)",
      cssSnippet: "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 36px; font-weight: 700; line-height: 1.11; letter-spacing: -0.02em; color: #1D0254;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Inter Tight",
      freeAlternative: "DM Sans",
      size: "24px",
      weight: "700",
      lineHeight: "26.4px (1.10)",
      tracking: "-0.48px (-0.02em)",
      cssSnippet: "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 24px; font-weight: 700; line-height: 1.1; letter-spacing: -0.02em; color: #FFFFFF;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "14px",
      weight: "400",
      lineHeight: "20px (1.43)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 14px; font-weight: 400; line-height: 1.43; color: #6E6C78;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "电洋红全圆角主按钮",
      targetEn: "Magenta Primary Pill",
      radius: "9999px",
      border: "none",
      shadow: "none",
      extra: "height: 48px · bg: #FD63FE · color: #1D0254",
      cssSnippet: "height: 48px; padding: 0 20px; border-radius: 9999px; background: #FD63FE; color: #1D0254; font-size: 15px; font-weight: 600;"
    },
    {
      targetZh: "紫细边能力模块卡片",
      targetEn: "Violet Outline Card",
      radius: "16px",
      border: "1px solid rgba(130, 55, 225, 0.20)",
      shadow: "none",
      extra: "bg: #FFFFFF / #F6F5F8",
      cssSnippet: "background: #FFFFFF; border: 1px solid rgba(130, 55, 225, 0.2); border-radius: 16px;"
    },
    {
      targetZh: "深梅紫全幅对比带",
      targetEn: "Deep Plum Contrast Band",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "bg: #1D0254 · color: #FFFFFF",
      cssSnippet: "background: #1D0254; color: #FFFFFF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "电洋红胶囊行动按钮",
      targetEn: "Magenta Pill Action",
      restBg: "#FD63FE",
      restBorder: "#FD63FE",
      restColor: "#1D0254",
      hoverBg: "#E64CE7",
      hoverBorder: "#E64CE7",
      hoverColor: "#1D0254",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".gong-btn { background: #FD63FE; color: #1D0254; border-radius: 9999px; transition: background-color 150ms ease; }\n.gong-btn:hover { background: #E64CE7; }"
    },
    {
      targetZh: "浅紫描边特性卡片",
      targetEn: "Lavender Border Card",
      restBg: "#FFFFFF",
      restBorder: "rgba(130, 55, 225, 0.20)",
      restColor: "#1D0254",
      hoverBg: "#F6F5F8",
      hoverBorder: "#8039DF",
      hoverColor: "#1D0254",
      transition: "180ms ease",
      cssSnippet: ".gong-card { background: #FFFFFF; border: 1px solid rgba(130, 55, 225, 0.2); border-radius: 16px; transition: all 180ms ease; }\n.gong-card:hover { background: #F6F5F8; border-color: #8039DF; }"
    }
  ]
};
