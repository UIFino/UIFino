import type { CatalogScrapedData } from "@/core/design-md";

export const novuScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1344px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://novu.co/",
      desktopImg: "/catalog/novu/pages/home-desktop.jpg",
      mobileImg: "/catalog/novu/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纯黑极简顶部导航栏",
          nameEn: "Minimal Black Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 64px，#000000 纯黑底板承托白色 Novu 圆形徽标、五项主频道与 GitHub / 注册操作入口。",
          noteEn: "64px #000000 global navbar pairing the white Novu circular emblem with 5 concise route links and primary sign-up actions.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.56 },
            mobile: { topPct: 0, heightPct: 0.41 }
          }
        },
        {
          index: "02",
          nameZh: "电紫光弧首屏主视觉",
          nameEn: "Violet Arc Hero Stage",
          layoutZh: "居中光弧",
          layoutEn: "Arc Hero",
          noteZh: "60px 轻字重（400）Inter 紧密负字距（-2.4px）主标题浮于暗紫星弧之上，配 npx novu connect 安装指令与双操作按钮。",
          noteEn: "60px light-weight (400) tightly tracked (-2.4px) Inter headline above a luminous #7D52F4 violet horizon arc, CLI command, and dual CTAs.",
          bounds: {
            desktop: { topPct: 0.56, heightPct: 10.06 },
            mobile: { topPct: 0.41, heightPct: 5.68 }
          }
        },
        {
          index: "03",
          nameZh: "嵌入式收件箱演示工作台",
          nameEn: "In-App Inbox Component Stage",
          layoutZh: "双栏演示框",
          layoutEn: "UI Showcase",
          noteZh: "在 #0E0C17 深紫黑外框内嵌真实通知收件箱界面与代码配置切换面板，直观展现开箱即用体验。",
          noteEn: "Framed #0E0C17 dark-violet stage pairing an interactive in-app Inbox preview with live integration snippets.",
          bounds: {
            desktop: { topPct: 10.62, heightPct: 9.52 },
            mobile: { topPct: 6.09, heightPct: 8.47 }
          }
        },
        {
          index: "04",
          nameZh: "双模式通信架构卡片组",
          nameEn: "Dual-Mode Architecture Cards",
          layoutZh: "双栏对比卡",
          layoutEn: "2-Col Cards",
          noteZh: "并排阐述面向产品用户的 Notify 模式与面向 AI 智能体的 Agent Communication 双向通信能力。",
          noteEn: "Side-by-side comparison contrasting product notification delivery against bidirectional AI agent messaging.",
          bounds: {
            desktop: { topPct: 20.14, heightPct: 8.96 },
            mobile: { topPct: 14.56, heightPct: 8.72 }
          }
        },
        {
          index: "05",
          nameZh: "通知中心核心特性矩阵",
          nameEn: "Notify Feature Bento Grid",
          layoutZh: "双列矩阵格",
          layoutEn: "Bento Grid",
          noteZh: "以 1px #292B32 深灰细框分割多张深底功能卡片，覆盖偏好设置、速率限制、消息聚合与多租户支持。",
          noteEn: "1px #292B32 hairline-ruled bento tiles showcasing user preferences, digests, rate limits, and multi-tenant workflows.",
          bounds: {
            desktop: { topPct: 29.1, heightPct: 12.35 },
            mobile: { topPct: 23.28, heightPct: 7.92 }
          }
        },
        {
          index: "06",
          nameZh: "多渠道通信与智能体基建",
          nameEn: "Multi-Channel Agent Infra",
          layoutZh: "图标加卡片",
          layoutEn: "Channels + Grid",
          noteZh: "串联 Email、SMS、Push、Slack、WhatsApp、Telegram 与 Microsoft Teams 统一 API 路由拓扑。",
          noteEn: "Unified omnichannel delivery diagrams bridging Email, SMS, Push, Slack, WhatsApp, Teams, and Telegram.",
          bounds: {
            desktop: { topPct: 41.45, heightPct: 20.55 },
            mobile: { topPct: 31.2, heightPct: 27.8 }
          }
        },
        {
          index: "07",
          nameZh: "消息吞吐量指标与证言区",
          nameEn: "Scale Metrics & Testimonials",
          layoutZh: "三指标加问",
          layoutEn: "Stats + FAQ",
          noteZh: "展示 1.5b 月消息量、40.5k GitHub Stars 等硬核等宽数字，辅以研发团队引述与常见问题。",
          noteEn: "Highlights tabular metrics (1.5b monthly messages, 40.5k stars) above customer quotes and concise FAQ rows.",
          bounds: {
            desktop: { topPct: 62.0, heightPct: 19.0 },
            mobile: { topPct: 59.0, heightPct: 21.0 }
          }
        },
        {
          index: "08",
          nameZh: "电紫光弧转化与多栏页脚",
          nameEn: "Closing Arc CTA & Footer",
          layoutZh: "光弧加五列",
          layoutEn: "CTA + 5-Col",
          noteZh: "底部再次呼应紫色星弧主视觉，底部以五栏深灰纯文字目录收束全站。",
          noteEn: "Echoes the luminous violet arc closing conversion band above a clean 5-column dark sitemap footer.",
          bounds: {
            desktop: { topPct: 81.0, heightPct: 19.0 },
            mobile: { topPct: 80.0, heightPct: 20.0 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新日志",
      titleEn: "Changelog",
      path: "/changelog/",
      url: "https://novu.co/changelog/",
      desktopImg: "/catalog/novu/pages/changelog-desktop.webp",
      mobileImg: "/catalog/novu/pages/changelog-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯黑极简顶部导航栏",
          nameEn: "Minimal Black Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 64px，保持跨频道一致的极黑顶栏定位。",
          noteEn: "64px #000000 global navbar consistent with the home landing page.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.19 },
            mobile: { topPct: 0, heightPct: 1.01 }
          }
        },
        {
          index: "02",
          nameZh: "更新日志主标题与副标",
          nameEn: "Changelog Hero Masthead",
          layoutZh: "居中标题带",
          layoutEn: "Masthead",
          noteZh: "简洁居中白色大标题配订阅提示与版本动态说明。",
          noteEn: "Clean centered white Changelog heading and release cadence subtitle.",
          bounds: {
            desktop: { topPct: 1.19, heightPct: 6.63 },
            mobile: { topPct: 1.01, heightPct: 4.17 }
          }
        },
        {
          index: "03",
          nameZh: "图文发布时间线卡片流",
          nameEn: "Visual Release Card Stream",
          layoutZh: "单列图文流",
          layoutEn: "Release Stream",
          noteZh: "依次展示 Signed subscriber tokens、Integration Store v2 与 Agent Inbox 等高清暗色配图与精炼发布说明。",
          noteEn: "Chronological stream showcasing Signed tokens, Integration Store v2, and Agent Inbox with dark visual previews.",
          bounds: {
            desktop: { topPct: 7.82, heightPct: 78.26 },
            mobile: { topPct: 5.18, heightPct: 67.35 }
          }
        },
        {
          index: "04",
          nameZh: "底部转化区与五栏页脚",
          nameEn: "Closing CTA & 5-Col Footer",
          layoutZh: "转化加五列",
          layoutEn: "CTA + 5-Col",
          noteZh: "承接 Free to start, ready to scale 横幅与五栏站点地图。",
          noteEn: "Free to start closing callout anchored by the standard 5-column dark footer.",
          bounds: {
            desktop: { topPct: 86.08, heightPct: 13.92 },
            mobile: { topPct: 72.53, heightPct: 27.47 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "novu-sec-01",
      index: "01",
      nameZh: "纯黑极简顶部导航栏",
      nameEn: "Minimal Black Header",
      selector: "<header>",
      bbox: "1440 × 64px (y: 0px)",
      img: "/catalog/novu/sections/01-header.webp",
      noteZh: "实测高 64px 纯黑底板，白色 Novu 圆标与五项导航间距宽松，右侧配备 GitHub Star 与主操作按钮。",
      noteEn: "Measured 64px #000000 header aligning the white Novu mark, 5 route links, GitHub count, and primary actions."
    },
    {
      id: "novu-sec-02",
      index: "02",
      nameZh: "电紫光弧首屏主视觉",
      nameEn: "Violet Horizon Arc Hero",
      selector: "<div>",
      bbox: "1440 × 840px (y: 64px)",
      img: "/catalog/novu/sections/02-div.webp",
      noteZh: "60px 轻字重紧凑白字标题叠于深紫光弧之上，以 npx novu connect 等宽命令直观引导开发者体验。",
      noteEn: "60px light-weight white headline framed over a glowing #7D52F4 horizon arc with CLI install prompt."
    },
    {
      id: "novu-sec-03",
      index: "03",
      nameZh: "通知收件箱组件演示舞台",
      nameEn: "In-App Inbox Component Stage",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1209px)",
      img: "/catalog/novu/sections/03-header.webp",
      noteZh: "展示真实暗色 Inbox 组件与实时样式定制器，强化开箱即用的工程效率。",
      noteEn: "Live dark Inbox preview paired with instant customization panels."
    },
    {
      id: "novu-sec-04",
      index: "04",
      nameZh: "双模式通信架构卡片组",
      nameEn: "Dual-Mode Platform Cards",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2293px)",
      img: "/catalog/novu/sections/04-header.webp",
      noteZh: "并排区隔产品通知与 AI 智能体双向通信两大核心能力，边框极细克制。",
      noteEn: "Side-by-side comparison presenting product notification and AI agent communication workflows."
    },
    {
      id: "novu-sec-05",
      index: "05",
      nameZh: "Notify 概览章节导语",
      nameEn: "Notify Overview Header",
      selector: "<section>",
      bbox: "1440 × 242px (y: 3314px)",
      img: "/catalog/novu/sections/05-header.webp",
      noteZh: "左对齐紧凑标题搭配冷静灰副标题，自然引出下方功能矩阵。",
      noteEn: "Left-aligned section header transitioning smoothly into the feature bento grid."
    },
    {
      id: "novu-sec-06",
      index: "06",
      nameZh: "无缝嵌入应用界面展示卡",
      nameEn: "Embedded Inbox Preview Card",
      selector: "<article>",
      bbox: "1440 × 492px (y: 3556px)",
      img: "/catalog/novu/sections/06-article.webp",
      noteZh: "深紫黑卡片呈现多主题通知中心自适应嵌入效果与 1px 细线边框。",
      noteEn: "Dark-violet framed card demonstrating theme-adaptable notification inbox embedding."
    }
  ],
  measuredColors: [
    {
      roleZh: "全局纯黑画布底",
      roleEn: "Pure Black Canvas",
      cssVar: "--brand-canvas",
      hex: "#000000",
      share: "80%"
    },
    {
      roleZh: "深夜靛蓝辅助底",
      roleEn: "Midnight Indigo Ground",
      cssVar: "--brand-surface",
      hex: "#05050B",
      share: "9%"
    },
    {
      roleZh: "暗紫卡片浮层底",
      roleEn: "Violet-Tinted Panel",
      cssVar: "--brand-elevated",
      hex: "#0E0C17",
      share: "5%"
    },
    {
      roleZh: "1px 暗灰结构边框",
      roleEn: "Hairline Card Border",
      cssVar: "--brand-border",
      hex: "#292B32",
      share: "2.5%"
    },
    {
      roleZh: "主标题纯亮白字",
      roleEn: "Primary White Ink",
      cssVar: "--brand-ink",
      hex: "#FFFFFF",
      share: "2%"
    },
    {
      roleZh: "正文说明冷银灰",
      roleEn: "Secondary Slate Copy",
      cssVar: "--brand-muted",
      hex: "#A3A6B2",
      share: "1%"
    },
    {
      roleZh: "电光紫品牌主强调",
      roleEn: "Electric Violet Accent",
      cssVar: "--brand-accent",
      hex: "#7D52F4",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "60px",
      weight: "400",
      lineHeight: "67.5px (1.12)",
      tracking: "-2.4px (-0.04em)",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 60px; font-weight: 400; line-height: 1.125; letter-spacing: -0.04em; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "48px",
      weight: "400",
      lineHeight: "54px (1.12)",
      tracking: "-1.92px (-0.04em)",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 48px; font-weight: 400; line-height: 1.125; letter-spacing: -0.04em; color: #FFFFFF;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "18px",
      weight: "400",
      lineHeight: "27px (1.50)",
      tracking: "-0.45px (-0.025em)",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 18px; font-weight: 400; line-height: 1.5; letter-spacing: -0.025em; color: #A3A6B2;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "ui-monospace",
      freeAlternative: "JetBrains Mono",
      size: "14px",
      weight: "400",
      lineHeight: "20px (1.43)",
      tracking: "-0.28px (-0.02em)",
      cssSnippet:
        "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 14px; font-variant-numeric: tabular-nums; color: #FFFFFF;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "电光紫主操作按钮",
      targetEn: "Electric Violet Primary CTA",
      radius: "6px",
      border: "1px solid #7D52F4",
      shadow: "0 0 0 0.5px #7D52F4",
      extra: "height: 36px · padding: 0 17px",
      cssSnippet:
        "height: 36px; padding: 0 17px; border-radius: 6px; background: #7D52F4; color: #FFFFFF; font-size: 13px; font-weight: 500;"
    },
    {
      targetZh: "暗紫黑细线特性卡片",
      targetEn: "Violet-Tinted Bento Card",
      radius: "12px",
      border: "1px solid #292B32",
      shadow: "none",
      extra: "background: #0E0C17",
      cssSnippet:
        "background: #0E0C17; border: 1px solid #292B32; border-radius: 12px;"
    },
    {
      targetZh: "纯黑极简顶部导航栏",
      targetEn: "Minimal Black Header",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 64px · background: #000000",
      cssSnippet: "height: 64px; background: #000000; border-bottom: none;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "电光紫实心主按钮（Verify now / Start）",
      targetEn: "Electric Violet CTA",
      restBg: "#7D52F4",
      restBorder: "#7D52F4",
      restColor: "#FFFFFF",
      hoverBg: "#8D66F6",
      hoverBorder: "#8D66F6",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet:
        ".novu-btn-primary { background: #7D52F4; color: #FFFFFF; border-radius: 6px; transition: background-color 150ms ease; }\n.novu-btn-primary:hover { background: #8D66F6; }"
    },
    {
      targetZh: "暗灰细线次级卡片与按钮",
      targetEn: "Dark Hairline Card Hover",
      restBg: "#0E0C17",
      restBorder: "#292B32",
      restColor: "#FFFFFF",
      hoverBg: "#151226",
      hoverBorder: "#7D52F4",
      hoverColor: "#FFFFFF",
      transition: "180ms ease-out",
      cssSnippet:
        ".novu-card { background: #0E0C17; border: 1px solid #292B32; border-radius: 12px; transition: border-color 180ms ease-out, background-color 180ms ease-out; }\n.novu-card:hover { background: #151226; border-color: #7D52F4; }"
    }
  ]
};
