import type { CatalogScrapedData } from "@/core/design-md";

export const auth0ScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1248px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://auth0.com/",
      desktopImg: "/catalog/auth0/pages/home-desktop.jpg",
      mobileImg: "/catalog/auth0/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "深茄紫公告与全球顶栏",
          nameEn: "Aubergine Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "实测 106px 高，含 MCP Server 早鸟公告条与透明深紫导航，右侧白底 4px 圆角 Sign up 按钮。",
          noteEn: "106px combined MCP announcement strip and transparent header anchored by the crisp white 4px Sign up button.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.04 },
            mobile: { topPct: 0, heightPct: 0.84 }
          }
        },
        {
          index: "02",
          nameZh: "身份转化首屏与紫晕背景",
          nameEn: "Identity Hero & Purple Aura",
          layoutZh: "居中大标题",
          layoutEn: "Centered Hero",
          noteZh: "64px 轻盈 400 字重 Aeonik 标题悬浮于柔和紫粉径向光晕之上，下方接续产品指标带。",
          noteEn: "64px regular-weight Aeonik title over a soft violet aura anchored by live scale metrics.",
          bounds: {
            desktop: { topPct: 1.04, heightPct: 16.96 },
            mobile: { topPct: 0.84, heightPct: 17.16 }
          }
        },
        {
          index: "03",
          nameZh: "全生命周期认证能力模块",
          nameEn: "Customer Lifecycle Modules",
          layoutZh: "多列细框卡",
          layoutEn: "Lifecycle Grid",
          noteZh: "深紫 20% 透明细线卡片依次展开登录、SSO、多因素与 AI 智能体授权能力。",
          noteEn: "Hairline-bordered cards mapping universal login, SSO, MFA, and AI agent auth.",
          bounds: {
            desktop: { topPct: 18, heightPct: 37 },
            mobile: { topPct: 18, heightPct: 35 }
          }
        },
        {
          index: "04",
          nameZh: "多语言 SDK 与开发者集成",
          nameEn: "Developer SDK Integrations",
          layoutZh: "图文加代码",
          layoutEn: "SDK Showcase",
          noteZh: "并列 React、Next.js、Angular、Vue 等主流技术栈快捷接入代码示例。",
          noteEn: "Side-by-side integration strips for React, Next.js, Angular, and Vue quickstarts.",
          bounds: {
            desktop: { topPct: 55, heightPct: 26 },
            mobile: { topPct: 53, heightPct: 25 }
          }
        },
        {
          index: "05",
          nameZh: "AI 行动召唤与深紫页脚",
          nameEn: "Closing CTA & Dark Footer",
          layoutZh: "召唤加目录",
          layoutEn: "CTA + Footer",
          noteZh: "亮紫光晕 Get ready to ship 横幅衔接 #120021 暗紫多栏企业页脚。",
          noteEn: "Glowing violet launch CTA bridging into the grounded #120021 sitemap footer.",
          bounds: {
            desktop: { topPct: 81, heightPct: 19 },
            mobile: { topPct: 78, heightPct: 22 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing/",
      url: "https://auth0.com/pricing/",
      desktopImg: "/catalog/auth0/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/auth0/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "定价页深紫全局导航栏",
          nameEn: "Pricing Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "保持与首页一致的 106px 深茄紫导航结构。",
          noteEn: "Consistent 106px aubergine header across pricing plans.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.9 },
            mobile: { topPct: 0, heightPct: 0.76 }
          }
        },
        {
          index: "02",
          nameZh: "多档方案与对比细线矩阵",
          nameEn: "Tiers & Feature Matrix",
          layoutZh: "多列对账表",
          layoutEn: "Compare Table",
          noteZh: "深紫透明细线齐整对齐 B2C / B2B / Enterprise 档位、MAU 阶梯与 FAQ。",
          noteEn: "Comprehensive dark-purple tier cards, feature matrix, and billing FAQ accordion.",
          bounds: {
            desktop: { topPct: 0.9, heightPct: 93.01 },
            mobile: { topPct: 0.76, heightPct: 87.94 }
          }
        },
        {
          index: "03",
          nameZh: "暗紫多栏站点页脚",
          nameEn: "Aubergine Sitemap Footer",
          layoutZh: "深色多列格",
          layoutEn: "Dark Footer",
          noteZh: "#120021 多栏目录收尾全页。",
          noteEn: "Unified #120021 sitemap footer.",
          bounds: {
            desktop: { topPct: 93.91, heightPct: 6.09 },
            mobile: { topPct: 88.7, heightPct: 11.3 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新日志",
      titleEn: "Changelog",
      path: "/changelog",
      url: "https://auth0.com/changelog",
      desktopImg: "/catalog/auth0/pages/changelog-desktop.webp",
      mobileImg: "/catalog/auth0/pages/changelog-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "更新日志顶部导航栏",
          nameEn: "Changelog Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "统一 106px 深茄紫顶部导航栏。",
          noteEn: "Consistent 106px aubergine global header.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.71 },
            mobile: { topPct: 0, heightPct: 1.28 }
          }
        },
        {
          index: "02",
          nameZh: "更新日志标题区",
          nameEn: "Changelog Intro Title",
          layoutZh: "左对齐标题",
          layoutEn: "Section Intro",
          noteZh: "清晰大字号标题与筛选入口引导按日期阅读更新。",
          noteEn: "Clean typographic intro leading into chronological product updates.",
          bounds: {
            desktop: { topPct: 1.71, heightPct: 4.13 },
            mobile: { topPct: 1.28, heightPct: 4.72 }
          }
        },
        {
          index: "03",
          nameZh: "MCP 与安全更新条目流",
          nameEn: "Chronological Release Feed",
          layoutZh: "时间线卡片",
          layoutEn: "Release Stream",
          noteZh: "涵盖 Auth0 MCP SDK、安全智能体及登录体验升级等详细图文日志。",
          noteEn: "Detailed entries covering Auth0 MCP SDKs, regional agents, and login UX upgrades.",
          bounds: {
            desktop: { topPct: 5.84, heightPct: 82.65 },
            mobile: { topPct: 6, heightPct: 75.12 }
          }
        },
        {
          index: "04",
          nameZh: "暗紫多栏站点页脚",
          nameEn: "Aubergine Sitemap Footer",
          layoutZh: "深色多列格",
          layoutEn: "Dark Footer",
          noteZh: "收尾保持统一深紫目录结构。",
          noteEn: "Consistent deep-aubergine sitemap footer.",
          bounds: {
            desktop: { topPct: 88.49, heightPct: 11.51 },
            mobile: { topPct: 81.12, heightPct: 18.88 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs",
      url: "https://auth0.com/docs",
      desktopImg: "/catalog/auth0/pages/docs-desktop.webp",
      mobileImg: "/catalog/auth0/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "明亮文档全局导航栏",
          nameEn: "Light Docs Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "文档子站切换为极净白底顶栏，集成快速搜索与 API 参考直链。",
          noteEn: "Docs route shifts to bright white with quick search and API reference links.",
          bounds: {
            desktop: { topPct: 0, heightPct: 4.21 },
            mobile: { topPct: 0, heightPct: 2.1 }
          }
        },
        {
          index: "02",
          nameZh: "开发指南卡片与快速入门",
          nameEn: "Docs Home & Quickstart Grid",
          layoutZh: "多列入口格",
          layoutEn: "Docs Grid",
          noteZh: "纯净白底规整呈现认证指南、SDK 选型与核心安全概念入口。",
          noteEn: "Bright white portal indexing quickstarts, SDK guides, and identity architecture docs.",
          bounds: {
            desktop: { topPct: 4.21, heightPct: 74.05 },
            mobile: { topPct: 2.1, heightPct: 74.57 }
          }
        },
        {
          index: "03",
          nameZh: "简洁浅色文档页脚",
          nameEn: "Compact Light Docs Footer",
          layoutZh: "多列目录格",
          layoutEn: "Light Footer",
          noteZh: "轻量白底链接完成文档页面阅读闭环。",
          noteEn: "Minimal white footer completing the documentation reading experience.",
          bounds: {
            desktop: { topPct: 78.26, heightPct: 21.74 },
            mobile: { topPct: 76.67, heightPct: 23.33 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "a0-sec-01",
      index: "01",
      nameZh: "深茄紫公告与全球顶栏",
      nameEn: "Aubergine Announcement Header",
      selector: "<header>",
      bbox: "1440 × 106px (y: 0px)",
      img: "/catalog/auth0/sections/01-header.webp",
      noteZh: "实测 106px 高，顶部公告细条叠加透明导航与纯白 4px 圆角 Sign up 按钮。",
      noteEn: "106px header pairing the MCP announcement strip with the crisp white 4px Sign up button."
    },
    {
      id: "a0-sec-02",
      index: "02",
      nameZh: "身份转化首屏主舞台",
      nameEn: "Identity Conversion Hero",
      selector: "<section>",
      bbox: "1440 × 820px (y: 106px)",
      img: "/catalog/auth0/sections/03-hero.webp",
      noteZh: "64px 轻字重 Aeonik 标题搭配柔和紫晕背景，直达认证体验。",
      noteEn: "64px regular-weight Aeonik title over soft violet aura and crisp action buttons."
    },
    {
      id: "a0-sec-03",
      index: "03",
      nameZh: "生命周期细框能力卡片",
      nameEn: "Lifecycle Capability Cards",
      selector: "<section>",
      bbox: "1440 × 820px (y: 2100px)",
      img: "/catalog/auth0/sections/04-features.webp",
      noteZh: "深茄紫底板以 20% 透明白细线分隔登录、防护与个性化模块。",
      noteEn: "Deep-aubergine grid organized by 20%-white hairline dividers."
    },
    {
      id: "a0-sec-04",
      index: "04",
      nameZh: "开发者集成与多栈生态",
      nameEn: "Developer SDK Ecosystem",
      selector: "<section>",
      bbox: "1440 × 820px (y: 4600px)",
      img: "/catalog/auth0/sections/05-developers.webp",
      noteZh: "围绕开发者极速集成打造的清晰代码卡片与框架徽标。",
      noteEn: "Clean framework badges and quickstart previews designed for rapid developer adoption."
    },
    {
      id: "a0-sec-05",
      index: "05",
      nameZh: "企业级规模化信任模块",
      nameEn: "Enterprise Scale Trust Band",
      selector: "<section>",
      bbox: "1440 × 820px (y: 7600px)",
      img: "/catalog/auth0/sections/06-enterprise.webp",
      noteZh: "以薰衣草高光文字与稳重暗底强调高可用与行业合规实力。",
      noteEn: "Lavender highlights and deep surfaces emphasizing enterprise SLA and compliance."
    },
    {
      id: "a0-sec-06",
      index: "06",
      nameZh: "紫晕行动召唤与暗紫页脚",
      nameEn: "Violet CTA & Dark Footer",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 106px)",
      img: "/catalog/auth0/sections/02-footer.webp",
      noteZh: "标志性紫粉渐层召唤横幅稳稳收束进 #120021 深紫页脚。",
      noteEn: "Signature violet launch banner anchoring directly into the #120021 footer."
    }
  ],
  measuredColors: [
    {
      roleZh: "深茄紫主画布色",
      roleEn: "Deep Aubergine Canvas",
      cssVar: "--a0-canvas",
      hex: "#20003A",
      share: "98%"
    },
    {
      roleZh: "暗紫页脚过渡底",
      roleEn: "Deep Plum Footer",
      cssVar: "--a0-plum",
      hex: "#120021",
      share: "1.6%"
    },
    {
      roleZh: "纯白高对比按钮",
      roleEn: "Pure White Primary CTA",
      cssVar: "--a0-white",
      hex: "#FFFFFF",
      share: "0.5%"
    },
    {
      roleZh: "象牙暖白主文字",
      roleEn: "Warm Ivory Primary Ink",
      cssVar: "--a0-ink",
      hex: "#FFFEFA",
      share: "1.4%"
    },
    {
      roleZh: "柔薰衣草辅文字",
      roleEn: "Soft Lavender Text",
      cssVar: "--a0-lavender",
      hex: "#EBD3FF",
      share: "0.6%"
    },
    {
      roleZh: "亮紫强调高亮色",
      roleEn: "Electric Violet Accent",
      cssVar: "--a0-violet",
      hex: "#D4A1FF",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Aeonik",
      freeAlternative: "Space Grotesk",
      size: "64px",
      weight: "400",
      lineHeight: "72px (1.13)",
      tracking: "-1px",
      cssSnippet:
        "font-family: \"Space Grotesk\", system-ui, sans-serif; font-size: 64px; font-weight: 400; line-height: 1.13; letter-spacing: -1px; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Aeonik",
      freeAlternative: "Space Grotesk",
      size: "56px",
      weight: "400",
      lineHeight: "64px (1.14)",
      tracking: "-1px",
      cssSnippet:
        "font-family: \"Space Grotesk\", system-ui, sans-serif; font-size: 56px; font-weight: 400; line-height: 1.14; letter-spacing: -1px; color: #FFFFFF;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Aeonik",
      freeAlternative: "Inter",
      size: "14px",
      weight: "500",
      lineHeight: "20px (1.43)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 14px; font-weight: 500; line-height: 1.43; color: #FFFEFA;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "微圆角纯白主按钮（Sign up）",
      targetEn: "Crisp 4px White Primary CTA",
      radius: "4px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "height: 40px · padding: 0 24px · bg: #FFFFFF",
      cssSnippet:
        "height: 40px; padding: 0 24px; border-radius: 4px; background: #FFFFFF; color: #000000; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "深紫细边生命周期卡片",
      targetEn: "Hairline Aubergine Feature Card",
      radius: "12px",
      border: "1px solid rgba(247,240,255,0.20)",
      shadow: "none",
      extra: "background: #160028",
      cssSnippet:
        "background: #160028; border: 1px solid rgba(247,240,255,0.2); border-radius: 12px;"
    },
    {
      targetZh: "透明细框次级按钮",
      targetEn: "Outlined Ghost Action Button",
      radius: "4px",
      border: "1px solid rgba(255,255,255,0.33)",
      shadow: "none",
      extra: "height: 40px · padding: 0 20px",
      cssSnippet:
        "height: 40px; padding: 0 20px; border-radius: 4px; border: 1px solid rgba(255,255,255,0.33); color: #FFFEFA;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "微圆角纯白主按钮（Sign up）",
      targetEn: "Primary White 4px CTA",
      restBg: "#FFFFFF",
      restBorder: "transparent",
      restColor: "#000000",
      hoverBg: "#EBD3FF",
      hoverBorder: "transparent",
      hoverColor: "#20003A",
      transition: "200ms ease-in-out",
      cssSnippet:
        ".a0-cta { background: #FFFFFF; color: #000000; border-radius: 4px; transition: all 200ms ease-in-out; }\n.a0-cta:hover { background: #EBD3FF; color: #20003A; }"
    },
    {
      targetZh: "透明细框次级按钮",
      targetEn: "Hairline Ghost Secondary CTA",
      restBg: "transparent",
      restBorder: "rgba(255,255,255,0.33)",
      restColor: "#FFFEFA",
      hoverBg: "rgba(255,255,255,0.12)",
      hoverBorder: "#EBD3FF",
      hoverColor: "#FFFFFF",
      transition: "200ms ease-in-out",
      cssSnippet:
        ".a0-ghost { border: 1px solid rgba(255,255,255,0.33); color: #FFFEFA; border-radius: 4px; }\n.a0-ghost:hover { background: rgba(255,255,255,0.12); border-color: #EBD3FF; }"
    }
  ]
};
