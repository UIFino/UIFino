import type { CatalogScrapedData } from "@/core/design-md";

export const yotpoScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1300px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.yotpo.com/",
      desktopImg: "/catalog/yotpo/pages/home-desktop.jpg",
      mobileImg: "/catalog/yotpo/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "水泥灰极简导航顶栏",
          nameEn: "Concrete Gray Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "76px 通透导航栏，左侧 Yotpo 黑色字标，居中产品入口，右侧全圆角白底与黑底双按钮。",
          noteEn: "76px minimal navbar framing the Yotpo mark left, clean links center, and pill CTAs right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.67 },
            mobile: { topPct: 0, heightPct: 0.48 }
          }
        },
        {
          index: "02",
          nameZh: "新瑞士大字首屏与视窗",
          nameEn: "Swiss Grotesk Hero Stage",
          layoutZh: "居中叠层图",
          layoutEn: "Hero + Score UI",
          noteZh: "72px 紧凑负字距黑色标题置于 #E9E9E9 水泥灰画布，下方展开电商摄影与 AI 可见度评分卡。",
          noteEn: "72px tight-tracked display type on #E9E9E9 concrete gray over retail photography and AI scorecards.",
          bounds: {
            desktop: { topPct: 0.67, heightPct: 16.33 },
            mobile: { topPct: 0.48, heightPct: 15.52 }
          }
        },
        {
          index: "03",
          nameZh: "评价、忠诚度与 AI 板块",
          nameEn: "Reviews, Loyalty & AI",
          layoutZh: "黑白交替带",
          layoutEn: "Editorial Stack",
          noteZh: "纯黑与浅水泥灰交替拆解评论沉淀、会员复购、搜索可见度与代理商生态矩阵。",
          noteEn: "High-contrast alternating monochrome bands unpacking reviews, loyalty retention, and AI discovery.",
          bounds: {
            desktop: { topPct: 17.0, heightPct: 58.0 },
            mobile: { topPct: 16.0, heightPct: 59.0 }
          }
        },
        {
          index: "04",
          nameZh: "FAQ 与巨幅字标页脚",
          nameEn: "FAQs & Giant Brand Footer",
          layoutZh: "暗底五列格",
          layoutEn: "FAQs + Dark Foot",
          noteZh: "手风琴常见问题收束于纯黑底板、五列清晰索引与满宽白色 yotpo 巨幅水印。",
          noteEn: "Hairline FAQ list leading into a pitch-black 5-column directory and oversized yotpo wordmark.",
          bounds: {
            desktop: { topPct: 75.0, heightPct: 25.0 },
            mobile: { topPct: 75.0, heightPct: 25.0 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing/",
      url: "https://www.yotpo.com/pricing/",
      desktopImg: "/catalog/yotpo/pages/pricing-desktop.webp",
      mobileImg: "/catalog/yotpo/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "水泥灰极简导航顶栏",
          nameEn: "Concrete Gray Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "维持 76px 统一顶栏结构，便捷切换各模块报价与演示。",
          noteEn: "Consistent 76px header keeping plan toggles and demo CTAs immediately accessible.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.35 },
            mobile: { topPct: 0, heightPct: 0.88 }
          }
        },
        {
          index: "02",
          nameZh: "四档位弹性套餐卡片",
          nameEn: "4-Tier Flexible Plan Grid",
          layoutZh: "四等列卡片",
          layoutEn: "4-Col Tier Grid",
          noteZh: "简洁细灰框排布 Free、Starter、Pro 与 Premium 档位，辅以单色品牌客户背书。",
          noteEn: "Crisp hairline-ruled pricing cards detailing Free through Premium alongside monochrome trust logos.",
          bounds: {
            desktop: { topPct: 1.35, heightPct: 50.65 },
            mobile: { topPct: 0.88, heightPct: 56.12 }
          }
        },
        {
          index: "03",
          nameZh: "纯黑问答与巨幅字标",
          nameEn: "Dark FAQs & Giant Footer",
          layoutZh: "暗底五列格",
          layoutEn: "FAQs + Dark Foot",
          noteZh: "整幅切换纯黑背景展开常见问题手风琴与满宽巨幅 yotpo 品牌底栏。",
          noteEn: "Dramatic black FAQ stage flowing straight into the oversized yotpo wordmark footer.",
          bounds: {
            desktop: { topPct: 52.0, heightPct: 48.0 },
            mobile: { topPct: 57.0, heightPct: 43.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "yotpo-sec-01",
      index: "01",
      nameZh: "76px 极简黑白导航栏",
      nameEn: "76px Minimal Top Navbar",
      selector: "<header>",
      bbox: "1440 × 76px (y: 0px)",
      img: "/catalog/yotpo/sections/01-header.webp",
      noteZh: "无框通透顶栏配全圆角黑白胶囊按钮，延续克制瑞士设计秩序。",
      noteEn: "Borderless 76px bar anchored by stark black-and-white pill buttons."
    },
    {
      id: "yotpo-sec-02",
      index: "02",
      nameZh: "新瑞士风大字主首屏",
      nameEn: "Swiss Display Hero Title",
      selector: "<div>",
      bbox: "1440 × 528px (y: 76px)",
      img: "/catalog/yotpo/sections/02-div.webp",
      noteZh: "72px -0.03em 负字距居中黑字配浅灰画布（#E9E9E9），干脆利落。",
      noteEn: "72px tight-tracked grotesque headline centered over #E9E9E9 concrete gray."
    },
    {
      id: "yotpo-sec-03",
      index: "03",
      nameZh: "单色电商客户标志横条",
      nameEn: "Monochrome Brand Strip",
      selector: "<div>",
      bbox: "1440 × 81px (y: 604px)",
      img: "/catalog/yotpo/sections/03-div.webp",
      noteZh: "紧凑单行等距陈列消费品牌徽标，零多余色块干扰。",
      noteEn: "Compact single-row logo bar showcasing leading retail adopters."
    },
    {
      id: "yotpo-sec-04",
      index: "04",
      nameZh: "AI 可见度评分展示卡",
      nameEn: "AI Visibility Scorecard",
      selector: "<div>",
      bbox: "1440 × 513px (y: 685px)",
      img: "/catalog/yotpo/sections/04-div.webp",
      noteZh: "电商产品实拍叠加极简圆环评分仪表，视觉冲击直接明快。",
      noteEn: "Editorial product photography layered with crisp visibility gauge UI."
    },
    {
      id: "yotpo-sec-05",
      index: "05",
      nameZh: "高质感产品影像横幅",
      nameEn: "Product Campaign Showcase",
      selector: "<div>",
      bbox: "1440 × 523px (y: 1198px)",
      img: "/catalog/yotpo/sections/05-div.webp",
      noteZh: "大幅温暖质感产品视觉打破冷灰单调，注入鲜活零售品牌生命力。",
      noteEn: "Full-width tactile product imagery contrasting against architectural gray chrome."
    },
    {
      id: "yotpo-sec-06",
      index: "06",
      nameZh: "合作品牌滚动展示区块",
      nameEn: "Growing Brands Showcase",
      selector: "<div>",
      bbox: "1440 × 840px (y: 1721px)",
      img: "/catalog/yotpo/sections/06-div.webp",
      noteZh: "以清晰大标题与杂志感摄影卡片呈现头部 DTC 消费品牌实证。",
      noteEn: "Editorial proof showcase highlighting fast-growing commerce brands."
    }
  ],
  measuredColors: [
    { roleZh: "水泥灰主画布底", roleEn: "Concrete Gray Canvas", cssVar: "--brand-canvas", hex: "#E9E9E9", share: "53.3%" },
    { roleZh: "纯黑强对比章节", roleEn: "Pitch Black Contrast", cssVar: "--brand-dark", hex: "#000000", share: "32.7%" },
    { roleZh: "极浅灰悬浮卡片", roleEn: "Soft Mist Card Fill", cssVar: "--brand-surface", hex: "#F0F0F0", share: "5.8%" },
    { roleZh: "纯净白胶囊与底", roleEn: "Pure White Elevated", cssVar: "--brand-elevated", hex: "#FFFFFF", share: "2.8%" },
    { roleZh: "深炭灰次级暗底", roleEn: "Charcoal Panel Base", cssVar: "--brand-charcoal", hex: "#383838", share: "2.7%" },
    { roleZh: "中灰辅助分割底", roleEn: "Neutral Silver Tint", cssVar: "--brand-silver", hex: "#B3B3B3", share: "1.7%" },
    { roleZh: "深石板正文墨色", roleEn: "Slate Charcoal Ink", cssVar: "--brand-ink", hex: "#313438", share: "1.0%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "neue-haas-grotesk-text",
      freeAlternative: "Inter",
      size: "72px",
      weight: "500",
      lineHeight: "72px (1.00)",
      tracking: "-2.16px (-0.03em)",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 72px; font-weight: 500; line-height: 1; letter-spacing: -0.03em; color: #000000;"
    },
    {
      level: "H2 Section",
      detectedFamily: "neue-haas-grotesk-display",
      freeAlternative: "Plus Jakarta Sans",
      size: "45px",
      weight: "500",
      lineHeight: "48px (1.07)",
      tracking: "-0.9px (-0.02em)",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 45px; font-weight: 500; line-height: 1.07; letter-spacing: -0.02em; color: #FFFFFF;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "neue-haas-grotesk-display",
      freeAlternative: "Plus Jakarta Sans",
      size: "27px",
      weight: "500",
      lineHeight: "31px (1.15)",
      tracking: "normal",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 27px; font-weight: 500; line-height: 1.15; color: #000000;"
    },
    {
      level: "Body Copy",
      detectedFamily: "neue-haas-grotesk-text",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "21.33px (1.33)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.33; color: #000000;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "极简黑白胶囊按钮",
      targetEn: "Monochrome Pill CTA",
      radius: "100px",
      border: "1px solid #000000",
      shadow: "none",
      extra: "height: 40px · padding: 0 26px",
      cssSnippet: "height: 40px; padding: 0 26px; border-radius: 100px; background: #000000; color: #FFFFFF; border: 1px solid #000000;"
    },
    {
      targetZh: "水泥灰细线卡片",
      targetEn: "Concrete Hairline Card",
      radius: "12px",
      border: "1px solid rgba(174, 174, 174, 0.60)",
      shadow: "none",
      extra: "bg: #FFFFFF / #F0F0F0",
      cssSnippet: "background: #F0F0F0; border: 1px solid rgba(174, 174, 174, 0.6); border-radius: 12px;"
    },
    {
      targetZh: "纯黑全幅对比区块",
      targetEn: "Pitch-Black Story Band",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "bg: #000000 · color: #FFFFFF",
      cssSnippet: "background: #000000; color: #FFFFFF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯黑实心胶囊按钮",
      targetEn: "Black Solid Pill CTA",
      restBg: "#000000",
      restBorder: "#000000",
      restColor: "#FFFFFF",
      hoverBg: "#313438",
      hoverBorder: "#313438",
      hoverColor: "#FFFFFF",
      transition: "300ms ease",
      cssSnippet: ".yp-btn { background: #000000; color: #FFFFFF; border-radius: 100px; transition: background-color 300ms ease; }\n.yp-btn:hover { background: #313438; }"
    },
    {
      targetZh: "纯白反差幽灵按钮",
      targetEn: "White Contrast Pill",
      restBg: "#FFFFFF",
      restBorder: "#FFFFFF",
      restColor: "#000000",
      hoverBg: "#E9E9E9",
      hoverBorder: "#E9E9E9",
      hoverColor: "#000000",
      transition: "300ms ease",
      cssSnippet: ".yp-white { background: #FFFFFF; color: #000000; border-radius: 100px; transition: background-color 300ms ease; }\n.yp-white:hover { background: #E9E9E9; }"
    }
  ]
};
