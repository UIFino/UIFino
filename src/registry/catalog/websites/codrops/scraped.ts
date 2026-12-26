import type { CatalogScrapedData } from "@/core/design-md";

export const codropsScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "杂志首页",
      titleEn: "Home",
      path: "/codrops/",
      url: "https://tympanus.net/codrops/",
      desktopImg: "/catalog/codrops/pages/home-desktop.webp",
      mobileImg: "/catalog/codrops/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "首屏刊头与栏目区",
          nameEn: "Masthead Hero & Topics",
          layoutZh: "刊头主视觉",
          layoutEn: "Masthead Band",
          noteZh: "高 154px，#F7F7F7 纸感底色承载厚实粗黑 CODROPS 报头字标与栏目索引。",
          noteEn: "154px editorial masthead pairing the bold CODROPS wordmark with tidy topic navigation.",
          bounds: {
            desktop: { topPct: 0, heightPct: 7.49 },
            mobile: { topPct: 0, heightPct: 3.12 }
          }
        },
        {
          index: "02",
          nameZh: "创意前端头条与视觉拼贴",
          nameEn: "Featured Story & Grid Hero",
          layoutZh: "杂志头条屏",
          layoutEn: "Editorial Hero",
          noteZh: "大比例实验网页摄影卡片并排展示 WebGL 案例、作者署名与日期标签。",
          noteEn: "Generous media thumbnails showcasing WebGL experiments, author bylines, and crisp timestamps.",
          bounds: {
            desktop: { topPct: 7.49, heightPct: 40.84 },
            mobile: { topPct: 3.12, heightPct: 41.88 }
          }
        },
        {
          index: "03",
          nameZh: "前沿教程与灵感卡片流",
          nameEn: "Tutorials & Inspiration Feed",
          layoutZh: "多列教程墙",
          layoutEn: "Article Grid",
          noteZh: "高密度却呼吸匀称的图卡网格持续呈现动效拆解、Demos 与创意工坊。",
          noteEn: "Dense yet calm multi-column feed surfacing frontend breakdowns, demos, and creative hubs.",
          bounds: {
            desktop: { topPct: 48.33, heightPct: 39.18 },
            mobile: { topPct: 45.0, heightPct: 47.0 }
          }
        },
        {
          index: "04",
          nameZh: "简洁刊物索引页脚",
          nameEn: "Compact Archive Footer",
          layoutZh: "浅灰细页脚",
          layoutEn: "Clean Footer",
          noteZh: "紧凑收束全站归档、广告合作与隐私声明。",
          noteEn: "Compact closing sitemap linking archives, sponsorships, and editorial notices.",
          bounds: {
            desktop: { topPct: 87.51, heightPct: 12.49 },
            mobile: { topPct: 92.0, heightPct: 8.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "cd-sec-01",
      index: "01",
      nameZh: "刊头字标与轻量栏目栏",
      nameEn: "Editorial Masthead Bar",
      selector: "<section>",
      bbox: "1440 × 154px (y: 0px)",
      img: "/catalog/codrops/sections/01-header.webp",
      noteZh: "简洁清爽的 #F7F7F7 顶栏承接标志性高字重 CODROPS 字标。",
      noteEn: "Airy #F7F7F7 masthead anchoring the unmistakable bold CODROPS typographic wordmark."
    },
    {
      id: "cd-sec-02",
      index: "02",
      nameZh: "创意编程头条展示区",
      nameEn: "Creative Web Spotlight",
      selector: "<section>",
      bbox: "1440 × 840px (y: 154px)",
      img: "/catalog/codrops/sections/02-hero.webp",
      noteZh: "无多余边框的彩色实验图卡在浅灰纸面上展现强烈视觉张力。",
      noteEn: "Frameless vivid experiment photography standing crisp against the neutral warm-gray canvas."
    },
    {
      id: "cd-sec-03",
      index: "03",
      nameZh: "最新教程与文章网格",
      nameEn: "Latest Tutorials Grid",
      selector: "<section>",
      bbox: "1440 × 840px (y: 994px)",
      img: "/catalog/codrops/sections/03-grid.webp",
      noteZh: "紧凑负字距黑灰标题配合均匀留白，方便高效扫描前沿前端文章。",
      noteEn: "Tight negative-tracked Inter headlines paired with balanced whitespace for effortless scanning."
    },
    {
      id: "cd-sec-04",
      index: "04",
      nameZh: "归档入口与刊物尾栏",
      nameEn: "Compact Archive Footer",
      selector: "<footer>",
      bbox: "1440 × 257px (y: 1800px)",
      img: "/catalog/codrops/sections/04-footer.webp",
      noteZh: "清爽单色收尾，延续独立设计刊物的利落阅读节奏。",
      noteEn: "Minimal monochrome footer preserving the crisp indie publication rhythm."
    }
  ],
  measuredColors: [
    {
      roleZh: "中性新闻纸主画布",
      roleEn: "Neutral Newsprint Canvas",
      cssVar: "--cd-canvas",
      hex: "#F7F7F7",
      share: "73.2%"
    },
    {
      roleZh: "淡灰图卡垫层表面",
      roleEn: "Soft Concrete Surface",
      cssVar: "--cd-surface",
      hex: "#E8E8E8",
      share: "19.7%"
    },
    {
      roleZh: "暖米纸张强调色块",
      roleEn: "Warm Paper Tint",
      cssVar: "--cd-warm",
      hex: "#EEEBE6",
      share: "3.4%"
    },
    {
      roleZh: "深邃夜蓝封面底色",
      roleEn: "Midnight Showcase Navy",
      cssVar: "--cd-navy",
      hex: "#0E121D",
      share: "2.1%"
    },
    {
      roleZh: "石墨黑刊物主按钮",
      roleEn: "Graphite Action Ink",
      cssVar: "--cd-accent",
      hex: "#1D1D1F",
      share: "1.3%"
    },
    {
      roleZh: "沉稳炭灰正文墨色",
      roleEn: "Charcoal Editorial Ink",
      cssVar: "--cd-ink",
      hex: "#26272E",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Masthead",
      detectedFamily: "InterVariable",
      freeAlternative: "Inter",
      size: "32px",
      weight: "600",
      lineHeight: "32px (1.00)",
      tracking: "-0.025em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 32px; font-weight: 600; line-height: 1.0; letter-spacing: -0.025em; color: #26272E;"
    },
    {
      level: "H2 Article Title",
      detectedFamily: "InterVariable",
      freeAlternative: "Inter",
      size: "18.4px",
      weight: "600",
      lineHeight: "23.92px (1.30)",
      tracking: "-0.025em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 18.4px; font-weight: 600; line-height: 1.3; letter-spacing: -0.025em; color: #26272E;"
    },
    {
      level: "H3 Hub Display",
      detectedFamily: "AlphaLyrae",
      freeAlternative: "Inter",
      size: "25px",
      weight: "600",
      lineHeight: "25px (1.00)",
      tracking: "-0.025em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 25px; font-weight: 600; line-height: 1.0; letter-spacing: -0.025em; color: #FEFEFE;"
    },
    {
      level: "Body Meta",
      detectedFamily: "InterVariable",
      freeAlternative: "JetBrains Mono",
      size: "14px",
      weight: "400",
      lineHeight: "16.8px (1.20)",
      tracking: "0em",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 14px; font-weight: 400; color: #595B63;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "实验作品无框封面卡",
      targetEn: "Frameless Media Tile",
      radius: "8px",
      border: "none",
      shadow: "none",
      extra: "bg: #E8E8E8 placeholder · 1200px grid",
      cssSnippet: "background: #E8E8E8; border-radius: 8px; overflow: hidden;"
    },
    {
      targetZh: "细线刊物分割边界",
      targetEn: "Subtle Archive Divider",
      radius: "0px",
      border: "1px solid #D4D4D4",
      shadow: "none",
      extra: "neutral warm-gray hairline",
      cssSnippet: "border-top: 1px solid #D4D4D4; margin: 24px 0;"
    },
    {
      targetZh: "石墨黑紧凑标签胶囊",
      targetEn: "Graphite Compact Pill",
      radius: "999px",
      border: "none",
      shadow: "none",
      extra: "bg: #1D1D1F · ink: #FFFFFF",
      cssSnippet: "background: #1D1D1F; color: #FFFFFF; border-radius: 999px; padding: 6px 14px; font-size: 13px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "教程文章标题链接",
      targetEn: "Article Headline Link",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#26272E",
      hoverBg: "#E8E8E8",
      hoverBorder: "#E8E8E8",
      hoverColor: "#000000",
      transition: "150ms ease",
      cssSnippet: ".cd-link { color: #26272E; transition: all 150ms ease; }\n.cd-link:hover { background: #E8E8E8; color: #000000; }"
    },
    {
      targetZh: "石墨黑行动按钮",
      targetEn: "Graphite Action Button",
      restBg: "#1D1D1F",
      restBorder: "#1D1D1F",
      restColor: "#FFFFFF",
      hoverBg: "#333336",
      hoverBorder: "#333336",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".cd-btn { background: #1D1D1F; color: #FFFFFF; border-radius: 999px; transition: background 150ms ease; }\n.cd-btn:hover { background: #333336; }"
    }
  ]
};
