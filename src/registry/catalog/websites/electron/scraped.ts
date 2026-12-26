import type { CatalogScrapedData } from "@/core/design-md";

export const electronScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1328px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.electronjs.org/",
      desktopImg: "/catalog/electron/pages/home-desktop.webp",
      mobileImg: "/catalog/electron/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "冰蓝首屏与主按钮",
          nameEn: "Ice Hero & Pill CTA",
          layoutZh: "居中主视觉",
          layoutEn: "Hero + Pill",
          noteZh: "柔和冰川蓝白（#EEF3F8 / #FFFFFF）渐层配 56px Inter 粗标与深炭黑青字质感胶囊主按钮。",
          noteEn: "Airy glacial-white (#EEF3F8 / #FFFFFF) canvas centering a bold 56px Inter headline and tactile obsidian/cyan pill CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 14.07 },
            mobile: { topPct: 0, heightPct: 9.74 }
          }
        },
        {
          index: "02",
          nameZh: "核心特性六宫格",
          nameEn: "Core Pillars Grid",
          layoutZh: "三列网格卡",
          layoutEn: "3-Col Grid",
          noteZh: "清爽呈现 Web 驱动、跨平台、开放生态、稳定安全与可扩展性六大基石。",
          noteEn: "Neat three-column grid outlining web-powered, cross-platform, stable, secure, and extensible pillars.",
          bounds: {
            desktop: { topPct: 14.07, heightPct: 13.44 },
            mobile: { topPct: 9.74, heightPct: 14.83 }
          }
        },
        {
          index: "03",
          nameZh: "原生界面与背书徽标",
          nameEn: "Native UI & Adopters",
          layoutZh: "图文交替流",
          layoutEn: "UI + Logos",
          noteZh: "陈列 OpenAI、Slack、Claude、VS Code 等顶级桌面应用，并展示系统原生窗体实拍。",
          noteEn: "Credits OpenAI, Slack, Claude, and VS Code above macOS/Windows native desktop window mockups.",
          bounds: {
            desktop: { topPct: 27.51, heightPct: 31.49 },
            mobile: { topPct: 24.57, heightPct: 30.43 }
          }
        },
        {
          index: "04",
          nameZh: "工程工具与应用生态",
          nameEn: "Forge, Fiddle & Apps Wall",
          layoutZh: "深浅交替区",
          layoutEn: "Tools + Wall",
          noteZh: "暗黑 Electron Forge/Fiddle 终端窗口衔接五彩桌面应用图标矩阵。",
          noteEn: "Dark Electron Forge and Fiddle code panels flowing into a colorful showcase grid of beloved desktop apps.",
          bounds: {
            desktop: { topPct: 59, heightPct: 30.95 },
            mobile: { topPct: 55, heightPct: 33 }
          }
        },
        {
          index: "05",
          nameZh: "浅灰多列站点页脚",
          nameEn: "Light Multi-Column Footer",
          layoutZh: "多列索引尾",
          layoutEn: "Link Footer",
          noteZh: "极简浅冷灰背景收束文档、社区与 OpenJS 基金会署名。",
          noteEn: "Clean glacial-gray footer grouping docs, community links, and OpenJS Foundation attribution.",
          bounds: {
            desktop: { topPct: 89.95, heightPct: 10.05 },
            mobile: { topPct: 88, heightPct: 12 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "electron-sec-01",
      index: "01",
      nameZh: "冰川白首屏与质感胶囊",
      nameEn: "Glacial Hero & Dark Pill",
      selector: "<header>",
      bbox: "1440 × 587px (y: 0px)",
      img: "/catalog/electron/sections/01-header.webp",
      noteZh: "微光冰蓝白底衬托深黑配冰青字（#9FEAF9）微倒角全圆角按钮。",
      noteEn: "Soft ice-white hero spotlighting a beveled obsidian pill button with #9FEAF9 cyan typography."
    },
    {
      id: "electron-sec-02",
      index: "02",
      nameZh: "Web 原生技术优势条",
      nameEn: "Web-Powered Strip",
      selector: "<div>",
      bbox: "1440 × 194px (y: 587px)",
      img: "/catalog/electron/sections/02-div.webp",
      noteZh: "精致简洁的三列图文摘要阐明 Chromium + Node.js 架构。",
      noteEn: "Compact three-column summary explaining Chromium and Node.js integration."
    },
    {
      id: "electron-sec-03",
      index: "03",
      nameZh: "知名应用背书徽标带",
      nameEn: "Best-in-Class App Logos",
      selector: "<article>",
      bbox: "1440 × 746px (y: 781px)",
      img: "/catalog/electron/sections/03-article.webp",
      noteZh: "单色陈列 OpenAI、Slack、Claude、VS Code、Figma 等桌面端标杆。",
      noteEn: "Monochrome showcase featuring OpenAI, Slack, Claude, VS Code, and Figma."
    },
    {
      id: "electron-sec-04",
      index: "04",
      nameZh: "跨平台原生窗口演示",
      nameEn: "Native Desktop Window UI",
      selector: "<article>",
      bbox: "1440 × 606px (y: 1527px)",
      img: "/catalog/electron/sections/04-article.webp",
      noteZh: "细腻高保真桌面窗口截图直观展现系统级菜单与毛玻璃。",
      noteEn: "Crisp high-resolution window previews highlighting native menus and translucent chrome."
    },
    {
      id: "electron-sec-05",
      index: "05",
      nameZh: "开发者工具套件展示",
      nameEn: "Electron Forge & Fiddle",
      selector: "<article>",
      bbox: "1440 × 840px (y: 2133px)",
      img: "/catalog/electron/sections/05-article.webp",
      noteZh: "深炭黑代码界面与柔和冰灰卡片相映衬，兼顾颜值与实用。",
      noteEn: "Contrasts dark tooling previews against calm glacial card containers."
    },
    {
      id: "electron-sec-06",
      index: "06",
      nameZh: "多列文档与社区页脚",
      nameEn: "Clean OpenJS Footer",
      selector: "<footer>",
      bbox: "1440 × 558px (y: 4992px)",
      img: "/catalog/electron/sections/06-footer.webp",
      noteZh: "轻柔留白排布全部开源文档、治理与社区链接。",
      noteEn: "Airy closing footer organizing documentation, governance, and developer resources."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯白主要内容表面",
      roleEn: "Pure White Surface",
      cssVar: "--bg-surface",
      hex: "#FFFFFF",
      share: "43.7%"
    },
    {
      roleZh: "冰川浅蓝柔和底面",
      roleEn: "Glacial Light Canvas",
      cssVar: "--bg-canvas",
      hex: "#F3F6FA",
      share: "31.5%"
    },
    {
      roleZh: "深炭黑终端与主按钮",
      roleEn: "Obsidian Dark Accent",
      cssVar: "--bg-dark",
      hex: "#1B1C26",
      share: "11.2%"
    },
    {
      roleZh: "招牌原子冰青高亮字",
      roleEn: "Electron Ice Cyan",
      cssVar: "--accent-cyan",
      hex: "#9FEAF9",
      share: "1%"
    },
    {
      roleZh: "深湖青文字强调链接",
      roleEn: "Deep Teal Link Accent",
      cssVar: "--color-accent",
      hex: "#006F85",
      share: "3%"
    },
    {
      roleZh: "石板灰正文阅读色",
      roleEn: "Slate Prose Gray",
      cssVar: "--text-muted",
      hex: "#4C5266",
      share: "6%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "56px",
      weight: "650",
      lineHeight: "62px",
      tracking: "-1.57px",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 56px; font-weight: 600; letter-spacing: -1.57px; line-height: 1.11;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "32px",
      weight: "650",
      lineHeight: "38px",
      tracking: "-0.77px",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 32px; font-weight: 600; letter-spacing: -0.77px;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "14px",
      weight: "400",
      lineHeight: "22px",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 14px; font-weight: 400; line-height: 1.57;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "System Mono",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "500",
      lineHeight: "18px",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", monospace; font-size: 13px; font-weight: 500;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "微倒角黑青胶囊按钮",
      targetEn: "Beveled Obsidian Pill",
      radius: "999px",
      border: "none",
      shadow: "0 1px 2px rgba(27,28,38,0.35), 0 4px 12px -4px rgba(27,28,38,0.6), inset 0 0.5px 0 rgba(255,255,255,0.5)",
      cssSnippet: "height: 45px; padding: 0 22px; border-radius: 999px; background: #1B1C26; color: #9FEAF9;"
    },
    {
      targetZh: "冰川白原生应用卡片",
      targetEn: "Glacial Showcase Card",
      radius: "12px",
      border: "1px solid #DDE5EE",
      shadow: "0 2px 8px rgba(27, 28, 38, 0.04)",
      cssSnippet: "border-radius: 12px; background: #FFFFFF; border: 1px solid #DDE5EE;"
    },
    {
      targetZh: "暗炭黑工程代码窗口",
      targetEn: "Dark Tooling Terminal",
      radius: "12px",
      border: "1px solid #2D3140",
      shadow: "0 12px 32px -12px rgba(27, 28, 38, 0.28)",
      cssSnippet: "border-radius: 12px; background: #1B1C26; border: 1px solid #2D3140;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深炭冰青主行动按钮",
      targetEn: "Primary Obsidian Pill",
      restBg: "#1B1C26",
      restBorder: "none",
      restColor: "#9FEAF9",
      hoverBg: "#2A2C3B",
      hoverBorder: "none",
      hoverColor: "#C5F5FF",
      transition: "all 220ms cubic-bezier(0.32, 0.72, 0, 1)",
      cssSnippet: ".cta { background: #1B1C26; color: #9FEAF9; } .cta:hover { background: #2A2C3B; color: #C5F5FF; }"
    },
    {
      targetZh: "深湖青文字链接",
      targetEn: "Deep Teal Inline Link",
      restBg: "transparent",
      restBorder: "none",
      restColor: "#006F85",
      hoverBg: "transparent",
      hoverBorder: "none",
      hoverColor: "#005363",
      transition: "color 150ms ease",
      cssSnippet: "a { color: #006F85; } a:hover { color: #005363; }"
    }
  ]
};
