import type { CatalogScrapedData } from "@/core/design-md";

export const truffleSecScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "安全首页",
      titleEn: "Home",
      path: "/",
      url: "https://trufflesecurity.com/",
      desktopImg: "/catalog/truffle-sec/pages/home-desktop.webp",
      mobileImg: "/catalog/truffle-sec/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "羊皮纸探宝地图首屏",
          nameEn: "Illustrated Map Hero",
          layoutZh: "居中插画主屏",
          layoutEn: "Map Hero Band",
          noteZh: "暖沙色 #F1E9DF 画布展开手绘密钥追踪地图插画，下方居中粗体浓缩棕大标题与客户标志条。",
          noteEn: "Warm #F1E9DF parchment canvas framing a hand-drawn secret-hunting map above bold espresso display copy.",
          bounds: {
            desktop: { topPct: 0, heightPct: 18.0 },
            mobile: { topPct: 0, heightPct: 16.5 }
          }
        },
        {
          index: "02",
          nameZh: "泄露现状与痛点引语",
          nameEn: "Leaked Secrets Callout",
          layoutZh: "图文并列导语",
          layoutEn: "Problem Statement",
          noteZh: "以温润棕褐描边与简洁插图对比 Git、SaaS 与云端千万级泄露凭证风险。",
          noteEn: "Concise problem framing illustrating leaked credentials across Git repositories, SaaS, and cloud stacks.",
          bounds: {
            desktop: { topPct: 18.0, heightPct: 10.0 },
            mobile: { topPct: 16.5, heightPct: 9.0 }
          }
        },
        {
          index: "03",
          nameZh: "核心引擎图文交替区",
          nameEn: "TruffleHog Digs Deep",
          layoutZh: "交替图文模块",
          layoutEn: "Alternating Rows",
          noteZh: "分步展示密钥发现、实时验真、深度分析与自动修复能力，统一米白卡片与细褐描边。",
          noteEn: "Alternating warm-card panels detailing secret discovery, live verification, analysis, and remediation.",
          bounds: {
            desktop: { topPct: 28.0, heightPct: 28.0 },
            mobile: { topPct: 25.5, heightPct: 33.0 }
          }
        },
        {
          index: "04",
          nameZh: "松绿与棕褐数据横幅",
          nameEn: "Forest-Green KPI Cards",
          layoutZh: "双色指标拼块",
          layoutEn: "KPI + Case Row",
          noteZh: "高反差森林绿 #39604B 与松露棕 #7C503A 块面突出 250K+ 与 23K+ 核心检测指标。",
          noteEn: "Signature forest-green #39604B and truffle-brown #7C503A blocks spotlighting 250K+ and 23K+ metrics.",
          bounds: {
            desktop: { topPct: 56.0, heightPct: 22.0 },
            mobile: { topPct: 58.5, heightPct: 18.5 }
          }
        },
        {
          index: "05",
          nameZh: "博客专栏与浓缩棕页脚",
          nameEn: "The Dig Blog & Footer",
          layoutZh: "文章加页脚",
          layoutEn: "Blog + Dark Footer",
          noteZh: "三等列手绘封面展示 The Dig 安全研报，底部以浓醇深棕 #42332A 收束导航索引。",
          noteEn: "Three-column editorial research previews closing into a rich #42332A espresso sitemap footer.",
          bounds: {
            desktop: { topPct: 78.0, heightPct: 22.0 },
            mobile: { topPct: 77.0, heightPct: 23.0 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://trufflesecurity.com/pricing",
      desktopImg: "/catalog/truffle-sec/pages/pricing-desktop.webp",
      mobileImg: "/catalog/truffle-sec/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "方案首屏与双列标题",
          nameEn: "Pricing Hero Intro",
          layoutZh: "居中简洁页头",
          layoutEn: "Centered Header",
          noteZh: "延续羊皮纸米白底色，对比 Open Source 与 Enterprise 两大核心部署版本。",
          noteEn: "Warm parchment header introducing Open Source and Enterprise TruffleHog editions.",
          bounds: {
            desktop: { topPct: 0, heightPct: 24.0 },
            mobile: { topPct: 0, heightPct: 20.0 }
          }
        },
        {
          index: "02",
          nameZh: "暖调能力对比表格",
          nameEn: "Comparison Matrix",
          layoutZh: "双列对比矩阵",
          layoutEn: "Comparison Table",
          noteZh: "以松露棕与森林绿徽标清晰勾选检测源、SSO、RBAC 与企业支持条款。",
          noteEn: "Clear feature table using earthy brown and green checks across detectors, SSO, RBAC, and support.",
          bounds: {
            desktop: { topPct: 24.0, heightPct: 48.0 },
            mobile: { topPct: 20.0, heightPct: 50.0 }
          }
        },
        {
          index: "03",
          nameZh: "浓缩棕多列页脚",
          nameEn: "Espresso Footer",
          layoutZh: "深棕多列页脚",
          layoutEn: "Espresso Footer",
          noteZh: "与首页一致的深棕多列导航与合规版权收尾。",
          noteEn: "Consistent deep-espresso multi-column sitemap footer and legal attribution.",
          bounds: {
            desktop: { topPct: 72.0, heightPct: 28.0 },
            mobile: { topPct: 70.0, heightPct: 30.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "truffle-sec-sec-01",
      index: "01",
      nameZh: "羊皮纸手绘地图首屏",
      nameEn: "Field-Guide Map Hero",
      selector: "<main>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/truffle-sec/sections/01-main.webp",
      noteZh: "温暖 #F1E9DF 画布结合复古国家公园式手绘地图插画与浓缩棕粗体标题。",
      noteEn: "Warm #F1E9DF canvas pairing national-park inspired map artwork with espresso bold display type."
    },
    {
      id: "truffle-sec-sec-02",
      index: "02",
      nameZh: "深度扫描特性图文区",
      nameEn: "Deep Scanning Features",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1500px)",
      img: "/catalog/truffle-sec/sections/02-digs-deep.webp",
      noteZh: "清爽奶白卡片配复古褐色线框插图，清晰解释密钥发现与自动验真流程。",
      noteEn: "Cream feature panels accented by earthy linework detailing discovery and live key verification."
    },
    {
      id: "truffle-sec-sec-03",
      index: "03",
      nameZh: "森林绿指标与案例墙",
      nameEn: "KPI Banner & Case Row",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3400px)",
      img: "/catalog/truffle-sec/sections/03-metrics-community.webp",
      noteZh: "#39604B 森林绿与 #7C503A 松露棕强对比区块突出扫描规模与客户信任案例。",
      noteEn: "Earthy #39604B forest-green and #7C503A brown callout cards spotlighting massive scan scale."
    }
  ],
  measuredColors: [
    {
      roleZh: "暖羊皮纸主画布底色",
      roleEn: "Warm Parchment Canvas",
      cssVar: "--ts-canvas",
      hex: "#F1E9DF",
      share: "77.7%"
    },
    {
      roleZh: "纯白对比卡片表面色",
      roleEn: "Crisp White Surface",
      cssVar: "--ts-surface",
      hex: "#FFFFFF",
      share: "13.5%"
    },
    {
      roleZh: "森林松绿数据强调色",
      roleEn: "Pine Forest Green",
      cssVar: "--ts-forest",
      hex: "#39604B",
      share: "1.6%"
    },
    {
      roleZh: "松露琥珀棕主按钮色",
      roleEn: "Truffle Brown Accent",
      cssVar: "--ts-accent",
      hex: "#7C503A",
      share: "1.7%"
    },
    {
      roleZh: "浓缩咖啡棕大标题墨色",
      roleEn: "Espresso Display Ink",
      cssVar: "--ts-ink",
      hex: "#42332A",
      share: "3.2%"
    },
    {
      roleZh: "暖灰次级正文辅助色",
      roleEn: "Warm Umber Muted",
      cssVar: "--ts-muted",
      hex: "#54504B",
      share: "2.3%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "National Park",
      freeAlternative: "Fraunces",
      size: "52px",
      weight: "700",
      lineHeight: "52px (1.00)",
      tracking: "-0.02em",
      cssSnippet:
        'font-family: "Fraunces", serif; font-size: 52px; font-weight: 700; line-height: 1.0; color: #42332A;'
    },
    {
      level: "H2 Section",
      detectedFamily: "National Park",
      freeAlternative: "Fraunces",
      size: "40px",
      weight: "700",
      lineHeight: "48px (1.20)",
      tracking: "-0.01em",
      cssSnippet:
        'font-family: "Fraunces", serif; font-size: 40px; font-weight: 700; line-height: 1.2; color: #42332A;'
    },
    {
      level: "H3 Card Title",
      detectedFamily: "National Park",
      freeAlternative: "Plus Jakarta Sans",
      size: "20px",
      weight: "700",
      lineHeight: "24px (1.20)",
      tracking: "0px",
      cssSnippet:
        'font-family: "Plus Jakarta Sans", sans-serif; font-size: 20px; font-weight: 700; line-height: 1.2; color: #42332A;'
    },
    {
      level: "Body Copy",
      detectedFamily: "sans-serif",
      freeAlternative: "Work Sans",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "0px",
      cssSnippet:
        'font-family: "Work Sans", sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #212121;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "松露棕主行动按钮",
      targetEn: "Truffle Brown Primary CTA",
      radius: "6px",
      border: "1px solid #42332A",
      shadow: "none",
      extra: "height: 40px · #F1E9DF ink",
      cssSnippet:
        "height: 40px; padding: 0 18px; border-radius: 6px; background: #7C503A; color: #F1E9DF; border: 1px solid #42332A;"
    },
    {
      targetZh: "奶白细棕描边内容卡",
      targetEn: "Cream Bordered Feature Card",
      radius: "10px",
      border: "1px solid #89553E",
      shadow: "none",
      extra: "background: #FBF6F2",
      cssSnippet:
        "padding: 24px; border-radius: 10px; background: #FBF6F2; border: 1px solid #89553E; box-shadow: none;"
    },
    {
      targetZh: "森林绿高对比指标块",
      targetEn: "Forest-Green KPI Banner",
      radius: "12px",
      border: "none",
      shadow: "none",
      extra: "background: #39604B · #F1E9DF text",
      cssSnippet: "padding: 32px; border-radius: 12px; background: #39604B; color: #F1E9DF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "松露棕主按钮（Contact us）",
      targetEn: "Primary Brown Button",
      restBg: "#7C503A",
      restBorder: "#42332A",
      restColor: "#F1E9DF",
      hoverBg: "#5E3B2A",
      hoverBorder: "#42332A",
      hoverColor: "#FFFFFF",
      transition: "background-color 180ms ease",
      cssSnippet:
        ".ts-btn { background: #7C503A; color: #F1E9DF; border: 1px solid #42332A; transition: background-color 180ms ease; }\n.ts-btn:hover { background: #5E3B2A; color: #FFFFFF; }"
    },
    {
      targetZh: "博客研报卡片边框",
      targetEn: "Research Card Hover",
      restBg: "#FBF6F2",
      restBorder: "#D8CABB",
      restColor: "#42332A",
      hoverBg: "#FFFFFF",
      hoverBorder: "#7C503A",
      hoverColor: "#42332A",
      transition: "all 180ms ease",
      cssSnippet:
        ".ts-card { background: #FBF6F2; border: 1px solid #D8CABB; }\n.ts-card:hover { background: #FFFFFF; border-color: #7C503A; }"
    }
  ]
};
