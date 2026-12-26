import type { CatalogScrapedData } from "@/core/design-md";

export const browserbaseScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1312px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.browserbase.com/",
      desktopImg: "/catalog/browserbase/pages/home-desktop.webp",
      mobileImg: "/catalog/browserbase/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纯白极简顶部导航栏",
          nameEn: "White Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "实测 52px 桌面 / 56px 移动超轻导航，左侧国际橙方块 B 标，右侧纯黑胶囊 Get a demo。",
          noteEn: "Compact 52px white navbar with the orange B mark and black Get a demo pill.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.67 },
            mobile: { topPct: 0, heightPct: 0.5 }
          }
        },
        {
          index: "02",
          nameZh: "山脉插画与主标题首屏",
          nameEn: "Mountain Hero Stage",
          layoutZh: "图文叠层式",
          layoutEn: "Art + Headline",
          noteZh: "45px 标题配手绘风格金色山峰横幅与双胶囊按钮，下方紧接客户徽标条。",
          noteEn: "45px headline paired with illustrated mountain horizon art and customer logo strip.",
          bounds: {
            desktop: { topPct: 0.67, heightPct: 12.64 },
            mobile: { topPct: 0.5, heightPct: 6.39 }
          }
        },
        {
          index: "03",
          nameZh: "浏览器交互演示网格",
          nameEn: "Agent Demo Grid",
          layoutZh: "多格展示框",
          layoutEn: "Demo Matrix",
          noteZh: "冰蓝细框内呈现网页搜索、表单自动化、会话回放与验证码处理能力。",
          noteEn: "Ice-blue bordered showcase of web browsing, automation, and live session replay.",
          bounds: {
            desktop: { topPct: 13.31, heightPct: 17.23 },
            mobile: { topPct: 6.89, heightPct: 11.39 }
          }
        },
        {
          index: "04",
          nameZh: "API 化网页能力插画",
          nameEn: "Web-as-API Showcase",
          layoutZh: "图文分栏区",
          layoutEn: "Split Feature",
          noteZh: "清爽薄荷绿与白底插画阐述 Search、Fetch 与 Stagehand 编程接口。",
          noteEn: "Bright illustrated feature explaining programmable Search, Fetch, and Stagehand APIs.",
          bounds: {
            desktop: { topPct: 30.54, heightPct: 9.58 },
            mobile: { topPct: 18.28, heightPct: 6.95 }
          }
        },
        {
          index: "05",
          nameZh: "企业规模能力与数据章",
          nameEn: "Scale & Trust Suite",
          layoutZh: "多章卡片流",
          layoutEn: "Stacked Cards",
          noteZh: "交替展示可观测性、安全合规、客户案例及 10,000+ years saved 统计横幅。",
          noteEn: "Alternating chapters detailing observability, security, case studies, and saved hours.",
          bounds: {
            desktop: { topPct: 40.12, heightPct: 49.0 },
            mobile: { topPct: 25.23, heightPct: 61.77 }
          }
        },
        {
          index: "06",
          nameZh: "满宽国际橙大 B 页脚",
          nameEn: "Orange Brand Footer",
          layoutZh: "橙底多列格",
          layoutEn: "Orange Footer",
          noteZh: "整块 #FF4500 橙色底板搭配巨大白色 B 字标与多栏产品及文档链接。",
          noteEn: "Unmistakable full-bleed #FF4500 footer with oversized white B emblem and sitemap.",
          bounds: {
            desktop: { topPct: 89.12, heightPct: 10.88 },
            mobile: { topPct: 87.0, heightPct: 13.0 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.browserbase.com/pricing",
      desktopImg: "/catalog/browserbase/pages/pricing-desktop.webp",
      mobileImg: "/catalog/browserbase/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纯白极简顶部导航栏",
          nameEn: "White Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "保持统一轻量导航。",
          noteEn: "Consistent minimal white navigation header.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.74 },
            mobile: { topPct: 0, heightPct: 0.53 }
          }
        },
        {
          index: "02",
          nameZh: "四档套餐对比卡片",
          nameEn: "Plan Tier Cards",
          layoutZh: "四列卡片格",
          layoutEn: "4-Col Tiers",
          noteZh: "Free、Developer、Startup 与 Scale 清晰对比；移动端折叠为纵向卡片。",
          noteEn: "Free, Developer, Startup, and Scale plans stacked cleanly on mobile.",
          bounds: {
            desktop: { topPct: 0.74, heightPct: 25.9 },
            mobile: { topPct: 0.53, heightPct: 41.33 }
          }
        },
        {
          index: "03",
          nameZh: "参数明细与山脉召唤",
          nameEn: "Matrix & Closing CTA",
          layoutZh: "明细接横幅",
          layoutEn: "Matrix + Art",
          noteZh: "冰蓝细线参数表接企业徽标与山脉插画行动横幅。",
          noteEn: "Detailed feature matrix bridging into the mountain artwork CTA band.",
          bounds: {
            desktop: { topPct: 26.64, heightPct: 62.36 },
            mobile: { topPct: 41.86, heightPct: 46.14 }
          }
        },
        {
          index: "04",
          nameZh: "满宽国际橙大 B 页脚",
          nameEn: "Orange Brand Footer",
          layoutZh: "橙底多列格",
          layoutEn: "Orange Footer",
          noteZh: "统一的标志性橙色多栏收尾。",
          noteEn: "Consistent full-bleed orange footer.",
          bounds: {
            desktop: { topPct: 89.0, heightPct: 11.0 },
            mobile: { topPct: 88.0, heightPct: 12.0 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新日志",
      titleEn: "Changelog",
      path: "/changelog",
      url: "https://www.browserbase.com/changelog",
      desktopImg: "/catalog/browserbase/pages/changelog-desktop.webp",
      mobileImg: "/catalog/browserbase/pages/changelog-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纯白极简顶部导航栏",
          nameEn: "White Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "统一顶部导航。",
          noteEn: "Consistent minimal white navbar.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.68 },
            mobile: { topPct: 0, heightPct: 0.65 }
          }
        },
        {
          index: "02",
          nameZh: "版本发布图文长流",
          nameEn: "Release Notes Stream",
          layoutZh: "时间线卡片",
          layoutEn: "Release Feed",
          noteZh: "详述 Stagehand 4.5、Browser Sizes 等新特性与代码截图。",
          noteEn: "Detailed release log covering Stagehand updates, browser sizes, and labels.",
          bounds: {
            desktop: { topPct: 0.68, heightPct: 89.32 },
            mobile: { topPct: 0.65, heightPct: 88.15 }
          }
        },
        {
          index: "03",
          nameZh: "满宽国际橙大 B 页脚",
          nameEn: "Orange Brand Footer",
          layoutZh: "橙底多列格",
          layoutEn: "Orange Footer",
          noteZh: "统一橙底多栏页脚。",
          noteEn: "Consistent orange sitemap footer.",
          bounds: {
            desktop: { topPct: 90.0, heightPct: 10.0 },
            mobile: { topPct: 88.8, heightPct: 11.2 }
          }
        }
      ]
    },
    {
      id: "login",
      titleZh: "登录入口",
      titleEn: "Log in",
      path: "/sign-in",
      url: "https://www.browserbase.com/sign-in",
      desktopImg: "/catalog/browserbase/pages/login-desktop.webp",
      mobileImg: "/catalog/browserbase/pages/login-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "分屏认证登录卡片",
          nameEn: "Split Auth Card",
          layoutZh: "双栏认证框",
          layoutEn: "Split Auth",
          noteZh: "左侧干净 Google 与邮箱登录表单，右侧呼应品牌山脉插画；移动端精简为居中单卡。",
          noteEn: "Clean OAuth and email card paired with mountain art on desktop; single card on mobile.",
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
      id: "bb-sec-01",
      index: "01",
      nameZh: "纯白极简顶部导航栏",
      nameEn: "Minimal White Header",
      selector: "<header>",
      bbox: "1440 × 56px (y: 0px)",
      img: "/catalog/browserbase/sections/01-header.webp",
      noteZh: "56px 高清爽顶栏，左置国际橙 B 方标，右置纯黑胶囊按钮。",
      noteEn: "Compact 56px white header with the orange B mark and black pill CTA."
    },
    {
      id: "bb-sec-02",
      index: "02",
      nameZh: "金色山脉主题首屏",
      nameEn: "Illustrated Mountain Hero",
      selector: "<section>",
      bbox: "1440 × 711px (y: 52px)",
      img: "/catalog/browserbase/sections/02-section.webp",
      noteZh: "极具记忆点的金色山峰插画托起无头浏览器平台宣言。",
      noteEn: "Signature golden mountain illustration anchoring the headline and pill CTAs."
    },
    {
      id: "bb-sec-03",
      index: "03",
      nameZh: "企业客户信任徽标带",
      nameEn: "Enterprise Trust Bar",
      selector: "<section>",
      bbox: "1440 × 272px (y: 763px)",
      img: "/catalog/browserbase/sections/03-section.webp",
      noteZh: "极浅灰底横向排布单色合作伙伴标志。",
      noteEn: "Clean horizontal row of monochrome customer emblems."
    },
    {
      id: "bb-sec-04",
      index: "04",
      nameZh: "智能体浏览器演示区",
      nameEn: "Interactive Agent Showcase",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1035px)",
      img: "/catalog/browserbase/sections/04-section.webp",
      noteZh: "冰蓝细框包裹真实浏览器任务执行视图与参数切换。",
      noteEn: "Ice-blue bordered grid showcasing real agent browsing workflows."
    },
    {
      id: "bb-sec-05",
      index: "05",
      nameZh: "渐变过渡分割条带",
      nameEn: "Chromatic Divider Strip",
      selector: "<div>",
      bbox: "1440 × 102px (y: 2274px)",
      img: "/catalog/browserbase/sections/05-div.webp",
      noteZh: "高辨识度渐变色带切分上下功能叙事章节。",
      noteEn: "Crisp horizontal accent strip pacing adjacent narrative sections."
    },
    {
      id: "bb-sec-06",
      index: "06",
      nameZh: "API 化网页能力插画",
      nameEn: "Web-as-API Illustration",
      selector: "<section>",
      bbox: "1440 × 523px (y: 2376px)",
      img: "/catalog/browserbase/sections/06-section.webp",
      noteZh: "薄荷青插画视觉化呈现网页抓取、交互与编程接口。",
      noteEn: "Mint-accented artwork illustrating programmable web API primitives."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白底主画布",
      roleEn: "Pure White Canvas",
      cssVar: "--bb-canvas",
      hex: "#FFFFFF",
      share: "77.4%"
    },
    {
      roleZh: "冰蓝结构细边框",
      roleEn: "Ice-Blue Hairline",
      cssVar: "--bb-border",
      hex: "#C5D3E8",
      share: "7.6%"
    },
    {
      roleZh: "国际橙品牌主色",
      roleEn: "International Orange",
      cssVar: "--bb-orange",
      hex: "#FF4500",
      share: "6.6%"
    },
    {
      roleZh: "冷白次级卡片底",
      roleEn: "Cool Surface Fill",
      cssVar: "--bb-surface",
      hex: "#F8FAFC",
      share: "6.2%"
    },
    {
      roleZh: "纯黑主文字与按钮",
      roleEn: "Jet Black Ink",
      cssVar: "--bb-ink",
      hex: "#000000",
      share: "279 nodes"
    },
    {
      roleZh: "暖灰正文辅助字色",
      roleEn: "Warm Slate Muted",
      cssVar: "--bb-muted",
      hex: "#686562",
      share: "13 nodes"
    }
  ],
  measuredTypography: [
    {
      level: "H2 Section",
      detectedFamily: "gtPlanar",
      freeAlternative: "Space Grotesk",
      size: "45px",
      weight: "500",
      lineHeight: "51.75px (1.15)",
      tracking: "-0.9px",
      cssSnippet:
        'font-family: "Space Grotesk", system-ui, sans-serif; font-size: 45px; font-weight: 500; line-height: 1.15; letter-spacing: -0.9px; color: #000000;'
    },
    {
      level: "H3 Card Title",
      detectedFamily: "plain",
      freeAlternative: "Inter",
      size: "16px",
      weight: "500",
      lineHeight: "19.2px (1.20)",
      tracking: "0.24px",
      cssSnippet:
        'font-family: "Inter", system-ui, sans-serif; font-size: 16px; font-weight: 500; line-height: 1.2; color: #000000;'
    },
    {
      level: "Body Copy",
      detectedFamily: "plain",
      freeAlternative: "Inter",
      size: "20px",
      weight: "500",
      lineHeight: "23.2px (1.16)",
      tracking: "0.4px",
      cssSnippet:
        'font-family: "Inter", system-ui, sans-serif; font-size: 20px; font-weight: 500; line-height: 1.16; color: #000000;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "纯白轻量顶部导航栏",
      targetEn: "White Top Navbar",
      radius: "0px",
      border: "0px none",
      shadow: "none",
      extra: "height: 52px · background: #FFFFFF",
      cssSnippet: "height: 52px; background: #FFFFFF; border: none;"
    },
    {
      targetZh: "纯黑 99px 胶囊主按钮",
      targetEn: "Black Pill Demo CTA",
      radius: "99px",
      border: "0px none",
      shadow: "none",
      extra: "height: 39px · padding: 0 18px · bg: #000000",
      cssSnippet:
        "height: 39px; padding: 0 18px; border-radius: 99px; background: #000000; color: #FFFFFF;"
    },
    {
      targetZh: "冰蓝细框结构网格",
      targetEn: "Ice-Blue Grid Frame",
      radius: "8px",
      border: "1px solid #C5D3E8",
      shadow: "none",
      extra: "max-width: 1312px · background: #FFFFFF",
      cssSnippet:
        "max-width: 1312px; border: 1px solid #C5D3E8; border-radius: 8px; background: #FFFFFF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯黑胶囊主行动按钮",
      targetEn: "Black Pill Primary CTA",
      restBg: "#000000",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#FF4500",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "200ms cubic-bezier(0.3, 0, 0.15, 1)",
      cssSnippet:
        ".bb-cta { background: #000000; color: #FFFFFF; border-radius: 99px; transition: background-color 200ms ease; }\n.bb-cta:hover { background: #FF4500; }"
    },
    {
      targetZh: "冰蓝描边功能卡片",
      targetEn: "Ice-Blue Feature Card",
      restBg: "#FFFFFF",
      restBorder: "#C5D3E8",
      restColor: "#000000",
      hoverBg: "#F8FAFC",
      hoverBorder: "#5A78AF",
      hoverColor: "#000000",
      transition: "200ms ease",
      cssSnippet:
        ".bb-card { background: #FFFFFF; border: 1px solid #C5D3E8; border-radius: 8px; }\n.bb-card:hover { background: #F8FAFC; border-color: #5A78AF; }"
    }
  ]
};
