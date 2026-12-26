import type { CatalogScrapedData } from "@/core/design-md";

export const unfoldCoScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "工作室首页",
      titleEn: "Home",
      path: "/",
      url: "https://unfold.co/",
      desktopImg: "/catalog/unfold-co/pages/home-desktop.jpg",
      mobileImg: "/catalog/unfold-co/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "暗炭黑巨标英雄与精选作品",
          nameEn: "Hero Stage & Selected Works",
          layoutZh: "暗亮节奏流",
          layoutEn: "Dark + Light Flow",
          noteZh: "138px 超细 FK Grotesk 巨标压于建筑感暗炭底（#1A1A1A），随后切换浅石白（#F0F0F0）展开品牌案例墙与 2x/35%/99% 成效数据。",
          noteEn: "Ultra-light 138px FK Grotesk display over #1A1A1A charcoal shifting into #F0F0F0 stone for Selected Works and studio metrics.",
          bounds: {
            desktop: { topPct: 0, heightPct: 82.2 },
            mobile: { topPct: 0, heightPct: 75.28 }
          }
        },
        {
          index: "02",
          nameZh: "行业洞察与获奖资讯文章区",
          nameEn: "Insights & Press Articles",
          layoutZh: "三列资讯卡",
          layoutEn: "3-Col Insights",
          noteZh: "零圆角深浅图文卡陈列 Dribbble 年度精选、标志排版方法论与图标设计长文。",
          noteEn: "Sharp 0px insight tiles showcasing annual design awards, logo theory, and UI craft essays.",
          bounds: {
            desktop: { topPct: 82.2, heightPct: 8.92 },
            mobile: { topPct: 75.28, heightPct: 16.81 }
          }
        },
        {
          index: "03",
          nameZh: "极简暗黑工作室页脚",
          nameEn: "Monochrome Studio Footer",
          layoutZh: "多列黑页脚",
          layoutEn: "Dark Footer",
          noteZh: "超大淡灰水印文字下收束四列服务导航、社媒入口与启动项目联络。",
          noteEn: "Subtle oversized background wordmark anchoring clean service links, social channels, and project inquiries.",
          bounds: {
            desktop: { topPct: 91.12, heightPct: 8.88 },
            mobile: { topPct: 92.09, heightPct: 7.91 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "uf-sec-01",
      index: "01",
      nameZh: "暗炭超细巨标首屏舞台",
      nameEn: "Charcoal Display Hero",
      selector: "<div>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/unfold-co/sections/01-div.webp",
      noteZh: "138px 超细字重 FK Grotesk 搭配高辨识工作室实景插画海报。",
      noteEn: "Hairline 138px FK Grotesk headline layered over bespoke editorial poster art."
    },
    {
      id: "uf-sec-02",
      index: "02",
      nameZh: "浅石白精选品牌案例墙",
      nameEn: "Selected Works Showcase",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1100px)",
      img: "/catalog/unfold-co/sections/01b-work.webp",
      noteZh: "高冷 #F0F0F0 展厅白底衬托全彩品牌识别、包装与产品设计案例。",
      noteEn: "Quiet #F0F0F0 gallery stone framing vivid brand identity, packaging, and digital product work."
    },
    {
      id: "uf-sec-03",
      index: "03",
      nameZh: "工作室量化指标与行业列表",
      nameEn: "Studio Metrics & Sectors",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2250px)",
      img: "/catalog/unfold-co/sections/01c-stats.webp",
      noteZh: "纤细巨数字与整齐暗黑行业菜单展现极强瑞士国际排版秩序。",
      noteEn: "Airy KPI numerals paired with a disciplined dark sector index evoke Swiss editorial rigor."
    },
    {
      id: "uf-sec-04",
      index: "04",
      nameZh: "核心设计能力与客户口碑",
      nameEn: "Capabilities Accordion",
      selector: "<section>",
      bbox: "1440 × 840px (y: 4150px)",
      img: "/catalog/unfold-co/sections/01d-capabilities.webp",
      noteZh: "展开式能力清单左配精致细线分割，右托高饱和作品预览。",
      noteEn: "Expandable capability ledger paired with vibrant inline project previews."
    },
    {
      id: "uf-sec-05",
      index: "05",
      nameZh: "设计洞察与奖项文章列",
      nameEn: "Editorial Insights Strip",
      selector: "<article>",
      bbox: "1440 × 840px (y: 8387px)",
      img: "/catalog/unfold-co/sections/02-article.webp",
      noteZh: "紧凑三列暗调图文卡片分享品牌设计与图标规范研究。",
      noteEn: "Clean three-column dark article strip highlighting brand systems and craft essays."
    },
    {
      id: "uf-sec-06",
      index: "06",
      nameZh: "巨字水印深黑页脚",
      nameEn: "Watermark Dark Footer",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 9297px)",
      img: "/catalog/unfold-co/sections/03-footer.webp",
      noteZh: "以低对比超大刊名水印作为视觉收束，保持整洁四列联络导航。",
      noteEn: "Monochrome dark footer anchored by a ghosted oversized wordmark and tidy directory links."
    }
  ],
  measuredColors: [
    {
      roleZh: "建筑炭黑主画布",
      roleEn: "Architectural Charcoal",
      cssVar: "--uf-canvas",
      hex: "#1A1A1A",
      share: "53.3%"
    },
    {
      roleZh: "浅石白画廊底色",
      roleEn: "Gallery Stone Surface",
      cssVar: "--uf-stone",
      hex: "#F0F0F0",
      share: "42.9%"
    },
    {
      roleZh: "柔灰次级分割面",
      roleEn: "Soft Concrete Tint",
      cssVar: "--uf-elevated",
      hex: "#E4E4E4",
      share: "3.8%"
    },
    {
      roleZh: "冷白暗底主墨色",
      roleEn: "Light Display Ink",
      cssVar: "--uf-ink",
      hex: "#E6E6E6",
      share: "0.5%"
    },
    {
      roleZh: "铅灰说明副文字",
      roleEn: "Muted Ash Copy",
      cssVar: "--uf-muted",
      hex: "#888888",
      share: "0.5%"
    },
    {
      roleZh: "细灰极简描边线",
      roleEn: "Minimal Hairline Border",
      cssVar: "--uf-border",
      hex: "#CCCCCC",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "FK Grotesk",
      freeAlternative: "Inter",
      size: "138px",
      weight: "200",
      lineHeight: "113px (0.82)",
      tracking: "-0.04em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 138px; font-weight: 200; line-height: 0.82; letter-spacing: -0.04em; color: #E6E6E6;"
    },
    {
      level: "H2 Section",
      detectedFamily: "FK Grotesk",
      freeAlternative: "Inter",
      size: "96px",
      weight: "300",
      lineHeight: "86.4px (0.90)",
      tracking: "-0.05em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 96px; font-weight: 300; line-height: 0.9; letter-spacing: -0.05em; color: #1A1A1A;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "FK Grotesk",
      freeAlternative: "Inter",
      size: "38px",
      weight: "300",
      lineHeight: "36.5px (0.95)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 38px; font-weight: 300; line-height: 0.95; color: #E6E6E6;"
    },
    {
      level: "Body Copy",
      detectedFamily: "FK Grotesk",
      freeAlternative: "Inter",
      size: "20px",
      weight: "400",
      lineHeight: "30px (1.50)",
      tracking: "0em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 20px; font-weight: 400; line-height: 1.5; color: #A3A3A3;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "零圆角建筑级作品按钮",
      targetEn: "Sharp View-Project Button",
      radius: "0px",
      border: "1px solid #444444",
      shadow: "none",
      extra: "height: 42px · padding: 0 28px",
      cssSnippet: "background: #F0F0F0; color: #1A1A1A; border: none; border-radius: 0; height: 42px; padding: 0 28px;"
    },
    {
      targetZh: "全直角案例画廊容器",
      targetEn: "0px Portfolio Frame",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "max-w: 1200px · gallery spacing",
      cssSnippet: "border-radius: 0; overflow: hidden; background: #1A1A1A;"
    },
    {
      targetZh: "极简细横线能力条目",
      targetEn: "Hairline Capability Row",
      radius: "0px",
      border: "1px solid #CCCCCC",
      shadow: "none",
      extra: "flat monochrome divider",
      cssSnippet: "border-bottom: 1px solid #CCCCCC; padding: 20px 0; border-radius: 0;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "零圆角暗底主按钮",
      targetEn: "Monochrome Primary Button",
      restBg: "#F0F0F0",
      restBorder: "#F0F0F0",
      restColor: "#1A1A1A",
      hoverBg: "#FFFFFF",
      hoverBorder: "#FFFFFF",
      hoverColor: "#000000",
      transition: "300ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".uf-btn { background: #F0F0F0; color: #1A1A1A; border-radius: 0; transition: all 300ms cubic-bezier(0.4,0,0.2,1); }\n.uf-btn:hover { background: #FFFFFF; color: #000000; }"
    },
    {
      targetZh: "案例文字链接行",
      targetEn: "Sector Menu Link",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#A3A3A3",
      hoverBg: "transparent",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "240ms ease",
      cssSnippet: ".uf-link { color: #A3A3A3; transition: color 240ms ease; }\n.uf-link:hover { color: #FFFFFF; }"
    }
  ]
};
