import type { CatalogScrapedData } from "@/core/design-md";

export const nuxtScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://nuxt.com/",
      desktopImg: "/catalog/nuxt/pages/home-desktop.webp",
      mobileImg: "/catalog/nuxt/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "暗色毛玻璃顶栏",
          nameEn: "Dark Blur Topbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "64px 固定半透明炭黑顶栏，左侧 Nuxt 翠绿徽标、中间文档生态导航、右侧快捷键搜索与 GitHub 入口。",
          noteEn: "Fixed 64px frosted obsidian header with green Nuxt wordmark, centered docs links, and right-aligned search and GitHub actions.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.83 },
            mobile: { topPct: 0, heightPct: 0.65 }
          }
        },
        {
          index: "02",
          nameZh: "全栈框架首屏与徽标墙",
          nameEn: "Hero & Logo Wall",
          layoutZh: "居中主视觉",
          layoutEn: "Hero + Logos",
          noteZh: "72px Outfit 白字主标配 #00DC82 荧光翠绿按钮，下方衔接命令行复制条与全球企业背书横排。",
          noteEn: "72px Outfit display title paired with an electric #00DC82 CTA, CLI install snippet, and monochrome enterprise logo row.",
          bounds: {
            desktop: { topPct: 0.83, heightPct: 16.17 },
            mobile: { topPct: 0.65, heightPct: 11.35 }
          }
        },
        {
          index: "03",
          nameZh: "核心特性与技术栈卡片",
          nameEn: "Features & Tech Stack",
          layoutZh: "三列网格卡",
          layoutEn: "3-Col Bento",
          noteZh: "以 #181818 暗卡片配合 1px #262626 细边展示 Vue.js、Vite、Nitro 等核心底层能力。",
          noteEn: "Hairline-bordered #181818 dark cards highlighting Vue.js, Vite, and Nitro pillars with subtle colored accents.",
          bounds: {
            desktop: { topPct: 17, heightPct: 26 },
            mobile: { topPct: 12, heightPct: 28 }
          }
        },
        {
          index: "04",
          nameZh: "模块生态与部署能力",
          nameEn: "Modules & Deployment",
          layoutZh: "双栏交替流",
          layoutEn: "Alt Feature",
          noteZh: "展开插拔模块市场、多云边缘部署节点与全球开发者原声卡片墙。",
          noteEn: "Alternating showcase covering plug-and-play modules, edge deployment targets, and developer testimonial grid.",
          bounds: {
            desktop: { topPct: 43, heightPct: 37 },
            mobile: { topPct: 40, heightPct: 34 }
          }
        },
        {
          index: "05",
          nameZh: "案例展示与赞助商",
          nameEn: "Showcase & Sponsors",
          layoutZh: "宽幅图文墙",
          layoutEn: "Cards + Logos",
          noteZh: "三栏展示生产环境案例实拍与白金赞助商图标阵列，衔接简洁订阅区。",
          noteEn: "Three-column production showcase cards and sponsor emblem bands leading into the newsletter bar.",
          bounds: {
            desktop: { topPct: 80, heightPct: 16.16 },
            mobile: { topPct: 74, heightPct: 17.99 }
          }
        },
        {
          index: "06",
          nameZh: "深炭多列页脚",
          nameEn: "Multi-Column Footer",
          layoutZh: "四列加订阅",
          layoutEn: "4-Col Footer",
          noteZh: "Community、Ecosystem、Explore、Enterprise 四列索引配右侧邮箱订阅与版权行。",
          noteEn: "Four navigation columns paired with a newsletter signup form and minimal social links.",
          bounds: {
            desktop: { topPct: 96.16, heightPct: 3.84 },
            mobile: { topPct: 91.99, heightPct: 8.01 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新日志",
      titleEn: "Changelog",
      path: "/updates",
      url: "https://nuxt.com/updates",
      desktopImg: "/catalog/nuxt/pages/changelog-desktop.webp",
      mobileImg: "/catalog/nuxt/pages/changelog-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "暗色毛玻璃顶栏",
          nameEn: "Dark Blur Topbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "复用全站统一 64px 半透明炭黑导航栏。",
          noteEn: "Shared 64px frosted obsidian navigation bar across all Nuxt subpages.",
          bounds: {
            desktop: { topPct: 0, heightPct: 3.24 },
            mobile: { topPct: 0, heightPct: 1.98 }
          }
        },
        {
          index: "02",
          nameZh: "更新标题与筛选",
          nameEn: "Updates Title & Tabs",
          layoutZh: "居中页头区",
          layoutEn: "Header + Tabs",
          noteZh: "Updates 主标题搭配分类筛选标签与关键词检索框。",
          noteEn: "Updates heading paired with changelog category tabs and inline article search.",
          bounds: {
            desktop: { topPct: 3.24, heightPct: 33.13 },
            mobile: { topPct: 1.98, heightPct: 23.96 }
          }
        },
        {
          index: "03",
          nameZh: "版本文章卡片流",
          nameEn: "Release Articles Feed",
          layoutZh: "三列卡片墙",
          layoutEn: "Article Grid",
          noteZh: "呈现 Nuxt 4.7、Nuxt DevTools v4 与安全补丁等图文发布条目。",
          noteEn: "Chronological article cards covering Nuxt 4.7, DevTools v4, and security patch releases.",
          bounds: {
            desktop: { topPct: 36.37, heightPct: 48.61 },
            mobile: { topPct: 25.94, heightPct: 49.67 }
          }
        },
        {
          index: "04",
          nameZh: "深炭多列页脚",
          nameEn: "Multi-Column Footer",
          layoutZh: "四列加订阅",
          layoutEn: "4-Col Footer",
          noteZh: "复用统一四栏站点索引与底部订阅框。",
          noteEn: "Consistent four-column footer and newsletter input.",
          bounds: {
            desktop: { topPct: 84.98, heightPct: 15.02 },
            mobile: { topPct: 75.61, heightPct: 24.39 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs",
      url: "https://nuxt.com/docs",
      desktopImg: "/catalog/nuxt/pages/docs-desktop.webp",
      mobileImg: "/catalog/nuxt/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "双层文档顶栏",
          nameEn: "Docs Dual Topbar",
          layoutZh: "单行轻量栏",
          layoutEn: "Docs Topbar",
          noteZh: "桌面端 112px 含二级文档分类切换，移动端折叠为 64px 精简顶栏。",
          noteEn: "Desktop 112px bar with doc section switcher; collapses cleanly to a 64px bar on mobile.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.78 },
            mobile: { topPct: 0, heightPct: 0.98 }
          }
        },
        {
          index: "02",
          nameZh: "三栏技术文档主体",
          nameEn: "Three-Column Docs Body",
          layoutZh: "三栏文档框",
          layoutEn: "3-Col Docs",
          noteZh: "左树目录、中暗色阅读排版与右大纲导航组成典型 Nuxt UI 文档体验。",
          noteEn: "Left tree sidebar, dark readable center column, and right on-page outline powered by Nuxt UI.",
          bounds: {
            desktop: { topPct: 2.78, heightPct: 89.84 },
            mobile: { topPct: 0.98, heightPct: 86.88 }
          }
        },
        {
          index: "03",
          nameZh: "深炭多列页脚",
          nameEn: "Multi-Column Footer",
          layoutZh: "四列加订阅",
          layoutEn: "4-Col Footer",
          noteZh: "承接文档阅读底部的全站索引与订阅模块。",
          noteEn: "Standard four-column footer closing the documentation page.",
          bounds: {
            desktop: { topPct: 92.62, heightPct: 7.38 },
            mobile: { topPct: 87.86, heightPct: 12.14 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "nuxt-sec-01",
      index: "01",
      nameZh: "毛玻璃顶部导航栏",
      nameEn: "Frosted Header Bar",
      selector: "<header>",
      bbox: "1440 × 64px (y: 0px)",
      img: "/catalog/nuxt/sections/01-header.webp",
      noteZh: "半透明炭黑背景叠加 8px 背景模糊与 1px 底边线，突出翠绿山峰徽标。",
      noteEn: "Semi-transparent obsidian bar with 8px blur and 1px hairline border framing the emerald mountain mark."
    },
    {
      id: "nuxt-sec-02",
      index: "02",
      nameZh: "全栈框架暗黑首屏",
      nameEn: "Full-Stack Hero Section",
      selector: "<section>",
      bbox: "1440 × 840px (y: 64px)",
      img: "/catalog/nuxt/sections/02-div.webp",
      noteZh: "大号 Outfit 紧字距白字配高饱和 #00DC82 行动按钮与深黑字前景。",
      noteEn: "Tight-tracked Outfit white headline anchored by a vibrant #00DC82 CTA with high-contrast dark label."
    },
    {
      id: "nuxt-sec-03",
      index: "03",
      nameZh: "核心技术栈三列卡片",
      nameEn: "Core Pillars Bento Grid",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1050px)",
      img: "/catalog/nuxt/sections/03-features.webp",
      noteZh: "低对比 #181818 卡片表面与 1px #262626 边界精确区分 Vue、Vite 与 Nitro。",
      noteEn: "Subtle #181818 cards edged in 1px #262626 hairlines distinguishing Vue, Vite, and Nitro pillars."
    },
    {
      id: "nuxt-sec-04",
      index: "04",
      nameZh: "生态模块与开发者评价",
      nameEn: "Modules & Ecosystem Band",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3250px)",
      img: "/catalog/nuxt/sections/04-modules.webp",
      noteZh: "将可插拔模块生态与开发者口碑卡片组织进规整暗黑网格。",
      noteEn: "Organizes plug-and-play ecosystem modules and community quotes into a disciplined dark grid."
    },
    {
      id: "nuxt-sec-05",
      index: "05",
      nameZh: "四栏导航与订阅页脚",
      nameEn: "Four-Column Footer",
      selector: "<footer>",
      bbox: "1440 × 297px (y: 7440px)",
      img: "/catalog/nuxt/sections/05-footer.webp",
      noteZh: "收束全站文档链接、社群入口与邮箱订阅表单，保持极低视觉噪点。",
      noteEn: "Closes the site with four structured link columns, social icons, and a compact newsletter form."
    }
  ],
  measuredColors: [
    {
      roleZh: "炭黑卡片与内容表面",
      roleEn: "Obsidian Surface Fill",
      cssVar: "--bg-surface",
      hex: "#181818",
      share: "50.6%"
    },
    {
      roleZh: "极黑全局主画布",
      roleEn: "Deep Charcoal Canvas",
      cssVar: "--bg-canvas",
      hex: "#0A0A0A",
      share: "47.9%"
    },
    {
      roleZh: "品牌荧光翠绿强调色",
      roleEn: "Nuxt Emerald Accent",
      cssVar: "--color-accent",
      hex: "#00DC82",
      share: "0.5%"
    },
    {
      roleZh: "亮白主要正文与标题",
      roleEn: "Primary Off-White Ink",
      cssVar: "--text-primary",
      hex: "#E5E5E5",
      share: "12%"
    },
    {
      roleZh: "次要说明与副标题灰",
      roleEn: "Muted Neutral Gray",
      cssVar: "--text-muted",
      hex: "#A1A1A1",
      share: "5%"
    },
    {
      roleZh: "卡片细线边框灰",
      roleEn: "Hairline Card Border",
      cssVar: "--border-subtle",
      hex: "#262626",
      share: "3%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Outfit",
      freeAlternative: "Outfit",
      size: "72px",
      weight: "500",
      lineHeight: "72px",
      tracking: "-1.8px",
      cssSnippet: "font-family: \"Outfit\", sans-serif; font-size: 72px; font-weight: 500; letter-spacing: -1.8px; line-height: 1;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Outfit",
      freeAlternative: "Outfit",
      size: "16px",
      weight: "500",
      lineHeight: "24px",
      tracking: "normal",
      cssSnippet: "font-family: \"Outfit\", sans-serif; font-size: 16px; font-weight: 500; line-height: 1.5;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "16px",
      weight: "500",
      lineHeight: "24px",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 16px; font-weight: 500; line-height: 1.5;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "Inter",
      freeAlternative: "JetBrains Mono",
      size: "11px",
      weight: "500",
      lineHeight: "15.7px",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", monospace; font-size: 11px; font-weight: 500; line-height: 1.43;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "半透明固定顶栏",
      targetEn: "Frosted Fixed Header",
      radius: "0px",
      border: "1px solid #262626",
      shadow: "none",
      extra: "backdrop-filter: blur(8px)",
      cssSnippet: "height: 64px; background: rgba(10, 10, 10, 0.75); backdrop-filter: blur(8px); border-bottom: 1px solid #262626;"
    },
    {
      targetZh: "翠绿主行动按钮",
      targetEn: "Primary Emerald CTA",
      radius: "6px",
      border: "none",
      shadow: "none",
      cssSnippet: "height: 40px; padding: 0 12px; border-radius: 6px; background: #00DC82; color: #171717;"
    },
    {
      targetZh: "核心特性卡片容器",
      targetEn: "Feature Bento Card",
      radius: "8px",
      border: "1px solid #262626",
      shadow: "none",
      cssSnippet: "border-radius: 8px; background: #181818; border: 1px solid #262626;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "翠绿主要行动按钮",
      targetEn: "Primary Emerald Button",
      restBg: "#00DC82",
      restBorder: "none",
      restColor: "#171717",
      hoverBg: "#00C172",
      hoverBorder: "none",
      hoverColor: "#0A0A0A",
      transition: "background-color 150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: "button { background: #00DC82; color: #171717; } button:hover { background: #00C172; color: #0A0A0A; }"
    },
    {
      targetZh: "暗底特性轮廓按钮",
      targetEn: "Outline Dark Card Link",
      restBg: "#181818",
      restBorder: "1px solid #262626",
      restColor: "#E5E5E5",
      hoverBg: "#262626",
      hoverBorder: "1px solid #404040",
      hoverColor: "#FFFFFF",
      transition: "all 150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".card:hover { background: #262626; border-color: #404040; color: #FFFFFF; }"
    }
  ]
};
