import type { CatalogScrapedData } from "@/core/design-md";

export const replicateScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://replicate.com/",
      desktopImg: "/catalog/replicate/pages/home-desktop.webp",
      mobileImg: "/catalog/replicate/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "极简白底顶栏",
          nameEn: "Minimal White Header",
          layoutZh: "单行通栏",
          layoutEn: "Single-Row Bar",
          noteZh: "高度 112px，纯白画布左侧排布 Replicate 阶梯标，中部嵌入等宽快捷键检索框，右侧排列主频道与黑框操作入口。",
          noteEn: "112px height crisp white header featuring the stepped Replicate mark, keyboard search input, and sharp links.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.42 },
            mobile: { topPct: 0, heightPct: 0.89 }
          }
        },
        {
          index: "02",
          nameZh: "高饱和渐变首屏与沙盒",
          nameEn: "Gradient Hero & Playground",
          layoutZh: "双栏渐变台",
          layoutEn: "Gradient Stage",
          noteZh: "72px 粗体标题“Run AI with an API.”置入品红至明黄高能渐变框，内嵌可交互模型提示词与实时出图演示卡。",
          noteEn: "72px bold headline set inside a vivid magenta-to-amber gradient frame hosting a live interactive model card.",
          bounds: {
            desktop: { topPct: 1.42, heightPct: 13.41 },
            mobile: { topPct: 0.89, heightPct: 11.45 }
          }
        },
        {
          index: "03",
          nameZh: "开源模型社区画廊",
          nameEn: "Community Models Gallery",
          layoutZh: "徽标加三列",
          layoutEn: "Logos + 3-Col",
          noteZh: "单色开发者品牌行下方展开“Thousands of models contributed by our community”与 3 列视觉模型预览卡片网格。",
          noteEn: "Monochrome partner icons leading into a 3-column community model showcase with visual preview cards.",
          bounds: {
            desktop: { topPct: 14.83, heightPct: 14.37 },
            mobile: { topPct: 12.34, heightPct: 12.46 }
          }
        },
        {
          index: "04",
          nameZh: "信号红框分步调用演示",
          nameEn: "Red-Framed How It Works",
          layoutZh: "红框三段流",
          layoutEn: "Red-Framed Flow",
          noteZh: "整块白底外包粗实 #EA2804 信号红边框，纵向拆解 Run / Fine-tune / Deploy 三步代码片段与生成结果对比。",
          noteEn: "White canvas framed in bold #EA2804 signal-red borders detailing Run, Fine-tune, and Deploy code flows.",
          bounds: {
            desktop: { topPct: 29.2, heightPct: 26.8 },
            mobile: { topPct: 24.8, heightPct: 29.7 }
          }
        },
        {
          index: "05",
          nameZh: "深黑算力遥测面板",
          nameEn: "Dark Scale Telemetry Band",
          layoutZh: "深底遥测屏",
          layoutEn: "Dark Telemetry",
          noteZh: "反转为 #181818 深炭暗底展示“Scale on Replicate”，以高反差红线吞吐折线图、客户徽标与算力指标凸显弹性扩展。",
          noteEn: "High-contrast dark #181818 section with red throughput sparklines, enterprise logos, and autoscaling metrics.",
          bounds: {
            desktop: { topPct: 56, heightPct: 21.72 },
            mobile: { topPct: 54.5, heightPct: 26.99 }
          }
        },
        {
          index: "06",
          nameZh: "大字拼贴转化舞台",
          nameEn: "Typographic Collage CTA",
          layoutZh: "图文混排块",
          layoutEn: "Type Collage",
          noteZh: "超大号粗黑无衬线“Imagine what you can build.”穿插直角生成图像切片，视觉节奏极具杂志海报张力。",
          noteEn: "Oversized black display words interleaved with sharp rectangular AI imagery for poster-like closing energy.",
          bounds: {
            desktop: { topPct: 77.72, heightPct: 14.96 },
            mobile: { topPct: 81.49, heightPct: 12.99 }
          }
        },
        {
          index: "07",
          nameZh: "虹彩细条与多列页脚",
          nameEn: "Gradient Strip & Footer",
          layoutZh: "彩带加五列",
          layoutEn: "Rule + 5-Col",
          noteZh: "顶部贯通一条标志性品红明黄渐变色带，下方纯白 5 列极简链接目录干净收束全页。",
          noteEn: "Signature horizontal gradient rule above a minimal 5-column white architectural sitemap footer.",
          bounds: {
            desktop: { topPct: 92.68, heightPct: 7.32 },
            mobile: { topPct: 94.48, heightPct: 5.52 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://replicate.com/pricing",
      desktopImg: "/catalog/replicate/pages/pricing-desktop.webp",
      mobileImg: "/catalog/replicate/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "极简白底顶栏",
          nameEn: "Minimal White Header",
          layoutZh: "单行通栏",
          layoutEn: "Single-Row Bar",
          noteZh: "高度 112px，与首页完全统一的极简白底顶栏与快速检索框。",
          noteEn: "112px height white global header consistent with the homepage.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.87 },
            mobile: { topPct: 0, heightPct: 1.38 }
          }
        },
        {
          index: "02",
          nameZh: "公开模型按量示例卡",
          nameEn: "Public Models Pricing",
          layoutZh: "三列图文卡",
          layoutEn: "3-Col Media Grid",
          noteZh: "直白陈述按秒按量付费机制，以 3 列无圆角配图示例卡直观标出 FLUX 等热门公开模型的单次运行成本。",
          noteEn: "Transparent pay-as-you-go overview paired with a 3-column grid of real per-run public model cost cards.",
          bounds: {
            desktop: { topPct: 2.87, heightPct: 28.63 },
            mobile: { topPct: 1.38, heightPct: 46.12 }
          }
        },
        {
          index: "03",
          nameZh: "私有部署与算力单价表",
          nameEn: "Private GPU Hardware Table",
          layoutZh: "五列硬件表",
          layoutEn: "5-Col GPU Table",
          noteZh: "采用纯黑细线与等宽数字详列 CPU、Nvidia T4、A40 至 H100 集群的每秒单价、显存规格与计费说明。",
          noteEn: "Dense engineering table enumerating CPU through H100 GPU hardware specs and per-second billing rates.",
          bounds: {
            desktop: { topPct: 31.5, heightPct: 54 },
            mobile: { topPct: 47.5, heightPct: 44 }
          }
        },
        {
          index: "04",
          nameZh: "底部转化条与极简页脚",
          nameEn: "Bottom CTA & Footer",
          layoutZh: "双栏加页脚",
          layoutEn: "CTA + Footer",
          noteZh: "单行高反差纯黑注册引导条紧接简洁单行页脚版权信息。",
          noteEn: "Compact high-contrast black signup prompt leading into a minimal footer strip.",
          bounds: {
            desktop: { topPct: 85.5, heightPct: 14.5 },
            mobile: { topPct: 91.5, heightPct: 8.5 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs",
      url: "https://replicate.com/docs",
      desktopImg: "/catalog/replicate/pages/docs-desktop.webp",
      mobileImg: "/catalog/replicate/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "极简白底顶栏",
          nameEn: "Minimal White Header",
          layoutZh: "单行通栏",
          layoutEn: "Single-Row Bar",
          noteZh: "高度 112px，文档站延续全局白底导航栏与 ctrl+k 快速检索。",
          noteEn: "112px height global documentation header with ctrl+k search.",
          bounds: {
            desktop: { topPct: 0, heightPct: 3.66 },
            mobile: { topPct: 0, heightPct: 1.79 }
          }
        },
        {
          index: "02",
          nameZh: "文档首屏与入门彩卡",
          nameEn: "Docs Intro & Quickstart",
          layoutZh: "侧栏加五卡",
          layoutEn: "Sidebar + 5 Cards",
          noteZh: "左侧窄目录树固定导航，右侧以 5 张明快撞色方块插画卡快速分流 Node.js、Python、微调与自定义部署入门。",
          noteEn: "Left tree sidebar paired with 5 color-coded quickstart cards for Node.js, Python, fine-tuning, and Cog.",
          bounds: {
            desktop: { topPct: 3.66, heightPct: 22.84 },
            mobile: { topPct: 1.79, heightPct: 29.71 }
          }
        },
        {
          index: "03",
          nameZh: "主题目录与实战指南",
          nameEn: "Topics & Guides Index",
          layoutZh: "双列清单格",
          layoutEn: "2-Col Index Grid",
          noteZh: "极简双列图标行依次排列核心概念 Topics（模型、预测、Webhooks）与全栈集成实战 Guides。",
          noteEn: "Clean two-column icon index separating core platform Topics from step-by-step integration Guides.",
          bounds: {
            desktop: { topPct: 26.5, heightPct: 31 },
            mobile: { topPct: 31.5, heightPct: 33 }
          }
        },
        {
          index: "04",
          nameZh: "教学视频列表与页脚",
          nameEn: "Video Tutorials & Footer",
          layoutZh: "图文双列底",
          layoutEn: "Videos + Footer",
          noteZh: "缩略图配标题的双列视频教程流收尾，底部衔接极简单行站点链接。",
          noteEn: "Two-column video tutorial feed anchored by a clean minimal documentation footer.",
          bounds: {
            desktop: { topPct: 57.5, heightPct: 42.5 },
            mobile: { topPct: 64.5, heightPct: 35.5 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "replicate-sec-01",
      index: "01",
      nameZh: "极简白底顶栏与检索",
      nameEn: "Minimal White Header",
      selector: "<header>",
      bbox: "1440 × 112px (y: 0px)",
      img: "/catalog/replicate/sections/01-header.webp",
      noteZh: "112px 高纯白顶栏，左置 Replicate 阶梯标志，中置等宽 ctrl+k 搜索框，右排黑线方框按钮。",
      noteEn: "112px white header pairing the stepped Replicate logo with a ctrl+k search bar and sharp-edged CTAs."
    },
    {
      id: "replicate-sec-02",
      index: "02",
      nameZh: "渐变首屏与实时沙盒",
      nameEn: "Gradient Hero & Playground",
      selector: "<section>",
      bbox: "1440 × 840px (y: 112px)",
      img: "/catalog/replicate/sections/02-section.webp",
      noteZh: "72px 粗体标题置入高饱和品红琥珀渐变背景，下方叠放真实可跑的纯白直角沙盒演示卡。",
      noteEn: "72px bold headline over a saturated magenta-gold gradient framing a crisp white live API playground."
    },
    {
      id: "replicate-sec-03",
      index: "03",
      nameZh: "开源模型社区卡片墙",
      nameEn: "Community Model Card Wall",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1168px)",
      img: "/catalog/replicate/sections/03-section.webp",
      noteZh: "单色徽标带引出居中大标题与 3 列精选开源模型视觉卡，突出丰富社区生态与零门槛试用。",
      noteEn: "Partner logo bar leading into a 3-column community model gallery highlighting open-source breadth."
    },
    {
      id: "replicate-sec-04",
      index: "04",
      nameZh: "海报式图文拼贴收尾",
      nameEn: "Poster Type Collage CTA",
      selector: "<section>",
      bbox: "1440 × 840px (y: 6123px)",
      img: "/catalog/replicate/sections/04-section.webp",
      noteZh: "超大号粗黑无衬线“Imagine what you can build.”穿插硬边生成影像切片，零冗余修饰极具平面设计冲击力。",
      noteEn: "Monumental bold sans headline interlocked with hard-edged generated image tiles for editorial impact."
    },
    {
      id: "replicate-sec-05",
      index: "05",
      nameZh: "渐变彩带与极简页脚",
      nameEn: "Gradient Strip & Footer",
      selector: "<footer>",
      bbox: "1440 × 577px (y: 7301px)",
      img: "/catalog/replicate/sections/05-footer.webp",
      noteZh: "顶部细长品红明黄渐变色带呼应首屏基因，下方 5 列纯白文字目录留白克制、层次清晰。",
      noteEn: "Top magenta-gold spectrum strip echoing the hero above a clean 5-column white sitemap footer."
    }
  ],
  measuredColors: [
    {
      roleZh: "近纯白主画布",
      roleEn: "Off-White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FCFCFC",
      share: "44.5%"
    },
    {
      roleZh: "纯白卡片与顶栏",
      roleEn: "Pure White Surface",
      cssVar: "--brand-white",
      hex: "#FFFFFF",
      share: "39.9%"
    },
    {
      roleZh: "浅灰代码块底色",
      roleEn: "Code & Card Surface",
      cssVar: "--brand-surface",
      hex: "#F9F9F9",
      share: "11.6%"
    },
    {
      roleZh: "微灰交互高亮底",
      roleEn: "Elevated Neutral",
      cssVar: "--brand-elevated",
      hex: "#F0F0F0",
      share: "3.5%"
    },
    {
      roleZh: "炭黑主文字与硬边框",
      roleEn: "Primary Ink & Border",
      cssVar: "--brand-ink",
      hex: "#202020",
      share: "2.2%"
    },
    {
      roleZh: "信号红工程强调色",
      roleEn: "Signal Red Accent",
      cssVar: "--brand-accent",
      hex: "#EA2804",
      share: "1.1%"
    },
    {
      roleZh: "中性灰次级文字",
      roleEn: "Muted Technical Copy",
      cssVar: "--brand-muted",
      hex: "#646464",
      share: "0.9%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "rb-freigeist-neue",
      freeAlternative: "Space Grotesk",
      size: "72px",
      weight: "700",
      lineHeight: "72px (1.00)",
      tracking: "-1.8px (-0.025em)",
      cssSnippet:
        "font-family: \"Space Grotesk\", system-ui, sans-serif; font-size: 72px; font-weight: 700; line-height: 1; letter-spacing: -0.025em; color: #202020;"
    },
    {
      level: "H3 Section Lead",
      detectedFamily: "rb-freigeist-neue",
      freeAlternative: "Space Grotesk",
      size: "30px",
      weight: "600",
      lineHeight: "36px (1.20)",
      tracking: "-0.015em",
      cssSnippet:
        "font-family: \"Space Grotesk\", system-ui, sans-serif; font-size: 30px; font-weight: 600; line-height: 1.2; color: #D62403;"
    },
    {
      level: "Body Copy",
      detectedFamily: "basier-square",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "0px",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #202020;"
    },
    {
      level: "Code & Shortcuts",
      detectedFamily: "jetbrains-mono",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "400",
      lineHeight: "18px (1.50)",
      tracking: "0px",
      cssSnippet:
        "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 12px; line-height: 1.5; font-variant-numeric: tabular-nums; color: #646464;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "纯黑直角行动按钮",
      targetEn: "Sharp-Edged Primary Button",
      radius: "0px",
      border: "1px solid #202020",
      shadow: "none",
      extra: "height: 40px · padding: 0 18px",
      cssSnippet:
        "height: 40px; padding: 0 18px; border-radius: 0px; background: #202020; color: #FFFFFF; border: 1px solid #202020; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "信号红粗框演示容器",
      targetEn: "Signal-Red Framed Showcase",
      radius: "0px",
      border: "2px solid #EA2804",
      shadow: "none",
      extra: "background: #FFFFFF · crisp 0px corners",
      cssSnippet:
        "background: #FFFFFF; border: 2px solid #EA2804; border-radius: 0px; padding: 36px;"
    },
    {
      targetZh: "快捷键全局搜索框",
      targetEn: "Keyboard Shortcut Search Input",
      radius: "2px",
      border: "1px solid #D8D8D8",
      shadow: "none",
      extra: "height: 36px · right kbd badge (ctrl+k)",
      cssSnippet:
        "height: 36px; border-radius: 2px; border: 1px solid #D8D8D8; background: #FCFCFC; padding: 0 12px; font-family: \"JetBrains Mono\", monospace;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯黑直角主按钮（Get started）",
      targetEn: "Sharp Black Primary CTA",
      restBg: "#202020",
      restBorder: "#202020",
      restColor: "#FFFFFF",
      hoverBg: "#D62403",
      hoverBorder: "#D62403",
      hoverColor: "#FFFFFF",
      transition: "background-color 150ms ease, border-color 150ms ease",
      cssSnippet:
        ".replicate-cta { background: #202020; border: 1px solid #202020; color: #FFFFFF; border-radius: 0px; transition: all 150ms ease; }\n.replicate-cta:hover { background: #D62403; border-color: #D62403; }"
    },
    {
      targetZh: "白底黑框次级操作钮",
      targetEn: "Outlined Brutalist Secondary Button",
      restBg: "#FFFFFF",
      restBorder: "#202020",
      restColor: "#202020",
      hoverBg: "#F0F0F0",
      hoverBorder: "#000000",
      hoverColor: "#000000",
      transition: "background-color 150ms ease",
      cssSnippet:
        ".replicate-outline-btn { background: #FFFFFF; border: 1px solid #202020; color: #202020; border-radius: 0px; transition: background-color 150ms ease; }\n.replicate-outline-btn:hover { background: #F0F0F0; }"
    },
    {
      targetZh: "开源模型社区卡片",
      targetEn: "Community Model Card",
      restBg: "#FCFCFC",
      restBorder: "#D8D8D8",
      restColor: "#202020",
      hoverBg: "#FFFFFF",
      hoverBorder: "#202020",
      hoverColor: "#000000",
      transition: "border-color 160ms ease, background-color 160ms ease",
      cssSnippet:
        ".replicate-model-card { background: #FCFCFC; border: 1px solid #D8D8D8; transition: border-color 160ms ease; }\n.replicate-model-card:hover { background: #FFFFFF; border-color: #202020; }"
    }
  ]
};
