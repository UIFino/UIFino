import type { CatalogScrapedData } from "@/core/design-md";

export const baseUiScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1344px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://base-ui.com/",
      desktopImg: "/catalog/base-ui/pages/home-desktop.webp",
      mobileImg: "/catalog/base-ui/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "极简顶部导航区",
          nameEn: "Swiss Top Header",
          layoutZh: "三段细线栏",
          layoutEn: "Minimal Header",
          noteZh: "桌面高 79px（移动 95px），左侧双叶 B 标，中部精简文本导航，右侧 Cmd+K 搜索入口。",
          noteEn: "79px desktop / 95px mobile header holding the geometric B mark, plain links, and Cmd+K search.",
          bounds: {
            desktop: { topPct: 0, heightPct: 3.5 },
            mobile: { topPct: 0, heightPct: 2.9 }
          }
        },
        {
          index: "02",
          nameZh: "双栏宣言主视觉",
          nameEn: "Editorial Manifesto",
          layoutZh: "不对称双栏",
          layoutEn: "Asymmetrical",
          noteZh: "左侧 42px 简洁标题与文档链接，右侧三段冷静论述无障碍组件库理念的正文。",
          noteEn: "42px left-aligned headline and Documentation link paired with a measured three-paragraph manifesto.",
          bounds: {
            desktop: { topPct: 3.5, heightPct: 30.0 },
            mobile: { topPct: 2.9, heightPct: 30.1 }
          }
        },
        {
          index: "03",
          nameZh: "生态采用者标识",
          nameEn: "Made For The Makers",
          layoutZh: "六格徽标网",
          layoutEn: "Logo Matrix",
          noteZh: "单色展示 Paper、GitHub、Zed、Unsplash、Operate 与 Interfere 六家设计工程团队徽标。",
          noteEn: "Monochrome partner showcase featuring Paper, GitHub, Zed, Unsplash, Operate, and Interfere.",
          bounds: {
            desktop: { topPct: 33.5, heightPct: 17.5 },
            mobile: { topPct: 33.0, heightPct: 24.0 }
          }
        },
        {
          index: "04",
          nameZh: "核心团队横线表",
          nameEn: "Team Directory Table",
          layoutZh: "水平细线表",
          layoutEn: "Hairline Table",
          noteZh: "纯水平 1px 细线列出全部核心工程师、设计工程师与职责分工，无任何背景填充。",
          noteEn: "Borderless-side horizontal hairline table listing core engineers, designers, and contributors.",
          bounds: {
            desktop: { topPct: 51.0, heightPct: 17.5 },
            mobile: { topPct: 57.0, heightPct: 18.0 }
          }
        },
        {
          index: "05",
          nameZh: "细则问答手风琴",
          nameEn: "Fine Print FAQ",
          layoutZh: "细线折叠表",
          layoutEn: "FAQ Accordion",
          noteZh: "以轻量加号展开无障碍标准、框架兼容性、开源许可与企业 SLA 常见疑问。",
          noteEn: "Quiet plus-toggle accordion answering styling, accessibility, licensing, and SLA questions.",
          bounds: {
            desktop: { topPct: 68.5, heightPct: 20.5 },
            mobile: { topPct: 75.0, heightPct: 15.5 }
          }
        },
        {
          index: "06",
          nameZh: "克制单色页脚",
          nameEn: "Quiet Minimal Footer",
          layoutZh: "极简左对齐",
          layoutEn: "Minimal Footer",
          noteZh: "仅保留版权署名与 GitHub、Discord、npm、Bluesky 极简文字链接列。",
          noteEn: "Sparse footer listing copyright alongside GitHub, Discord, npm, and Bluesky text links.",
          bounds: {
            desktop: { topPct: 89.0, heightPct: 11.0 },
            mobile: { topPct: 90.5, heightPct: 9.5 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "base-ui-sec-01",
      index: "01",
      nameZh: "首屏与宣言双栏",
      nameEn: "Hero & Manifesto Grid",
      selector: "<main>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/base-ui/sections/01-main.webp",
      noteZh: "瑞士排印感极强的不对称双栏布局，零修饰突出文字力量。",
      noteEn: "Swiss asymmetric hero grid relying entirely on crisp typographic proportion and negative space."
    },
    {
      id: "base-ui-sec-02",
      index: "02",
      nameZh: "合作品牌徽标墙",
      nameEn: "Partner Makers Grid",
      selector: "<section>",
      bbox: "1440 × 420px (y: 780px)",
      img: "/catalog/base-ui/sections/02-makers.webp",
      noteZh: "单色高质感呈现 GitHub、Zed、Unsplash 等早期采用团队。",
      noteEn: "Clean monochrome display of early adopting engineering and design teams."
    },
    {
      id: "base-ui-sec-03",
      index: "03",
      nameZh: "团队表问答与页脚",
      nameEn: "Team, FAQ & Footer",
      selector: "<section>",
      bbox: "1440 × 1044px (y: 1200px)",
      img: "/catalog/base-ui/sections/03-faq-footer.webp",
      noteZh: "单像素横线贯穿团队表、折叠问答与极简文字页脚。",
      noteEn: "Consistent single-pixel horizontal rules binding contributor roster, FAQ toggles, and footer."
    }
  ],
  measuredColors: [
    {
      roleZh: "温润纸白画布",
      roleEn: "Paper White Canvas",
      cssVar: "--bg-canvas",
      hex: "#FCFCFC",
      share: "97.1%"
    },
    {
      roleZh: "浅灰微弱底面",
      roleEn: "Subtle Surface",
      cssVar: "--bg-surface",
      hex: "#F3F3F3",
      share: "2.9%"
    },
    {
      roleZh: "炭墨主字色",
      roleEn: "Primary Charcoal Ink",
      cssVar: "--ink-primary",
      hex: "#2E2E2E",
      share: "text"
    },
    {
      roleZh: "辅助灰副文",
      roleEn: "Muted Label Ink",
      cssVar: "--ink-muted",
      hex: "#767676",
      share: "text"
    },
    {
      roleZh: "单像素分隔线",
      roleEn: "Hairline Rule",
      cssVar: "--border-rule",
      hex: "#D4D4D4",
      share: "border"
    },
    {
      roleZh: "纯白抬升面",
      roleEn: "Pure Elevated",
      cssVar: "--bg-elevated",
      hex: "#FFFFFF",
      share: "elevated"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "die grotesk b",
      freeAlternative: "Inter",
      size: "42px",
      weight: "400",
      lineHeight: "44px",
      tracking: "-0.02em",
      cssSnippet: "font: 400 42px/44px 'Inter', sans-serif; letter-spacing: -0.02em;"
    },
    {
      level: "H2 Section",
      detectedFamily: "die grotesk a",
      freeAlternative: "Inter",
      size: "18px",
      weight: "400",
      lineHeight: "25px",
      tracking: "0em",
      cssSnippet: "font: 400 18px/25px 'Inter', sans-serif;"
    },
    {
      level: "Body Copy",
      detectedFamily: "die grotesk a",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px",
      tracking: "0em",
      cssSnippet: "font: 400 16px/24px 'Inter', sans-serif;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "die grotesk a",
      freeAlternative: "JetBrains Mono",
      size: "14px",
      weight: "400",
      lineHeight: "22px",
      tracking: "0em",
      cssSnippet: "font: 400 14px/22px 'JetBrains Mono', monospace;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "水平分隔细线",
      targetEn: "Horizontal Rule",
      radius: "0px",
      border: "1px solid #D4D4D4",
      shadow: "none",
      extra: "single-axis border",
      cssSnippet: "border-top: 1px solid #D4D4D4; border-radius: 0px;"
    },
    {
      targetZh: "折叠问答行",
      targetEn: "FAQ Accordion Row",
      radius: "0px",
      border: "1px solid #D4D4D4",
      shadow: "none",
      extra: "padding: 12px 0",
      cssSnippet: "padding: 12px 0; border-bottom: 1px solid #D4D4D4;"
    },
    {
      targetZh: "快捷键搜索框",
      targetEn: "Search Trigger",
      radius: "4px",
      border: "0px none",
      shadow: "none",
      extra: "muted #767676 label",
      cssSnippet: "color: #767676; font-size: 15px; border-radius: 4px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "文字导航链接",
      targetEn: "Plain Nav Link",
      restBg: "transparent",
      restBorder: "none",
      restColor: "#2E2E2E",
      hoverBg: "transparent",
      hoverBorder: "none",
      hoverColor: "#000000",
      transition: "opacity 0.15s ease",
      cssSnippet: "a:hover { text-decoration: underline; text-underline-offset: 4px; }"
    },
    {
      targetZh: "问答展开触发行",
      targetEn: "FAQ Trigger Row",
      restBg: "#FCFCFC",
      restBorder: "1px solid #D4D4D4",
      restColor: "#2E2E2E",
      hoverBg: "#F3F3F3",
      hoverBorder: "1px solid #2E2E2E",
      hoverColor: "#2E2E2E",
      transition: "background-color 0.15s ease",
      cssSnippet: ".faq-row:hover { background: #F3F3F3; }"
    }
  ]
};
