import type { CatalogScrapedData } from "@/core/design-md";

export const iaWriterScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1136px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://ia.net/",
      desktopImg: "/catalog/ia-writer/pages/home-desktop.jpg",
      mobileImg: "/catalog/ia-writer/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "极简顶部导航栏",
          nameEn: "Minimal Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "仅 46px 高的透明轻盈顶栏，左置 iA 标识，右置产品与博客链接。",
          noteEn: "Slim 46px header pairing the iA wordmark with restrained text navigation.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.51 },
            mobile: { topPct: 0, heightPct: 0.38 }
          }
        },
        {
          index: "02",
          nameZh: "三大产品展示区",
          nameEn: "Product Suite Shelf",
          layoutZh: "三列卡片",
          layoutEn: "Suite Strip",
          noteZh: "紧凑并列呈现 iA Writer、iA Presenter 与 iA Notebook 三款极简工具。",
          noteEn: "Crisp horizontal shelf presenting iA Writer, iA Presenter, and iA Notebook.",
          bounds: {
            desktop: { topPct: 0.51, heightPct: 4.11 },
            mobile: { topPct: 0.38, heightPct: 7.3 }
          }
        },
        {
          index: "03",
          nameZh: "瑞士编辑风主题长卷",
          nameEn: "Swiss Editorial Feature Wall",
          layoutZh: "拼贴画廊",
          layoutEn: "Editorial Wall",
          noteZh: "融合标志性晴空青蓝（#00C3FF）、纯白（#F9F9F9）与深黑卡片展示专注写作与信息设计作品。",
          noteEn: "Swiss typographic wall mixing cyan (#00C3FF), pale paper (#F9F9F9), and dark editorial plates.",
          bounds: {
            desktop: { topPct: 4.62, heightPct: 86.75 },
            mobile: { topPct: 7.68, heightPct: 85.59 }
          }
        },
        {
          index: "04",
          nameZh: "多列出版与站点页脚",
          nameEn: "Editorial Sitemap Footer",
          layoutZh: "多列页脚",
          layoutEn: "Sitemap Footer",
          noteZh: "秩序井然的多栏索引目录与简洁 iA 品牌收尾。",
          noteEn: "Structured index directory rounding out the Swiss typographic homepage.",
          bounds: {
            desktop: { topPct: 91.37, heightPct: 8.63 },
            mobile: { topPct: 93.27, heightPct: 6.73 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "ia-writer-sec-01",
      index: "01",
      nameZh: "三大产品矩阵顶带",
      nameEn: "Suite Shelf Header",
      selector: "<div>",
      bbox: "1440 × 416px (y: 0px)",
      img: "/catalog/ia-writer/sections/01-div.webp",
      noteZh: "极简纯白衬托三款经典写作、演示与手写工具预览卡片。",
      noteEn: "Minimal white showcase featuring Writer, Presenter, and Notebook cards."
    },
    {
      id: "ia-writer-sec-02",
      index: "02",
      nameZh: "晴空蓝丝带主视觉",
      nameEn: "Cyan Ribbon Feature Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 416px)",
      img: "/catalog/ia-writer/sections/02-header.webp",
      noteZh: "标志性 #00C3FF 晴空蓝丝带礼盒传达纯净专注的写作哲学。",
      noteEn: "Signature #00C3FF sky-cyan ribbon graphic highlighting focused gift editions."
    },
    {
      id: "ia-writer-sec-03",
      index: "03",
      nameZh: "信息设计故事卡片",
      nameEn: "Story First Design Grid",
      selector: "<section>",
      bbox: "1440 × 900px (y: 1600px)",
      img: "/catalog/ia-writer/sections/03-story.webp",
      noteZh: "黑白强烈对比的瑞士网格陈列设计文章与产品案例。",
      noteEn: "High-contrast Swiss grid showcasing essays and information-design work."
    },
    {
      id: "ia-writer-sec-04",
      index: "04",
      nameZh: "Markdown 编辑器特性拼贴",
      nameEn: "Markdown Editor Collage",
      selector: "<section>",
      bbox: "1440 × 900px (y: 2800px)",
      img: "/catalog/ia-writer/sections/04-editor.webp",
      noteZh: "鲜明色块拼贴展示极速排版、语法高亮与专注模式。",
      noteEn: "Vibrant modular tiles celebrating speed, focus mode, and crisp typography."
    },
    {
      id: "ia-writer-sec-05",
      index: "05",
      nameZh: "iA 设计奖项与荣誉",
      nameEn: "iA Design Awards Showcase",
      selector: "<section>",
      bbox: "1440 × 900px (y: 6600px)",
      img: "/catalog/ia-writer/sections/05-awards.webp",
      noteZh: "几何立体奖杯视觉搭配简洁编排收束核心叙事。",
      noteEn: "Sculptural award showcase anchoring the editorial feature wall."
    },
    {
      id: "ia-writer-sec-06",
      index: "06",
      nameZh: "瑞士风格站点地图页脚",
      nameEn: "Swiss Index Footer",
      selector: "<footer>",
      bbox: "1440 × 777px (y: 8230px)",
      img: "/catalog/ia-writer/sections/06-footer.webp",
      noteZh: "极简高密度的文本导航矩阵，尽显编辑设计功底。",
      noteEn: "Crisp typographic directory demonstrating pure Swiss editorial restraint."
    }
  ],
  measuredColors: [
    {
      roleZh: "微灰纸感画布底",
      roleEn: "Paper White Canvas",
      cssVar: "--brand-canvas",
      hex: "#F9F9F9",
      share: "57.7%"
    },
    {
      roleZh: "浅中性灰辅助面",
      roleEn: "Soft Mist Surface",
      cssVar: "--brand-surface",
      hex: "#F7F7F7",
      share: "13.4%"
    },
    {
      roleZh: "标志性晴空青蓝",
      roleEn: "iA Focus Cyan",
      cssVar: "--brand-accent",
      hex: "#00C3FF",
      share: "11.3%"
    },
    {
      roleZh: "纯黑强反差底块",
      roleEn: "Obsidian Contrast",
      cssVar: "--brand-elevated",
      hex: "#000000",
      share: "8.5%"
    },
    {
      roleZh: "墨炭黑正文标题",
      roleEn: "Ink Charcoal Text",
      cssVar: "--brand-ink",
      hex: "#1A1A1A",
      share: "175 hits"
    },
    {
      roleZh: "浅灰极细分割线",
      roleEn: "Muted Line Border",
      cssVar: "--brand-border",
      hex: "#DCDCDC",
      share: "1 hit"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "iASansDay",
      freeAlternative: "Inter",
      size: "57px",
      weight: "700",
      lineHeight: "57px (1.00)",
      tracking: "-0.855px (-0.015em)",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 57px; font-weight: 700; line-height: 1; letter-spacing: -0.015em; color: #1A1A1A;"
    },
    {
      level: "H2 Section",
      detectedFamily: "iASansNight",
      freeAlternative: "Inter",
      size: "43px",
      weight: "700",
      lineHeight: "47.4px (1.10)",
      tracking: "-0.01em",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 43px; font-weight: 700; line-height: 1.1; color: #FFFFFF;"
    },
    {
      level: "Body Copy",
      detectedFamily: "iASansDay",
      freeAlternative: "Inter",
      size: "20px",
      weight: "400",
      lineHeight: "30px (1.50)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 20px; font-weight: 400; line-height: 1.5; color: #1A1A1A;"
    },
    {
      level: "Mono Accent",
      detectedFamily: "iA Writer Mono",
      freeAlternative: "JetBrains Mono",
      size: "14px",
      weight: "400",
      lineHeight: "22px (1.57)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 14px; line-height: 1.57;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "晴空青蓝胶囊按钮",
      targetEn: "Focus Cyan Pill CTA",
      radius: "9999px",
      border: "none",
      shadow: "none",
      extra: "height: 52px · padding: 0 30px",
      cssSnippet:
        "height: 52px; padding: 0 30px; border-radius: 9999px; background: #006FA3; color: #FFFFFF; font-size: 15px; font-weight: 600;"
    },
    {
      targetZh: "瑞士编辑风作品卡",
      targetEn: "Editorial Feature Card",
      radius: "12px",
      border: "1px solid rgba(0, 3, 5, 0.08)",
      shadow: "none",
      extra: "background: #FFFFFF",
      cssSnippet:
        "background: #FFFFFF; border: 1px solid rgba(0, 3, 5, 0.08); border-radius: 12px;"
    },
    {
      targetZh: "极简顶部导航条",
      targetEn: "Slim Top Header",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 46px",
      cssSnippet: "height: 46px; display: flex; align-items: center;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "青蓝胶囊行动按钮",
      targetEn: "Primary Cyan Button",
      restBg: "#006FA3",
      restBorder: "#006FA3",
      restColor: "#FFFFFF",
      hoverBg: "#005882",
      hoverBorder: "#005882",
      hoverColor: "#FFFFFF",
      transition: "200ms ease",
      cssSnippet:
        ".ia-btn { background: #006FA3; color: #FFFFFF; border-radius: 9999px; transition: background-color 200ms ease; }\n.ia-btn:hover { background: #005882; }"
    },
    {
      targetZh: "文本导航链接",
      targetEn: "Index Link Hover",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#595959",
      hoverBg: "transparent",
      hoverBorder: "transparent",
      hoverColor: "#1A1A1A",
      transition: "150ms ease",
      cssSnippet:
        ".ia-link { color: #595959; transition: color 150ms ease; }\n.ia-link:hover { color: #1A1A1A; }"
    }
  ]
};
