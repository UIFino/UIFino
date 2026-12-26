import type { CatalogScrapedData } from "@/core/design-md";

export const shadcnUiScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-30",
  containerMaxWidth: "1400px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://ui.shadcn.com/",
      desktopImg: "/catalog/shadcn-ui/pages/home-desktop.webp",
      mobileImg: "/catalog/shadcn-ui/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "无框搜索与新建顶栏",
          nameEn: "Borderless Search Navbar",
          layoutZh: "单行搜索顶栏",
          layoutEn: "Search Topbar",
          noteZh: "高度 64px，左排 8 项纯文字导航，右置 #F5F5F5 灰底搜索槽、GitHub 星标数、明暗切换钮与纯黑 + New 胶囊。",
          noteEn: "64px borderless header with 8 text links left, #F5F5F5 search pill, GitHub count, theme toggle, and black + New button right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 3.38 },
            mobile: { topPct: 0, heightPct: 5.47 }
          }
        },
        {
          index: "02",
          nameZh: "居中宣言与黑白双胶囊",
          nameEn: "Centered Manifesto Hero",
          layoutZh: "居中大字双钮",
          layoutEn: "Centered + 2 CTA",
          noteZh: "浅灰更新胶囊下方居中 48px Geist 600 紧凑大标题与两行克制导语，配纯黑实心与浅灰次级双胶囊按钮。",
          noteEn: "48px Geist 600 (-2.4px tracking) centered headline above solid #000000 Get Started and #F5F5F5 View Components pills.",
          bounds: {
            desktop: { topPct: 3.38, heightPct: 18.81 },
            mobile: { topPct: 5.47, heightPct: 32.13 }
          }
        },
        {
          index: "03",
          nameZh: "四列高密度活体组件墙",
          nameEn: "4-Col Live Component Bento",
          layoutZh: "四列瀑布卡片",
          layoutEn: "4-Col Card Bento",
          noteZh: "零装饰直接平铺四列 1px #E5E5E5 描边真实业务卡片：基础表单控件、灰度柱状图、提现滑块、扫码配对与投资组合列表。",
          noteEn: "4-column masonry of 1px #E5E5E5 bordered monochrome cards showcasing live buttons, bar charts, payout sliders, and QR pairing.",
          bounds: {
            desktop: { topPct: 22.19, heightPct: 72.74 },
            mobile: { topPct: 37.6, heightPct: 56.93 }
          }
        },
        {
          index: "04",
          nameZh: "单行极简开源署名脚",
          nameEn: "Single-Line Attribution",
          layoutZh: "单行居中署名",
          layoutEn: "1-Line Attribution",
          noteZh: "底部渐隐留白后仅保留一行带下划线链接的开源作者与代码仓说明。",
          noteEn: "Minimal single-line footer crediting shadcn, Vercel, and the GitHub repository.",
          bounds: {
            desktop: { topPct: 94.93, heightPct: 5.07 },
            mobile: { topPct: 94.53, heightPct: 5.47 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs",
      url: "https://ui.shadcn.com/docs",
      desktopImg: "/catalog/shadcn-ui/pages/docs-desktop.webp",
      mobileImg: "/catalog/shadcn-ui/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "全局无框搜索顶栏",
          nameEn: "Global Search Topbar",
          layoutZh: "单行搜索顶栏",
          layoutEn: "Search Topbar",
          noteZh: "延续全站统一的 64px 纯白无分割线顶栏。",
          noteEn: "Consistent 64px borderless white navigation bar.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.65 },
            mobile: { topPct: 0, heightPct: 1.2 }
          }
        },
        {
          index: "02",
          nameZh: "三栏开放代码理念正文",
          nameEn: "3-Pane Open-Code Docs",
          layoutZh: "左导中正右纲",
          layoutEn: "3-Col Docs Shell",
          noteZh: "左置无框组件目录树，中栏 30px 标题配 Copy Page 按钮阐述 Open Code 与 Composition，右置当前页锚点与灰底部署卡。",
          noteEn: "Left component nav tree, center 30px Geist editorial column with Copy Page pill, and right sticky TOC + deploy callout.",
          bounds: {
            desktop: { topPct: 2.65, heightPct: 52.35 },
            mobile: { topPct: 1.2, heightPct: 55.3 }
          }
        },
        {
          index: "03",
          nameZh: "分发原则与底栏翻页器",
          nameEn: "Principles & Pager Bar",
          layoutZh: "单栏正文翻页",
          layoutEn: "Prose + Pager",
          noteZh: "清晰条目阐述 CLI 分发与 AI-Ready 架构，底部由左右胶囊翻页按钮收口。",
          noteEn: "Bulleted breakdown of flat-file schema distribution and AI-readiness ending with pill prev/next pagers.",
          bounds: {
            desktop: { topPct: 55, heightPct: 45 },
            mobile: { topPct: 56.5, heightPct: 43.5 }
          }
        }
      ]
    },
    {
      id: "blocks",
      titleZh: "页面积木",
      titleEn: "Blocks",
      path: "/blocks",
      url: "https://ui.shadcn.com/blocks",
      desktopImg: "/catalog/shadcn-ui/pages/blocks-desktop.webp",
      mobileImg: "/catalog/shadcn-ui/pages/blocks-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "全局无框搜索顶栏",
          nameEn: "Global Search Topbar",
          layoutZh: "单行搜索顶栏",
          layoutEn: "Search Topbar",
          noteZh: "64px 纯白全局顶栏。",
          noteEn: "64px global light top navigation bar.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.03 },
            mobile: { topPct: 0, heightPct: 2.79 }
          }
        },
        {
          index: "02",
          nameZh: "积木标题与分类标签栏",
          nameEn: "Blocks Intro & Filter Tabs",
          layoutZh: "居中标题页签",
          layoutEn: "Hero + Tab Bar",
          noteZh: "居中大标题下方左置 Featured / Sidebar / Login / Signup 切换项，右置全量浏览入口。",
          noteEn: "Centered 48px display title above category filter links (Featured, Sidebar, Login, Signup).",
          bounds: {
            desktop: { topPct: 1.03, heightPct: 7.37 },
            mobile: { topPct: 2.79, heightPct: 18.71 }
          }
        },
        {
          index: "03",
          nameZh: "全宽整站积木真机画框",
          nameEn: "Full-Width Block Previews",
          layoutZh: "单列全宽画框",
          layoutEn: "Stacked Frames",
          noteZh: "每套后台仪表盘、折叠侧栏与登录页均包裹在带视口缩放钮、CLI 安装条与 Open in v0 按钮的 1px 描边沙箱框内。",
          noteEn: "Stacked full-width 1px-bordered preview sandboxes complete with viewport resizers, CLI copy pills, and Open in v0 CTAs.",
          bounds: {
            desktop: { topPct: 8.4, heightPct: 91.6 },
            mobile: { topPct: 21.5, heightPct: 78.5 }
          }
        }
      ]
    },
    {
      id: "colors",
      titleZh: "色彩体系",
      titleEn: "Colors",
      path: "/colors",
      url: "https://ui.shadcn.com/colors",
      desktopImg: "/catalog/shadcn-ui/pages/colors-desktop.webp",
      mobileImg: "/catalog/shadcn-ui/pages/colors-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "全局无框搜索顶栏",
          nameEn: "Global Search Topbar",
          layoutZh: "单行搜索顶栏",
          layoutEn: "Search Topbar",
          noteZh: "64px 纯白全局顶栏。",
          noteEn: "64px global light top navigation bar.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.86 },
            mobile: { topPct: 0, heightPct: 0.51 }
          }
        },
        {
          index: "02",
          nameZh: "全格式色板复制台标题",
          nameEn: "Color Registry Intro",
          layoutZh: "居中标题双钮",
          layoutEn: "Centered + 2 CTA",
          noteZh: "直指 HEX / RGB / HSL / OKLCH 一键复制价值，配黑白双胶囊按钮。",
          noteEn: "Concise centered header highlighting instant HEX, RGB, HSL, and CSS variable copying.",
          bounds: {
            desktop: { topPct: 0.86, heightPct: 4.64 },
            mobile: { topPct: 0.51, heightPct: 3.29 }
          }
        },
        {
          index: "03",
          nameZh: "十一阶色板矩阵与页脚",
          nameEn: "11-Stop Palette Matrix",
          layoutZh: "十一列色块行",
          layoutEn: "11-Col Swatches",
          noteZh: "Neutral / Stone / Zinc / Slate 及全彩谱系按 50～950 共 11 列圆角竖卡整齐排列，右上角带色值格式切换下拉框。",
          noteEn: "Clean 11-column (50–950) rounded swatch rows with per-scale format switchers and monospace token labels.",
          bounds: {
            desktop: { topPct: 5.5, heightPct: 94.5 },
            mobile: { topPct: 3.8, heightPct: 96.2 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "shadcn-sec-01",
      index: "01",
      nameZh: "无分割线极简工具顶栏",
      nameEn: "Borderless Utility Header",
      selector: "<header>",
      bbox: "1440 × 64px (y: 0px)",
      img: "/catalog/shadcn-ui/sections/01-header.webp",
      noteZh: "零底边线，全靠 #F5F5F5 浅灰搜索槽与右侧 #000000 + New 按钮收束视觉重心。",
      noteEn: "Zero bottom border; anchored by a #F5F5F5 search input pill and solid #000000 + New action."
    },
    {
      id: "shadcn-sec-02",
      index: "02",
      nameZh: "黑白宣言与首屏组件标本",
      nameEn: "Manifesto & Specimen Grid",
      selector: "<div>",
      bbox: "1440 × 840px (y: 64px)",
      img: "/catalog/shadcn-ui/sections/02-div.webp",
      noteZh: "48px Geist 标题下紧接四列纯黑白 UI 标本（胶囊按钮组、灰度柱状图、财务目标表单、二维码卡片）。",
      noteEn: "48px Geist headline leading directly into a 4-column monochrome specimen grid."
    },
    {
      id: "shadcn-sec-03",
      index: "03",
      nameZh: "高密度账单与安全表单墙",
      nameEn: "Dense Financial & Auth Cards",
      selector: "<div>",
      bbox: "1440 × 860px (y: 920px)",
      img: "/catalog/shadcn-ui/sections/04-cards.webp",
      noteZh: "仅用字重对比、#F5F5F5 输入槽与 1px #E5E5E5 描边清晰承载余额明细、滑块阈值、AI 对话框与密码修改。",
      noteEn: "Demonstrates typographic hierarchy and #F5F5F5 subtle surfaces across balance ledgers, sliders, and chat cards."
    },
    {
      id: "shadcn-sec-04",
      index: "04",
      nameZh: "整页仪表盘积木预览台",
      nameEn: "Dashboard Block Sandbox",
      selector: "<section>",
      bbox: "1440 × 820px (/blocks y: 120px)",
      img: "/catalog/shadcn-ui/sections/05-blocks.webp",
      noteZh: "顶部工具条集成 Preview/Code 页签、三档设备宽度切换、`npx shadcn add` 命令胶囊与 Open in v0 黑钮。",
      noteEn: "Block toolbar combining Preview/Code tabs, responsive toggles, `npx shadcn add` CLI pill, and Open in v0 button."
    },
    {
      id: "shadcn-sec-05",
      index: "05",
      nameZh: "中性灰阶十一档色卡条",
      nameEn: "Neutral 11-Stop Swatch Scale",
      selector: "<section>",
      bbox: "1440 × 820px (/colors y: 64px)",
      img: "/catalog/shadcn-ui/sections/06-colors.webp",
      noteZh: "50～950 共 11 枚大圆角纵向色块并排陈列，底部居中标注 Geist Mono 等宽色阶名。",
      noteEn: "11-column 50–950 Neutral & Stone swatch cards labeled in centered Geist Mono."
    },
    {
      id: "shadcn-sec-06",
      index: "06",
      nameZh: "单行极简开源署名底栏",
      nameEn: "Minimal Attribution Footer",
      selector: "<footer>",
      bbox: "1440 × 96px (y: 1797px)",
      img: "/catalog/shadcn-ui/sections/03-footer.webp",
      noteZh: "摒弃多列冗长页脚，全站统一以单行 #737373 居中开源署名收尾。",
      noteEn: "Replaces bloated multi-column sitemaps with one clean centered attribution line."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净主画布白",
      roleEn: "Pure White Canvas",
      cssVar: "--shadcn-background",
      hex: "#FFFFFF",
      share: "61%"
    },
    {
      roleZh: "输入框与次按钮灰",
      roleEn: "Muted Control Fill",
      cssVar: "--shadcn-muted",
      hex: "#F5F5F5",
      share: "35%"
    },
    {
      roleZh: "1px 容器细描边",
      roleEn: "Hairline Card Border",
      cssVar: "--shadcn-border",
      hex: "#E5E5E5",
      share: "1.5%"
    },
    {
      roleZh: "主标题纯墨黑",
      roleEn: "Primary Foreground Ink",
      cssVar: "--shadcn-foreground",
      hex: "#0A0A0A",
      share: "1%"
    },
    {
      roleZh: "实心主按钮炭黑",
      roleEn: "Primary Action Solid",
      cssVar: "--shadcn-primary",
      hex: "#171717",
      share: "0.5%"
    },
    {
      roleZh: "次级说明中性灰",
      roleEn: "Muted Foreground Copy",
      cssVar: "--shadcn-muted-fg",
      hex: "#737373",
      share: "0.5%"
    },
    {
      roleZh: "禁用与图表浅灰",
      roleEn: "Chart & Disabled Neutral",
      cssVar: "--shadcn-neutral-300",
      hex: "#D4D4D4",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Geist",
      freeAlternative: "Geist",
      size: "48px",
      weight: "600",
      lineHeight: "52.8px (1.10)",
      tracking: "-2.4px (-0.05em)",
      cssSnippet:
        'font-family: "Geist", system-ui, sans-serif; font-size: 48px; font-weight: 600; line-height: 1.1; letter-spacing: -0.05em; color: #0A0A0A;'
    },
    {
      level: "H2 Docs Heading",
      detectedFamily: "Geist",
      freeAlternative: "Geist",
      size: "30px",
      weight: "600",
      lineHeight: "36px (1.20)",
      tracking: "-0.75px (-0.025em)",
      cssSnippet:
        'font-family: "Geist", system-ui, sans-serif; font-size: 30px; font-weight: 600; line-height: 1.2; letter-spacing: -0.025em; color: #0A0A0A;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Geist",
      freeAlternative: "Geist",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "0em",
      cssSnippet:
        'font-family: "Geist", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #525252;'
    },
    {
      level: "Code & CLI",
      detectedFamily: "Geist Mono",
      freeAlternative: "Geist Mono",
      size: "14px",
      weight: "400",
      lineHeight: "21px (1.50)",
      tracking: "0em",
      cssSnippet:
        'font-family: "Geist Mono", ui-monospace, monospace; font-size: 14px; line-height: 1.5; font-variant-numeric: tabular-nums; color: #171717;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "官网主胶囊行动按钮（Get Started）",
      targetEn: "Primary Pill CTA",
      radius: "9999px",
      border: "1px solid #171717",
      shadow: "none",
      extra: "height: 36px · padding: 0 16px",
      cssSnippet:
        "height: 36px; padding: 0 16px; border-radius: 9999px; background: #171717; color: #FAFAFA; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "首屏业务组件外框容器",
      targetEn: "Component Specimen Card",
      radius: "16px",
      border: "1px solid #E5E5E5",
      shadow: "none",
      extra: "background: #FFFFFF · padding: 24px",
      cssSnippet:
        "background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 16px; padding: 24px;"
    },
    {
      targetZh: "灰底无框填充输入槽与搜索框",
      targetEn: "Soft Filled Input Slot",
      radius: "10px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "height: 36px · background: #F5F5F5",
      cssSnippet:
        "height: 36px; padding: 0 12px; border-radius: 10px; background: #F5F5F5; color: #0A0A0A; font-size: 14px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "实心纯黑主按钮（Get Started / Create Goal）",
      targetEn: "Solid Black Primary CTA",
      restBg: "#171717",
      restBorder: "#171717",
      restColor: "#FAFAFA",
      hoverBg: "#262626",
      hoverBorder: "#262626",
      hoverColor: "#FAFAFA",
      transition: "background-color 150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet:
        ".shadcn-btn-primary { background: #171717; color: #FAFAFA; border-radius: 9999px; transition: background-color 150ms ease; }\n.shadcn-btn-primary:hover { background: #262626; }"
    },
    {
      targetZh: "浅灰次级按钮（View Components / Secondary）",
      targetEn: "Neutral Secondary Pill",
      restBg: "#F5F5F5",
      restBorder: "#F5F5F5",
      restColor: "#171717",
      hoverBg: "#EAEAEA",
      hoverBorder: "#E5E5E5",
      hoverColor: "#0A0A0A",
      transition: "background-color 150ms ease",
      cssSnippet:
        ".shadcn-btn-secondary { background: #F5F5F5; color: #171717; border-radius: 9999px; transition: background-color 150ms ease; }\n.shadcn-btn-secondary:hover { background: #EAEAEA; }"
    },
    {
      targetZh: "色板复制竖卡（Swatch Tile）",
      targetEn: "Interactive Color Swatch",
      restBg: "#F5F5F5",
      restBorder: "#E5E5E5",
      restColor: "#525252",
      hoverBg: "#EAEAEA",
      hoverBorder: "#A3A3A3",
      hoverColor: "#0A0A0A",
      transition: "transform 150ms ease, border-color 150ms ease",
      cssSnippet:
        ".shadcn-swatch { border-radius: 10px; transition: transform 150ms ease; }\n.shadcn-swatch:hover { transform: translateY(-2px); }"
    }
  ]
};
