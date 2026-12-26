import type { CatalogScrapedData } from "@/core/design-md";

export const gitbutlerScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1360px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://gitbutler.com/",
      desktopImg: "/catalog/gitbutler/pages/home-desktop.webp",
      mobileImg: "/catalog/gitbutler/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "暖纸顶部导航栏",
          nameEn: "Warm Paper Topbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "100px 透明暖纸导航栏承载蝴蝶结式 GitButler 标识、文档/博客入口与青绿 Log in 按钮。",
          noteEn: "Airy 100px header pairing the geometric GitButler mark with docs/blog links and a crisp teal Log in pill.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.84 },
            mobile: { topPct: 0, heightPct: 1.1 }
          }
        },
        {
          index: "02",
          nameZh: "编辑风首屏与命令行窗",
          nameEn: "Hero & CLI Terminal",
          layoutZh: "居中主视觉",
          layoutEn: "Hero + Term",
          noteZh: "82px 特色衬线标题配 CLI/Desktop 切换胶囊与暗色终端演示窗。",
          noteEn: "Bold 82px editorial display headline with CLI/Desktop switcher and a dark terminal preview card.",
          bounds: {
            desktop: { topPct: 1.84, heightPct: 19.16 },
            mobile: { topPct: 1.1, heightPct: 16.9 }
          }
        },
        {
          index: "03",
          nameZh: "功能亮点与对比矩阵",
          nameEn: "Features & Git Compare",
          layoutZh: "列表对比区",
          layoutEn: "Compare Table",
          noteZh: "展开堆叠分支、无限撤销与原版 Git 能力对比清单，浅白卡片配细线边框。",
          noteEn: "Clean hairline-ruled comparison table contrasting stacked branches, parallel work, and unlimited undo against vanilla Git.",
          bounds: {
            desktop: { topPct: 21, heightPct: 25 },
            mobile: { topPct: 18, heightPct: 27 }
          }
        },
        {
          index: "04",
          nameZh: "AI Agent 协作工作流",
          nameEn: "Built for Coding Agents",
          layoutZh: "浅青分栏带",
          layoutEn: "Teal Band",
          noteZh: "切换至柔和浅青（#D3F3F3）画布，呈现面向编码代理的自动化提交与审查体验。",
          noteEn: "Shifts smoothly into a soft #D3F3F3 aqua band showcasing agent-friendly CLI workflows and parallel sessions.",
          bounds: {
            desktop: { topPct: 46, heightPct: 18 },
            mobile: { topPct: 45, heightPct: 18 }
          }
        },
        {
          index: "05",
          nameZh: "更新动态与社区证言",
          nameEn: "Updates & Community Voices",
          layoutZh: "卡片加评价",
          layoutEn: "Cards + Quotes",
          noteZh: "彩色图文卡展示版本迭代故事与一线开发者口碑。",
          noteEn: "Vibrant release highlight cards stacked above authentic engineering testimonials.",
          bounds: {
            desktop: { topPct: 64, heightPct: 16 },
            mobile: { topPct: 63, heightPct: 17 }
          }
        },
        {
          index: "06",
          nameZh: "下载横幅与插画页脚",
          nameEn: "Download CTA & Footer",
          layoutZh: "双段撞色尾",
          layoutEn: "CTA + Footer",
          noteZh: "青绿渐变引导卡配趣味插画风多平台下载页脚。",
          noteEn: "Teal workflow banner closing into an illustrated multi-platform download footer.",
          bounds: {
            desktop: { topPct: 80, heightPct: 20 },
            mobile: { topPct: 80, heightPct: 20 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "gitbutler-sec-01",
      index: "01",
      nameZh: "暖纸透明顶部导航",
      nameEn: "Warm Paper Header",
      selector: "<header>",
      bbox: "1440 × 100px (y: 0px)",
      img: "/catalog/gitbutler/sections/01-header.webp",
      noteZh: "松弛舒适的 100px 暖灰导航栏配青绿高亮入口按钮。",
      noteEn: "Relaxed 100px warm-stone navbar anchored by a compact teal Log in button."
    },
    {
      id: "gitbutler-sec-02",
      index: "02",
      nameZh: "复古标题与暗色终端卡",
      nameEn: "Display Hero & CLI Card",
      selector: "<section>",
      bbox: "1440 × 840px (y: 100px)",
      img: "/catalog/gitbutler/sections/02-hero.webp",
      noteZh: "极具性格的 82px 展示标题与深棕黑 #272321 命令行演示窗口形成反差。",
      noteEn: "Expressive 82px display headline contrasted against a warm-charcoal #272321 CLI panel."
    },
    {
      id: "gitbutler-sec-03",
      index: "03",
      nameZh: "核心功能亮点矩阵",
      nameEn: "Feature Highlights Grid",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1100px)",
      img: "/catalog/gitbutler/sections/03-features.webp",
      noteZh: "以暖石 #F3F2F1 底与 1px #CAC6C3 边框有序排布全部 Git 增强特性。",
      noteEn: "Warm #F3F2F1 stone surface with 1px #CAC6C3 hairlines framing every Git workflow upgrade."
    },
    {
      id: "gitbutler-sec-04",
      index: "04",
      nameZh: "原生 Git 能力对比表",
      nameEn: "Git Feature Comparison",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1950px)",
      img: "/catalog/gitbutler/sections/04-compare.webp",
      noteZh: "纯白高对比清单直观列出堆叠 PR、并行分支等差异优势。",
      noteEn: "Crisp white comparison checklist clearly contrasting parallel branches and undo safety."
    },
    {
      id: "gitbutler-sec-05",
      index: "05",
      nameZh: "浅青 AI Agent 协作带",
      nameEn: "Aqua Agent Workflow Band",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2800px)",
      img: "/catalog/gitbutler/sections/05-agents.webp",
      noteZh: "清新的浅青色块（#D3F3F3）有效打破长页单调感并突出自动化主题。",
      noteEn: "Refreshing #D3F3F3 pastel-aqua band breaking vertical monotony to spotlight AI agent workflows."
    },
    {
      id: "gitbutler-sec-06",
      index: "06",
      nameZh: "下载引导与手绘风页脚",
      nameEn: "Download & Illustrated Foot",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 4584px)",
      img: "/catalog/gitbutler/sections/06-footer.webp",
      noteZh: "底部青绿横幅衔接原创插画与简洁跨平台安装链接。",
      noteEn: "Teal CTA banner leading cleanly into an illustrated cross-platform download footer."
    }
  ],
  measuredColors: [
    {
      roleZh: "暖石米白全局主画布",
      roleEn: "Warm Stone Canvas",
      cssVar: "--bg-canvas",
      hex: "#F3F2F1",
      share: "58.5%"
    },
    {
      roleZh: "清新浅青功能过渡带",
      roleEn: "Soft Aqua Band",
      cssVar: "--bg-aqua",
      hex: "#D3F3F3",
      share: "16.9%"
    },
    {
      roleZh: "纯白对比卡片表面",
      roleEn: "Crisp White Surface",
      cssVar: "--bg-surface",
      hex: "#FFFFFF",
      share: "14.1%"
    },
    {
      roleZh: "深棕炭黑终端演示面",
      roleEn: "Warm Charcoal Terminal",
      cssVar: "--bg-terminal",
      hex: "#272321",
      share: "8.1%"
    },
    {
      roleZh: "品牌青绿按钮强调色",
      roleEn: "Butler Teal Accent",
      cssVar: "--color-accent",
      hex: "#25B1B1",
      share: "0.5%"
    },
    {
      roleZh: "暖炭深棕正文主色",
      roleEn: "Espresso Primary Ink",
      cssVar: "--text-primary",
      hex: "#1C1917",
      share: "9%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "But Head",
      freeAlternative: "Fraunces",
      size: "82px",
      weight: "400",
      lineHeight: "82px",
      tracking: "-0.8px",
      cssSnippet: "font-family: \"Fraunces\", serif; font-size: 82px; font-weight: 400; line-height: 1; letter-spacing: -0.8px;"
    },
    {
      level: "H2 Section",
      detectedFamily: "But Head",
      freeAlternative: "Fraunces",
      size: "60px",
      weight: "400",
      lineHeight: "60px",
      tracking: "normal",
      cssSnippet: "font-family: \"Fraunces\", serif; font-size: 60px; font-weight: 400; line-height: 1;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "Geist Mono",
      freeAlternative: "Geist Mono",
      size: "14px",
      weight: "400",
      lineHeight: "21px",
      tracking: "normal",
      cssSnippet: "font-family: \"Geist Mono\", monospace; font-size: 14px; font-weight: 400; line-height: 1.5;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "终端命令行演示窗口",
      targetEn: "Dark CLI Panel",
      radius: "10px",
      border: "1px solid #3A3532",
      shadow: "none",
      cssSnippet: "border-radius: 10px; background: #272321; border: 1px solid #3A3532;"
    },
    {
      targetZh: "暖石细边对比卡片",
      targetEn: "Warm Stone Card",
      radius: "8px",
      border: "1px solid #CAC6C3",
      shadow: "none",
      cssSnippet: "border-radius: 8px; background: #FFFFFF; border: 1px solid #CAC6C3;"
    },
    {
      targetZh: "青绿紧凑操作按钮",
      targetEn: "Teal Action Pill",
      radius: "6px",
      border: "none",
      shadow: "none",
      cssSnippet: "height: 28px; padding: 0 8px; border-radius: 6px; background: #147D7D; color: #FFFFFF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "青绿主行动按钮",
      targetEn: "Primary Teal Button",
      restBg: "#147D7D",
      restBorder: "none",
      restColor: "#FFFFFF",
      hoverBg: "#0F6666",
      hoverBorder: "none",
      hoverColor: "#FFFFFF",
      transition: "background-color 120ms ease",
      cssSnippet: ".cta { background: #147D7D; color: #FFFFFF; } .cta:hover { background: #0F6666; }"
    },
    {
      targetZh: "暖石顶栏导航链接",
      targetEn: "Header Nav Item",
      restBg: "transparent",
      restBorder: "none",
      restColor: "#7C716A",
      hoverBg: "transparent",
      hoverBorder: "none",
      hoverColor: "#1C1917",
      transition: "color 120ms ease",
      cssSnippet: "header a { color: #7C716A; } header a:hover { color: #1C1917; }"
    }
  ]
};
