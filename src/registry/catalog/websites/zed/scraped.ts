import type { CatalogScrapedData } from "@/core/design-md";

export const zedScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1120px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://zed.dev/",
      desktopImg: "/catalog/zed/pages/home-desktop.webp",
      mobileImg: "/catalog/zed/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "暖纸顶栏导航",
          nameEn: "Warm Paper Topbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "57px 暖米灰顶栏配 1px 细底线，承载蓝黑 Zed 徽标、产品与文档链接及右侧注册按钮。",
          noteEn: "Crisp 57px warm-paper header with a 1px hairline rule housing the Zed mark, nav links, and subtle beveled Sign up button.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.95 },
            mobile: { topPct: 0, heightPct: 0.61 }
          }
        },
        {
          index: "02",
          nameZh: "衬线首屏与编辑器实拍",
          nameEn: "Serif Hero & Editor UI",
          layoutZh: "居中主视觉",
          layoutEn: "Hero + App UI",
          noteZh: "以轻量 IBM Plex Serif 标题搭配精密工程图纸网格背景与高保真 Zed 多人协作编辑器界面。",
          noteEn: "Refined light-weight IBM Plex Serif title floating above architectural drafting lines and a high-fidelity Zed editor mockup.",
          bounds: {
            desktop: { topPct: 0.95, heightPct: 12.2 },
            mobile: { topPct: 0.61, heightPct: 11.54 }
          }
        },
        {
          index: "03",
          nameZh: "研发团队徽标带",
          nameEn: "Trusted Teams Strip",
          layoutZh: "居中徽标行",
          layoutEn: "Logo Strip",
          noteZh: "极简单色灰阶横排展示全球顶级工程团队徽标。",
          noteEn: "Muted grayscale logo bar highlighting world-class engineering teams using Zed.",
          bounds: {
            desktop: { topPct: 13.15, heightPct: 4.34 },
            mobile: { topPct: 12.15, heightPct: 3.09 }
          }
        },
        {
          index: "04",
          nameZh: "代理协作与性能卡片",
          nameEn: "Agents & Craft Showcase",
          layoutZh: "双栏网格卡",
          layoutEn: "2-Col Grid",
          noteZh: "细致展示面向 AI Agent 的协同代码库界面、GPU 加速渲染细节与多线程工作流。",
          noteEn: "Paired editorial panels illustrating agent-native collaboration, GPU-accelerated rendering, and native Rust speed.",
          bounds: {
            desktop: { topPct: 17.49, heightPct: 26.94 },
            mobile: { topPct: 15.24, heightPct: 26.37 }
          }
        },
        {
          index: "05",
          nameZh: "工具矩阵与扩展生态",
          nameEn: "Tools & Extensions Grid",
          layoutZh: "徽标加卡片",
          layoutEn: "Icons + Cards",
          noteZh: "呈现 Tree-sitter、GPUI 等开源组件口碑及活跃的插件图标阵列。",
          noteEn: "Spotlights Zed Industries' open-source lineage and a structured icon bar of community language extensions.",
          bounds: {
            desktop: { topPct: 44.43, heightPct: 21.73 },
            mobile: { topPct: 41.61, heightPct: 19.09 }
          }
        },
        {
          index: "06",
          nameZh: "博客动态与深炭页脚",
          nameEn: "Latest News & Dark Footer",
          layoutZh: "图文加页脚",
          layoutEn: "Blog + Footer",
          noteZh: "底部精选 GPUI / DeltaDB 等工程长文卡片，无缝衔接深炭黑页脚。",
          noteEn: "Engineering blog cards featuring GPUI and technical deep dives closing into a dark footer.",
          bounds: {
            desktop: { topPct: 66.16, heightPct: 33.84 },
            mobile: { topPct: 60.7, heightPct: 39.3 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://zed.dev/pricing",
      desktopImg: "/catalog/zed/pages/pricing-desktop.webp",
      mobileImg: "/catalog/zed/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "暖纸顶栏导航",
          nameEn: "Warm Paper Topbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "复用 57px 暖米灰导航栏与快捷键风格注册按钮。",
          noteEn: "Shared 57px warm-paper header with keycap-style action button.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.26 },
            mobile: { topPct: 0, heightPct: 0.77 }
          }
        },
        {
          index: "02",
          nameZh: "定价标题与方案卡片",
          nameEn: "Pricing Title & Tiers",
          layoutZh: "三列网格卡",
          layoutEn: "3-Col Tiers",
          noteZh: "在图纸细网格画布上清晰并排 Personal、Pro 与团队版本定价对比。",
          noteEn: "Drafting-paper grid hosting Personal, Pro, and Enterprise tier comparison cards.",
          bounds: {
            desktop: { topPct: 1.26, heightPct: 18.58 },
            mobile: { topPct: 0.77, heightPct: 20.85 }
          }
        },
        {
          index: "03",
          nameZh: "全量权益明细表",
          nameEn: "Feature Comparison Matrix",
          layoutZh: "单栏数据表",
          layoutEn: "Data Matrix",
          noteZh: "高密度发丝细线表格逐项核对 AI 模型额度、协作功能与企业安全管控。",
          noteEn: "Dense hairline-ruled comparison table detailing model quotas, multiplayer limits, and enterprise SSO.",
          bounds: {
            desktop: { topPct: 19.84, heightPct: 51.37 },
            mobile: { topPct: 21.62, heightPct: 52.44 }
          }
        },
        {
          index: "04",
          nameZh: "团队管控与下载引导",
          nameEn: "Org Controls & Download",
          layoutZh: "居中引导带",
          layoutEn: "CTA Band",
          noteZh: "面向组织的权限说明衔接极简“Daily drive with Zed”下载卡片。",
          noteEn: "Enterprise control pitch followed by the crisp 'Daily drive with Zed' download prompt.",
          bounds: {
            desktop: { topPct: 71.21, heightPct: 14.79 },
            mobile: { topPct: 74.06, heightPct: 9.93 }
          }
        },
        {
          index: "05",
          nameZh: "高饱和钴蓝页脚",
          nameEn: "Cobalt Blue Footer",
          layoutZh: "撞色多列尾",
          layoutEn: "Blue Footer",
          noteZh: "定价页底部突然切换至标志性工程钴蓝（#1C398E）反白多列索引，记忆点极强。",
          noteEn: "Dramatic high-contrast cobalt-blue (#1C398E) multi-column footer closing the pricing experience.",
          bounds: {
            desktop: { topPct: 86, heightPct: 14 },
            mobile: { topPct: 83.99, heightPct: 16.01 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "zed-sec-01",
      index: "01",
      nameZh: "暖纸工程风顶部导航",
      nameEn: "Warm Paper Navbar",
      selector: "<header>",
      bbox: "1440 × 57px (y: 0px)",
      img: "/catalog/zed/sections/01-header.webp",
      noteZh: "57px 紧凑微暖纸白顶栏配按键内阴影注册按钮，极具精密工具手感。",
      noteEn: "Compact 57px warm-paper header featuring tactile keycap-beveled action buttons."
    },
    {
      id: "zed-sec-02",
      index: "02",
      nameZh: "细衬线首屏与编辑器界面",
      nameEn: "Serif Hero & Live Editor",
      selector: "<section>",
      bbox: "1440 × 735px (y: 57px)",
      img: "/catalog/zed/sections/02-section.webp",
      noteZh: "IBM Plex Serif 轻字重标题与图纸十字线衬托高保真桌面编辑器画面。",
      noteEn: "Airy light-weight IBM Plex Serif typography over drafting lines framing the Zed IDE mockup."
    },
    {
      id: "zed-sec-03",
      index: "03",
      nameZh: "行业研发团队背书徽标",
      nameEn: "Trusted Engineering Logos",
      selector: "<section>",
      bbox: "1440 × 262px (y: 792px)",
      img: "/catalog/zed/sections/03-section.webp",
      noteZh: "低饱和单色网格陈列知名技术企业徽标。",
      noteEn: "Restrained monochrome row showcasing industry-leading engineering adopters."
    },
    {
      id: "zed-sec-04",
      index: "04",
      nameZh: "Agent 协同代码工作台",
      nameEn: "Agent Code Forge Panel",
      selector: "<section>",
      bbox: "1440 × 781px (y: 1054px)",
      img: "/catalog/zed/sections/04-section.webp",
      noteZh: "双栏精细网格展示共享 Agent 会话与实时多人编辑体验。",
      noteEn: "Architectural two-column showcase highlighting shared AI agent threads and live multiplayer editing."
    },
    {
      id: "zed-sec-05",
      index: "05",
      nameZh: "匠心性能与架构拆解",
      nameEn: "Craft & Performance Band",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1835px)",
      img: "/catalog/zed/sections/05-section.webp",
      noteZh: "以极细边框 #CBCDD3 纸感卡片分解 Rust 原生渲染与快捷键哲学。",
      noteEn: "Crisp #CBCDD3 hairline panels unpacking native Rust performance and keyboard-first ergonomics."
    },
    {
      id: "zed-sec-06",
      index: "06",
      nameZh: "开发者生态与扩展矩阵",
      nameEn: "Ecosystem & Extensions",
      selector: "<section>",
      bbox: "1440 × 540px (y: 2677px)",
      img: "/catalog/zed/sections/06-section.webp",
      noteZh: "简洁陈列编程语言图标矩阵与开源社区项目。",
      noteEn: "Neat monochrome extension grid reflecting Zed's fast-growing language ecosystem."
    }
  ],
  measuredColors: [
    {
      roleZh: "暖米纸白全局主画布",
      roleEn: "Warm Paper Canvas",
      cssVar: "--bg-canvas",
      hex: "#F7F7F4",
      share: "23.7%"
    },
    {
      roleZh: "次级暖灰卡片底面",
      roleEn: "Soft Warm Surface",
      cssVar: "--bg-surface",
      hex: "#F4F4F2",
      share: "19.6%"
    },
    {
      roleZh: "冷灰制图网格分隔面",
      roleEn: "Drafting Slate Gray",
      cssVar: "--bg-grid",
      hex: "#DCDCDD",
      share: "15.2%"
    },
    {
      roleZh: "深墨蓝炭正文主色",
      roleEn: "Deep Slate Ink",
      cssVar: "--text-primary",
      hex: "#242529",
      share: "14%"
    },
    {
      roleZh: "精锐钴蓝品牌点睛色",
      roleEn: "Zed Cobalt Accent",
      cssVar: "--color-accent",
      hex: "#1C398E",
      share: "3%"
    },
    {
      roleZh: "发丝边框金属冷灰",
      roleEn: "Hairline Rule Border",
      cssVar: "--border-rule",
      hex: "#CBCDD3",
      share: "4%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "IBM Plex Serif",
      freeAlternative: "Newsreader",
      size: "44.8px",
      weight: "340",
      lineHeight: "53.8px",
      tracking: "-0.9px",
      cssSnippet: "font-family: \"Newsreader\", serif; font-size: 44.8px; font-weight: 400; letter-spacing: -0.9px; line-height: 1.2;"
    },
    {
      level: "H2 Section",
      detectedFamily: "IBM Plex Serif",
      freeAlternative: "Newsreader",
      size: "25.6px",
      weight: "390",
      lineHeight: "32px",
      tracking: "normal",
      cssSnippet: "font-family: \"Newsreader\", serif; font-size: 25.6px; font-weight: 400; line-height: 1.25;"
    },
    {
      level: "Body Copy",
      detectedFamily: "IBM Plex Sans",
      freeAlternative: "IBM Plex Sans",
      size: "12px",
      weight: "400",
      lineHeight: "16px",
      tracking: "normal",
      cssSnippet: "font-family: \"IBM Plex Sans\", sans-serif; font-size: 12px; font-weight: 400; line-height: 1.33;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "ui-monospace",
      freeAlternative: "IBM Plex Mono",
      size: "11px",
      weight: "400",
      lineHeight: "15.7px",
      tracking: "-0.35px",
      cssSnippet: "font-family: \"IBM Plex Mono\", monospace; font-size: 11px; font-weight: 400; letter-spacing: -0.35px;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "暖纸发丝边导航栏",
      targetEn: "Drafting Paper Topbar",
      radius: "0px",
      border: "1px solid #DFE1DC",
      shadow: "none",
      cssSnippet: "height: 57px; background: #F7F7F4; border-bottom: 1px solid #DFE1DC;"
    },
    {
      targetZh: "微凹按键感注册按钮",
      targetEn: "Keycap Bevel CTA",
      radius: "4px",
      border: "1px solid #CBCDD3",
      shadow: "inset 0 -2px 0 rgba(121, 126, 134, 0.1)",
      cssSnippet: "height: 32px; border-radius: 4px; background: #FFFFFF; border: 1px solid #CBCDD3; box-shadow: inset 0 -2px 0 rgba(121,126,134,0.1);"
    },
    {
      targetZh: "工程制图分栏卡片",
      targetEn: "Architectural Panel Card",
      radius: "0px",
      border: "1px solid #CBCDD3",
      shadow: "none",
      cssSnippet: "border-radius: 0px; border: 1px solid #CBCDD3; background: #F7F7F4;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "按键感白底操作按钮",
      targetEn: "Keycap Action Button",
      restBg: "#FFFFFF",
      restBorder: "1px solid #CBCDD3",
      restColor: "#000000",
      hoverBg: "#F4F4F2",
      hoverBorder: "1px solid #9EA3AE",
      hoverColor: "#000000",
      transition: "all 150ms ease",
      cssSnippet: ".btn:hover { background: #F4F4F2; border-color: #9EA3AE; }"
    },
    {
      targetZh: "顶栏文字导航链接",
      targetEn: "Header Nav Item",
      restBg: "transparent",
      restBorder: "none",
      restColor: "#393B43",
      hoverBg: "transparent",
      hoverBorder: "none",
      hoverColor: "#1C398E",
      transition: "color 150ms ease",
      cssSnippet: "nav a:hover { color: #1C398E; }"
    }
  ]
};
