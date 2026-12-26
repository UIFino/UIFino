import type { CatalogScrapedData } from "@/core/design-md";

export const buildkiteScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1248px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://buildkite.com/",
      desktopImg: "/catalog/buildkite/pages/home-desktop.webp",
      mobileImg: "/catalog/buildkite/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "深宵紫首屏与流程界面",
          nameEn: "Dark Hero & CI Graphic",
          layoutZh: "暗底主视觉",
          layoutEn: "Hero + App UI",
          noteZh: "深海藏青 #020617 与电紫渐变首屏衬托绿白 Buildkite 标志、Aeonik 标题与实时流水线卡片。",
          noteEn: "Deep #020617 midnight-violet hero showcasing the emerald origami mark, Aeonik display type, and live pipeline UI.",
          bounds: {
            desktop: { topPct: 0, heightPct: 16 },
            mobile: { topPct: 0, heightPct: 12 }
          }
        },
        {
          index: "02",
          nameZh: "编排平台与流水线区",
          nameEn: "Platform & Pipelines",
          layoutZh: "双栏交替流",
          layoutEn: "Alt Feature",
          noteZh: "过渡至柔和灰白（#FDFDFF）画布，呈现 Pipelines、Test Engine、Package Registries 与混合云执行节点。",
          noteEn: "Transitions to crisp #FDFDFF paper highlighting Pipelines, Test Engine, Package Registries, and hybrid agents.",
          bounds: {
            desktop: { topPct: 16, heightPct: 45.48 },
            mobile: { topPct: 12, heightPct: 39.69 }
          }
        },
        {
          index: "03",
          nameZh: "客户口碑与规模指标",
          nameEn: "Customer Stories Grid",
          layoutZh: "卡片加徽标",
          layoutEn: "Stories + KPIs",
          noteZh: "以浅紫 #E2DFF1 与嫩绿 #75FB9D 细节呈现顶尖软件团队 CI 迁移故事。",
          noteEn: "Highlights large-scale CI migration wins accented with lavender #E2DFF1 surfaces and crisp #14CC80 greens.",
          bounds: {
            desktop: { topPct: 61.48, heightPct: 24.58 },
            mobile: { topPct: 51.69, heightPct: 32 }
          }
        },
        {
          index: "04",
          nameZh: "多列导航品牌页脚",
          nameEn: "Platform Link Footer",
          layoutZh: "多列索引尾",
          layoutEn: "Mega Footer",
          noteZh: "整齐归纳平台能力、开发者资源、安全合规与社区入口。",
          noteEn: "Structured multi-column footer linking platform capabilities, docs, security, and community channels.",
          bounds: {
            desktop: { topPct: 86.06, heightPct: 13.94 },
            mobile: { topPct: 83.69, heightPct: 16.31 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://buildkite.com/pricing",
      desktopImg: "/catalog/buildkite/pages/pricing-desktop.webp",
      mobileImg: "/catalog/buildkite/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "定价层级与功能明细",
          nameEn: "Pricing Tiers & Matrix",
          layoutZh: "表格式布局",
          layoutEn: "Tiers + Table",
          noteZh: "清晰呈现 Buildkite 免费、专业、企业三档计费及完整权益对比矩阵。",
          noteEn: "Compares Starter, Pro, and Enterprise CI plans across an exhaustive hairline-ruled feature table.",
          bounds: {
            desktop: { topPct: 0, heightPct: 84 },
            mobile: { topPct: 0, heightPct: 84 }
          }
        },
        {
          index: "02",
          nameZh: "多列导航品牌页脚",
          nameEn: "Platform Link Footer",
          layoutZh: "多列索引尾",
          layoutEn: "Mega Footer",
          noteZh: "复用统一多列站点索引页脚。",
          noteEn: "Consistent multi-column site footer.",
          bounds: {
            desktop: { topPct: 84, heightPct: 16 },
            mobile: { topPct: 84, heightPct: 16 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs",
      url: "https://buildkite.com/docs",
      desktopImg: "/catalog/buildkite/pages/docs-desktop.webp",
      mobileImg: "/catalog/buildkite/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "文档顶部导航栏",
          nameEn: "Docs Topbar",
          layoutZh: "单行轻量栏",
          layoutEn: "Topbar",
          noteZh: "64px 白底精简文档导航与搜索入口。",
          noteEn: "64px clean white header framing docs search and quick links.",
          bounds: {
            desktop: { topPct: 0, heightPct: 3.47 },
            mobile: { topPct: 0, heightPct: 1.98 }
          }
        },
        {
          index: "02",
          nameZh: "指南入口与 API 目录",
          nameEn: "Guides & API References",
          layoutZh: "双栏网格卡",
          layoutEn: "Card Directory",
          noteZh: "清晰分类展示热门 CI 指南、Pipeline YAML 规范、Agent 配置与 REST/GraphQL API。",
          noteEn: "Categorized cards indexing popular CI guides, Pipeline YAML specs, Agents, and APIs.",
          bounds: {
            desktop: { topPct: 3.47, heightPct: 90.03 },
            mobile: { topPct: 1.98, heightPct: 92 }
          }
        },
        {
          index: "03",
          nameZh: "简洁文档页脚",
          nameEn: "Docs Footer",
          layoutZh: "单行轻量尾",
          layoutEn: "Mini Footer",
          noteZh: "简洁呈现支持链接与版权署名。",
          noteEn: "Compact documentation footer with support and copyright links.",
          bounds: {
            desktop: { topPct: 93.5, heightPct: 6.5 },
            mobile: { topPct: 93.98, heightPct: 6.02 }
          }
        }
      ]
    },
    {
      id: "login",
      titleZh: "登录入口",
      titleEn: "Log in",
      path: "/login",
      url: "https://buildkite.com/login",
      desktopImg: "/catalog/buildkite/pages/login-desktop.webp",
      mobileImg: "/catalog/buildkite/pages/login-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "简洁品牌顶栏",
          nameEn: "Auth Topbar",
          layoutZh: "居中轻量栏",
          layoutEn: "Minimal Bar",
          noteZh: "居中展示 Buildkite 绿折纸标志，去除多余营销干扰。",
          noteEn: "Centered Buildkite origami emblem removing distraction from the authentication flow.",
          bounds: {
            desktop: { topPct: 0, heightPct: 8.67 },
            mobile: { topPct: 0, heightPct: 8.67 }
          }
        },
        {
          index: "02",
          nameZh: "居中单卡登录表单",
          nameEn: "Centered Sign-In Card",
          layoutZh: "居中单表单",
          layoutEn: "Auth Form",
          noteZh: "支持 GitHub / SSO 与邮箱密码登录的清爽紫白表单卡片。",
          noteEn: "Crisp centered sign-in card offering GitHub/SSO and email authentication.",
          bounds: {
            desktop: { topPct: 8.67, heightPct: 82.42 },
            mobile: { topPct: 8.67, heightPct: 82.18 }
          }
        },
        {
          index: "03",
          nameZh: "极简登录页脚",
          nameEn: "Auth Footer",
          layoutZh: "单行轻量尾",
          layoutEn: "Mini Footer",
          noteZh: "底部呈现安全合规与隐私条款。",
          noteEn: "Minimal legal and security notice anchoring the bottom edge.",
          bounds: {
            desktop: { topPct: 91.09, heightPct: 8.91 },
            mobile: { topPct: 90.85, heightPct: 9.15 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "buildkite-sec-01",
      index: "01",
      nameZh: "深海紫首屏与 CI 界面",
      nameEn: "Midnight Hero & Pipeline UI",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/buildkite/sections/01-hero.webp",
      noteZh: "深海黑蓝底配 Aeonik 标与翠绿折纸标志，层次凌厉。",
      noteEn: "Deep #020617 backdrop framed by crisp Aeonik headlines and the emerald origami mark."
    },
    {
      id: "buildkite-sec-02",
      index: "02",
      nameZh: "AI 工作流编排总览",
      nameEn: "AI Orchestration Band",
      selector: "<section>",
      bbox: "1440 × 840px (y: 900px)",
      img: "/catalog/buildkite/sections/02-platform.webp",
      noteZh: "转入浅白紫调画布 #FDFDFF 展现大规模并发编排能力。",
      noteEn: "Shifts cleanly onto soft #FDFDFF paper illustrating parallel CI orchestration at scale."
    },
    {
      id: "buildkite-sec-03",
      index: "03",
      nameZh: "Pipelines 流水线核心",
      nameEn: "Pipelines Feature Panel",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2000px)",
      img: "/catalog/buildkite/sections/03-pipelines.webp",
      noteZh: "将 Input Mono YAML 配置片段与实时节点拓扑结合。",
      noteEn: "Pairs crisp Input Mono YAML definitions with live pipeline topology previews."
    },
    {
      id: "buildkite-sec-04",
      index: "04",
      nameZh: "智能测试引擎与制品库",
      nameEn: "Test Engine & Registries",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3250px)",
      img: "/catalog/buildkite/sections/04-testing.webp",
      noteZh: "浅紫 #E2DFF1 卡片与翠绿 #14CC80 数据点缀强化视觉节奏。",
      noteEn: "Soft #E2DFF1 lavender surfaces punctuated by emerald #14CC80 telemetry accents."
    },
    {
      id: "buildkite-sec-05",
      index: "05",
      nameZh: "工程团队客户证言矩阵",
      nameEn: "Enterprise Customer Grid",
      selector: "<section>",
      bbox: "1440 × 840px (y: 4800px)",
      img: "/catalog/buildkite/sections/05-customers.webp",
      noteZh: "密集排布 Airbnb、Shopify、Uber 等一线研发团队案例。",
      noteEn: "High-trust grid showcasing scale CI wins from leading global engineering organizations."
    },
    {
      id: "buildkite-sec-06",
      index: "06",
      nameZh: "多列站点索引页脚",
      nameEn: "Multi-Column Footer",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 5996px)",
      img: "/catalog/buildkite/sections/06-footer.webp",
      noteZh: "清爽收束全站平台模块、文档指南、隐私合规与社群链接。",
      noteEn: "Comprehensive multi-column footer linking platform tools, docs, compliance, and community."
    }
  ],
  measuredColors: [
    {
      roleZh: "冷调白主阅读画布",
      roleEn: "Crisp Lilac-White Canvas",
      cssVar: "--bg-canvas",
      hex: "#FDFDFF",
      share: "59.1%"
    },
    {
      roleZh: "深海午夜黑首屏底",
      roleEn: "Midnight Navy Hero",
      cssVar: "--bg-hero-dark",
      hex: "#020617",
      share: "18.6%"
    },
    {
      roleZh: "柔雾淡紫辅助卡片面",
      roleEn: "Soft Lavender Surface",
      cssVar: "--bg-surface",
      hex: "#E2DFF1",
      share: "13.1%"
    },
    {
      roleZh: "深邃靛紫装饰面板",
      roleEn: "Deep Indigo Panel",
      cssVar: "--bg-indigo",
      hex: "#0D0531",
      share: "6%"
    },
    {
      roleZh: "深翠绿正文与标签色",
      roleEn: "Forest Emerald Ink",
      cssVar: "--text-accent",
      hex: "#00522B",
      share: "5%"
    },
    {
      roleZh: "标志性折纸亮绿强调色",
      roleEn: "Buildkite Mint Accent",
      cssVar: "--color-accent",
      hex: "#14CC80",
      share: "1.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Aeonik",
      freeAlternative: "Space Grotesk",
      size: "48px",
      weight: "400",
      lineHeight: "48px",
      tracking: "normal",
      cssSnippet: "font-family: \"Space Grotesk\", sans-serif; font-size: 48px; font-weight: 400; line-height: 1;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Aeonik",
      freeAlternative: "Space Grotesk",
      size: "16px",
      weight: "500",
      lineHeight: "24px",
      tracking: "-0.4px",
      cssSnippet: "font-family: \"Space Grotesk\", sans-serif; font-size: 16px; font-weight: 500; letter-spacing: -0.4px;"
    },
    {
      level: "Body Copy",
      detectedFamily: "System Sans",
      freeAlternative: "Inter",
      size: "14px",
      weight: "400",
      lineHeight: "20px",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 14px; font-weight: 400; line-height: 1.43;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "Input Mono",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "400",
      lineHeight: "16px",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", monospace; font-size: 12px; font-weight: 400; line-height: 1.33;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "翠绿主行动按钮",
      targetEn: "Emerald Primary CTA",
      radius: "6px",
      border: "1px solid #00522B",
      shadow: "none",
      cssSnippet: "border-radius: 6px; background: #007A43; color: #FFFFFF;"
    },
    {
      targetZh: "浅紫特性卡片容器",
      targetEn: "Lavender Feature Card",
      radius: "10px",
      border: "1px solid #D1CCE8",
      shadow: "none",
      cssSnippet: "border-radius: 10px; background: #E2DFF1; border: 1px solid #D1CCE8;"
    },
    {
      targetZh: "YAML 代码配置窗口",
      targetEn: "Dark YAML Panel",
      radius: "8px",
      border: "1px solid #1E293B",
      shadow: "none",
      cssSnippet: "border-radius: 8px; background: #0F172B; border: 1px solid #1E293B;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深翠绿主要行动按钮",
      targetEn: "Primary Green Button",
      restBg: "#007A43",
      restBorder: "none",
      restColor: "#FFFFFF",
      hoverBg: "#006135",
      hoverBorder: "none",
      hoverColor: "#FFFFFF",
      transition: "all 150ms ease",
      cssSnippet: ".cta { background: #007A43; color: #FFFFFF; } .cta:hover { background: #006135; }"
    },
    {
      targetZh: "文档分类导航卡片",
      targetEn: "Docs Category Card",
      restBg: "#FFFFFF",
      restBorder: "1px solid #E2DFF1",
      restColor: "#0D0531",
      hoverBg: "#F4F9F5",
      hoverBorder: "1px solid #14CC80",
      hoverColor: "#00522B",
      transition: "all 150ms ease",
      cssSnippet: ".doc-card:hover { background: #F4F9F5; border-color: #14CC80; }"
    }
  ]
};
