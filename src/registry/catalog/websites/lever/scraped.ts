import type { CatalogScrapedData } from "@/core/design-md";

export const leverScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.lever.co/",
      desktopImg: "/catalog/lever/pages/home-desktop.jpg",
      mobileImg: "/catalog/lever/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "极简纯净白单行顶栏",
          nameEn: "Crisp White Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "64px 通透单行导航栏，左侧 Lever 字标，居中产品下拉菜单，右侧登录与湖绿圆角演示按钮。",
          noteEn: "64px transparent-to-white header with Lever logo left, concise menus center, and teal pill CTA right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.71 },
            mobile: { topPct: 0, heightPct: 0.58 }
          }
        },
        {
          index: "02",
          nameZh: "居中大字首屏与关键指标",
          nameEn: "Centered Hero & Metrics",
          layoutZh: "大字加数据",
          layoutEn: "Hero + KPIs",
          noteZh: "72px 深墨绿粗体标题搭配 50% / 75% / 4x 招聘效能指标与全幅品牌影片封面。",
          noteEn: "Bold 72px deep-teal display headline over 50%/75%/4x hiring metrics and an editorial video poster.",
          bounds: {
            desktop: { topPct: 0.71, heightPct: 19.79 },
            mobile: { topPct: 0.58, heightPct: 13.42 }
          }
        },
        {
          index: "03",
          nameZh: "深墨绿智能招聘套件",
          nameEn: "Deep Teal Recruiting Suite",
          layoutZh: "暗绿交替卡",
          layoutEn: "Teal Feature Deck",
          noteZh: "整幅切入标志性深墨绿（#134E4A）底面，白字配薄荷细框展示招聘漏斗、防欺诈与分析能力。",
          noteEn: "Full-bleed deep teal (#134E4A) bands pairing crisp white copy with live ATS workflows and anti-fraud cards.",
          bounds: {
            desktop: { topPct: 20.5, heightPct: 26.8 },
            mobile: { topPct: 14.0, heightPct: 26.0 }
          }
        },
        {
          index: "04",
          nameZh: "奖项徽章、证言与精选",
          nameEn: "Awards, Proof & Editorial",
          layoutZh: "三列卡片墙",
          layoutEn: "Proof + Blog Grid",
          noteZh: "回归纯白画布排布 20+ 行业标志、G2 权威徽章、星级客户评价与招聘研究文章卡。",
          noteEn: "Bright white bands featuring industry trust strips, G2 awards, customer quotes, and editorial articles.",
          bounds: {
            desktop: { topPct: 47.3, heightPct: 29.7 },
            mobile: { topPct: 40.0, heightPct: 33.0 }
          }
        },
        {
          index: "05",
          nameZh: "FAQ 问答与深绿页脚",
          nameEn: "FAQs & Deep Teal Footer",
          layoutZh: "问答加目录",
          layoutEn: "FAQs + Footer",
          noteZh: "手风琴常见问题衔接深墨绿行动号召卡与清爽多列白色页脚目录。",
          noteEn: "Expandable ATS FAQs leading into a bold teal CTA banner and tidy white multi-column footer.",
          bounds: {
            desktop: { topPct: 77.0, heightPct: 23.0 },
            mobile: { topPct: 73.0, heightPct: 27.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "lever-sec-01",
      index: "01",
      nameZh: "64px 通透单行导航栏",
      nameEn: "64px Clean White Navbar",
      selector: "<header>",
      bbox: "1440 × 64px (y: 0px)",
      img: "/catalog/lever/sections/01-header.webp",
      noteZh: "精简 64px 高度突出左侧字标与右侧湖绿胶囊按钮（#2A7A72）。",
      noteEn: "Compact 64px header anchored by the Lever wordmark and teal pill Request Demo CTA."
    },
    {
      id: "lever-sec-02",
      index: "02",
      nameZh: "大字招聘首屏与效能数字",
      nameEn: "Hiring Hero & KPI Strip",
      selector: "<section>",
      bbox: "1440 × 840px (y: 64px)",
      img: "/catalog/lever/sections/02-section.webp",
      noteZh: "72px 紧凑深墨绿粗体标题搭配白底高对比双按钮与三大量化成果指标。",
      noteEn: "72px deep-teal display headline paired with crisp dual CTAs and scannable KPI stats."
    },
    {
      id: "lever-sec-03",
      index: "03",
      nameZh: "跨行业客户规模声明条",
      nameEn: "Industry Scale Logo Strip",
      selector: "<section>",
      bbox: "1440 × 485px (y: 4273px)",
      img: "/catalog/lever/sections/03-section.webp",
      noteZh: "浅灰白底面清晰展现 20+ 行业客户横标，连接深绿主带与评价区。",
      noteEn: "Airy white strip highlighting 20+ industry customers between teal suites and awards."
    },
    {
      id: "lever-sec-04",
      index: "04",
      nameZh: "G2 行业权威奖项徽章墙",
      nameEn: "G2 Leader Awards Row",
      selector: "<section>",
      bbox: "1440 × 397px (y: 4758px)",
      img: "/catalog/lever/sections/04-section.webp",
      noteZh: "横向等距排布 G2 年度徽章，保持清晰低噪点企业级视觉秩序。",
      noteEn: "Balanced row of verified G2 Leader badges conveying calm enterprise authority."
    },
    {
      id: "lever-sec-05",
      index: "05",
      nameZh: "客户星级评价轮播卡片",
      nameEn: "Customer Quote Showcase",
      selector: "<section>",
      bbox: "1440 × 815px (y: 5155px)",
      img: "/catalog/lever/sections/05-section.webp",
      noteZh: "大留白居中引用卡片配淡薄荷细边框（#CCFBF1）突出真实 HR 主管证言。",
      noteEn: "Centered editorial testimonial framed by crisp #CCFBF1 borders and clear hierarchy."
    },
    {
      id: "lever-sec-06",
      index: "06",
      nameZh: "精选行业研究三列图文",
      nameEn: "Trending Reads Card Grid",
      selector: "<section>",
      bbox: "1440 × 765px (y: 5970px)",
      img: "/catalog/lever/sections/06-section.webp",
      noteZh: "三等列摄影封面卡片结合简洁摘要标签，保持明朗阅读节奏。",
      noteEn: "Three-column editorial resource cards uniting photography and concise summaries."
    }
  ],
  measuredColors: [
    { roleZh: "纯净白主画布", roleEn: "Pure White Canvas", cssVar: "--brand-canvas", hex: "#FFFFFF", share: "54.6%" },
    { roleZh: "深墨森林绿暗带", roleEn: "Deep Forest Teal Canvas", cssVar: "--brand-dark", hex: "#134E4A", share: "29.3%" },
    { roleZh: "极浅冷灰辅助底", roleEn: "Light Neutral Wash", cssVar: "--brand-surface", hex: "#F9FAFB", share: "9.9%" },
    { roleZh: "纯黑视频衬底色", roleEn: "Deep Void Contrast", cssVar: "--brand-void", hex: "#000000", share: "5.6%" },
    { roleZh: "湖绿主按钮强调", roleEn: "Teal Primary Accent", cssVar: "--brand-accent", hex: "#2A7A72", share: "0.3%" },
    { roleZh: "冰薄荷极浅提示", roleEn: "Soft Mint Tint", cssVar: "--brand-mint", hex: "#F0FDFA", share: "0.3%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Onest",
      freeAlternative: "Plus Jakarta Sans",
      size: "72px",
      weight: "700",
      lineHeight: "79.2px (1.10)",
      tracking: "-1.8px (-0.025em)",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 72px; font-weight: 700; line-height: 1.1; letter-spacing: -0.025em; color: #134E4A;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Onest",
      freeAlternative: "Plus Jakarta Sans",
      size: "36px",
      weight: "700",
      lineHeight: "40px (1.11)",
      tracking: "normal",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 36px; font-weight: 700; line-height: 1.11; color: #FFFFFF;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Onest",
      freeAlternative: "Plus Jakarta Sans",
      size: "30px",
      weight: "700",
      lineHeight: "36px (1.20)",
      tracking: "normal",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 30px; font-weight: 700; line-height: 1.2; color: #134E4A;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Onest",
      freeAlternative: "Inter",
      size: "17px",
      weight: "400",
      lineHeight: "24px (1.41)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 17px; font-weight: 400; line-height: 1.41; color: #3B5B56;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "湖绿全圆角演示按钮",
      targetEn: "Teal Pill Demo CTA",
      radius: "9999px",
      border: "none",
      shadow: "0 10px 15px -3px rgba(42, 122, 114, 0.25)",
      extra: "height: 40px · padding: 0 20px · bg: #2A7A72",
      cssSnippet: "height: 40px; padding: 0 20px; border-radius: 9999px; background: #2A7A72; color: #FFFFFF; box-shadow: 0 10px 15px -3px rgba(42, 122, 114, 0.25);"
    },
    {
      targetZh: "冰薄荷细框评价卡片",
      targetEn: "Mint Border Card",
      radius: "16px",
      border: "1px solid #CCFBF1",
      shadow: "none",
      extra: "bg: #FFFFFF / #F0FDFA",
      cssSnippet: "background: #FFFFFF; border: 1px solid #CCFBF1; border-radius: 16px;"
    },
    {
      targetZh: "64px 通透单行顶栏",
      targetEn: "Clean 64px Header",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 64px · bg: #FFFFFF",
      cssSnippet: "height: 64px; background: #FFFFFF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "湖绿胶囊主按钮",
      targetEn: "Teal Primary Pill",
      restBg: "#2A7A72",
      restBorder: "#2A7A72",
      restColor: "#FFFFFF",
      hoverBg: "#134E4A",
      hoverBorder: "#134E4A",
      hoverColor: "#FFFFFF",
      transition: "200ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".lv-btn { background: #2A7A72; color: #FFFFFF; border-radius: 9999px; transition: background-color 200ms ease; }\n.lv-btn:hover { background: #134E4A; }"
    },
    {
      targetZh: "冰薄荷描边功能卡",
      targetEn: "Mint Outline Feature",
      restBg: "#FFFFFF",
      restBorder: "#CCFBF1",
      restColor: "#134E4A",
      hoverBg: "#F0FDFA",
      hoverBorder: "#2A7A72",
      hoverColor: "#134E4A",
      transition: "200ms ease",
      cssSnippet: ".lv-card { background: #FFFFFF; border: 1px solid #CCFBF1; border-radius: 16px; transition: all 200ms ease; }\n.lv-card:hover { background: #F0FDFA; border-color: #2A7A72; }"
    }
  ]
};
