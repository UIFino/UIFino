import type { CatalogScrapedData } from "@/core/design-md";

export const lightdashScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1216px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.lightdash.com/",
      desktopImg: "/catalog/lightdash/pages/home-desktop.jpg",
      mobileImg: "/catalog/lightdash/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纯黑细线顶部导航栏",
          nameEn: "Dark Hairline Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 80px 的 #080808 深黑顶栏配 1px 底线，左置闪电字标，右置双行动按钮。",
          noteEn: "80px #080808 top bar with 1px dark divider, lightning wordmark, and dual action buttons.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.88 },
            mobile: { topPct: 0, heightPct: 0.55 }
          }
        },
        {
          index: "02",
          nameZh: "智能体分析暗黑首屏",
          nameEn: "Agentic Analytics Hero",
          layoutZh: "左文大标题",
          layoutEn: "Left-Aligned Hero",
          noteZh: "72px 400 细重 Inter 标题聚焦面向 Claude/Cursor 的治理语义层，配双按钮与灰阶客户条。",
          noteEn: "72px weight-400 Inter headline positioning Lightdash as the governed data layer for AI agents.",
          bounds: {
            desktop: { topPct: 0.88, heightPct: 8.52 },
            mobile: { topPct: 0.55, heightPct: 9.28 }
          }
        },
        {
          index: "03",
          nameZh: "连接数据与语义层区",
          nameEn: "Connect Data to Agents",
          layoutZh: "多卡暗底流",
          layoutEn: "Dark Module Flow",
          noteZh: "以 #0D0D12 深邃暗底承托连接拓扑图、YAML 语义定义与高管问答演示。",
          noteEn: "Deep #0D0D12 flow illustrating data warehouse wiring, YAML metrics, and executive agent Q&A.",
          bounds: {
            desktop: { topPct: 9.4, heightPct: 30.15 },
            mobile: { topPct: 9.83, heightPct: 19.75 }
          }
        },
        {
          index: "04",
          nameZh: "自学习治理与证言带",
          nameEn: "Self-Learning & Customer Proof",
          layoutZh: "暗转白反差",
          layoutEn: "Dark-Light Flip",
          noteZh: "由暗色特性列表丝滑切入高反差纯白客户证言卡片，凸显团队迁移信任。",
          noteEn: "Transitions from dark governance cards into a crisp white testimonial showcase.",
          bounds: {
            desktop: { topPct: 39.55, heightPct: 15.5 },
            mobile: { topPct: 29.58, heightPct: 17.54 }
          }
        },
        {
          index: "05",
          nameZh: "一键迁移旧BI总标题",
          nameEn: "Legacy BI Migration Intro",
          layoutZh: "纯白标题带",
          layoutEn: "Light Intro Band",
          noteZh: "白底高亮靛紫色短语引出 Looker、Power BI 与 Tableau 迁移方案。",
          noteEn: "White canvas opener with violet highlight introducing Looker, Power BI, and Tableau migrations.",
          bounds: {
            desktop: { topPct: 55.05, heightPct: 1.81 },
            mobile: { topPct: 47.12, heightPct: 2.3 }
          }
        },
        {
          index: "06",
          nameZh: "Looker与BI迁移卡组",
          nameEn: "Looker & BI Migration Cards",
          layoutZh: "双列线框卡",
          layoutEn: "Migration Cards",
          noteZh: "细灰边框白底卡并列展示已迁移客户方标与紫/白双按钮组合。",
          noteEn: "Hairline-bordered white cards featuring migrated customer badges and violet/neutral CTA pairs.",
          bounds: {
            desktop: { topPct: 56.86, heightPct: 11.11 },
            mobile: { topPct: 49.42, heightPct: 15.0 }
          }
        },
        {
          index: "07",
          nameZh: "合规徽章问答与页脚",
          nameEn: "Security, FAQ & Dark Footer",
          layoutZh: "合规加页脚",
          layoutEn: "Trust + Footer",
          noteZh: "包含 SOC 2/GDPR/HIPAA 圆章、双列白底 FAQ、像素风试用横幅与四列暗色页脚。",
          noteEn: "SOC 2/GDPR/HIPAA seals, two-column white FAQ, pixel-block CTA banner, and four-column dark footer.",
          bounds: {
            desktop: { topPct: 67.97, heightPct: 32.03 },
            mobile: { topPct: 64.42, heightPct: 35.58 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.lightdash.com/pricing",
      desktopImg: "/catalog/lightdash/pages/pricing-desktop.webp",
      mobileImg: "/catalog/lightdash/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纯黑细线顶部导航栏",
          nameEn: "Dark Hairline Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "沿用全站统一的 80px #080808 顶栏导航。",
          noteEn: "Consistent 80px #080808 top bar carrying across the pricing route.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.44 },
            mobile: { topPct: 0, heightPct: 0.64 }
          }
        },
        {
          index: "02",
          nameZh: "不限席位计费主标题",
          nameEn: "Seatless Pricing Headline",
          layoutZh: "左对齐导语",
          layoutEn: "Left Intro Block",
          noteZh: "鲜明提出告别按人头付费理念，奠定差异化定价心智。",
          noteEn: "Sharp headline challenging legacy per-seat BI licensing models.",
          bounds: {
            desktop: { topPct: 1.44, heightPct: 3.39 },
            mobile: { topPct: 0.64, heightPct: 3.24 }
          }
        },
        {
          index: "03",
          nameZh: "三档方案与对比矩阵",
          nameEn: "Tier Cards & Feature Matrix",
          layoutZh: "三列对照表",
          layoutEn: "Pricing Matrix",
          noteZh: "并列自托管、云端标准档与企业定制，下方衔接全量权限对比与 FAQ。",
          noteEn: "Compares self-hosted, cloud, and enterprise plans above a hairline-divided feature matrix and FAQ.",
          bounds: {
            desktop: { topPct: 4.83, heightPct: 79.27 },
            mobile: { topPct: 3.88, heightPct: 78.08 }
          }
        },
        {
          index: "04",
          nameZh: "试用引导与像素装饰",
          nameEn: "Try On Your Data CTA",
          layoutZh: "双按钮横幅",
          layoutEn: "CTA Banner",
          noteZh: "右侧以紫白像素阶梯图形呼应品牌数据网格语言。",
          noteEn: "Dark conversion banner accented with stepped violet pixel blocks.",
          bounds: {
            desktop: { topPct: 84.1, heightPct: 6.86 },
            mobile: { topPct: 81.96, heightPct: 5.67 }
          }
        },
        {
          index: "05",
          nameZh: "四列暗色合规与页脚",
          nameEn: "G2 Badges & 4-Col Footer",
          layoutZh: "四列暗底栏",
          layoutEn: "4-Col Footer",
          noteZh: "左侧集中展示 G2 荣誉徽章阵列，右侧提供邮件订阅与目录导航。",
          noteEn: "Four-column dark footer pairing G2 compliance badges with newsletter signup and sitemap links.",
          bounds: {
            desktop: { topPct: 90.96, heightPct: 9.04 },
            mobile: { topPct: 87.63, heightPct: 12.37 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "lightdash-sec-01",
      index: "01",
      nameZh: "纯黑细线顶部导航栏",
      nameEn: "Dark Hairline Top Navbar",
      selector: "<header>",
      bbox: "1440 × 80px (y: 0px)",
      img: "/catalog/lightdash/sections/01-header.webp",
      noteZh: "80px #080808 顶栏配 1px 底线，左侧白色闪电标，右侧紫白双按钮。",
      noteEn: "80px #080808 navbar with 1px divider, white lightning logo, and paired indigo/light CTAs."
    },
    {
      id: "lightdash-sec-02",
      index: "02",
      nameZh: "智能体分析暗黑首屏",
      nameEn: "Agentic Analytics Hero",
      selector: "<div>",
      bbox: "1440 × 770px (y: 80px)",
      img: "/catalog/lightdash/sections/02-div.webp",
      noteZh: "72px 400 细重 Inter 大标题搭配多款 AI 客户端标识与灰阶企业徽标条。",
      noteEn: "72px weight-400 Inter headline paired with AI client badges and monochrome customer strip."
    },
    {
      id: "lightdash-sec-03",
      index: "03",
      nameZh: "语义层数据连接图示",
      nameEn: "Data Connection Topology",
      selector: "<div>",
      bbox: "1440 × 840px (y: 850px)",
      img: "/catalog/lightdash/sections/03-div.webp",
      noteZh: "在 #0D0D12 暗底上以微光连线呈现数据仓库与智能体之间的治理层。",
      noteEn: "Low-glare node diagram mapping data warehouses through the governed semantic layer."
    },
    {
      id: "lightdash-sec-04",
      index: "04",
      nameZh: "自学习能力与白底证言",
      nameEn: "Self-Learning & Testimonial",
      selector: "<article>",
      bbox: "1440 × 840px (y: 3577px)",
      img: "/catalog/lightdash/sections/04-article.webp",
      noteZh: "暗底特性块向下衔接高反差纯白客户证言卡片，节奏利落。",
      noteEn: "Dark capability block leading cleanly into a crisp white enterprise testimonial card."
    },
    {
      id: "lightdash-sec-05",
      index: "05",
      nameZh: "一键迁移旧BI章节导语",
      nameEn: "Legacy BI Migration Intro",
      selector: "<section> header",
      bbox: "1440 × 164px (y: 4979px)",
      img: "/catalog/lightdash/sections/05-header.webp",
      noteZh: "纯白底色配靛紫色重点文字，快速聚焦旧 BI 迁移价值。",
      noteEn: "Crisp white intro highlighting violet-accented migration copy."
    },
    {
      id: "lightdash-sec-06",
      index: "06",
      nameZh: "Looker迁移对照卡",
      nameEn: "Looker Migration Card",
      selector: "<article>",
      bbox: "1440 × 680px (y: 5143px)",
      img: "/catalog/lightdash/sections/06-article.webp",
      noteZh: "1px 细边白卡罗列迁移客户方标、语义层说明与紫白行动按钮。",
      noteEn: "Hairline-bordered white card listing migrated logos and dual conversion actions."
    }
  ],
  measuredColors: [
    {
      roleZh: "曜石黑主体画布底",
      roleEn: "Obsidian Main Canvas",
      cssVar: "--brand-canvas",
      hex: "#0D0D12",
      share: "52.9%"
    },
    {
      roleZh: "柔白迁移与FAQ底",
      roleEn: "Soft White Contrast Band",
      cssVar: "--brand-light-band",
      hex: "#F8FAFB",
      share: "19.7%"
    },
    {
      roleZh: "纯净白证言卡片底",
      roleEn: "Pure White Card Surface",
      cssVar: "--brand-white",
      hex: "#FFFFFF",
      share: "18.0%"
    },
    {
      roleZh: "暗蓝灰描边与分割",
      roleEn: "Dark Slate Border Line",
      cssVar: "--brand-border",
      hex: "#36394A",
      share: "4.4%"
    },
    {
      roleZh: "浅灰表格分割细线",
      roleEn: "Light Divider Line",
      cssVar: "--brand-light-border",
      hex: "#DFE1E7",
      share: "3.0%"
    },
    {
      roleZh: "柔和薰衣草强调色",
      roleEn: "Soft Lavender Accent",
      cssVar: "--brand-accent",
      hex: "#D1CCFF",
      share: "0.8%"
    },
    {
      roleZh: "深墨黑顶部导航栏",
      roleEn: "Deep Black Header Fill",
      cssVar: "--brand-header",
      hex: "#080808",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "72px",
      weight: "400",
      lineHeight: "68.4px (0.95)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 72px; font-weight: 400; line-height: 0.95; letter-spacing: -0.02em; color: #F8FAFB;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "48px",
      weight: "400",
      lineHeight: "48px (1.00)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 48px; font-weight: 400; line-height: 1; letter-spacing: -0.02em; color: #F8FAFB;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "24px",
      weight: "400",
      lineHeight: "28.8px (1.20)",
      tracking: "-0.015em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 24px; font-weight: 400; line-height: 1.2; color: #F8FAFB;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "30px (1.88)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; line-height: 1.88; letter-spacing: -0.02em; color: #C1C7D0;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "Inter",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "400",
      lineHeight: "16px (1.33)",
      tracking: "0em",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 12px; line-height: 1.33; color: #DFE1E7;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "柔白圆角主行动按钮",
      targetEn: "Off-White Primary Button",
      radius: "6px",
      border: "none",
      shadow: "none",
      extra: "height: 42px · padding: 0 20px",
      cssSnippet: "height: 42px; padding: 0 20px; border-radius: 6px; background: #F8FAFB; color: #272835; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "极黑单线顶部导航栏",
      targetEn: "Hairline Black Top Bar",
      radius: "0px",
      border: "0 0 1px 0 solid #1E1E1E",
      shadow: "none",
      extra: "height: 80px · background: #080808",
      cssSnippet: "height: 80px; background: #080808; border-bottom: 1px solid #1E1E1E;"
    },
    {
      targetZh: "白底迁徙方案线框卡",
      targetEn: "White Migration Card",
      radius: "8px",
      border: "1px solid #DFE1E7",
      shadow: "none",
      extra: "background: #FFFFFF",
      cssSnippet: "background: #FFFFFF; border: 1px solid #DFE1E7; border-radius: 8px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "柔白主引导按钮",
      targetEn: "Off-White Primary CTA",
      restBg: "#F8FAFB",
      restBorder: "transparent",
      restColor: "#272835",
      hoverBg: "#D1CCFF",
      hoverBorder: "transparent",
      hoverColor: "#0D0D12",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".ld-cta { background: #F8FAFB; color: #272835; border-radius: 6px; transition: background-color 150ms cubic-bezier(0.4,0,0.2,1); }\n.ld-cta:hover { background: #D1CCFF; color: #0D0D12; }"
    },
    {
      targetZh: "暗底线框特性卡",
      targetEn: "Dark Slate Feature Card",
      restBg: "#1A1B25",
      restBorder: "#36394A",
      restColor: "#F8FAFB",
      hoverBg: "#272835",
      hoverBorder: "#5A4AE3",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".ld-card { background: #1A1B25; border: 1px solid #36394A; border-radius: 8px; transition: all 180ms ease; }\n.ld-card:hover { background: #272835; border-color: #5A4AE3; }"
    }
  ]
};
