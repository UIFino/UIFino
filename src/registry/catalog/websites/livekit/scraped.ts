import type { CatalogScrapedData } from "@/core/design-md";

export const livekitScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1354px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://livekit.io/",
      desktopImg: "/catalog/livekit/pages/home-desktop.webp",
      mobileImg: "/catalog/livekit/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "暗黑毛玻璃全局顶栏",
          nameEn: "Blur Dark Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "114px 高（含微细公告顶栏与 77px 毛玻璃导航），右侧配 GitHub Star 计数与青色主按钮。",
          noteEn: "Translucent blurred navigation pairing the LiveKit wordmark, GitHub stars, and cyan primary CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.72 },
            mobile: { topPct: 0, heightPct: 1.13 }
          }
        },
        {
          index: "02",
          nameZh: "语音与具身智能体首屏",
          nameEn: "Voice AI Hero Stage",
          layoutZh: "左文右动效",
          layoutEn: "Hero Stage",
          noteZh: "纯黑舞台呈 48px 轻字重标题与双按钮，紧凑衔接实时 AI 客户徽标栏。",
          noteEn: "48px light-weight headline on obsidian void followed by crisp enterprise trust marks.",
          bounds: {
            desktop: { topPct: 1.72, heightPct: 12.13 },
            mobile: { topPct: 1.13, heightPct: 11.46 }
          }
        },
        {
          index: "03",
          nameZh: "实时声波球交互演示",
          nameEn: "Live Audio Orb Demo",
          layoutZh: "双栏互动框",
          layoutEn: "Split Demo",
          noteZh: "左栏切换智能体预设与状态，右栏呈现电青光晕 3D 实时语音球体。",
          noteEn: "Interactive split card pairing voice agent presets with a glowing cyan audio orb.",
          bounds: {
            desktop: { topPct: 13.85, heightPct: 9.23 },
            mobile: { topPct: 12.59, heightPct: 10.36 }
          }
        },
        {
          index: "04",
          nameZh: "快速构建语音代码区",
          nameEn: "Quickstart Code Band",
          layoutZh: "代码配说明",
          layoutEn: "Code Split",
          noteZh: "左侧列出实时低延迟优势，右侧嵌入带语法高亮的 Python/JS 快速接入示例。",
          noteEn: "Concise value points paired with live syntax-highlighted agent SDK snippets.",
          bounds: {
            desktop: { topPct: 23.08, heightPct: 11.17 },
            mobile: { topPct: 22.95, heightPct: 16.45 }
          }
        },
        {
          index: "05",
          nameZh: "全栈语音 AI 能力矩阵",
          nameEn: "Voice AI Stack Band",
          layoutZh: "标签切换栏",
          layoutEn: "Tabbed Stack",
          noteZh: "细线框架拆解 STT、LLM、TTS、WebRTC 传输与可观测能力模块。",
          noteEn: "Hairline tabs organizing STT, LLM, TTS, transport, and observability layers.",
          bounds: {
            desktop: { topPct: 34.25, heightPct: 12.1 },
            mobile: { topPct: 39.4, heightPct: 6.56 }
          }
        },
        {
          index: "06",
          nameZh: "实时传输工作原理图",
          nameEn: "Architecture Diagram",
          layoutZh: "流程示意框",
          layoutEn: "Flow Diagram",
          noteZh: "以极细几何箭头与暗青节点清晰呈现低延迟全球边缘节点路由。",
          noteEn: "Fine-line dark diagram mapping global edge media routing and agent pipelines.",
          bounds: {
            desktop: { topPct: 46.35, heightPct: 10.7 },
            mobile: { topPct: 45.96, heightPct: 6.32 }
          }
        },
        {
          index: "07",
          nameZh: "企业级保障与深黑页脚",
          nameEn: "Enterprise & Footer",
          layoutZh: "多格接页脚",
          layoutEn: "Grid + Footer",
          noteZh: "涵盖全球节点分布弧线图、合规信任徽标、Ready to build 召唤及多栏暗黑页脚。",
          noteEn: "Global edge globe visual, security compliance marks, closing CTA, and multi-column dark footer.",
          bounds: {
            desktop: { topPct: 57.05, heightPct: 42.95 },
            mobile: { topPct: 52.28, heightPct: 47.72 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://livekit.io/pricing",
      desktopImg: "/catalog/livekit/pages/pricing-desktop.webp",
      mobileImg: "/catalog/livekit/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "暗黑毛玻璃全局顶栏",
          nameEn: "Blur Dark Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "与首页一致的半透明毛玻璃导航栏。",
          noteEn: "Consistent blurred dark navigation header across pricing.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.42 },
            mobile: { topPct: 0, heightPct: 0.62 }
          }
        },
        {
          index: "02",
          nameZh: "分级套餐概览卡片",
          nameEn: "Tier Summary Cards",
          layoutZh: "四列卡片格",
          layoutEn: "4-Col Tiers",
          noteZh: "展示 Build、Ship、Scale 与 Enterprise 套餐及青色高亮主推卡。",
          noteEn: "Four-tier comparison cards with subtle cyan border highlighting.",
          bounds: {
            desktop: { topPct: 1.42, heightPct: 18.45 },
            mobile: { topPct: 0.62, heightPct: 22.99 }
          }
        },
        {
          index: "03",
          nameZh: "细粒度用量对账矩阵",
          nameEn: "Usage Pricing Matrix",
          layoutZh: "多组表格行",
          layoutEn: "Spec Matrix",
          noteZh: "详尽拆解语音时长、带宽、视频帧率、电话号码与并发配额计费项。",
          noteEn: "Detailed line-item matrix covering agent minutes, bandwidth, telephony, and concurrency.",
          bounds: {
            desktop: { topPct: 19.87, heightPct: 59.63 },
            mobile: { topPct: 23.61, heightPct: 59.79 }
          }
        },
        {
          index: "04",
          nameZh: "常见问题与召唤横幅",
          nameEn: "FAQ & Closing CTA",
          layoutZh: "问答接召唤",
          layoutEn: "FAQ + CTA",
          noteZh: "折叠式计费说明后衔接 Ready to build 双按钮引导。",
          noteEn: "Accordion billing FAQs bridging into the Ready to build CTA strip.",
          bounds: {
            desktop: { topPct: 79.5, heightPct: 13.03 },
            mobile: { topPct: 83.4, heightPct: 7.33 }
          }
        },
        {
          index: "05",
          nameZh: "深黑多栏站点页脚",
          nameEn: "Dark Sitemap Footer",
          layoutZh: "深色多列格",
          layoutEn: "Dark Footer",
          noteZh: "完整收录产品、开发文档、社区与合规声明。",
          noteEn: "Multi-column dark footer indexing products, docs, community, and legal notices.",
          bounds: {
            desktop: { topPct: 92.53, heightPct: 7.47 },
            mobile: { topPct: 90.73, heightPct: 9.27 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "lk-sec-01",
      index: "01",
      nameZh: "暗黑毛玻璃全局顶栏",
      nameEn: "Blurred Dark Header",
      selector: "<header>",
      bbox: "1440 × 114px (y: 0px)",
      img: "/catalog/livekit/sections/01-header.webp",
      noteZh: "114px 高的暗黑顶栏含公告条、LiveKit 标、GitHub 计数与青色主按钮。",
      noteEn: "114px dark header combining announcement strip, wordmark, GitHub stars, and cyan CTA."
    },
    {
      id: "lk-sec-02",
      index: "02",
      nameZh: "实时语音智能体首屏",
      nameEn: "Voice AI Hero Section",
      selector: "<div>",
      bbox: "1440 × 672px (y: 114px)",
      img: "/catalog/livekit/sections/02-div.webp",
      noteZh: "48px 轻字重无衬线标题搭配克制 4px 按钮与电青暗光氛围。",
      noteEn: "48px light-weight headline framed by 4px controls and subtle cyan ambiance."
    },
    {
      id: "lk-sec-03",
      index: "03",
      nameZh: "企业客户信任徽标带",
      nameEn: "Customer Logo Ribbon",
      selector: "<div>",
      bbox: "1440 × 130px (y: 786px)",
      img: "/catalog/livekit/sections/03-div.webp",
      noteZh: "单色冷灰徽标整齐排列于 1px 细线框内。",
      noteEn: "Monochrome customer emblems aligned along a clean hairline ribbon."
    },
    {
      id: "lk-sec-04",
      index: "04",
      nameZh: "实时语音光球演示面板",
      nameEn: "Live Audio Orb Showcase",
      selector: "<div>",
      bbox: "1440 × 610px (y: 916px)",
      img: "/catalog/livekit/sections/04-div.webp",
      noteZh: "暗黑细框面板右侧点亮发光蓝青 3D 语音球体。",
      noteEn: "Hairline-framed demo spotlighting the radiant cyan 3D voice orb."
    },
    {
      id: "lk-sec-05",
      index: "05",
      nameZh: "快速接入语音代码分屏",
      nameEn: "Quickstart Code Walkthrough",
      selector: "<div>",
      bbox: "1440 × 739px (y: 1526px)",
      img: "/catalog/livekit/sections/05-div.webp",
      noteZh: "等宽代码窗口展示极简 Agent 会话启动逻辑。",
      noteEn: "Clean monospace terminal preview showing minimal voice agent setup."
    },
    {
      id: "lk-sec-06",
      index: "06",
      nameZh: "全栈语音 AI 标签面板",
      nameEn: "Voice AI Stack Tabs",
      selector: "<section>",
      bbox: "1440 × 800px (y: 2265px)",
      img: "/catalog/livekit/sections/06-section.webp",
      noteZh: "梳理语音识别、推理与合成的一体化实时链路。",
      noteEn: "Structured overview of real-time STT, reasoning, and synthesis components."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯黑主画布背景",
      roleEn: "Obsidian Void Canvas",
      cssVar: "--lk-canvas",
      hex: "#070707",
      share: "98.1%"
    },
    {
      roleZh: "暗青环境光晕底",
      roleEn: "Deep Cyan Ambient",
      cssVar: "--lk-ambient",
      hex: "#051518",
      share: "0.9%"
    },
    {
      roleZh: "1px 深灰网格边框",
      roleEn: "Hairline Grid Border",
      cssVar: "--lk-border",
      hex: "#202020",
      share: "28 nodes"
    },
    {
      roleZh: "电青信号核心强调",
      roleEn: "Signal Cyan Accent",
      cssVar: "--lk-cyan",
      hex: "#20D5F9",
      share: "0.5%"
    },
    {
      roleZh: "纯净白标题主墨色",
      roleEn: "Primary White Ink",
      cssVar: "--lk-ink",
      hex: "#FFFFFF",
      share: "64 nodes"
    },
    {
      roleZh: "银灰正文辅助文字",
      roleEn: "Silver Muted Copy",
      cssVar: "--lk-muted",
      hex: "#B2B2B2",
      share: "217 nodes"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Public Sans",
      freeAlternative: "Space Grotesk",
      size: "48px",
      weight: "300",
      lineHeight: "48px (1.00)",
      tracking: "-1.2px",
      cssSnippet:
        'font-family: "Space Grotesk", system-ui, sans-serif; font-size: 48px; font-weight: 300; line-height: 1; letter-spacing: -1.2px; color: #FFFFFF;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Public Sans",
      freeAlternative: "Space Grotesk",
      size: "36px",
      weight: "300",
      lineHeight: "40px (1.11)",
      tracking: "-0.9px",
      cssSnippet:
        'font-family: "Space Grotesk", system-ui, sans-serif; font-size: 36px; font-weight: 300; line-height: 1.11; letter-spacing: -0.9px; color: #FFFFFF;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Public Sans",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet:
        'font-family: "Inter", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #B2B2B2;'
    },
    {
      level: "Code & Meta",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "400",
      lineHeight: "18px (1.50)",
      tracking: "normal",
      cssSnippet:
        'font-family: "JetBrains Mono", monospace; font-size: 12px; font-weight: 400; line-height: 1.5; color: #B2B2B2;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "毛玻璃顶部导航栏",
      targetEn: "Blurred Dark Navbar",
      radius: "0px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "height: 77px · backdrop-filter: blur(16px)",
      cssSnippet:
        "height: 77px; background: rgba(7,7,7,0.75); backdrop-filter: blur(16px);"
    },
    {
      targetZh: "锐利 4px 主操作按钮",
      targetEn: "4px Primary Action Button",
      radius: "4px",
      border: "1px solid rgba(204,204,204,0.06)",
      shadow: "none",
      extra: "height: 34px · padding: 0 12px · bg: #20D5F9",
      cssSnippet:
        "height: 34px; padding: 0 12px; border-radius: 4px; background: #20D5F9; color: #041A20; font-weight: 500;"
    },
    {
      targetZh: "1px 网格细框容器",
      targetEn: "Hairline Spec Container",
      radius: "4px",
      border: "1px solid #202020",
      shadow: "none",
      extra: "max-width: 1354px · background: #070707",
      cssSnippet:
        "max-width: 1354px; border: 1px solid #202020; border-radius: 4px; background: #070707;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "电青主行动按钮",
      targetEn: "Cyan Primary CTA",
      restBg: "#20D5F9",
      restBorder: "transparent",
      restColor: "#041A20",
      hoverBg: "#4FE0FC",
      hoverBorder: "transparent",
      hoverColor: "#041A20",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet:
        ".lk-btn { background: #20D5F9; color: #041A20; border-radius: 4px; transition: background-color 150ms ease; }\n.lk-btn:hover { background: #4FE0FC; }"
    },
    {
      targetZh: "暗灰描边次级按钮",
      targetEn: "Hairline Ghost Button",
      restBg: "transparent",
      restBorder: "#202020",
      restColor: "#CCCCCC",
      hoverBg: "#1A1A1A",
      hoverBorder: "#20D5F9",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet:
        ".lk-ghost { border: 1px solid #202020; color: #CCCCCC; border-radius: 4px; }\n.lk-ghost:hover { background: #1A1A1A; border-color: #20D5F9; color: #FFFFFF; }"
    }
  ]
};
