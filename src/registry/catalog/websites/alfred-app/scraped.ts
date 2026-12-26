import type { CatalogScrapedData } from "@/core/design-md";

export const alfredAppScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1210px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.alfredapp.com/",
      desktopImg: "/catalog/alfred-app/pages/home-desktop.webp",
      mobileImg: "/catalog/alfred-app/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "皇家紫 Alfred 6 首屏舞台",
          nameEn: "Royal Violet Alfred 6 Hero",
          layoutZh: "左文右图",
          layoutEn: "Split Hero",
          noteZh: "标志性 #5C1F87 深皇家紫衬托 92.8px Bitter 标题、经典圆礼帽徽章与纯净白下载主按钮。",
          noteEn: "Signature #5C1F87 royal-violet banner featuring the 92.8px Bitter headline, bowler hat emblem, and crisp white download CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 10.91 },
            mobile: { topPct: 0, heightPct: 5.27 }
          }
        },
        {
          index: "02",
          nameZh: "极简搜索启动框预览",
          nameEn: "Launcher Search Preview",
          layoutZh: "居中叠排",
          layoutEn: "Centered UI",
          noteZh: "直观展示 macOS 经典快捷键搜索框与轻量即时响应界面。",
          noteEn: "Showcases Alfred's understated hotkey search bar hovering over sleek dark macOS chrome.",
          bounds: {
            desktop: { topPct: 10.91, heightPct: 9.6 },
            mobile: { topPct: 5.27, heightPct: 3.76 }
          }
        },
        {
          index: "03",
          nameZh: "多窗口应用截图拼贴",
          nameEn: "Workflow Collage Stage",
          layoutZh: "斜向拼贴",
          layoutEn: "UI Collage",
          noteZh: "多张暗色偏好设置与工作流编辑器截屏交错陈列。",
          noteEn: "Layered dark preference windows and automation previews fanned dynamically across obsidian.",
          bounds: {
            desktop: { topPct: 20.51, heightPct: 12.19 },
            mobile: { topPct: 9.03, heightPct: 4.36 }
          }
        },
        {
          index: "04",
          nameZh: "工作流扩展与自动化",
          nameEn: "Extend & Automate Band",
          layoutZh: "图文并排",
          layoutEn: "Split Feature",
          noteZh: "用极简线稿图标阐述 Powerpack 节点编排与自定义脚本动作。",
          noteEn: "Explains Powerpack visual workflows and custom script automation in calm monochrome.",
          bounds: {
            desktop: { topPct: 32.7, heightPct: 6.61 },
            mobile: { topPct: 13.39, heightPct: 4.63 }
          }
        },
        {
          index: "05",
          nameZh: "指尖效率图标矩阵",
          nameEn: "Productivity Feature Grid",
          layoutZh: "三列图标",
          layoutEn: "Icon Matrix",
          noteZh: "以湖青（#30A4B9）描边图标整齐呈现剪贴板历史、文本扩展、音乐控制与快捷命令。",
          noteEn: "Structured grid of crisp teal-line icons covering clipboard history, snippets, and hotkeys.",
          bounds: {
            desktop: { topPct: 39.31, heightPct: 31.6 },
            mobile: { topPct: 18.02, heightPct: 53.47 }
          }
        },
        {
          index: "06",
          nameZh: "匠心手工与隐私承诺",
          nameEn: "Handcrafted & Local Privacy",
          layoutZh: "三列背书",
          layoutEn: "3-Col Trust",
          noteZh: "凸显原生极速性能、本地优先隐私保护与十年以上独立打磨。",
          noteEn: "Highlights handcrafted native speed, local-first privacy, and independent longevity.",
          bounds: {
            desktop: { topPct: 70.91, heightPct: 7.92 },
            mobile: { topPct: 71.49, heightPct: 8.81 }
          }
        },
        {
          index: "07",
          nameZh: "全球口碑与免费下载页脚",
          nameEn: "Download CTA & Dark Footer",
          layoutZh: "收尾加页脚",
          layoutEn: "CTA + Footer",
          noteZh: "汇总下载入口、Powerpack 升级卡片与深黑站点地图页脚。",
          noteEn: "Pairs free download and Powerpack cards with a crisp obsidian footer.",
          bounds: {
            desktop: { topPct: 78.83, heightPct: 21.17 },
            mobile: { topPct: 80.3, heightPct: 19.7 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "alfred-app-sec-01",
      index: "01",
      nameZh: "皇家紫首屏与礼帽徽章",
      nameEn: "Alfred 6 Violet Hero",
      selector: "<section>",
      bbox: "1440 × 775px (y: 0px)",
      img: "/catalog/alfred-app/sections/01-header.webp",
      noteZh: "饱满的 #5C1F87 紫底搭配巨幅 92.8px 标题与极简白底下载按钮。",
      noteEn: "Bold #5C1F87 royal-violet banner framed by the 92.8px headline and crisp bowler hat icon."
    },
    {
      id: "alfred-app-sec-02",
      index: "02",
      nameZh: "极简快捷搜索窗",
      nameEn: "Understated Search Box",
      selector: "<section>",
      bbox: "1440 × 682px (y: 775px)",
      img: "/catalog/alfred-app/sections/02-section.webp",
      noteZh: "暗炭灰舞台凸显极简浮层搜索框，清晰传达键盘效率哲学。",
      noteEn: "Matte charcoal stage spotlighting the signature keyboard-first search bar."
    },
    {
      id: "alfred-app-sec-03",
      index: "03",
      nameZh: "暗色工作流界面拼贴",
      nameEn: "Dark UI Collage Stage",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1457px)",
      img: "/catalog/alfred-app/sections/03-section.webp",
      noteZh: "斜向叠加多组原生 macOS 暗色窗口，兼具工具密度与光影秩序。",
      noteEn: "Dynamic fan of dark macOS app frames conveying deep capability with polish."
    },
    {
      id: "alfred-app-sec-04",
      index: "04",
      nameZh: "工作流扩展与自动化",
      nameEn: "Extend & Automate Band",
      selector: "<section>",
      bbox: "1440 × 470px (y: 2323px)",
      img: "/catalog/alfred-app/sections/04-section.webp",
      noteZh: "简洁分栏阐述无代码节点工作流连接系统与 Web 服务能力。",
      noteEn: "Focused split layout outlining visual node-based automation and hotkey triggers."
    },
    {
      id: "alfred-app-sec-05",
      index: "05",
      nameZh: "全功能效率图标矩阵",
      nameEn: "Productivity Icon Grid",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2793px)",
      img: "/catalog/alfred-app/sections/05-section.webp",
      noteZh: "深灰底配细腻湖青（#30A4B9）线性图标，清晰归类数十项核心功能。",
      noteEn: "Crisp dark matrix accented with #30A4B9 teal line icons indexing core utilities."
    },
    {
      id: "alfred-app-sec-06",
      index: "06",
      nameZh: "匠心独立与隐私保障",
      nameEn: "Handcrafted & Privacy Strip",
      selector: "<section>",
      bbox: "1440 × 563px (y: 5038px)",
      img: "/catalog/alfred-app/sections/06-section.webp",
      noteZh: "三枚精致盾牌与闪电图标强化原生性能、无云端追踪与本地隐私。",
      noteEn: "Three crisp monochrome badges reinforcing native speed and local-first privacy."
    }
  ],
  measuredColors: [
    {
      roleZh: "经典深灰主体画布",
      roleEn: "Matte Charcoal Canvas",
      cssVar: "--brand-elevated",
      hex: "#333333",
      share: "48.2%"
    },
    {
      roleZh: "深曜灰卡片背景层",
      roleEn: "Deep Slate Surface",
      cssVar: "--brand-surface",
      hex: "#242424",
      share: "19.3%"
    },
    {
      roleZh: "皇家深紫首屏主色",
      roleEn: "Alfred Royal Violet",
      cssVar: "--brand-accent",
      hex: "#5C1F87",
      share: "7.8%"
    },
    {
      roleZh: "湖青色线性图标强调",
      roleEn: "Teal Line Accent",
      cssVar: "--brand-border",
      hex: "#30A4B9",
      share: "6 hits"
    },
    {
      roleZh: "暗炭黑全局基底色",
      roleEn: "Obsidian Dark Base",
      cssVar: "--brand-canvas",
      hex: "#1A1A1C",
      share: "base"
    },
    {
      roleZh: "纯白高对比标题字",
      roleEn: "Pure White Ink",
      cssVar: "--brand-ink",
      hex: "#FFFFFF",
      share: "92 hits"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Bitter",
      freeAlternative: "Newsreader",
      size: "92.8px",
      weight: "500",
      lineHeight: "92.8px (1.00)",
      tracking: "-0.02em",
      cssSnippet:
        "font-family: \"Newsreader\", Georgia, serif; font-size: 92.8px; font-weight: 500; line-height: 1; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Bitter",
      freeAlternative: "Newsreader",
      size: "22.4px",
      weight: "500",
      lineHeight: "30px (1.34)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Newsreader\", Georgia, serif; font-size: 22.4px; font-weight: 500; line-height: 1.34; color: #FFFFFF;"
    },
    {
      level: "Body Copy",
      detectedFamily: "-apple-system",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "25.6px (1.60)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.6; color: #CCCCCC;"
    },
    {
      level: "Shortcut & Mono",
      detectedFamily: "ui-monospace",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "500",
      lineHeight: "20px (1.54)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 13px; line-height: 1.54;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "纯白高对比主按钮",
      targetEn: "White Primary CTA",
      radius: "4px",
      border: "none",
      shadow: "none",
      extra: "height: 46px · padding: 0 20px",
      cssSnippet:
        "height: 46px; padding: 0 20px; border-radius: 4px; background: #FFFFFF; color: #5C1F87; font-size: 15px; font-weight: 600;"
    },
    {
      targetZh: "暗色工具卡片",
      targetEn: "Dark Feature Tile",
      radius: "8px",
      border: "1px solid rgba(255, 255, 255, 0.15)",
      shadow: "none",
      extra: "background: #242424",
      cssSnippet:
        "background: #242424; border: 1px solid rgba(255, 255, 255, 0.15); border-radius: 8px;"
    },
    {
      targetZh: "皇家紫主视觉横幅",
      targetEn: "Royal Violet Hero Band",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "background: #5C1F87 · height: 550px",
      cssSnippet:
        "background: #5C1F87; color: #FFFFFF; min-height: 550px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "首屏下载白底按钮",
      targetEn: "Hero Download Button",
      restBg: "#FFFFFF",
      restBorder: "transparent",
      restColor: "#5C1F87",
      hoverBg: "#EFEAF5",
      hoverBorder: "transparent",
      hoverColor: "#46146A",
      transition: "150ms ease",
      cssSnippet:
        ".alfred-btn { background: #FFFFFF; color: #5C1F87; border-radius: 4px; transition: background-color 150ms ease; }\n.alfred-btn:hover { background: #EFEAF5; }"
    },
    {
      targetZh: "效率功能图标卡",
      targetEn: "Feature Link Hover",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#DDDDDD",
      hoverBg: "rgba(255, 255, 255, 0.05)",
      hoverBorder: "transparent",
      hoverColor: "#30A4B9",
      transition: "150ms ease",
      cssSnippet:
        ".alfred-item { color: #DDDDDD; border-radius: 6px; transition: color 150ms ease, background-color 150ms ease; }\n.alfred-item:hover { color: #30A4B9; background: rgba(255, 255, 255, 0.05); }"
    }
  ]
};
