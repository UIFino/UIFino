import type { CatalogScrapedData } from "@/core/design-md";

export const tauriScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1080px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://v2.tauri.app/",
      desktopImg: "/catalog/tauri/pages/home-desktop.webp",
      mobileImg: "/catalog/tauri/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "毛玻璃顶部导航栏",
          nameEn: "Blur Starlight Topbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "64px 半透明 16px 背景模糊顶栏，承载 Tauri 标、版本切换、文档检索与语言入口。",
          noteEn: "64px frosted header (16px blur) housing the Tauri mark, version selector, Ctrl+K search, and locale menu.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.78 },
            mobile: { topPct: 0, heightPct: 1.29 }
          }
        },
        {
          index: "02",
          nameZh: "跨端首屏与品牌徽标",
          nameEn: "Hero & Starlight Pitch",
          layoutZh: "左文右图区",
          layoutEn: "Hero + Mark",
          noteZh: "纯白画布配蓝黄双环 Tauri 大徽标、42px 简洁标题与 #0963B5 全圆角主按钮。",
          noteEn: "Clean white canvas featuring the oversized blue/yellow Tauri ring mark, crisp 42px heading, and #0963B5 pill CTA.",
          bounds: {
            desktop: { topPct: 1.78, heightPct: 14.45 },
            mobile: { topPct: 1.29, heightPct: 13.96 }
          }
        },
        {
          index: "03",
          nameZh: "安装命令与核心优势",
          nameEn: "Install & Feature Grid",
          layoutZh: "双列网格卡",
          layoutEn: "2-Col Grid",
          noteZh: "包含快速创建项目多包管理器切换条，以及前端无关、跨平台、安全与极小体积四大卡片。",
          noteEn: "Multi-package-manager quickstart tabs paired with 2-column cards for frontend freedom, security, and tiny binaries.",
          bounds: {
            desktop: { topPct: 16.23, heightPct: 14.87 },
            mobile: { topPct: 15.25, heightPct: 15.64 }
          }
        },
        {
          index: "04",
          nameZh: "赞助支持与贡献者墙",
          nameEn: "Sponsors & Contributors",
          layoutZh: "徽标加头像",
          layoutEn: "Logos + Avatars",
          noteZh: "展示 CrabNebula 核心赞助、Open Collective 企业与密集圆形开源贡献者头像矩阵。",
          noteEn: "Highlights CrabNebula stewardship, Open Collective sponsors, and a dense circular GitHub contributor matrix.",
          bounds: {
            desktop: { topPct: 31.1, heightPct: 62.21 },
            mobile: { topPct: 30.89, heightPct: 62.98 }
          }
        },
        {
          index: "05",
          nameZh: "极简居中文档页脚",
          nameEn: "Minimal Footer",
          layoutZh: "居中轻量尾",
          layoutEn: "Mini Footer",
          noteZh: "整齐收束赞助链接与 MIT/Apache-2.0 版权署名。",
          noteEn: "Compact footer linking sponsorships and dual MIT/Apache-2.0 license attribution.",
          bounds: {
            desktop: { topPct: 93.31, heightPct: 6.69 },
            mobile: { topPct: 93.87, heightPct: 6.13 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "tauri-sec-01",
      index: "01",
      nameZh: "毛玻璃顶部导航栏",
      nameEn: "Frosted Header Bar",
      selector: "<header>",
      bbox: "1440 × 64px (y: 0px)",
      img: "/catalog/tauri/sections/01-header.webp",
      noteZh: "高通透 16px 背景模糊顶栏呈现清爽文档站点秩序。",
      noteEn: "Airy 16px backdrop-blurred Starlight header framing docs search and version switcher."
    },
    {
      id: "tauri-sec-02",
      index: "02",
      nameZh: "双环徽标首屏主视觉",
      nameEn: "Tauri 2.0 Hero Band",
      selector: "<section>",
      bbox: "1440 × 521px (y: 64px)",
      img: "/catalog/tauri/sections/02-div.webp",
      noteZh: "纯白底色衬托醒目钴蓝主按钮与淡化巨幅双环品牌图形。",
      noteEn: "Clean white backdrop pairing a crisp #0963B5 pill CTA with the subtle oversized Tauri ring graphic."
    },
    {
      id: "tauri-sec-03",
      index: "03",
      nameZh: "项目脚手架与快速创建",
      nameEn: "Create Project Snippet",
      selector: "<article>",
      bbox: "1440 × 270px (y: 585px)",
      img: "/catalog/tauri/sections/03-article.webp",
      noteZh: "极简选项卡式 CLI 初始化命令块，降低新手上手门槛。",
      noteEn: "Tabbed command-line bootstrap card streamlining Bash, PowerShell, Rust, and npm setup."
    },
    {
      id: "tauri-sec-04",
      index: "04",
      nameZh: "跨平台与安全特性卡",
      nameEn: "Cross-Platform Cards",
      selector: "<article>",
      bbox: "1440 × 266px (y: 855px)",
      img: "/catalog/tauri/sections/04-article.webp",
      noteZh: "用细灰边 #D5D7DD 整洁划分四大核心工程优势。",
      noteEn: "Lightly bordered #D5D7DD cards cleanly organizing core Rust & webview engineering pillars."
    },
    {
      id: "tauri-sec-05",
      index: "05",
      nameZh: "核心赞助与社区支持",
      nameEn: "Sponsors & Backers",
      selector: "<article>",
      bbox: "1440 × 840px (y: 1121px)",
      img: "/catalog/tauri/sections/05-article.webp",
      noteZh: "居中呈现 CrabNebula 与开源基金赞助徽标层级。",
      noteEn: "Centered sponsor hierarchy featuring CrabNebula and open-source funding supporters."
    },
    {
      id: "tauri-sec-06",
      index: "06",
      nameZh: "简洁文档版权页脚",
      nameEn: "Compact Docs Footer",
      selector: "<footer>",
      bbox: "1440 × 241px (y: 3364px)",
      img: "/catalog/tauri/sections/06-footer.webp",
      noteZh: "克制单行收束，无多余商业弹窗或冗长链接。",
      noteEn: "Minimalist closing row maintaining crisp Starlight documentation clarity."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯白清爽全局主画布",
      roleEn: "Pure White Canvas",
      cssVar: "--bg-canvas",
      hex: "#FFFFFF",
      share: "99.7%"
    },
    {
      roleZh: "标志性工程钴蓝主按钮",
      roleEn: "Tauri Cobalt Accent",
      cssVar: "--color-accent",
      hex: "#0963B5",
      share: "0.5%"
    },
    {
      roleZh: "浅冷灰卡片微底色",
      roleEn: "Soft Surface Tint",
      cssVar: "--bg-surface",
      hex: "#F6F7F9",
      share: "0.5%"
    },
    {
      roleZh: "深墨灰正文阅读字色",
      roleEn: "Primary Slate Ink",
      cssVar: "--text-primary",
      hex: "#23262F",
      share: "8%"
    },
    {
      roleZh: "深炭黑大标题主色",
      roleEn: "Heading Charcoal Ink",
      cssVar: "--text-heading",
      hex: "#17181C",
      share: "4%"
    },
    {
      roleZh: "卡片金属浅灰细边",
      roleEn: "Hairline Rule Border",
      cssVar: "--border-rule",
      hex: "#D5D7DD",
      share: "2%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "System Sans",
      freeAlternative: "Inter",
      size: "42px",
      weight: "600",
      lineHeight: "50.4px",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 42px; font-weight: 600; line-height: 1.2;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "System Sans",
      freeAlternative: "Inter",
      size: "32px",
      weight: "600",
      lineHeight: "56px",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 32px; font-weight: 600; line-height: 1.75;"
    },
    {
      level: "Body Copy",
      detectedFamily: "System Sans",
      freeAlternative: "Inter",
      size: "19.2px",
      weight: "600",
      lineHeight: "33.6px",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 19px; font-weight: 500; line-height: 1.75;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "System Sans",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "400",
      lineHeight: "21px",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", monospace; font-size: 12px; font-weight: 400; line-height: 1.75;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "半透明毛玻璃顶栏",
      targetEn: "Frosted Blur Header",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "backdrop-filter: blur(16px)",
      cssSnippet: "height: 64px; background: rgba(255, 255, 255, 0.85); backdrop-filter: blur(16px);"
    },
    {
      targetZh: "钴蓝全圆角行动按钮",
      targetEn: "Primary Cobalt Pill",
      radius: "999px",
      border: "1px solid #0963B5",
      shadow: "none",
      cssSnippet: "height: 56px; padding: 0 20px; border-radius: 999px; background: #0963B5; color: #FFFFFF;"
    },
    {
      targetZh: "特性说明浅边卡片",
      targetEn: "Starlight Feature Card",
      radius: "8px",
      border: "1px solid #D5D7DD",
      shadow: "none",
      cssSnippet: "border-radius: 8px; background: #FFFFFF; border: 1px solid #D5D7DD;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "钴蓝胶囊主行动按钮",
      targetEn: "Primary Cobalt Pill",
      restBg: "#0963B5",
      restBorder: "1px solid #0963B5",
      restColor: "#FFFFFF",
      hoverBg: "#074F91",
      hoverBorder: "1px solid #074F91",
      hoverColor: "#FFFFFF",
      transition: "all 150ms ease",
      cssSnippet: ".cta { background: #0963B5; color: #FFFFFF; } .cta:hover { background: #074F91; }"
    },
    {
      targetZh: "特性细边卡片悬停态",
      targetEn: "Feature Card Hover",
      restBg: "#FFFFFF",
      restBorder: "1px solid #D5D7DD",
      restColor: "#23262F",
      hoverBg: "#F6F7F9",
      hoverBorder: "1px solid #0963B5",
      hoverColor: "#17181C",
      transition: "all 150ms ease",
      cssSnippet: ".card:hover { background: #F6F7F9; border-color: #0963B5; }"
    }
  ]
};
