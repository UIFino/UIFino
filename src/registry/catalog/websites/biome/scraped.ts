import type { CatalogScrapedData } from "@/core/design-md";

export const biomeScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1014px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://biomejs.dev/",
      desktopImg: "/catalog/biome/pages/home-desktop.webp",
      mobileImg: "/catalog/biome/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "浅灰顶栏与检索",
          nameEn: "Light Header & Search",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "64px 浅灰 #F5F6F8 导航栏配 1px #ECEEF2 底线，承载 Biome 蓝标、文档/博客入口、Ctrl+K 搜索与语言切换。",
          noteEn: "64px #F5F6F8 topbar edged by a 1px #ECEEF2 rule housing the blue Biome mark, docs navigation, Ctrl+K search, and locale switcher.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.81 },
            mobile: { topPct: 0, heightPct: 0.6 }
          }
        },
        {
          index: "02",
          nameZh: "工具链首屏与演示窗",
          nameEn: "Hero & Terminal Demo",
          layoutZh: "居中主视觉",
          layoutEn: "Hero + Demo",
          noteZh: "64px Geist 粗标搭配 #0065DA 高对比蓝底主按钮，下方嵌入深炭色 Biome 命令行与代码演示窗口。",
          noteEn: "Bold 64px Geist headline paired with a solid #0065DA primary CTA above an embedded dark Biome showcase panel.",
          bounds: {
            desktop: { topPct: 0.81, heightPct: 16.19 },
            mobile: { topPct: 0.6, heightPct: 12.4 }
          }
        },
        {
          index: "03",
          nameZh: "格式化与代码检查演示",
          nameEn: "Formatter & Linter Demos",
          layoutZh: "双栏对比流",
          layoutEn: "Code Compare",
          noteZh: "通过并排代码示例与跑分柱状图直观展示 Prettier 兼容格式化与超高速 Rust 静态检查。",
          noteEn: "Side-by-side code snippets and speed bar charts comparing Prettier-compatible formatting and fast Rust linting.",
          bounds: {
            desktop: { topPct: 17, heightPct: 30.49 },
            mobile: { topPct: 13, heightPct: 30.45 }
          }
        },
        {
          index: "04",
          nameZh: "四大特性与企业支持卡",
          nameEn: "Core Pillars & Support",
          layoutZh: "双列网格卡",
          layoutEn: "2-Col Grid",
          noteZh: "以浅色 #ECEEF2 细边卡片呈献 Fast、Simple、Scalable、Actionable 等优势及编辑器集成。",
          noteEn: "Crisp hairline cards detailing Fast, Simple, Scalable, and Actionable design pillars plus editor support.",
          bounds: {
            desktop: { topPct: 47.49, heightPct: 14.51 },
            mobile: { topPct: 43.45, heightPct: 15.55 }
          }
        },
        {
          index: "05",
          nameZh: "使用企业与贡献者矩阵",
          nameEn: "Adopters & Contributors",
          layoutZh: "徽标加头像",
          layoutEn: "Logos + Grid",
          noteZh: "展示 AWS、Google、Cloudflare 等使用方标识以及密集的开源贡献者圆形头像与赞助墙。",
          noteEn: "Highlights enterprise adopters including AWS, Google, and Cloudflare alongside a dense contributor avatar wall and sponsor tiers.",
          bounds: {
            desktop: { topPct: 62, heightPct: 34.74 },
            mobile: { topPct: 59, heightPct: 37.5 }
          }
        },
        {
          index: "06",
          nameZh: "极简居中页脚",
          nameEn: "Minimal Footer",
          layoutZh: "居中轻量尾",
          layoutEn: "Mini Footer",
          noteZh: "以简短版权与开源许可声明干净收束全页。",
          noteEn: "Clean centered footer closing the landing page with copyright and open-source licensing.",
          bounds: {
            desktop: { topPct: 96.74, heightPct: 3.26 },
            mobile: { topPct: 96.5, heightPct: 3.5 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "biome-sec-01",
      index: "01",
      nameZh: "浅灰顶栏与快捷搜索",
      nameEn: "Starlight Header Bar",
      selector: "<header>",
      bbox: "1440 × 64px (y: 0px)",
      img: "/catalog/biome/sections/01-header.webp",
      noteZh: "典型 Astro Starlight 顶栏秩序，以 #F5F6F8 底色配细底线呈现蓝标与搜索框。",
      noteEn: "Clean Astro Starlight topbar pairing #F5F6F8 tint and hairline rule with the Biome mark and search pill."
    },
    {
      id: "biome-sec-02",
      index: "02",
      nameZh: "首屏标题与暗色终端卡",
      nameEn: "Hero & Dark Panel",
      selector: "<section>",
      bbox: "1440 × 840px (y: 64px)",
      img: "/catalog/biome/sections/02-div.webp",
      noteZh: "纯白底色上用 64px Geist 粗标配蓝色 CTA 与醒目黑底 Biome 视觉窗。",
      noteEn: "Crisp white hero contrasting a solid #0065DA button with a bold dark Biome terminal showcase."
    },
    {
      id: "biome-sec-03",
      index: "03",
      nameZh: "速度与简洁双栏特性",
      nameEn: "Fast & Simple Cards",
      selector: "<article>",
      bbox: "1440 × 209px (y: 3734px)",
      img: "/catalog/biome/sections/03-article.webp",
      noteZh: "双列细边卡片以克制图标与简短说明阐述极致性能与零配置。",
      noteEn: "Paired bordered feature cards highlighting zero-config simplicity and Rust-powered speed."
    },
    {
      id: "biome-sec-04",
      index: "04",
      nameZh: "可扩展与可读诊断特性",
      nameEn: "Scalable & Actionable",
      selector: "<article>",
      bbox: "1440 × 210px (y: 3943px)",
      img: "/catalog/biome/sections/04-article.webp",
      noteZh: "延续双列网格秩序展示大仓扩展性与精准报错提示。",
      noteEn: "Second symmetric card pair emphasizing monorepo scalability and actionable diagnostics."
    },
    {
      id: "biome-sec-05",
      index: "05",
      nameZh: "编辑器集成与赞助说明",
      nameEn: "IDE & Enterprise Support",
      selector: "<article>",
      bbox: "1440 × 840px (y: 4153px)",
      img: "/catalog/biome/sections/05-article.webp",
      noteZh: "展示 VS Code / JetBrains 原生集成及企业级支持入口。",
      noteEn: "Details native editor plugins and enterprise support options on a crisp white canvas."
    },
    {
      id: "biome-sec-06",
      index: "06",
      nameZh: "简洁居中版权页脚",
      nameEn: "Centered Copyright Footer",
      selector: "<footer>",
      bbox: "1440 × 256px (y: 7607px)",
      img: "/catalog/biome/sections/06-footer.webp",
      noteZh: "清爽单段居中收尾，零冗余广告或复杂链接墙。",
      noteEn: "Uncluttered single-block footer keeping focus on documentation and open-source stewardship."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯白高可读主画布",
      roleEn: "Clean White Canvas",
      cssVar: "--bg-canvas",
      hex: "#FFFFFF",
      share: "79%"
    },
    {
      roleZh: "冷灰卡片边框与辅助面",
      roleEn: "Cool Slate Border",
      cssVar: "--border-default",
      hex: "#C0C2C7",
      share: "9.8%"
    },
    {
      roleZh: "柔雾灰代码块与分割面",
      roleEn: "Soft Mist Surface",
      cssVar: "--bg-surface",
      hex: "#ECEEF2",
      share: "7.7%"
    },
    {
      roleZh: "顶栏浅冷灰背景",
      roleEn: "Header Tint Gray",
      cssVar: "--bg-header",
      hex: "#F5F6F8",
      share: "1.9%"
    },
    {
      roleZh: "工程蓝主行动强调色",
      roleEn: "Biome Cobalt Accent",
      cssVar: "--color-accent",
      hex: "#0065DA",
      share: "1.3%"
    },
    {
      roleZh: "深石板正文阅读字色",
      roleEn: "Slate Prose Ink",
      cssVar: "--text-body",
      hex: "#353841",
      share: "6%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Geist",
      freeAlternative: "Geist",
      size: "64px",
      weight: "600",
      lineHeight: "76.8px",
      tracking: "normal",
      cssSnippet: "font-family: \"Geist\", sans-serif; font-size: 64px; font-weight: 600; line-height: 1.2;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Geist",
      freeAlternative: "Geist",
      size: "20px",
      weight: "600",
      lineHeight: "24px",
      tracking: "normal",
      cssSnippet: "font-family: \"Geist\", sans-serif; font-size: 20px; font-weight: 600; line-height: 1.2;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Geist",
      freeAlternative: "Geist",
      size: "16px",
      weight: "400",
      lineHeight: "28px",
      tracking: "normal",
      cssSnippet: "font-family: \"Geist\", sans-serif; font-size: 16px; font-weight: 400; line-height: 1.75;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "Geist",
      freeAlternative: "Geist Mono",
      size: "12px",
      weight: "400",
      lineHeight: "21px",
      tracking: "normal",
      cssSnippet: "font-family: \"Geist Mono\", monospace; font-size: 12px; font-weight: 400; line-height: 1.75;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "浅冷灰顶部导航栏",
      targetEn: "Starlight Topbar",
      radius: "0px",
      border: "1px solid #ECEEF2",
      shadow: "none",
      cssSnippet: "height: 64px; background: #F5F6F8; border-bottom: 1px solid #ECEEF2;"
    },
    {
      targetZh: "工程蓝主要行动按钮",
      targetEn: "Primary Cobalt CTA",
      radius: "4px",
      border: "1px solid #0065DA",
      shadow: "none",
      cssSnippet: "height: 56px; padding: 0 20px; border-radius: 4px; background: #0065DA; color: #FFFFFF;"
    },
    {
      targetZh: "特性说明细边卡片",
      targetEn: "Feature Grid Card",
      radius: "6px",
      border: "1px solid #C0C2C7",
      shadow: "none",
      cssSnippet: "border-radius: 6px; border: 1px solid #C0C2C7; background: #FFFFFF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "工程蓝主行动按钮",
      targetEn: "Primary Cobalt Button",
      restBg: "#0065DA",
      restBorder: "1px solid #0065DA",
      restColor: "#FFFFFF",
      hoverBg: "#0052B3",
      hoverBorder: "1px solid #0052B3",
      hoverColor: "#FFFFFF",
      transition: "all 150ms ease",
      cssSnippet: ".cta { background: #0065DA; color: #FFFFFF; } .cta:hover { background: #0052B3; }"
    },
    {
      targetZh: "次级线框文档按钮",
      targetEn: "Outline Docs Link",
      restBg: "#FFFFFF",
      restBorder: "1px solid #C0C2C7",
      restColor: "#17181C",
      hoverBg: "#F5F6F8",
      hoverBorder: "1px solid #0065DA",
      hoverColor: "#0065DA",
      transition: "all 150ms ease",
      cssSnippet: ".btn-outline:hover { background: #F5F6F8; border-color: #0065DA; color: #0065DA; }"
    }
  ]
};
