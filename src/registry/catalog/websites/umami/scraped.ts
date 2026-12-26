import type { CatalogScrapedData } from "@/core/design-md";

export const umamiScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1152px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://umami.is/",
      desktopImg: "/catalog/umami/pages/home-desktop.jpg",
      mobileImg: "/catalog/umami/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "磨砂微白极简导航栏",
          nameEn: "Frosted Minimal Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "58px 轻盈磨砂白顶栏，左侧 Umami 圆形标，居中文字菜单，右侧纯黑胶囊注册按钮。",
          noteEn: "58px blurred #FAFAFA header anchoring the circular Umami mark left and black Sign up pill right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.61 },
            mobile: { topPct: 0, heightPct: 0.41 }
          }
        },
        {
          index: "02",
          nameZh: "黑白极简首屏与图表",
          nameEn: "Mono Hero & Analytics UI",
          layoutZh: "居中叠层图",
          layoutEn: "Hero + App Mock",
          noteZh: "70px 超紧凑负字距（-0.06em）Inter 大标题搭配纯白干净的实时访问仪表盘预览。",
          noteEn: "Ultra-tight 70px Inter headline (-0.06em) above a serene monochrome analytics dashboard frame.",
          bounds: {
            desktop: { topPct: 0.61, heightPct: 24.39 },
            mobile: { topPct: 0.41, heightPct: 23.59 }
          }
        },
        {
          index: "03",
          nameZh: "分析能力矩阵与图表带",
          nameEn: "Metrics & Funnel Modules",
          layoutZh: "卡片网格墙",
          layoutEn: "Card Grid + UI",
          noteZh: "浅灰（#F5F5F5）与纯净白细线卡片分解来源追踪、漏斗转化与留存图表。",
          noteEn: "Hairline #E5E5E5 cards on soft gray showcasing traffic sources, funnels, and retention insights.",
          bounds: {
            desktop: { topPct: 25.0, heightPct: 42.0 },
            mobile: { topPct: 24.0, heightPct: 43.0 }
          }
        },
        {
          index: "04",
          nameZh: "隐私宣言暗带与页脚",
          nameEn: "Privacy Band & Dark Footer",
          layoutZh: "暗带加目录",
          layoutEn: "Dark + Footer",
          noteZh: "碳黑（#0A0A0A）隐私合规模块衔接简约白色行动横条与多列开源目录页脚。",
          noteEn: "Deep #0A0A0A privacy-by-default statement leading into a calm closing CTA and clean footer.",
          bounds: {
            desktop: { topPct: 67.0, heightPct: 33.0 },
            mobile: { topPct: 67.0, heightPct: 33.0 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://umami.is/pricing",
      desktopImg: "/catalog/umami/pages/pricing-desktop.webp",
      mobileImg: "/catalog/umami/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "磨砂微白极简导航栏",
          nameEn: "Frosted Minimal Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "维持 58px 极简磨砂白顶栏，顺畅连接定价方案与技术文档。",
          noteEn: "Consistent 58px header linking seamlessly across pricing, docs, and signup.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.99 },
            mobile: { topPct: 0, heightPct: 0.41 }
          }
        },
        {
          index: "02",
          nameZh: "三档位套餐与对比矩阵",
          nameEn: "Plan Tiers & Compare Table",
          layoutZh: "矩阵对账表",
          layoutEn: "Tiers + Matrix",
          noteZh: "Hobby、Pro 与 Enterprise 清晰卡片衔接极细灰线全量功能核对表。",
          noteEn: "Crisp Hobby, Pro, and Enterprise cards above an airy hairline-divided comparison table.",
          bounds: {
            desktop: { topPct: 0.99, heightPct: 68.01 },
            mobile: { topPct: 0.41, heightPct: 71.59 }
          }
        },
        {
          index: "03",
          nameZh: "常见问题与开源页脚",
          nameEn: "FAQs & Minimal Footer",
          layoutZh: "问答加目录",
          layoutEn: "FAQs + Footer",
          noteZh: "折叠计费问答衔接简洁行动引导与清爽多列目录页脚。",
          noteEn: "Expandable FAQs closing with a crisp monochrome callout and sitemap footer.",
          bounds: {
            desktop: { topPct: 69.0, heightPct: 31.0 },
            mobile: { topPct: 72.0, heightPct: 28.0 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs",
      url: "https://umami.is/docs",
      desktopImg: "/catalog/umami/pages/docs-desktop.webp",
      mobileImg: "/catalog/umami/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "磨砂微白极简导航栏",
          nameEn: "Frosted Minimal Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "58px 固定顶栏确保文档检索与主站入口一致。",
          noteEn: "Minimal 58px navigation bar preserving context across docs pages.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.56 },
            mobile: { topPct: 0, heightPct: 1.32 }
          }
        },
        {
          index: "02",
          nameZh: "三栏开源文档阅读壳",
          nameEn: "3-Col Open-Source Docs",
          layoutZh: "左目录右文",
          layoutEn: "Docs Shell",
          noteZh: "清爽左侧树形导航搭配宽裕正文栏与右侧锚点目录。",
          noteEn: "Crisp left sidebar tree, generous prose column, and clean anchor outline.",
          bounds: {
            desktop: { topPct: 1.56, heightPct: 86.44 },
            mobile: { topPct: 1.32, heightPct: 88.68 }
          }
        },
        {
          index: "03",
          nameZh: "极简开源站点页脚",
          nameEn: "Minimal OSS Footer",
          layoutZh: "五等列目录",
          layoutEn: "5-Col Footer",
          noteZh: "底端统一回归低饱和细线分隔与清晰开源导航。",
          noteEn: "Restrained hairline-separated footer linking community and legal resources.",
          bounds: {
            desktop: { topPct: 88.0, heightPct: 12.0 },
            mobile: { topPct: 90.0, heightPct: 10.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "umami-sec-01",
      index: "01",
      nameZh: "58px 磨砂极简导航栏",
      nameEn: "58px Frosted Light Navbar",
      selector: "<header>",
      bbox: "1440 × 58px (y: 0px)",
      img: "/catalog/umami/sections/01-header.webp",
      noteZh: "紧凑 58px 磨砂玻璃顶栏配纯黑胶囊 Sign up 按钮，克制高效。",
      noteEn: "Sleek 58px blurred navbar capped by a sharp monochrome Sign up pill."
    },
    {
      id: "umami-sec-02",
      index: "02",
      nameZh: "紧排大字首屏与图表框",
      nameEn: "Tight Mono Hero & Dashboard",
      selector: "<div>",
      bbox: "1440 × 840px (y: 58px)",
      img: "/catalog/umami/sections/02-div.webp",
      noteZh: "70px -0.06em 超紧凑 Inter 标题直入纯白分析看板界面。",
      noteEn: "70px -0.06em Inter display title floating above a crisp white dashboard frame."
    },
    {
      id: "umami-sec-03",
      index: "03",
      nameZh: "漏斗与来源洞察卡片带",
      nameEn: "Funnels & Traffic Panels",
      selector: "<section>",
      bbox: "1440 × 1608px (y: 2364px)",
      img: "/catalog/umami/sections/04-features.webp",
      noteZh: "中性灰白卡片矩阵清晰呈现用户路径、设备分布与渠道分析。",
      noteEn: "Architectural monochrome tiles presenting funnels, devices, and referral charts."
    },
    {
      id: "umami-sec-04",
      index: "04",
      nameZh: "碳黑隐私保护默认宣言",
      nameEn: "Dark Privacy-First Band",
      selector: "<section>",
      bbox: "1440 × 1324px (y: 6337px)",
      img: "/catalog/umami/sections/05-privacy.webp",
      noteZh: "全幅 #0A0A0A 深墨背景突出无 Cookie 与 GDPR 合规主张。",
      noteEn: "Stark #0A0A0A contrast module highlighting cookie-free privacy compliance."
    },
    {
      id: "umami-sec-05",
      index: "05",
      nameZh: "极简开源转化行动横条",
      nameEn: "Clean Open-Source CTA",
      selector: "<section>",
      bbox: "1440 × 851px (y: 7661px)",
      img: "/catalog/umami/sections/06-cta.webp",
      noteZh: "留白充沛的居中号召句配纯黑实心胶囊与描边次按钮。",
      noteEn: "Airy centered conversion prompt pairing solid black and subtle ghost pills."
    },
    {
      id: "umami-sec-06",
      index: "06",
      nameZh: "清爽多列品牌目录页脚",
      nameEn: "Clean Directory Footer",
      selector: "<footer>",
      bbox: "1440 × 433px (y: 9026px)",
      img: "/catalog/umami/sections/03-footer.webp",
      noteZh: "浅灰细线收束五列文档与社区目录，零冗余视觉噪声。",
      noteEn: "Tidy hairline-ruled footer organizing product, docs, and open-source links."
    }
  ],
  measuredColors: [
    { roleZh: "冷中性浅灰主底", roleEn: "Neutral Light Gray Canvas", cssVar: "--brand-surface", hex: "#F5F5F5", share: "42.4%" },
    { roleZh: "微白极净画布底", roleEn: "Crisp Off-White Canvas", cssVar: "--brand-canvas", hex: "#FAFAFA", share: "27.1%" },
    { roleZh: "纯净白面板容器", roleEn: "Pure White Card Fill", cssVar: "--brand-elevated", hex: "#FFFFFF", share: "23.1%" },
    { roleZh: "碳黑强对比暗底", roleEn: "Obsidian Contrast Base", cssVar: "--brand-dark", hex: "#0A0A0A", share: "4.0%" },
    { roleZh: "石墨深灰次暗面", roleEn: "Charcoal Elevated Dark", cssVar: "--brand-charcoal", hex: "#171717", share: "1.6%" },
    { roleZh: "极浅雾灰图表底", roleEn: "Subtle Neutral Fill", cssVar: "--brand-mist", hex: "#F7F7F9", share: "1.1%" },
    { roleZh: "浅灰 1px 细边框", roleEn: "Hairline Neutral Border", cssVar: "--brand-border", hex: "#E5E5E5", share: "0.7%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "70px",
      weight: "500",
      lineHeight: "71.4px (1.02)",
      tracking: "-4.27px (-0.06em)",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 70px; font-weight: 500; line-height: 1.02; letter-spacing: -0.06em; color: #0A0A0A;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "44px",
      weight: "500",
      lineHeight: "48.4px (1.10)",
      tracking: "-2.24px (-0.05em)",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 44px; font-weight: 500; line-height: 1.1; letter-spacing: -0.05em; color: #0A0A0A;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "26px",
      weight: "500",
      lineHeight: "30.4px (1.17)",
      tracking: "-1.12px (-0.04em)",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 26px; font-weight: 500; line-height: 1.17; letter-spacing: -0.04em; color: #0A0A0A;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "19px",
      weight: "400",
      lineHeight: "28.9px (1.52)",
      tracking: "-0.48px (-0.025em)",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 19px; font-weight: 400; line-height: 1.52; color: #525252;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "纯黑全圆角主按钮",
      targetEn: "Obsidian Pill CTA",
      radius: "9999px",
      border: "none",
      shadow: "none",
      extra: "height: 35px · padding: 0 16px · bg: #0A0A0A",
      cssSnippet: "height: 35px; padding: 0 16px; border-radius: 9999px; background: #0A0A0A; color: #FAFAFA; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "58px 磨砂极简顶栏",
      targetEn: "Frosted 58px Header",
      radius: "0px",
      border: "1px solid rgba(16, 16, 16, 0.04)",
      shadow: "none",
      extra: "height: 58px · backdrop-filter: blur(24px)",
      cssSnippet: "height: 58px; background: rgba(250, 250, 250, 0.91); backdrop-filter: blur(24px) saturate(1.8);"
    },
    {
      targetZh: "极细灰框数据面板",
      targetEn: "Hairline Metric Panel",
      radius: "12px",
      border: "1px solid #E5E5E5",
      shadow: "none",
      extra: "bg: #FFFFFF / #F5F5F5",
      cssSnippet: "background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 12px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯黑胶囊注册按钮",
      targetEn: "Solid Black Pill",
      restBg: "#0A0A0A",
      restBorder: "#0A0A0A",
      restColor: "#FAFAFA",
      hoverBg: "#262626",
      hoverBorder: "#262626",
      hoverColor: "#FFFFFF",
      transition: "200ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".um-btn { background: #0A0A0A; color: #FAFAFA; border-radius: 9999px; transition: background-color 200ms ease; }\n.um-btn:hover { background: #262626; }"
    },
    {
      targetZh: "浅灰描边功能卡片",
      targetEn: "Minimal Outline Card",
      restBg: "#FFFFFF",
      restBorder: "#E5E5E5",
      restColor: "#0A0A0A",
      hoverBg: "#F5F5F5",
      hoverBorder: "#A3A3A3",
      hoverColor: "#0A0A0A",
      transition: "200ms ease",
      cssSnippet: ".um-card { background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 12px; transition: all 200ms ease; }\n.um-card:hover { background: #F5F5F5; border-color: #A3A3A3; }"
    }
  ]
};
