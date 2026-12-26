import type { CatalogScrapedData } from "@/core/design-md";

export const tropicScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1380px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.tropicapp.io/",
      desktopImg: "/catalog/tropic/pages/home-desktop.jpg",
      mobileImg: "/catalog/tropic/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "深电紫极简三段顶栏",
          nameEn: "Deep Violet Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "约 76px 深电紫导航栏，左侧白色 Tropic 字标，居中产品入口，右侧酸柠黄胶囊主按钮。",
          noteEn: "76px violet top bar carrying the white Tropic wordmark left, clean links center, and acid-lime CTA right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.67 },
            mobile: { topPct: 0, heightPct: 0.41 }
          }
        },
        {
          index: "02",
          nameZh: "电紫首屏与酸柠胶囊",
          nameEn: "Violet Hero & Lime CTA",
          layoutZh: "居中加背书",
          layoutEn: "Hero + Logos",
          noteZh: "深电紫（#3E1D95）渐变画布衬托 56px 柔和人文衬线白标题、酸柠黄（#CEE12F）胶囊按钮及 Zapier 标志条。",
          noteEn: "Rich #3E1D95 violet stage framing 56px warm serif typography, #CEE12F lime pill CTA, and customer logos.",
          bounds: {
            desktop: { topPct: 0.67, heightPct: 16.33 },
            mobile: { topPct: 0.41, heightPct: 13.59 }
          }
        },
        {
          index: "03",
          nameZh: "对比卡片与百亿级指标",
          nameEn: "Value Props & Benchmarks",
          layoutZh: "四列指标墙",
          layoutEn: "KPI + Features",
          noteZh: "纯净白画布交替呈现痛点拆解、$1.5B / 31% 大字指标与采购基准报告预览。",
          noteEn: "Crisp white bands highlighting spend savings, $1.5B/31% scale KPIs, and interactive pricing benchmarks.",
          bounds: {
            desktop: { topPct: 17.0, heightPct: 35.0 },
            mobile: { topPct: 14.0, heightPct: 37.0 }
          }
        },
        {
          index: "04",
          nameZh: "生态集成、奖项与问答",
          nameEn: "Integrations, Proof & FAQs",
          layoutZh: "徽章加问答",
          layoutEn: "Proof + FAQs",
          noteZh: "网格化集成标志、权威评分徽章、精选博客资源与折叠问答行。",
          noteEn: "Structured integration icons, G2 rankings, editorial cards, and accordion FAQs on crisp #FAFAFA.",
          bounds: {
            desktop: { topPct: 52.0, heightPct: 37.0 },
            mobile: { topPct: 51.0, heightPct: 38.0 }
          }
        },
        {
          index: "05",
          nameZh: "深紫转化条与碳黑页脚",
          nameEn: "Violet Banner & Footer",
          layoutZh: "暗底五列格",
          layoutEn: "CTA + 5-Col Foot",
          noteZh: "底部以深电紫配酸柠黄按钮过渡至碳黑规整多列站点地图页脚。",
          noteEn: "Closing violet action bar leading into a crisp dark multi-column directory footer.",
          bounds: {
            desktop: { topPct: 89.0, heightPct: 11.0 },
            mobile: { topPct: 89.0, heightPct: 11.0 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.tropicapp.io/pricing",
      desktopImg: "/catalog/tropic/pages/pricing-desktop.webp",
      mobileImg: "/catalog/tropic/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "浅底清晰单行导航栏",
          nameEn: "Light Top Navigation Bar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "定价页保持 76px 导航结构，清晰指引方案对比与报价预约。",
          noteEn: "Clean 76px navbar keeping pricing comparison and demo links effortless.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.11 },
            mobile: { topPct: 0, heightPct: 0.66 }
          }
        },
        {
          index: "02",
          nameZh: "回报首屏与权威排名墙",
          nameEn: "ROI Hero & G2 Awards",
          layoutZh: "居中加徽章",
          layoutEn: "Hero + Awards",
          noteZh: "突出采购软件自付回报主张，下方排布多枚权威排名徽章与核心优势卡片。",
          noteEn: "Clear ROI-focused pricing hero above verified category leader badges and value pillars.",
          bounds: {
            desktop: { topPct: 1.11, heightPct: 33.89 },
            mobile: { topPct: 0.66, heightPct: 34.34 }
          }
        },
        {
          index: "03",
          nameZh: "证言、问答与定制报价",
          nameEn: "Quotes, FAQs & Quote Form",
          layoutZh: "问答加表单",
          layoutEn: "FAQs + Form",
          noteZh: "高管证言、常见问题手风琴衔接电紫背景定制报价表单与碳黑多列页脚。",
          noteEn: "Customer endorsements, pricing FAQs, bold violet custom-quote card, and dark footer.",
          bounds: {
            desktop: { topPct: 35.0, heightPct: 65.0 },
            mobile: { topPct: 35.0, heightPct: 65.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "tropic-sec-01",
      index: "01",
      nameZh: "深电紫衬线首屏与胶囊",
      nameEn: "Violet Serif Hero & Pill",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/tropic/sections/01-section.webp",
      noteZh: "高辨识度 #3E1D95 电紫渐变底配温暖衬线大字与酸柠黄（#CEE12F）胶囊主按钮。",
      noteEn: "Distinctive #3E1D95 violet hero pairing warm serif display type with an acid-lime #CEE12F pill."
    },
    {
      id: "tropic-sec-02",
      index: "02",
      nameZh: "标杆企业支出规模横条",
      nameEn: "Brand Trust & Logo Strip",
      selector: "<section>",
      bbox: "1440 × 434px (y: 840px)",
      img: "/catalog/tropic/sections/02-section.webp",
      noteZh: "纯净白底承接 Zapier 等标志性企业客户徽标与关键规模指标。",
      noteEn: "Bright white transition hosting Zapier and peer enterprise trust marks."
    },
    {
      id: "tropic-sec-03",
      index: "03",
      nameZh: "节支主张紫色醒目横幅",
      nameEn: "Savings Banner Highlight",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1274px)",
      img: "/catalog/tropic/sections/03-section.webp",
      noteZh: "以高饱和 #4A21B6 紫卡呈现立即开始省钱的引导画面与界面卡片。",
      noteEn: "Bold #4A21B6 violet callout card featuring clear product savings snapshots."
    },
    {
      id: "tropic-sec-04",
      index: "04",
      nameZh: "多色生态客户徽标横墙",
      nameEn: "Ecosystem Partner Strip",
      selector: "<section>",
      bbox: "1440 × 192px (y: 2114px)",
      img: "/catalog/tropic/sections/04-section.webp",
      noteZh: "极简浅灰底等距排布高频 SaaS 客户标志，节奏明朗利落。",
      noteEn: "Subtle #FAFAFA logo marquee reinforcing modern SaaS buyer adoption."
    },
    {
      id: "tropic-sec-05",
      index: "05",
      nameZh: "产品核心优势双栏区块",
      nameEn: "Why Tropic Split Section",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2306px)",
      img: "/catalog/tropic/sections/05-section.webp",
      noteZh: "左侧清晰条目阐述透明定价与谈判能力，右侧嵌入干净界面示意。",
      noteEn: "Two-column layout articulating spend intelligence beside crisp interface mocks."
    },
    {
      id: "tropic-sec-06",
      index: "06",
      nameZh: "四列关键节支数据看板",
      nameEn: "4-Column Savings Metrics",
      selector: "<section>",
      bbox: "1440 × 500px (y: 3146px)",
      img: "/catalog/tropic/sections/06-section.webp",
      noteZh: "等距四列大号蓝色/紫色数值直观呈现 $1.5B、31%、$235k+ 与 $26k+ 成效。",
      noteEn: "High-contrast 4-column KPI bar showcasing $1.5B, 31%, $235k+, and $26k+ results."
    }
  ],
  measuredColors: [
    { roleZh: "极浅灰白主底面", roleEn: "Crisp Off-White Canvas", cssVar: "--brand-surface", hex: "#FAFAFA", share: "38.4%" },
    { roleZh: "纯净白内容卡片", roleEn: "Pure White Card Fill", cssVar: "--brand-canvas", hex: "#FFFFFF", share: "30.9%" },
    { roleZh: "深电紫首屏主色", roleEn: "Deep Electric Violet", cssVar: "--brand-dark", hex: "#3E1D95", share: "11.5%" },
    { roleZh: "柔灰次级背景带", roleEn: "Subtle Neutral Wash", cssVar: "--brand-muted-bg", hex: "#F9F9F9", share: "9.8%" },
    { roleZh: "亮靛紫重点横幅", roleEn: "Royal Violet Accent", cssVar: "--brand-accent", hex: "#4A21B6", share: "9.1%" },
    { roleZh: "酸柠黄高亮胶囊", roleEn: "Acid Lime CTA Pill", cssVar: "--brand-lime", hex: "#CEE12F", share: "0.3%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Moranga",
      freeAlternative: "Fraunces",
      size: "56px",
      weight: "400",
      lineHeight: "67.2px (1.20)",
      tracking: "normal",
      cssSnippet: "font-family: \"Fraunces\", Georgia, serif; font-size: 56px; font-weight: 400; line-height: 1.2; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Intervariable",
      freeAlternative: "Inter",
      size: "36px",
      weight: "600",
      lineHeight: "43px (1.19)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 36px; font-weight: 600; line-height: 1.19; letter-spacing: -0.02em; color: #0C111D;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Intervariable",
      freeAlternative: "Inter",
      size: "24px",
      weight: "600",
      lineHeight: "33.6px (1.40)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 24px; font-weight: 600; line-height: 1.4; color: #0C111D;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Intervariable",
      freeAlternative: "Inter",
      size: "18px",
      weight: "400",
      lineHeight: "27px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 18px; font-weight: 400; line-height: 1.5; color: #292929;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "酸柠黄全圆角主按钮",
      targetEn: "Acid-Lime Primary Pill",
      radius: "9999px",
      border: "none",
      shadow: "none",
      extra: "height: 44px · bg: #CEE12F · color: #170D36",
      cssSnippet: "height: 44px; padding: 0 24px; border-radius: 9999px; background: #CEE12F; color: #170D36; font-size: 15px; font-weight: 600;"
    },
    {
      targetZh: "细边纯净白模块卡片",
      targetEn: "Hairline Light Card",
      radius: "12px",
      border: "1px solid #E1E1E4",
      shadow: "none",
      extra: "bg: #FFFFFF / #FAFAFA",
      cssSnippet: "background: #FFFFFF; border: 1px solid #E1E1E4; border-radius: 12px;"
    },
    {
      targetZh: "深电紫重点转化容器",
      targetEn: "Royal Violet CTA Block",
      radius: "16px",
      border: "none",
      shadow: "none",
      extra: "bg: #4A21B6 · color: #FFFFFF",
      cssSnippet: "background: #4A21B6; border-radius: 16px; color: #FFFFFF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "酸柠黄胶囊主按钮",
      targetEn: "Acid-Lime Pill CTA",
      restBg: "#CEE12F",
      restBorder: "#CEE12F",
      restColor: "#170D36",
      hoverBg: "#BFD220",
      hoverBorder: "#BFD220",
      hoverColor: "#170D36",
      transition: "180ms ease",
      cssSnippet: ".tr-btn { background: #CEE12F; color: #170D36; border-radius: 9999px; transition: background-color 180ms ease; }\n.tr-btn:hover { background: #BFD220; }"
    },
    {
      targetZh: "白底细框数据卡片",
      targetEn: "Clean Data Card",
      restBg: "#FFFFFF",
      restBorder: "#E1E1E4",
      restColor: "#0C111D",
      hoverBg: "#F9F9F9",
      hoverBorder: "#4A21B6",
      hoverColor: "#0C111D",
      transition: "180ms ease",
      cssSnippet: ".tr-card { background: #FFFFFF; border: 1px solid #E1E1E4; border-radius: 12px; transition: all 180ms ease; }\n.tr-card:hover { background: #F9F9F9; border-color: #4A21B6; }"
    }
  ]
};
