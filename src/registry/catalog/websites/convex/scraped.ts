import type { CatalogScrapedData } from "@/core/design-md";

export const convexScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.convex.dev/",
      desktopImg: "/catalog/convex/pages/home-desktop.webp",
      mobileImg: "/catalog/convex/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "深咖顶栏导航",
          nameEn: "Dark Espresso Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 80px，深咖 #281D1D 底板配纯白加粗 CONVEX 标识、产品菜单与复古暖白操作按钮。",
          noteEn: "80px #281D1D espresso header pairing the bold CONVEX wordmark, nav links, and warm-paper CTAs.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.75 },
            mobile: { topPct: 0, heightPct: 0.98 }
          }
        },
        {
          index: "02",
          nameZh: "复古彩条首屏与实时代码台",
          nameEn: "Retro Stripe Hero & Workbench",
          layoutZh: "暗首接暖卡",
          layoutEn: "Hero + Code",
          noteZh: "900 超粗全大写白字主标题叠于 #281D1D 深咖底与红金紫复古赛道条之上，下接 #F6EEDB 暖纸色 TypeScript 交互工作台与客户标志栏。",
          noteEn: "900-weight uppercase headline over #281D1D espresso and retro racing stripes flowing into a #F6EEDB cream TS workbench.",
          bounds: {
            desktop: { topPct: 1.75, heightPct: 29.9 },
            mobile: { topPct: 0.98, heightPct: 25.94 }
          }
        },
        {
          index: "03",
          nameZh: "代理负载架构与橄榄引语带",
          nameEn: "Agentic Workloads & Quote",
          layoutZh: "暗格加引语",
          layoutEn: "Dark + Quote",
          noteZh: "切回 #191919 深炭底呈现代理端到端事务与实时同步特性，底部衔接 #444435 复古橄榄绿客户证言通栏。",
          noteEn: "#191919 charcoal agentic backend capability deck anchored by a #444435 olive customer pull-quote band.",
          bounds: {
            desktop: { topPct: 31.65, heightPct: 31.25 },
            mobile: { topPct: 26.92, heightPct: 32.97 }
          }
        },
        {
          index: "04",
          nameZh: "创始工程团队深棕故事卡",
          nameEn: "Founder Engineering Stories",
          layoutZh: "深棕双栏卡",
          layoutEn: "2-Col Stories",
          noteZh: "以 #2A1B1B 深酒红棕底搭配真实工程创始人肖像与分布式数据库演进长文卡片。",
          noteEn: "#2A1B1B mahogany band featuring founder portraits and deep-dive distributed database engineering stories.",
          bounds: {
            desktop: { topPct: 62.9, heightPct: 10.57 },
            mobile: { topPct: 59.89, heightPct: 12.45 }
          }
        },
        {
          index: "05",
          nameZh: "午后构建转化暗卡横幅",
          nameEn: "Afternoon Build Closing CTA",
          layoutZh: "居中暗横幅",
          layoutEn: "Centered CTA",
          noteZh: "深色圆角框架居中呈现 Build a production app this afternoon 与红橙双按钮行动入口。",
          noteEn: "Framed dark conversion banner spotlighting rapid production launch with high-contrast coral/cream buttons.",
          bounds: {
            desktop: { topPct: 73.47, heightPct: 13.08 },
            mobile: { topPct: 72.34, heightPct: 8.89 }
          }
        },
        {
          index: "06",
          nameZh: "深炭黑多栏站点页脚",
          nameEn: "Charcoal Multi-Column Footer",
          layoutZh: "五列目录格",
          layoutEn: "5-Col Footer",
          noteZh: "#141414 纯炭黑页脚配细线分隔的五组文档、社区与合规链接，呼应硬核工程调性。",
          noteEn: "#141414 charcoal footer organizing five sitemap columns with muted hairline structure.",
          bounds: {
            desktop: { topPct: 86.55, heightPct: 13.45 },
            mobile: { topPct: 81.23, heightPct: 18.77 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.convex.dev/pricing",
      desktopImg: "/catalog/convex/pages/pricing-desktop.webp",
      mobileImg: "/catalog/convex/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "暖纸吸顶导航栏",
          nameEn: "Warm Paper Sticky Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 80px，定价页切为 #F6EEDB 暖纸底配深炭文字，保持清爽可读的商业表格语境。",
          noteEn: "80px warm-cream #F6EEDB header adapting cleanly to the light pricing canvas.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.45 },
            mobile: { topPct: 0, heightPct: 1.07 }
          }
        },
        {
          index: "02",
          nameZh: "三档核心套餐定价卡",
          nameEn: "3-Tier Pricing Cards",
          layoutZh: "三列卡片格",
          layoutEn: "3-Col Tiers",
          noteZh: "暖纸底上浮起三张 #FFFDF7 亮纸白卡片（Free / Starter / Professional），以琥珀与深炭徽标标示推荐档。",
          noteEn: "Three elevated #FFFDF7 paper cards on #F6EEDB cream covering Free, Starter, and Professional tiers.",
          bounds: {
            desktop: { topPct: 1.45, heightPct: 18.05 },
            mobile: { topPct: 1.07, heightPct: 20.43 }
          }
        },
        {
          index: "03",
          nameZh: "全量功能与资源计费对账表",
          nameEn: "Feature & Resource Price Tables",
          layoutZh: "多列对账表",
          layoutEn: "Pricing Tables",
          noteZh: "依次展开 Feature Comparison 与 Resource Pricing 完整计量表，采用 1px 暖棕细线与等宽价格列。",
          noteEn: "Detailed Feature Comparison and Resource Pricing matrices structured with warm 1px hairlines and tabular rates.",
          bounds: {
            desktop: { topPct: 19.5, heightPct: 53 },
            mobile: { topPct: 21.5, heightPct: 42.5 }
          }
        },
        {
          index: "04",
          nameZh: "咨询问答与深色尾屏转化",
          nameEn: "Questions & Closing Dark CTA",
          layoutZh: "双层暗横幅",
          layoutEn: "FAQ + CTA",
          noteZh: "深炭黑 Questions? 咨询卡衔接全站统一的午后构建暗底行动横幅。",
          noteEn: "High-contrast dark Questions? callout transitioning into the unified dark closing launch banner.",
          bounds: {
            desktop: { topPct: 72.5, heightPct: 16.37 },
            mobile: { topPct: 64, heightPct: 15.57 }
          }
        },
        {
          index: "05",
          nameZh: "深炭黑多栏站点页脚",
          nameEn: "Charcoal Multi-Column Footer",
          layoutZh: "五列目录格",
          layoutEn: "5-Col Footer",
          noteZh: "与首页完全一致的 #141414 五栏站点地图页脚。",
          noteEn: "Consistent #141414 5-column sitemap footer matching the homepage.",
          bounds: {
            desktop: { topPct: 88.87, heightPct: 11.13 },
            mobile: { topPct: 79.57, heightPct: 20.43 }
          }
        }
      ]
    },
    {
      id: "login",
      titleZh: "登录入口",
      titleEn: "Log in",
      path: "/login",
      url: "https://www.convex.dev/login",
      desktopImg: "/catalog/convex/pages/login-desktop.webp",
      mobileImg: "/catalog/convex/pages/login-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "暖纸居中登录卡片",
          nameEn: "Centered Warm Auth Card",
          layoutZh: "单列居中卡",
          layoutEn: "Centered Card",
          noteZh: "纯 #F6EEDB 暖纸底中央悬浮纯白认证卡片，内置三色丝带徽标、邮箱输入与 Google/GitHub 一键登录。",
          noteEn: "Clean white auth card centered on #F6EEDB warm cream with ribbon mark, email input, and Google/GitHub SSO.",
          bounds: {
            desktop: { topPct: 0, heightPct: 100 },
            mobile: { topPct: 0, heightPct: 100 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "convex-sec-01",
      index: "01",
      nameZh: "深咖全局导航顶栏",
      nameEn: "Dark Espresso Global Header",
      selector: "<header>",
      bbox: "1440 × 80px (y: 0px)",
      img: "/catalog/convex/sections/01-header.webp",
      noteZh: "实测 80px 高，深咖 #281D1D 底板搭配加粗几何 CONVEX 徽标与紧凑右侧动作组。",
      noteEn: "Measured 80px #281D1D header featuring the bold CONVEX wordmark and compact right-side actions."
    },
    {
      id: "convex-sec-02",
      index: "02",
      nameZh: "复古赛道条首屏与代码台",
      nameEn: "Retro Racing-Stripe Hero",
      selector: "<div>",
      bbox: "1440 × 840px (y: 80px)",
      img: "/catalog/convex/sections/02-div.webp",
      noteZh: "60px 900-weight 紧压主标题配红金紫三色彩带，无缝过渡至 #F6EEDB 暖纸交互式后端代码面板。",
      noteEn: "60px 900-weight condensed hero with tri-color retro stripes transitioning into the #F6EEDB interactive TS panel."
    },
    {
      id: "convex-sec-03",
      index: "03",
      nameZh: "代理负载暗格与橄榄引语",
      nameEn: "Agentic Band & Olive Quote",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1447px)",
      img: "/catalog/convex/sections/03-header.webp",
      noteZh: "#191919 炭黑功能区下接 #444435 复古军绿引语通栏，塑造浓郁 70 年代硬件手册质感。",
      noteEn: "#191919 charcoal capability showcase paired with a #444435 retro olive pull-quote strip."
    },
    {
      id: "convex-sec-04",
      index: "04",
      nameZh: "深酒棕工程团队故事区",
      nameEn: "Mahogany Founder Stories",
      selector: "<article>",
      bbox: "1440 × 483px (y: 2876px)",
      img: "/catalog/convex/sections/04-article.webp",
      noteZh: "#2A1B1B 深酒红棕底搭配真实头像与暖纸色标题，突出底层数据库工程公信力。",
      noteEn: "#2A1B1B dark mahogany band presenting engineering founders with #F6EEDB warm-cream headlines."
    },
    {
      id: "convex-sec-05",
      index: "05",
      nameZh: "午后上线暗底转化横幅",
      nameEn: "Closing Production Launch CTA",
      selector: "<section>",
      bbox: "1440 × 598px (y: 3359px)",
      img: "/catalog/convex/sections/05-section.webp",
      noteZh: "深棕圆角大卡配高反差琥珀红操作按钮与轻量几何角标，收尾干脆有力。",
      noteEn: "Dark rounded CTA panel pairing high-contrast retro coral/amber actions with crisp geometric accents."
    },
    {
      id: "convex-sec-06",
      index: "06",
      nameZh: "纯炭黑五栏站点页脚",
      nameEn: "Charcoal 5-Column Footer",
      selector: "<footer>",
      bbox: "1440 × 615px (y: 3957px)",
      img: "/catalog/convex/sections/06-footer.webp",
      noteZh: "#141414 深炭黑底板承载五栏导航与品牌字标，底部结构扎实清晰。",
      noteEn: "#141414 deep-charcoal footer organizing five navigation columns and brand wordmark."
    }
  ],
  measuredColors: [
    {
      roleZh: "暖羊皮纸主浅底",
      roleEn: "Warm Parchment Cream",
      cssVar: "--convex-cream",
      hex: "#F6EEDB",
      share: "34.5%"
    },
    {
      roleZh: "深浓咖首屏底色",
      roleEn: "Espresso Hero Canvas",
      cssVar: "--convex-espresso",
      hex: "#281D1D",
      share: "15.4%"
    },
    {
      roleZh: "深炭黑功能区块底",
      roleEn: "Charcoal Feature Surface",
      cssVar: "--convex-charcoal",
      hex: "#191919",
      share: "7.8%"
    },
    {
      roleZh: "纯墨黑正文与页脚",
      roleEn: "Primary Ink & Footer",
      cssVar: "--convex-ink",
      hex: "#141414",
      share: "7%"
    },
    {
      roleZh: "暖可可棕卡片表面",
      roleEn: "Warm Cocoa Surface",
      cssVar: "--convex-cocoa",
      hex: "#573932",
      share: "6.3%"
    },
    {
      roleZh: "复古橄榄绿引语底",
      roleEn: "Retro Olive Quote Band",
      cssVar: "--convex-olive",
      hex: "#444435",
      share: "5.4%"
    },
    {
      roleZh: "深酒红棕故事底",
      roleEn: "Dark Mahogany Band",
      cssVar: "--convex-mahogany",
      hex: "#2A1B1B",
      share: "5.4%"
    },
    {
      roleZh: "复古珊瑚红品牌彩",
      roleEn: "Retro Vermilion Accent",
      cssVar: "--convex-crimson",
      hex: "#B83227",
      share: "1.2%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "neue-haas-grotesk-display",
      freeAlternative: "Archivo",
      size: "60px",
      weight: "900",
      lineHeight: "51px (0.85)",
      tracking: "-2.4px (-0.04em)",
      cssSnippet:
        "font-family: \"Archivo\", system-ui, sans-serif; font-size: 60px; font-weight: 900; line-height: 0.85; letter-spacing: -0.04em; text-transform: uppercase; color: #FFFFFF;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "gtAmerica",
      freeAlternative: "Public Sans",
      size: "20px",
      weight: "500",
      lineHeight: "30px (1.50)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Public Sans\", system-ui, sans-serif; font-size: 20px; font-weight: 500; line-height: 1.5; color: #F6EEDB;"
    },
    {
      level: "Body Copy",
      detectedFamily: "gtAmerica",
      freeAlternative: "Public Sans",
      size: "14px",
      weight: "400",
      lineHeight: "20px (1.43)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Public Sans\", system-ui, sans-serif; font-size: 14px; font-weight: 400; line-height: 1.43; color: #4F4F52;"
    },
    {
      level: "Code & Backend TS",
      detectedFamily: "plex",
      freeAlternative: "IBM Plex Mono",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"IBM Plex Mono\", ui-monospace, monospace; font-size: 16px; line-height: 1.5; color: #141414;"
    },
    {
      level: "Pixel Kicker Tag",
      detectedFamily: "vcr",
      freeAlternative: "Silkscreen",
      size: "10px",
      weight: "400",
      lineHeight: "15px (1.50)",
      tracking: "0.6px (0.06em)",
      cssSnippet:
        "font-family: \"Silkscreen\", ui-monospace, monospace; font-size: 10px; line-height: 1.5; letter-spacing: 0.06em; text-transform: uppercase; color: #141414;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "交互对比与功能切换按钮",
      targetEn: "Feature & Comparison Action Tile",
      radius: "12px",
      border: "1px solid rgba(255, 255, 255, 0.15)",
      shadow: "none",
      extra: "height: 64px · padding: 0 12px · bg: #272727",
      cssSnippet:
        "height: 64px; padding: 0 12px; border-radius: 12px; background: #272727; border: 1px solid rgba(255, 255, 255, 0.15); color: #F6EEDB;"
    },
    {
      targetZh: "暖纸实时代码工作台与定价卡",
      targetEn: "Warm Paper Workbench & Tier Card",
      radius: "12px",
      border: "1px solid rgba(20, 20, 20, 0.2)",
      shadow: "0 16px 40px rgba(40, 29, 29, 0.14)",
      extra: "background: #FFFDF7 on #F6EEDB",
      cssSnippet:
        "background: #FFFDF7; border: 1px solid rgba(20, 20, 20, 0.2); border-radius: 12px; box-shadow: 0 16px 40px rgba(40, 29, 29, 0.14);"
    },
    {
      targetZh: "深咖复古分块容器",
      targetEn: "Espresso & Charcoal Section Panel",
      radius: "16px",
      border: "1px solid #272424",
      shadow: "none",
      extra: "background: #281D1D / #191919",
      cssSnippet:
        "background: #281D1D; border: 1px solid #272424; border-radius: 16px; color: #F6EEDB;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深底琥珀金主行动按钮",
      targetEn: "Dark-Surface Amber Primary CTA",
      restBg: "#F3B01C",
      restBorder: "#F3B01C",
      restColor: "#141414",
      hoverBg: "#FFBE33",
      hoverBorder: "#FFBE33",
      hoverColor: "#141414",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet:
        ".convex-cta-dark { background: #F3B01C; color: #141414; border-radius: 10px; transition: background-color 150ms cubic-bezier(0.4, 0, 0.2, 1); }\n.convex-cta-dark:hover { background: #FFBE33; }"
    },
    {
      targetZh: "暖纸复古朱红行动按钮",
      targetEn: "Warm-Paper Crimson CTA",
      restBg: "#B83227",
      restBorder: "#B83227",
      restColor: "#FFFFFF",
      hoverBg: "#9C271E",
      hoverBorder: "#9C271E",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet:
        ".convex-cta-light { background: #B83227; color: #FFFFFF; border-radius: 10px; transition: background-color 150ms cubic-bezier(0.4, 0, 0.2, 1); }\n.convex-cta-light:hover { background: #9C271E; }"
    },
    {
      targetZh: "炭黑交互标签与次级选项",
      targetEn: "Charcoal Interactive Feature Tab",
      restBg: "#191919",
      restBorder: "#272424",
      restColor: "#B8ADA0",
      hoverBg: "#281D1D",
      hoverBorder: "#573932",
      hoverColor: "#F6EEDB",
      transition: "150ms ease",
      cssSnippet:
        ".convex-tab { background: #191919; border: 1px solid #272424; color: #B8ADA0; transition: all 150ms ease; }\n.convex-tab:hover { background: #281D1D; border-color: #573932; color: #F6EEDB; }"
    }
  ]
};
