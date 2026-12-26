import type { CatalogScrapedData } from "@/core/design-md";

export const doverScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.dover.com/",
      desktopImg: "/catalog/dover/pages/home-desktop.webp",
      mobileImg: "/catalog/dover/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "深林绿单行三段顶栏",
          nameEn: "Deep Forest Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "72px 深林绿（#022319）导航栏，左侧 Dover 薄荷绿标，右侧海藻绿胶囊注册按钮。",
          noteEn: "72px deep-forest (#022319) navbar pairing the mint Dover logo left and sea-teal pill CTA right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.93 },
            mobile: { topPct: 0, heightPct: 0.54 }
          }
        },
        {
          index: "02",
          nameZh: "深林绿首屏与透明费用带",
          nameEn: "Forest Hero & Cost Table",
          layoutZh: "左文右界面",
          layoutEn: "Hero + App Mock",
          noteZh: "深林绿背景衬托紧凑白字标题与产品看板，紧接白底公开透明招聘定价横幅。",
          noteEn: "Rich #022319 hero with -0.04em headline and recruiting preview opening onto transparent fee tiers.",
          bounds: {
            desktop: { topPct: 0.93, heightPct: 21.07 },
            mobile: { topPct: 0.54, heightPct: 21.46 }
          }
        },
        {
          index: "03",
          nameZh: "顾问市集与免费 ATS 带",
          nameEn: "Recruiter Market & ATS",
          layoutZh: "卡片网格墙",
          layoutEn: "Card Grid + UI",
          noteZh: "三列真人顾问名片卡片矩阵衔接免费 ATS 工作流演示与初创企业证言。",
          noteEn: "3-column fractional recruiter directory flowing into clean ATS workflow previews and startup logos.",
          bounds: {
            desktop: { topPct: 22.0, heightPct: 45.0 },
            mobile: { topPct: 22.0, heightPct: 41.5 }
          }
        },
        {
          index: "04",
          nameZh: "工具对比、问答与页脚",
          nameEn: "Tools, FAQs & Footer",
          layoutZh: "问答加目录",
          layoutEn: "FAQs + Footer",
          noteZh: "初创招聘工具集、创始人证言与 FAQ 列表最终收束至极简白底多列页脚。",
          noteEn: "Startup hiring toolkit, founder quotes, crisp FAQs, and airy white sitemap footer.",
          bounds: {
            desktop: { topPct: 67.0, heightPct: 33.0 },
            mobile: { topPct: 63.5, heightPct: 36.5 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.dover.com/pricing",
      desktopImg: "/catalog/dover/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/dover/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "深林绿单行三段顶栏",
          nameEn: "Deep Forest Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "延续 72px 深林绿导航栏，确保注册主按钮与跨页路径清晰连贯。",
          noteEn: "Consistent 72px #022319 header aligning top links and signup pill.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.62 },
            mobile: { topPct: 0, heightPct: 0.48 }
          }
        },
        {
          index: "02",
          nameZh: "透明定价首屏与方案卡",
          nameEn: "Pricing Hero & Plan Cards",
          layoutZh: "三列方案卡",
          layoutEn: "Hero + 3 Tiers",
          noteZh: "直白呈现 Free、Growth 与 Custom 三档透明定价卡片与核心权益摘要。",
          noteEn: "Straightforward Free, Growth, and Custom pricing cards backed by crisp #E8E8E8 borders.",
          bounds: {
            desktop: { topPct: 0.62, heightPct: 14.38 },
            mobile: { topPct: 0.48, heightPct: 15.52 }
          }
        },
        {
          index: "03",
          nameZh: "全量 ATS 功能对账表",
          nameEn: "Complete Feature Matrix",
          layoutZh: "四列对账表",
          layoutEn: "Feature Matrix",
          noteZh: "详尽细线表格横跨职位发布、候选人管理、自动化及集成等全部细项。",
          noteEn: "Extensive hairline-ruled comparison table detailing sourcing, pipelines, automation, and integrations.",
          bounds: {
            desktop: { topPct: 15.0, heightPct: 75.0 },
            mobile: { topPct: 16.0, heightPct: 72.0 }
          }
        },
        {
          index: "04",
          nameZh: "行动横幅与极简页脚",
          nameEn: "Closing CTA & Footer",
          layoutZh: "横幅加目录",
          layoutEn: "CTA + Footer",
          noteZh: "极简薄荷绿点缀行动引导衔接规整多列白底站点地图页脚。",
          noteEn: "Subtle teal closing banner anchored by a clean multi-column directory footer.",
          bounds: {
            desktop: { topPct: 90.0, heightPct: 10.0 },
            mobile: { topPct: 88.0, heightPct: 12.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "dover-sec-01",
      index: "01",
      nameZh: "72px 深林绿导航顶栏",
      nameEn: "72px Forest Green Navbar",
      selector: "<header>",
      bbox: "1440 × 72px (y: 0px)",
      img: "/catalog/dover/sections/01-header.webp",
      noteZh: "深林绿（#022319）顶栏配薄荷绿字标与全圆角海藻绿按钮，克制高级。",
      noteEn: "Deep #022319 bar framing the mint Dover mark and glowing sea-teal signup pill."
    },
    {
      id: "dover-sec-02",
      index: "02",
      nameZh: "双栏招募首屏与看板",
      nameEn: "Recruiting Hero & Board",
      selector: "<section>",
      bbox: "1440 × 840px (y: 72px)",
      img: "/catalog/dover/sections/02-section.webp",
      noteZh: "52px -0.04em 紧凑标题搭配高对比招聘协作面板与透明费用摘要。",
      noteEn: "Tight 52px Host Grotesk headline opposite live recruiting workflows and clear fees."
    },
    {
      id: "dover-sec-03",
      index: "03",
      nameZh: "初创招聘顾问引流横带",
      nameEn: "Startup Recruiters Banner",
      selector: "<article>",
      bbox: "1440 × 260px (y: 1810px)",
      img: "/catalog/dover/sections/03-article.webp",
      noteZh: "深林绿与冰薄荷双色横条无缝衔接透明费用与顾问市集。",
      noteEn: "Forest-and-mint divider banner bridging transparent costs and the talent marketplace."
    },
    {
      id: "dover-sec-04",
      index: "04",
      nameZh: "顾问市集名片卡片网格",
      nameEn: "Recruiter Directory Cards",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2070px)",
      img: "/catalog/dover/sections/04-section.webp",
      noteZh: "三列真人头像、领域标签与费率徽章整齐呈现可筛选的招聘专家名录。",
      noteEn: "Three-column expert directory pairing portraits, skill tags, and transparent rates."
    },
    {
      id: "dover-sec-05",
      index: "05",
      nameZh: "免费 ATS 章节醒目标题",
      nameEn: "Free ATS Section Title",
      selector: "<section>",
      bbox: "1440 × 181px (y: 2962px)",
      img: "/catalog/dover/sections/05-section.webp",
      noteZh: "居中简洁标题块自然引出下方产品界面功能分解。",
      noteEn: "Centered crisp title card introducing the startup ATS workflow gallery."
    }
  ],
  measuredColors: [
    { roleZh: "纯净白主画布", roleEn: "Pure White Canvas", cssVar: "--brand-canvas", hex: "#FFFFFF", share: "79.9%" },
    { roleZh: "微暖白辅助背景", roleEn: "Subtle Off-White Wash", cssVar: "--brand-surface", hex: "#FCFCFC", share: "9.7%" },
    { roleZh: "深林绿首屏暗底", roleEn: "Deep Forest Dark Base", cssVar: "--brand-dark", hex: "#022319", share: "6.4%" },
    { roleZh: "极浅灰蓝容器底", roleEn: "Cool Mist Surface", cssVar: "--brand-mist", hex: "#F6F8FA", share: "2.8%" },
    { roleZh: "松影绿次级暗底", roleEn: "Pine Shadow Surface", cssVar: "--brand-pine", hex: "#013727", share: "1.0%" },
    { roleZh: "海藻绿胶囊强调", roleEn: "Sea-Teal Accent", cssVar: "--brand-accent", hex: "#3BA384", share: "0.2%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Host Grotesk",
      freeAlternative: "Plus Jakarta Sans",
      size: "52px",
      weight: "600",
      lineHeight: "52px (1.00)",
      tracking: "-2.08px (-0.04em)",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 52px; font-weight: 600; line-height: 1; letter-spacing: -0.04em; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Host Grotesk",
      freeAlternative: "Plus Jakarta Sans",
      size: "26px",
      weight: "600",
      lineHeight: "28.6px (1.10)",
      tracking: "-0.52px (-0.02em)",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 26px; font-weight: 600; line-height: 1.1; letter-spacing: -0.02em; color: #022319;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Host Grotesk",
      freeAlternative: "DM Sans",
      size: "15px",
      weight: "500",
      lineHeight: "16.5px (1.10)",
      tracking: "-0.15px",
      cssSnippet: "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 15px; font-weight: 500; line-height: 1.1; letter-spacing: -0.01em; color: #022319;"
    },
    {
      level: "Body Copy",
      detectedFamily: "DM Sans",
      freeAlternative: "DM Sans",
      size: "13px",
      weight: "400",
      lineHeight: "19.5px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 13px; font-weight: 400; line-height: 1.5; color: #666666;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "海藻绿全圆角按钮",
      targetEn: "Sea-Teal Primary Pill",
      radius: "999px",
      border: "none",
      shadow: "0 8px 20px rgba(59, 163, 132, 0.28)",
      extra: "height: 40px · bg: #23604D · color: #FFFFFF",
      cssSnippet: "height: 40px; padding: 0 16px; border-radius: 999px; background: #3BA384; color: #FFFFFF; box-shadow: 0 8px 20px rgba(59, 163, 132, 0.28);"
    },
    {
      targetZh: "细灰框顾问名片卡",
      targetEn: "Hairline Recruiter Card",
      radius: "12px",
      border: "1px solid #E8E8E8",
      shadow: "none",
      extra: "bg: #FFFFFF / #FCFCFC",
      cssSnippet: "background: #FFFFFF; border: 1px solid #E8E8E8; border-radius: 12px;"
    },
    {
      targetZh: "72px 深林绿导航栏",
      targetEn: "Deep Forest 72px Header",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 72px · bg: #022319",
      cssSnippet: "height: 72px; background: #022319; color: #FFFFFF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "海藻绿注册胶囊按钮",
      targetEn: "Teal Signup Pill",
      restBg: "#23604D",
      restBorder: "#23604D",
      restColor: "#FFFFFF",
      hoverBg: "#022319",
      hoverBorder: "#022319",
      hoverColor: "#FFFFFF",
      transition: "160ms ease",
      cssSnippet: ".dv-btn { background: #23604D; color: #FFFFFF; border-radius: 999px; transition: background-color 160ms ease; }\n.dv-btn:hover { background: #022319; }"
    },
    {
      targetZh: "极简灰框专家名片",
      targetEn: "Outline Expert Card",
      restBg: "#FFFFFF",
      restBorder: "#E8E8E8",
      restColor: "#022319",
      hoverBg: "#F6F8FA",
      hoverBorder: "#3BA384",
      hoverColor: "#022319",
      transition: "160ms ease",
      cssSnippet: ".dv-card { background: #FFFFFF; border: 1px solid #E8E8E8; border-radius: 12px; transition: all 160ms ease; }\n.dv-card:hover { background: #F6F8FA; border-color: #3BA384; }"
    }
  ]
};
