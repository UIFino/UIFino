import type { CatalogScrapedData } from "@/core/design-md";

export const radixUiScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-30",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "主题首页",
      titleEn: "Themes",
      path: "/",
      url: "https://www.radix-ui.com/",
      desktopImg: "/catalog/radix-ui/pages/home-desktop.webp",
      mobileImg: "/catalog/radix-ui/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "产品线胶囊切换顶栏",
          nameEn: "Product Switcher Navbar",
          layoutZh: "产品胶囊顶栏",
          layoutEn: "Pill Switcher Bar",
          noteZh: "高度 48px，左置 Radix + WorkOS 联名标，中置 Themes / Primitives / Icons / Colors 胶囊激活态，右置文档、演练场与明暗切换。",
          noteEn: "48px topbar with Radix + WorkOS lockup left, pill-highlighted Themes/Primitives/Icons/Colors switcher center, and Playground/theme controls right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 3.53 },
            mobile: { topPct: 0, heightPct: 2.69 }
          }
        },
        {
          index: "02",
          nameZh: "衬线宣言与交互控件墙",
          nameEn: "Serif Hero & Top Widgets",
          layoutZh: "左文右多列卡",
          layoutEn: "Split + UI Cards",
          noteZh: "左侧 66px Adobe Text Pro 衬线标题下嵌极简 JSX 代码卡与双大圆角按钮，右侧在淡粉蓝斜切背景上平铺团队邀请、注册、公司卡与财务指标卡。",
          noteEn: "66px Adobe Text Pro serif title + JSX import card on left, paired with live Team, Sign-up, Card, and KPI widgets over a soft pastel wash on right.",
          bounds: {
            desktop: { topPct: 3.53, heightPct: 52.35 },
            mobile: { topPct: 2.69, heightPct: 44.88 }
          }
        },
        {
          index: "03",
          nameZh: "通知开关定价与账单组",
          nameEn: "Pricing, Invoice & Todo",
          layoutZh: "三列业务卡片",
          layoutEn: "3-Col App Cards",
          noteZh: "右下半区密集陈列 #3E63DD 靛蓝拨动开关组、三列精简套餐卡、带审批按钮的发票详情卡与待办清单。",
          noteEn: "Lower showcase zone featuring #3E63DD Indigo switches, 3-column compact pricing, itemized invoice #3463, and interactive checklist.",
          bounds: {
            desktop: { topPct: 55.88, heightPct: 44.12 },
            mobile: { topPct: 47.57, heightPct: 52.43 }
          }
        }
      ]
    },
    {
      id: "primitives",
      titleZh: "无障碍原语",
      titleEn: "Primitives",
      path: "/primitives",
      url: "https://www.radix-ui.com/primitives",
      desktopImg: "/catalog/radix-ui/pages/primitives-desktop.webp",
      mobileImg: "/catalog/radix-ui/pages/primitives-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "产品线胶囊切换顶栏",
          nameEn: "Product Switcher Navbar",
          layoutZh: "产品胶囊顶栏",
          layoutEn: "Pill Switcher Bar",
          noteZh: "64px 全局顶栏，黑色实心胶囊切换至 Primitives 频道。",
          noteEn: "64px global navigation bar with dark active pill switched to Primitives.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.02 },
            mobile: { topPct: 0, heightPct: 0.7 }
          }
        },
        {
          index: "02",
          nameZh: "柔彩原语画廊与证言",
          nameEn: "Primitives Gallery & Cases",
          layoutZh: "柔彩画廊双证",
          layoutEn: "Carousel + Quotes",
          noteZh: "66px 衬线标题下方横向陈列粉蓝青柔雾衬底的 Dialog / Dropdown / Popover 纯白标本卡，接 Node.js / Vercel 证言与 130M+ 衬线指标条。",
          noteEn: "66px serif hero above pastel-backed Dialog/Dropdown/Popover cards, Node.js & Vercel quotes, and 130M+ serif stat strip.",
          bounds: {
            desktop: { topPct: 1.02, heightPct: 30.48 },
            mobile: { topPct: 0.7, heightPct: 34.1 }
          }
        },
        {
          index: "03",
          nameZh: "下拉菜单放射解剖与代码",
          nameEn: "Dropdown Anatomy & API",
          layoutZh: "放射标注双栏",
          layoutEn: "Radial Callouts",
          noteZh: "同心圆环围绕真实下拉菜单放射出 6 条薄荷绿无障碍能力批注，下接屏幕阅读器播报预览卡与左右分栏暗色代码块。",
          noteEn: "Concentric rings radiating 6 accessibility callouts around a live dropdown, followed by a screen-reader preview and dark code pane.",
          bounds: {
            desktop: { topPct: 31.5, heightPct: 51 },
            mobile: { topPct: 34.8, heightPct: 45.7 }
          }
        },
        {
          index: "04",
          nameZh: "渐进接入社区与页脚",
          nameEn: "Adoption, Social & Footer",
          layoutZh: "三卡社区页脚",
          layoutEn: "3-Card + 4-Col",
          noteZh: "双列渐进采用说明、Bluesky / Discord / GitHub 三联卡片与极简四栏页脚。",
          noteEn: "2-column incremental adoption notes, 3-column community cards, and 4-column clean footer.",
          bounds: {
            desktop: { topPct: 82.5, heightPct: 17.5 },
            mobile: { topPct: 80.5, heightPct: 19.5 }
          }
        }
      ]
    },
    {
      id: "colors",
      titleZh: "色阶实验室",
      titleEn: "Colors",
      path: "/colors",
      url: "https://www.radix-ui.com/colors",
      desktopImg: "/catalog/radix-ui/pages/colors-desktop.webp",
      mobileImg: "/catalog/radix-ui/pages/colors-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "产品线胶囊切换顶栏",
          nameEn: "Product Switcher Navbar",
          layoutZh: "产品胶囊顶栏",
          layoutEn: "Pill Switcher Bar",
          noteZh: "64px 全局顶栏，黑色胶囊高亮 Colors 频道并附 Custom palette 入口。",
          noteEn: "64px global navbar highlighting Colors alongside a Custom palette link.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.02 },
            mobile: { topPct: 0, heightPct: 1.5 }
          }
        },
        {
          index: "02",
          nameZh: "暖雾光晕衬线首屏",
          nameEn: "Warm Glow Serif Intro",
          layoutZh: "左对齐衬线头",
          layoutEn: "Left Serif Intro",
          noteZh: "极淡暖杏顶光下左对齐 66px 衬线大标题与黑白双按钮。",
          noteEn: "Subtle warm-apricot top wash framing a left-aligned 66px serif headline and dual CTAs.",
          bounds: {
            desktop: { topPct: 2.02, heightPct: 11.78 },
            mobile: { topPct: 1.5, heightPct: 9.3 }
          }
        },
        {
          index: "03",
          nameZh: "十二级语义色阶全景表",
          nameEn: "12-Step Semantic Matrix",
          layoutZh: "十二列色阶表",
          layoutEn: "12-Step Matrix",
          noteZh: "顶部用细横线括出背景（1-2）、交互控件（3-5）、边框（6-8）、实心色（9-10）、无障碍文字（11-12）五段语义标尺，纵向贯通 30 行色相与黑白透明阶。",
          noteEn: "Column-bracketed 1–12 semantic usage ruler above 28 full-spectrum hue scales plus Black/White alpha checkerboard rows.",
          bounds: {
            desktop: { topPct: 13.8, heightPct: 63.7 },
            mobile: { topPct: 10.8, heightPct: 45.7 }
          }
        },
        {
          index: "04",
          nameZh: "APCA 六宫格与四栏页脚",
          nameEn: "APCA Features & Footer",
          layoutZh: "六宫格配页脚",
          layoutEn: "6-Grid + Footer",
          noteZh: "3×2 线性图标拆解 APCA 感知对比度、自动暗黑模式与 P3 广色域，底部接清爽四栏页脚。",
          noteEn: "3x2 icon grid explaining APCA perceptual contrast, automatic dark mode, and P3 gamut above a 4-column footer.",
          bounds: {
            desktop: { topPct: 77.5, heightPct: 22.5 },
            mobile: { topPct: 56.5, heightPct: 43.5 }
          }
        }
      ]
    },
    {
      id: "icons",
      titleZh: "像素图标库",
      titleEn: "Icons",
      path: "/icons",
      url: "https://www.radix-ui.com/icons",
      desktopImg: "/catalog/radix-ui/pages/icons-desktop.webp",
      mobileImg: "/catalog/radix-ui/pages/icons-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "产品线胶囊切换顶栏",
          nameEn: "Product Switcher Navbar",
          layoutZh: "产品胶囊顶栏",
          layoutEn: "Pill Switcher Bar",
          noteZh: "64px 全局顶栏，黑色胶囊高亮 Icons 频道。",
          noteEn: "64px global navbar highlighting the Icons channel.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.83 },
            mobile: { topPct: 0, heightPct: 1.29 }
          }
        },
        {
          index: "02",
          nameZh: "几何辅助线与快装卡片",
          nameEn: "Drafting Lines & Install",
          layoutZh: "制图线标题区",
          layoutEn: "Grid Line Intro",
          noteZh: "淡青与淡粉 1px 制图延长线穿过 66px 衬线标题与大号箭头符号，配 Figma 主按钮、npm 安装胶囊及右上角薄荷绿资源浮卡。",
          noteEn: "Mint and rose 1px drafting guide lines intersecting the 66px serif headline, paired with Figma CTA, npm copy pill, and mint resource card.",
          bounds: {
            desktop: { topPct: 2.83, heightPct: 15.67 },
            mobile: { topPct: 1.29, heightPct: 6.91 }
          }
        },
        {
          index: "03",
          nameZh: "三栏 15×15 图标标本白纸",
          nameEn: "3-Col 15x15 Icon Sheet",
          layoutZh: "三列图标白卡",
          layoutEn: "3-Col Icon Sheet",
          noteZh: "一整张微阴影纯白画纸顶部嵌通栏搜索栏，下方按 Typography / Arrows / Design / Objects 等三列松弛陈列全量 15×15 矢量图标。",
          noteEn: "Unified white specimen sheet topped by a full-width search bar and organized into 3 clean 15x15 icon columns.",
          bounds: {
            desktop: { topPct: 18.5, heightPct: 62 },
            mobile: { topPct: 8.2, heightPct: 77.3 }
          }
        },
        {
          index: "04",
          nameZh: "组件调用代码与开源协议",
          nameEn: "React Snippet & License",
          layoutZh: "左代码右许可",
          layoutEn: "Code + License",
          noteZh: "白纸底部内嵌左宽右窄两栏：左侧展示 npm 安装与 JSX 组件示例，右侧列出 Figma / SVG 下载与 MIT 协议。",
          noteEn: "Bottom two-column split inside the sheet pairing React JSX usage snippets with SVG download links and MIT license.",
          bounds: {
            desktop: { topPct: 80.5, heightPct: 19.5 },
            mobile: { topPct: 85.5, heightPct: 14.5 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "radix-sec-01",
      index: "01",
      nameZh: "黑胶囊产品矩阵切换顶栏",
      nameEn: "Black-Pill Product Switcher",
      selector: "<header>",
      bbox: "1440 × 48px (y: 0px)",
      img: "/catalog/radix-ui/sections/01-header.webp",
      noteZh: "左侧几何圆方半圆品牌标与 WorkOS 背书并置，中央用 #1C2024 实心黑胶囊清晰高亮当前所属产品线。",
      noteEn: "Geometric Radix mark + WorkOS lockup left, centered #1C2024 solid pill active indicator across four product lines."
    },
    {
      id: "radix-sec-02",
      index: "02",
      nameZh: "人文衬线与活体组件分屏",
      nameEn: "Editorial Serif & Live UI Split",
      selector: "<section>",
      bbox: "1440 × 830px (y: 48px)",
      img: "/catalog/radix-ui/sections/02-hero.webp",
      noteZh: "66px Adobe Text Pro 衬线标题配白底 Söhne Mono 代码窗，右侧在斜切粉紫柔雾上悬浮真实可交互业务卡片。",
      noteEn: "66px Adobe Text Pro serif title + crisp Söhne Mono snippet balanced against live Radix Themes UI cards."
    },
    {
      id: "radix-sec-03",
      index: "03",
      nameZh: "下拉菜单无障碍同心圆解剖",
      nameEn: "Dropdown Accessibility Rings",
      selector: "<section>",
      bbox: "1440 × 840px (/primitives y: 2020px)",
      img: "/catalog/radix-ui/sections/03-showcase.webp",
      noteZh: "顶部 130M+ 衬线数字带下方，用极淡同心圆环与薄荷绿勾选标拆解键盘导航、模态锁定等底层工程细节。",
      noteEn: "130M+ serif stat strip above concentric rings annotating keyboard navigation and modal focus management."
    },
    {
      id: "radix-sec-04",
      index: "04",
      nameZh: "柔彩渐变垫底无样式原语卡",
      nameEn: "Pastel-Backed Primitive Cards",
      selector: "<section>",
      bbox: "1440 × 830px (/primitives y: 64px)",
      img: "/catalog/radix-ui/sections/04-primitives.webp",
      noteZh: "低饱和度粉紫、粉蓝、青绿柔光块烘托纯白无冗余装饰的 Dialog / Dropdown / Popover 几何浮层。",
      noteEn: "Soft pastel gradient tiles framing crisp white Dialog, Dropdown Menu, and Popover primitive specimens."
    },
    {
      id: "radix-sec-05",
      index: "05",
      nameZh: "十二阶功能标尺语义色板",
      nameEn: "12-Step Functional Color Scale",
      selector: "<section>",
      bbox: "1440 × 830px (/colors y: 64px)",
      img: "/catalog/radix-ui/sections/05-colors.webp",
      noteZh: "行业教科书级的 1～12 阶色彩用途标尺表头，从中性 Gray/Mauve/Slate 平滑过渡至高饱和语义色。",
      noteEn: "Canonical 1–12 functional step header mapping Gray, Mauve, Slate, Sage, and Tomato scales to exact UI roles."
    },
    {
      id: "radix-sec-06",
      index: "06",
      nameZh: "工程制图线与 15×15 图标纸",
      nameEn: "Drafting Guides & 15x15 Icons",
      selector: "<section>",
      bbox: "1440 × 830px (/icons y: 64px)",
      img: "/catalog/radix-ui/sections/06-icons.webp",
      noteZh: "青粉双色 1px 几何构造延长线贯穿标题，下方纯白标本纸整齐排布像素对齐的 15×15 线性图标。",
      noteEn: "Mint and rose 1px drafting construction lines framing the 66px serif title above a crisp 15x15 icon sheet."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净主画布白（Step 1）",
      roleEn: "App Canvas (Slate 1)",
      cssVar: "--radix-slate-1",
      hex: "#FFFFFF",
      share: "70%"
    },
    {
      roleZh: "微冷次级底色（Step 2）",
      roleEn: "Subtle Surface (Slate 2)",
      cssVar: "--radix-slate-2",
      hex: "#FCFCFD",
      share: "20%"
    },
    {
      roleZh: "控件悬停浅底（Step 3）",
      roleEn: "UI Element Bg (Slate 3)",
      cssVar: "--radix-slate-3",
      hex: "#F0F0F3",
      share: "4%"
    },
    {
      roleZh: "卡片细腻描边（Step 6）",
      roleEn: "Subtle Border (Slate 6)",
      cssVar: "--radix-slate-6",
      hex: "#E0E1E6",
      share: "2%"
    },
    {
      roleZh: "主标题深岩黑（Step 12）",
      roleEn: "High-Contrast Ink (Slate 12)",
      cssVar: "--radix-slate-12",
      hex: "#1C2024",
      share: "2%"
    },
    {
      roleZh: "正文次级岩灰（Step 11）",
      roleEn: "Muted Copy (Slate 11)",
      cssVar: "--radix-slate-11",
      hex: "#60646C",
      share: "1%"
    },
    {
      roleZh: "组件实心靛蓝（Indigo 9）",
      roleEn: "Solid Accent (Indigo 9)",
      cssVar: "--radix-indigo-9",
      hex: "#3E63DD",
      share: "0.5%"
    },
    {
      roleZh: "无障碍校验薄荷青",
      roleEn: "Accessible Mint Badge",
      cssVar: "--radix-mint-9",
      hex: "#00C59C",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Editorial Serif",
      detectedFamily: "Adobe Text Pro",
      freeAlternative: "Source Serif 4",
      size: "66px",
      weight: "400",
      lineHeight: "60px (0.91)",
      tracking: "-3.3px (-0.05em)",
      cssSnippet:
        'font-family: "Source Serif 4", Georgia, serif; font-size: 66px; font-weight: 400; line-height: 0.91; letter-spacing: -0.05em; color: #1C2024;'
    },
    {
      level: "H2 Section Sans",
      detectedFamily: "Untitled Sans",
      freeAlternative: "Inter",
      size: "28px",
      weight: "500",
      lineHeight: "36px (1.29)",
      tracking: "-0.42px (-0.015em)",
      cssSnippet:
        'font-family: "Inter", system-ui, sans-serif; font-size: 28px; font-weight: 500; line-height: 1.29; letter-spacing: -0.015em; color: #1C2024;'
    },
    {
      level: "Body Lead",
      detectedFamily: "Untitled Sans",
      freeAlternative: "Inter",
      size: "20px",
      weight: "400",
      lineHeight: "28px (1.40)",
      tracking: "-0.2px (-0.01em)",
      cssSnippet:
        'font-family: "Inter", system-ui, sans-serif; font-size: 20px; font-weight: 400; line-height: 1.4; letter-spacing: -0.01em; color: #60646C;'
    },
    {
      level: "Code & Package",
      detectedFamily: "Söhne Mono",
      freeAlternative: "JetBrains Mono",
      size: "13.3px",
      weight: "400",
      lineHeight: "22px (1.65)",
      tracking: "-0.2px",
      cssSnippet:
        'font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 13px; line-height: 1.65; color: #1C2024;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "官网深岩黑主按钮（Get started）",
      targetEn: "Slate-12 Primary CTA",
      radius: "8px",
      border: "1px solid #1C2024",
      shadow: "none",
      extra: "height: 44px · padding: 0 20px",
      cssSnippet:
        "height: 44px; padding: 0 20px; border-radius: 8px; background: #1C2024; color: #FFFFFF; font-size: 16px; font-weight: 500;"
    },
    {
      targetZh: "Themes 悬浮演示卡片",
      targetEn: "Themes Showcase Surface",
      radius: "12px",
      border: "1px solid rgba(0, 0, 47, 0.08)",
      shadow: "0 12px 32px -4px rgba(0, 6, 19, 0.06), 0 2px 6px rgba(0, 6, 19, 0.03)",
      extra: "background: #FFFFFF",
      cssSnippet:
        "background: #FFFFFF; border: 1px solid rgba(0, 0, 47, 0.08); border-radius: 12px; box-shadow: 0 12px 32px -4px rgba(0, 6, 19, 0.06);"
    },
    {
      targetZh: "组件内实心靛蓝操作钮（Invite / Upgrade）",
      targetEn: "Indigo-9 Component Button",
      radius: "6px",
      border: "none",
      shadow: "none",
      extra: "height: 32px · background: #3E63DD",
      cssSnippet:
        "height: 32px; padding: 0 12px; border-radius: 6px; background: #3E63DD; color: #FFFFFF; font-size: 14px; font-weight: 500;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深岩黑主行动按钮（Get started）",
      targetEn: "Slate-12 Primary Button",
      restBg: "#1C2024",
      restBorder: "#1C2024",
      restColor: "#FFFFFF",
      hoverBg: "#2C333B",
      hoverBorder: "#2C333B",
      hoverColor: "#FFFFFF",
      transition: "background-color 150ms ease",
      cssSnippet:
        ".radix-cta { background: #1C2024; color: #FFFFFF; border-radius: 8px; transition: background-color 150ms ease; }\n.radix-cta:hover { background: #2C333B; }"
    },
    {
      targetZh: "Indigo-9 主题实心按钮（Invite / Upgrade）",
      targetEn: "Indigo-9 Solid Action",
      restBg: "#3E63DD",
      restBorder: "#3E63DD",
      restColor: "#FFFFFF",
      hoverBg: "#3358D4",
      hoverBorder: "#3358D4",
      hoverColor: "#FFFFFF",
      transition: "background-color 140ms ease",
      cssSnippet:
        ".radix-indigo-btn { background: #3E63DD; color: #FFFFFF; border-radius: 6px; transition: background-color 140ms ease; }\n.radix-indigo-btn:hover { background: #3358D4; }"
    },
    {
      targetZh: "淡薰衣草次级按钮（Playground）",
      targetEn: "Soft Tinted Playground CTA",
      restBg: "#EDF2FE",
      restBorder: "#EDF2FE",
      restColor: "#1F2D5C",
      hoverBg: "#E1E9FF",
      hoverBorder: "#D2DEFF",
      hoverColor: "#1F2D5C",
      transition: "background-color 150ms ease",
      cssSnippet:
        ".radix-soft-btn { background: #EDF2FE; color: #1F2D5C; border-radius: 8px; transition: background-color 150ms ease; }\n.radix-soft-btn:hover { background: #E1E9FF; }"
    }
  ]
};
