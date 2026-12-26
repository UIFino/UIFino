import type { CatalogScrapedData } from "@/core/design-md";

export const pocketbaseScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1140px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://pocketbase.io/",
      desktopImg: "/catalog/pocketbase/pages/home-desktop.webp",
      mobileImg: "/catalog/pocketbase/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "晴空冰蓝轻量顶栏",
          nameEn: "Sky-Ice Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高 75px，左侧极简方框 PB 字标，右侧 GitHub 与 2px 黑框文档入口。",
          noteEn: "75px minimal #B8DBE5 bar pairing the geometric PB mark with crisp dark-bordered actions.",
          bounds: {
            desktop: { topPct: 0, heightPct: 3.27 },
            mobile: { topPct: 0, heightPct: 3.92 }
          }
        },
        {
          index: "02",
          nameZh: "单文件开源后端首屏",
          nameEn: "1-File Backend Hero",
          layoutZh: "居中演示框",
          layoutEn: "Centered Demo",
          noteZh: "晴空冰蓝（#B8DBE5）托起核心特性标签与真实嵌入式管理后台预览窗口。",
          noteEn: "Airy #B8DBE5 sky backdrop framing 1-file backend bullets and a live admin UI preview.",
          bounds: {
            desktop: { topPct: 3.27, heightPct: 30.73 },
            mobile: { topPct: 3.92, heightPct: 26.08 }
          }
        },
        {
          index: "03",
          nameZh: "开箱即用核心模块与代码",
          nameEn: "Features & SDK Snippets",
          layoutZh: "双栏代码屏",
          layoutEn: "Code + List",
          noteZh: "纯白画布左侧列举数据库、鉴权与文件存储，右侧展示极简 JavaScript SDK 示例。",
          noteEn: "Pure white split pairing database, auth, and storage bullets with clean Ubuntu Mono SDK snippets.",
          bounds: {
            desktop: { topPct: 34.0, heightPct: 36.0 },
            mobile: { topPct: 30.0, heightPct: 34.0 }
          }
        },
        {
          index: "04",
          nameZh: "前端框架徽标与简洁页脚",
          nameEn: "Stack Logos & Footer",
          layoutZh: "徽标加底栏",
          layoutEn: "Logos + Footer",
          noteZh: "展示 Flutter、Svelte、Vue、React、Angular 集成标志后收束于轻量灰底页脚。",
          noteEn: "Clean frontend ecosystem logo strip above a calm minimalist FAQ and SDK footer.",
          bounds: {
            desktop: { topPct: 70.0, heightPct: 30.0 },
            mobile: { topPct: 64.0, heightPct: 36.0 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs",
      url: "https://pocketbase.io/docs",
      desktopImg: "/catalog/pocketbase/pages/docs-desktop.webp",
      mobileImg: "/catalog/pocketbase/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯白文档顶部导航栏",
          nameEn: "Clean Docs Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高 61px 的极简纯白细线文档顶栏。",
          noteEn: "Compact 61px crisp white documentation header.",
          bounds: {
            desktop: { topPct: 0, heightPct: 4.27 },
            mobile: { topPct: 0, heightPct: 2.56 }
          }
        },
        {
          index: "02",
          nameZh: "侧栏目录与安装指南正文",
          nameEn: "Sidebar & Intro Guide",
          layoutZh: "左导右正文",
          layoutEn: "Docs Split",
          noteZh: "规整展示单文件下载链接、提示框与命令示例，阅读密度舒适。",
          noteEn: "Clean single-file download instructions, warning callouts, and terminal launch examples.",
          bounds: {
            desktop: { topPct: 4.27, heightPct: 76.85 },
            mobile: { topPct: 2.56, heightPct: 82.42 }
          }
        },
        {
          index: "03",
          nameZh: "轻量灰底版权页脚",
          nameEn: "Minimal Light Footer",
          layoutZh: "简洁底栏区",
          layoutEn: "Light Footer",
          noteZh: "延续开源极简气质的紧凑链接收尾。",
          noteEn: "Compact open-source footer carrying FAQ, SDK, and MIT attribution.",
          bounds: {
            desktop: { topPct: 81.12, heightPct: 18.88 },
            mobile: { topPct: 84.98, heightPct: 15.02 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "pocketbase-sec-01",
      index: "01",
      nameZh: "晴空冰蓝极简顶栏",
      nameEn: "Sky-Ice Minimal Header",
      selector: "<header>",
      bbox: "1440 × 75px (y: 0px)",
      img: "/catalog/pocketbase/sections/01-header.webp",
      noteZh: "清爽无冗余的 #B8DBE5 冰蓝顶栏与锐利 2px 炭黑描边按钮。",
      noteEn: "Calm #B8DBE5 header pairing the PB mark with sharp 2px bordered controls."
    },
    {
      id: "pocketbase-sec-02",
      index: "02",
      nameZh: "单文件开源后端首屏",
      nameEn: "Single-File Backend Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 75px)",
      img: "/catalog/pocketbase/sections/02-footer.webp",
      noteZh: "直接呈现后台管理面板实景截图与在线体验入口。",
      noteEn: "Spotlights the embedded real-time admin UI directly in the opening viewport."
    },
    {
      id: "pocketbase-sec-03",
      index: "03",
      nameZh: "特性清单与极简 SDK",
      nameEn: "Features & SDK Demo",
      selector: "<section>",
      bbox: "1440 × 750px (y: 780px)",
      img: "/catalog/pocketbase/sections/03-features.webp",
      noteZh: "简洁黑白灰排版突出单文件 SQLite 实时引擎与客户端代码。",
      noteEn: "Clear monochrome typography framing embedded SQLite, auth, and JS SDK snippets."
    },
    {
      id: "pocketbase-sec-04",
      index: "04",
      nameZh: "主流框架兼容与页脚",
      nameEn: "Frontend Logos & Footer",
      selector: "<footer>",
      bbox: "1440 × 750px (y: 1545px)",
      img: "/catalog/pocketbase/sections/04-stack.webp",
      noteZh: "直观展示五大前端生态徽标并平稳落于简洁开源页脚。",
      noteEn: "Compact ecosystem logo strip leading into the calm open-source footer."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白文档主画布底",
      roleEn: "Clean White Main Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "69.5%"
    },
    {
      roleZh: "标志性晴空冰蓝首屏",
      roleEn: "Sky-Ice Hero Wash",
      cssVar: "--brand-sky",
      hex: "#B8DBE5",
      share: "21.2%"
    },
    {
      roleZh: "极浅灰代码块与底栏",
      roleEn: "Soft Slate Surface",
      cssVar: "--brand-surface",
      hex: "#E8EAEE",
      share: "7.9%"
    },
    {
      roleZh: "浅灰细线分割边框色",
      roleEn: "Hairline Gray Border",
      cssVar: "--brand-border",
      hex: "#D9DDE2",
      share: "1.3%"
    },
    {
      roleZh: "沉稳炭黑主文字描边",
      roleEn: "Charcoal Primary Ink",
      cssVar: "--brand-ink",
      hex: "#25272D",
      share: "0.5%"
    },
    {
      roleZh: "冷灰石板辅助说明色",
      roleEn: "Muted Slate Ink",
      cssVar: "--brand-muted",
      hex: "#58666F",
      share: "0.3%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Source Sans Pro",
      freeAlternative: "IBM Plex Sans",
      size: "36px",
      weight: "600",
      lineHeight: "44px (1.22)",
      tracking: "-0.015em",
      cssSnippet: "font-family: \"IBM Plex Sans\", system-ui, sans-serif; font-size: 36px; font-weight: 600; line-height: 1.22; color: #25272D;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Source Sans Pro",
      freeAlternative: "IBM Plex Sans",
      size: "22px",
      weight: "500",
      lineHeight: "28px (1.27)",
      tracking: "0em",
      cssSnippet: "font-family: \"IBM Plex Sans\", system-ui, sans-serif; font-size: 22px; font-weight: 500; line-height: 1.27; color: #25272D;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Source Sans Pro",
      freeAlternative: "Inter",
      size: "15px",
      weight: "400",
      lineHeight: "22px (1.47)",
      tracking: "0em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 15px; line-height: 1.47; color: #25272D;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "Ubuntu Mono",
      freeAlternative: "JetBrains Mono",
      size: "14px",
      weight: "400",
      lineHeight: "20px (1.43)",
      tracking: "0em",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 14px; line-height: 20px; color: #25272D;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "炭黑硬朗 4px 实色主钮",
      targetEn: "Solid Charcoal 4px CTA",
      radius: "4px",
      border: "2px solid #25272D",
      shadow: "none",
      extra: "height: 44px · padding: 0 24px",
      cssSnippet: "height: 44px; padding: 0 24px; border-radius: 4px; background: #25272D; color: #FFFFFF; border: 2px solid #25272D; font-weight: 600;"
    },
    {
      targetZh: "2px 黑框次级描边按钮",
      targetEn: "2px Outlined Secondary CTA",
      radius: "4px",
      border: "2px solid #25272D",
      shadow: "none",
      extra: "background: transparent",
      cssSnippet: "background: transparent; border: 2px solid #25272D; border-radius: 4px; color: #25272D; font-weight: 600;"
    },
    {
      targetZh: "浅灰极简代码容器框",
      targetEn: "Soft Gray Code Block",
      radius: "4px",
      border: "1px solid #DFE2E7",
      shadow: "none",
      extra: "background: #E8EAEE",
      cssSnippet: "background: #E8EAEE; border: 1px solid #DFE2E7; border-radius: 4px; color: #25272D;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "炭黑主要演示按钮",
      targetEn: "Solid Charcoal Demo CTA",
      restBg: "#25272D",
      restBorder: "#25272D",
      restColor: "#FFFFFF",
      hoverBg: "#393D47",
      hoverBorder: "#393D47",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".pb-btn { background: #25272D; color: #FFFFFF; border: 2px solid #25272D; border-radius: 4px; transition: background-color 150ms ease; }\n.pb-btn:hover { background: #393D47; }"
    },
    {
      targetZh: "透明描边文档按钮",
      targetEn: "Outlined Docs Button",
      restBg: "#B8DBE5",
      restBorder: "#25272D",
      restColor: "#25272D",
      hoverBg: "#25272D",
      hoverBorder: "#25272D",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".pb-ghost { background: transparent; color: #25272D; border: 2px solid #25272D; border-radius: 4px; transition: all 150ms ease; }\n.pb-ghost:hover { background: #25272D; color: #FFFFFF; }"
    }
  ]
};
