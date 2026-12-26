import type { CatalogScrapedData } from "@/core/design-md";

export const teleportScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1376px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://goteleport.com/",
      desktopImg: "/catalog/teleport/pages/home-desktop.webp",
      mobileImg: "/catalog/teleport/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "公告条与深邃紫黑导航栏",
          nameEn: "Banner & Cosmic Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "顶部高亮通告与透明紫黑导航栏合计 117px，左侧为齿轮标志与 Teleport 字标，右侧配登录入口与切角行动按钮。",
          noteEn: "117px combined announcement strip and dark-indigo navbar featuring the gear wordmark left and asymmetric CTA right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.54 },
            mobile: { topPct: 0, heightPct: 0.9 }
          }
        },
        {
          index: "02",
          nameZh: "星云网格首屏与客户标志条",
          nameEn: "Cosmic Hero & Customer Strip",
          layoutZh: "居中暗首屏",
          layoutEn: "Dark Hero + Logos",
          noteZh: "深空靛紫（#0C143D）节点网络动效衬托 64px 居中主标题与双按钮，底部紧贴白底单行客户徽标横条。",
          noteEn: "Deep cosmic-indigo (#0C143D) mesh behind a 64px centered headline and dual CTAs, anchored by a monochrome customer strip.",
          bounds: {
            desktop: { topPct: 1.54, heightPct: 10.25 },
            mobile: { topPct: 0.9, heightPct: 12.33 }
          }
        },
        {
          index: "03",
          nameZh: "暗褐风险痛点叙事横幅",
          nameEn: "Fragmented Identity Risk Band",
          layoutZh: "暗底左文右图",
          layoutEn: "Dark 2-Col Split",
          noteZh: "整段切入深棕黑（#1E1717）对比底面，揭示凭证碎片化与 AI 越权风险，右侧搭配暗红节点图谱可视化。",
          noteEn: "Full-bleed espresso-dark (#1E1717) warning band illustrating credential sprawl with a subtle red-node visualization.",
          bounds: {
            desktop: { topPct: 11.79, heightPct: 9.38 },
            mobile: { topPct: 13.23, heightPct: 8.3 }
          }
        },
        {
          index: "04",
          nameZh: "统一身份三层架构白底舞台",
          nameEn: "Unified Identity Layer Grid",
          layoutZh: "白底三栏卡",
          layoutEn: "White 3-Col Grid",
          noteZh: "回落至纯净 #FFFFFF / #F8F8F8 画布，清晰拆解人类、机器与 AI 智能体三大身份治理层及平台核心模块。",
          noteEn: "Crisp #FFFFFF / #F8F8F8 stage breaking down human, machine, and AI agent identity protection across modular cards.",
          bounds: {
            desktop: { topPct: 21.17, heightPct: 15.1 },
            mobile: { topPct: 21.53, heightPct: 14.66 }
          }
        },
        {
          index: "05",
          nameZh: "无凭证等轴架构紫黑展示区",
          nameEn: "No-Credentials Isometric Stage",
          layoutZh: "紫底双栏叠",
          layoutEn: "Violet Split Stage",
          noteZh: "再度进入 #281E60 深紫高反差区块，右侧呈现等轴堆叠证书签发架构图，强化零长期静态密钥理念。",
          noteEn: "Deep royal-violet (#281E60) split section showcasing an isometric zero-standing-credential architecture diagram.",
          bounds: {
            desktop: { topPct: 36.27, heightPct: 11.59 },
            mobile: { topPct: 36.19, heightPct: 13.53 }
          }
        },
        {
          index: "06",
          nameZh: "三列紫底量化成果指标带",
          nameEn: "Compounding Results Metrics",
          layoutZh: "三列大指标",
          layoutEn: "3-Col Big Stats",
          noteZh: "深紫渐变画布并排 100%、95% 与 80% 三组大号工程成效数字，细紫边线分割，移动端纵向堆叠。",
          noteEn: "Three oversized metrics (100%, 95%, 80%) aligned across a deep violet band separated by translucent lavender rules.",
          bounds: {
            desktop: { topPct: 47.86, heightPct: 9.11 },
            mobile: { topPct: 49.72, heightPct: 7.53 }
          }
        },
        {
          index: "07",
          nameZh: "基础设施韧性白底卡片组",
          nameEn: "Resilience & Use-Case Cards",
          layoutZh: "白底三列卡",
          layoutEn: "3-Col Feature Row",
          noteZh: "纯白底面以三列细紫框卡片陈列权限收敛、审计回放与自动化治理场景，保持高扫描可读性。",
          noteEn: "Three crisp light cards bordered in soft lavender outlining least-privilege enforcement, audit replay, and automation.",
          bounds: {
            desktop: { topPct: 56.97, heightPct: 11.14 },
            mobile: { topPct: 57.25, heightPct: 9.0 }
          }
        },
        {
          index: "08",
          nameZh: "开源生态与深蓝多栏页脚",
          nameEn: "Community Proof & Dark Footer",
          layoutZh: "暗底五列格",
          layoutEn: "CTA + 5-Col Footer",
          noteZh: "涵盖开源社区背书、客户标志矩阵、Ready to Teleport 行动横幅与深空蓝（#0C143D）五列完整目录页脚。",
          noteEn: "Combines open-source community stats, enterprise logos, closing CTA strip, and the #0C143D five-column sitemap footer.",
          bounds: {
            desktop: { topPct: 68.11, heightPct: 31.89 },
            mobile: { topPct: 66.25, heightPct: 33.75 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing/",
      url: "https://goteleport.com/pricing/",
      desktopImg: "/catalog/teleport/pages/pricing-desktop.webp",
      mobileImg: "/catalog/teleport/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "极简白色品牌顶栏",
          nameEn: "Minimal White Header",
          layoutZh: "单行左标式",
          layoutEn: "Minimal Top Bar",
          noteZh: "定价页去除繁杂导航干扰，仅保留左侧 Teleport 品牌标识引导用户聚焦报价咨询表单。",
          noteEn: "Distraction-free header displaying only the Teleport mark to keep focus on the enterprise pricing request form.",
          bounds: {
            desktop: { topPct: 0, heightPct: 6.5 },
            mobile: { topPct: 0, heightPct: 4.0 }
          }
        },
        {
          index: "02",
          nameZh: "双栏紫白定制报价表单",
          nameEn: "Split Enterprise Quote Form",
          layoutZh: "左紫右表单",
          layoutEn: "2-Col Quote Split",
          noteZh: "桌面端左侧展示价值说明与客户信任标志、右侧放置圆角企业报价表单；移动端转为表单前置纵向排布。",
          noteEn: "Desktop pairs a white quote form beside deep-purple value highlights; mobile stacks the form above the summary band.",
          bounds: {
            desktop: { topPct: 6.5, heightPct: 63.5 },
            mobile: { topPct: 4.0, heightPct: 48.0 }
          }
        },
        {
          index: "03",
          nameZh: "深紫价值总结与精简页脚",
          nameEn: "Deep Violet Summary & Footer",
          layoutZh: "暗底三要点",
          layoutEn: "Violet Foot Band",
          noteZh: "以深空靛紫底板收束透明计费、弹性部署与安全合规三项说明，底部保留精简法律版权信息。",
          noteEn: "Deep indigo-violet band summarizing transparent pricing and flexible deployment above a compact legal footer.",
          bounds: {
            desktop: { topPct: 70.0, heightPct: 30.0 },
            mobile: { topPct: 52.0, heightPct: 48.0 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs/",
      url: "https://goteleport.com/docs/",
      desktopImg: "/catalog/teleport/pages/docs-desktop.webp",
      mobileImg: "/catalog/teleport/pages/docs-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "文档搜索与版本导航栏",
          nameEn: "Docs Search & Version Bar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "桌面高 72px、移动高 63px，提供文档检索框、版本切换下拉与返回主站快捷入口。",
          noteEn: "Compact 72px desktop / 63px mobile documentation header hosting search, version switcher, and main-site navigation.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.11 },
            mobile: { topPct: 0, heightPct: 0.45 }
          }
        },
        {
          index: "02",
          nameZh: "侧栏索引与模块卡片文档流",
          nameEn: "Sidebar & Product Docs Grid",
          layoutZh: "左导右网格",
          layoutEn: "Sidebar + Cards",
          noteZh: "白底高密度双栏结构，左侧树状目录，右侧整齐陈列快速开始、产品组件、集成生态与发布说明卡片。",
          noteEn: "High-density white documentation hub combining a left tree rail with quickstart, architecture, and integration tiles.",
          bounds: {
            desktop: { topPct: 1.11, heightPct: 92.11 },
            mobile: { topPct: 0.45, heightPct: 90.17 }
          }
        },
        {
          index: "03",
          nameZh: "浅底文档版权与社区页脚",
          nameEn: "Light Docs Footer",
          layoutZh: "浅底多列格",
          layoutEn: "Light Sitemap",
          noteZh: "底部以清爽白底细线分隔社区论坛、GitHub 仓库、安全反馈与法务链接。",
          noteEn: "Clean hairline-separated footer linking community forums, GitHub, security reporting, and legal notices.",
          bounds: {
            desktop: { topPct: 93.22, heightPct: 6.78 },
            mobile: { topPct: 90.62, heightPct: 9.38 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "teleport-sec-01",
      index: "01",
      nameZh: "星云深紫主导航顶栏",
      nameEn: "Cosmic Indigo Top Header",
      selector: "<header>",
      bbox: "1440 × 117px (y: 0px)",
      img: "/catalog/teleport/sections/01-header.webp",
      noteZh: "117px 深空靛紫透明头部区域，左置 Teleport 齿轮字标，右置浅色描边与高对比行动按钮。",
      noteEn: "117px cosmic-indigo header featuring the gear wordmark left and crisp outlined/solid action buttons right."
    },
    {
      id: "teleport-sec-02",
      index: "02",
      nameZh: "节点网络首屏与客户标志带",
      nameEn: "Node Mesh Hero & Logo Strip",
      selector: "<section>",
      bbox: "1440 × 781px (y: 117px)",
      img: "/catalog/teleport/sections/02-section.webp",
      noteZh: "64px 轻朗大标题居中叠加紫色星云拓扑图，下方无缝过渡至白底单色企业客户标志条。",
      noteEn: "64px centered headline over a glowing violet node topology leading into a clean white enterprise logo strip."
    },
    {
      id: "teleport-sec-03",
      index: "03",
      nameZh: "暗褐碎片化风险警示带",
      nameEn: "Dark Espresso Risk Band",
      selector: "<section>",
      bbox: "1440 × 714px (y: 898px)",
      img: "/catalog/teleport/sections/03-section.webp",
      noteZh: "突然切换至 #1E1717 深暖褐背景，借由低饱和红点拓扑视觉强调静态密钥泛滥隐患。",
      noteEn: "Deliberate shift to #1E1717 warm espresso paired with sparse crimson nodes framing the credential sprawl problem."
    },
    {
      id: "teleport-sec-04",
      index: "04",
      nameZh: "白底统一身份三层架构",
      nameEn: "White Unified Identity Layer",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1612px)",
      img: "/catalog/teleport/sections/04-section.webp",
      noteZh: "回归纯白高可读画布，清晰展示面向人类工程师、机器服务与 AI 智能体的统一认证层。",
      noteEn: "Crisp white surface illustrating unified identity enforcement across human engineers, machines, and AI agents."
    },
    {
      id: "teleport-sec-05",
      index: "05",
      nameZh: "无凭证等轴紫底架构图",
      nameEn: "Isometric Zero-Credential Stack",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2762px)",
      img: "/catalog/teleport/sections/05-section.webp",
      noteZh: "深紫 #281E60 与白底交错切分，左侧阐明短时证书优势，右侧以立体层叠图呈现零密钥信任链。",
      noteEn: "High-contrast violet (#281E60) band contrasting short-lived certificate copy against an isometric stacked diagram."
    },
    {
      id: "teleport-sec-06",
      index: "06",
      nameZh: "紫底三列成效数据指标带",
      nameEn: "Violet 3-Column Metrics Strip",
      selector: "<section>",
      bbox: "1440 × 694px (y: 3645px)",
      img: "/catalog/teleport/sections/06-section.webp",
      noteZh: "100%、95% 与 80% 三组大号数据横跨深紫背景，辅以 20% 透明淡紫细线分隔出清晰数据节奏。",
      noteEn: "Oversized 100%, 95%, and 80% impact figures anchored across deep indigo with 20% lavender hairline dividers."
    }
  ],
  measuredColors: [
    {
      roleZh: "浅灰内容过渡画布",
      roleEn: "Soft Light Surface",
      cssVar: "--brand-surface",
      hex: "#F8F8F8",
      share: "28.1%"
    },
    {
      roleZh: "深空靛紫主暗底",
      roleEn: "Cosmic Indigo Dark Canvas",
      cssVar: "--brand-dark-canvas",
      hex: "#0C143D",
      share: "22.5%"
    },
    {
      roleZh: "文档与核心纯白底",
      roleEn: "Primary White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "19.5%"
    },
    {
      roleZh: "警示叙事深暖褐底",
      roleEn: "Espresso Warning Band",
      cssVar: "--brand-espresso",
      hex: "#1E1717",
      share: "18.3%"
    },
    {
      roleZh: "皇室紫强调区块面",
      roleEn: "Royal Violet Surface",
      cssVar: "--brand-violet-surface",
      hex: "#281E60",
      share: "5.5%"
    },
    {
      roleZh: "品牌主紫行动色",
      roleEn: "Teleport Primary Purple",
      cssVar: "--brand-accent-light",
      hex: "#512FC9",
      share: "3.0%"
    },
    {
      roleZh: "暗底电青高光强调",
      roleEn: "Electric Cyan Highlight",
      cssVar: "--brand-accent",
      hex: "#13C5E0",
      share: "1.7%"
    },
    {
      roleZh: "淡紫眉标与边线色",
      roleEn: "Lavender Eyebrow & Rule",
      cssVar: "--brand-lavender",
      hex: "#C4A9FF",
      share: "1.4%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Lato",
      freeAlternative: "Inter",
      size: "64px",
      weight: "400",
      lineHeight: "68px (1.06)",
      tracking: "-0.01em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 64px; font-weight: 400; line-height: 1.06; letter-spacing: -0.01em; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Lato",
      freeAlternative: "Inter",
      size: "56px",
      weight: "400",
      lineHeight: "68px (1.21)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 56px; font-weight: 400; line-height: 1.21;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Lato",
      freeAlternative: "Inter",
      size: "28px",
      weight: "400",
      lineHeight: "38px (1.36)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 28px; font-weight: 400; line-height: 1.36;"
    },
    {
      level: "Eyebrow & Telemetry",
      detectedFamily: "Lato",
      freeAlternative: "IBM Plex Mono",
      size: "14px",
      weight: "400",
      lineHeight: "20px (1.43)",
      tracking: "0.06em",
      cssSnippet: "font-family: \"IBM Plex Mono\", ui-monospace, monospace; font-size: 13px; font-weight: 400; letter-spacing: 0.06em; text-transform: uppercase; color: #C4A9FF;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "品牌特色对角切角主按钮",
      targetEn: "Asymmetric Chamfered CTA",
      radius: "0px 12px",
      border: "1px solid rgba(81, 47, 201, 0.2)",
      shadow: "none",
      extra: "height: 46px · padding: 0 28px · bg: #512FC9",
      cssSnippet: "height: 46px; padding: 0 28px; border-radius: 0 12px 0 12px; background: #512FC9; color: #FFFFFF; font-size: 15px; font-weight: 500;"
    },
    {
      targetZh: "基础设施能力淡紫细框卡",
      targetEn: "Lavender-Bordered Module Card",
      radius: "8px",
      border: "1px solid rgba(214, 195, 255, 0.25)",
      shadow: "none",
      extra: "surface: #FFFFFF (light) / #281E60 (dark)",
      cssSnippet: "background: #281E60; border: 1px solid rgba(214, 195, 255, 0.25); border-radius: 8px;"
    },
    {
      targetZh: "吸顶主导航与文档顶栏",
      targetEn: "Global & Docs Top Header",
      radius: "0px",
      border: "1px solid rgba(214, 195, 255, 0.14)",
      shadow: "none",
      extra: "height: 80px (home) / 72px (docs)",
      cssSnippet: "height: 72px; background: #0C143D; border-bottom: 1px solid rgba(214, 195, 255, 0.14);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "皇室紫切角主按钮（Learn More）",
      targetEn: "Royal Purple Asymmetric CTA",
      restBg: "#512FC9",
      restBorder: "#512FC9",
      restColor: "#FFFFFF",
      hoverBg: "#6442DE",
      hoverBorder: "#6442DE",
      hoverColor: "#FFFFFF",
      transition: "250ms ease-in-out",
      cssSnippet: ".tp-btn-primary { background: #512FC9; color: #FFFFFF; border-radius: 0 12px; transition: background-color 250ms ease-in-out; }\n.tp-btn-primary:hover { background: #6442DE; }"
    },
    {
      targetZh: "暗底电青高对比次级按钮",
      targetEn: "Electric Cyan Dark CTA",
      restBg: "#13C5E0",
      restBorder: "#13C5E0",
      restColor: "#06102A",
      hoverBg: "#39D4EC",
      hoverBorder: "#39D4EC",
      hoverColor: "#06102A",
      transition: "200ms ease",
      cssSnippet: ".tp-btn-cyan { background: #13C5E0; color: #06102A; border-radius: 0 12px; transition: background-color 200ms ease; }\n.tp-btn-cyan:hover { background: #39D4EC; }"
    },
    {
      targetZh: "淡紫细边架构与文档卡片",
      targetEn: "Lavender Outlined Card",
      restBg: "#151D4E",
      restBorder: "#382E7A",
      restColor: "#FFFFFF",
      hoverBg: "#281E60",
      hoverBorder: "#C4A9FF",
      hoverColor: "#FFFFFF",
      transition: "220ms ease",
      cssSnippet: ".tp-card { background: #151D4E; border: 1px solid #382E7A; border-radius: 8px; transition: all 220ms ease; }\n.tp-card:hover { background: #281E60; border-color: #C4A9FF; }"
    }
  ]
};
