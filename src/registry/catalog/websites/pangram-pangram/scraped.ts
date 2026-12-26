import type { CatalogScrapedData } from "@/core/design-md";

export const pangramPangramScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://pangrampangram.com/",
      desktopImg: "/catalog/pangram-pangram/pages/home-desktop.jpg",
      mobileImg: "/catalog/pangram-pangram/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "紧凑字厂导航栏",
          nameEn: "Foundry Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "桌面高 55px（移动端 54px），左侧品牌字标，居中授权与字体入口，右侧搜索与购物袋。",
          noteEn: "55px desktop / 54px mobile bar uniting foundry wordmark, licensing links, search, and bag icons.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.67 },
            mobile: { topPct: 0, heightPct: 0.52 }
          }
        },
        {
          index: "02",
          nameZh: "Stylo 新字海报",
          nameEn: "Stylo Release Poster",
          layoutZh: "满幅海报带",
          layoutEn: "Full Poster",
          noteZh: "几何构成感紫灰主视觉画幅居中巨字 Stylo，底部附带 Explore font 轻巧胶囊。",
          noteEn: "Full-bleed architectural poster spotlighting Stylo with a centered 120px specimen title and pill CTA.",
          bounds: {
            desktop: { topPct: 0.67, heightPct: 7.09 },
            mobile: { topPct: 0.52, heightPct: 3.99 }
          }
        },
        {
          index: "03",
          nameZh: "Altera 新字海报",
          nameEn: "Altera Release Poster",
          layoutZh: "满幅海报带",
          layoutEn: "Full Poster",
          noteZh: "冷灰植物装饰线条衬托优雅字形 Altera，强化字厂的视觉多样与出版质感。",
          noteEn: "Slate editorial backdrop framing botanical ornament graphics around the Altera display title.",
          bounds: {
            desktop: { topPct: 7.76, heightPct: 6.66 },
            mobile: { topPct: 4.51, heightPct: 3.7 }
          }
        },
        {
          index: "04",
          nameZh: "Facet 新字海报",
          nameEn: "Facet Release Poster",
          layoutZh: "满幅海报带",
          layoutEn: "Full Poster",
          noteZh: "深绛红底色与锐利刻面造型形成强烈戏剧张力，完成三连满幅新字开篇。",
          noteEn: "Deep crimson showcase band creating dramatic contrast to complete the three-poster opening.",
          bounds: {
            desktop: { topPct: 14.42, heightPct: 6.17 },
            mobile: { topPct: 8.21, heightPct: 4.11 }
          }
        },
        {
          index: "05",
          nameZh: "最新字体样张矩阵",
          nameEn: "Newest Fonts Matrix",
          layoutZh: "四列样张网",
          layoutEn: "4-Col Aa Grid",
          noteZh: "桌面四列、移动单列陈列多款新发布字体 Aa 缩略卡，清晰呈现字重与气质差异。",
          noteEn: "Clean 4-column desktop / stacked mobile catalog of Aa specimen cards highlighting typeface voices.",
          bounds: {
            desktop: { topPct: 20.59, heightPct: 18.37 },
            mobile: { topPct: 12.32, heightPct: 34.65 }
          }
        },
        {
          index: "06",
          nameZh: "真实应用场景画廊",
          nameEn: "Fonts In Use Gallery",
          layoutZh: "拼贴摄影带",
          layoutEn: "Photo Strip",
          noteZh: "汇聚杂志封面、实体包装与品牌摄影作品，验证字体在真实商业项目中的表现力。",
          noteEn: "Editorial strip displaying print packaging, campaign photography, and posters set in foundry fonts.",
          bounds: {
            desktop: { topPct: 38.96, heightPct: 8.98 },
            mobile: { topPct: 46.97, heightPct: 4.01 }
          }
        },
        {
          index: "07",
          nameZh: "理念宣言与合作品牌",
          nameEn: "Statement & Trust Bar",
          layoutZh: "黑带加徽标",
          layoutEn: "Dark + Logos",
          noteZh: "纯黑横向宣言强调免费试用理念，下方紧接 FIFA、Pepsi、Netflix 等国际品牌标识。",
          noteEn: "Pure black value statement promoting free-to-try fonts above FIFA, Pepsi, and Netflix logos.",
          bounds: {
            desktop: { topPct: 47.94, heightPct: 10.06 },
            mobile: { topPct: 50.98, heightPct: 7.52 }
          }
        },
        {
          index: "08",
          nameZh: "互动试字与案例集",
          nameEn: "Playground & Cases",
          layoutZh: "双列海报网",
          layoutEn: "Case Posters",
          noteZh: "提供在线互动试字条幅，并衔接高饱和度霓虹紫、绛红与电蓝专题案例大卡。",
          noteEn: "Interactive specimen playground flowing into bold purple, crimson, and cobalt case-study posters.",
          bounds: {
            desktop: { topPct: 58.0, heightPct: 27.0 },
            mobile: { topPct: 58.5, heightPct: 21.0 }
          }
        },
        {
          index: "09",
          nameZh: "古典衬线目录页脚",
          nameEn: "Editorial Foundry Footer",
          layoutZh: "多列衬线尾",
          layoutEn: "Serif Footer",
          noteZh: "以温润古典衬线品牌全称与多列灰线导航目录、订阅框优雅收尾。",
          noteEn: "Multi-column directory anchored by a classical serif foundry wordmark and newsletter signup.",
          bounds: {
            desktop: { topPct: 85.0, heightPct: 15.0 },
            mobile: { topPct: 79.5, heightPct: 20.5 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "pangram-pangram-sec-01",
      index: "01",
      nameZh: "紧凑字厂导航栏",
      nameEn: "Foundry Top Header",
      selector: "<header>",
      bbox: "1440 × 56px (y: 0px)",
      img: "/catalog/pangram-pangram/sections/01-header.webp",
      noteZh: "极细高 56px 顶部导航栏，把最大面积留给下方字体海报。",
      noteEn: "Slim 56px navigation bar maximizing vertical space for stacked release posters."
    },
    {
      id: "pangram-pangram-sec-02",
      index: "02",
      nameZh: "Stylo 满幅新字海报",
      nameEn: "Stylo Release Poster",
      selector: "<section>",
      bbox: "1440 × 586px (y: 55px)",
      img: "/catalog/pangram-pangram/sections/02-section.webp",
      noteZh: "紫灰抽象肌理背景托起 120px 居中大字与轻盈胶囊按钮。",
      noteEn: "Full-bleed architectural texture backing oversized centered Stylo display lettering."
    },
    {
      id: "pangram-pangram-sec-03",
      index: "03",
      nameZh: "Altera 植物纹样海报",
      nameEn: "Altera Release Poster",
      selector: "<section>",
      bbox: "1440 × 550px (y: 641px)",
      img: "/catalog/pangram-pangram/sections/03-section.webp",
      noteZh: "冷灰画布结合精细装饰线条展现高雅编辑气质。",
      noteEn: "Cool neutral poster weaving crisp botanical line art around the Altera display mark."
    },
    {
      id: "pangram-pangram-sec-04",
      index: "04",
      nameZh: "Facet 深红刻面海报",
      nameEn: "Facet Release Poster",
      selector: "<section>",
      bbox: "1440 × 510px (y: 1191px)",
      img: "/catalog/pangram-pangram/sections/04-section.webp",
      noteZh: "浓郁深红底色拉满戏剧反差，凸显锐利字体性格。",
      noteEn: "Deep crimson showcase frame delivering stark editorial contrast and geometric punch."
    },
    {
      id: "pangram-pangram-sec-05",
      index: "05",
      nameZh: "最新字体 Aa 矩阵",
      nameEn: "Newest Fonts Aa Grid",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1701px)",
      img: "/catalog/pangram-pangram/sections/05-section.webp",
      noteZh: "克制四列纸白样张卡片，一眼对比不同字体气质。",
      noteEn: "Disciplined four-column Aa specimen grid enabling instant visual comparison across releases."
    },
    {
      id: "pangram-pangram-sec-06",
      index: "06",
      nameZh: "字体应用摄影拼贴",
      nameEn: "Fonts In Use Strip",
      selector: "<section>",
      bbox: "1440 × 742px (y: 3218px)",
      img: "/catalog/pangram-pangram/sections/06-section.webp",
      noteZh: "真实包装、出版与时尚摄影构成高质感商业应用背书。",
      noteEn: "Curated print packaging, fashion, and editorial photography demonstrating real-world usage."
    }
  ],
  measuredColors: [
    {
      roleZh: "浅灰样张面",
      roleEn: "Specimen Surface",
      cssVar: "--bg-surface",
      hex: "#EDEDED",
      share: "61.9%"
    },
    {
      roleZh: "温润纸白底",
      roleEn: "Warm Paper Canvas",
      cssVar: "--bg-canvas",
      hex: "#FAFAFA",
      share: "31.9%"
    },
    {
      roleZh: "纯黑宣言底",
      roleEn: "Ink & Dark Band",
      cssVar: "--bg-black",
      hex: "#000000",
      share: "4.9%"
    },
    {
      roleZh: "朱红强调点",
      roleEn: "Vermilion Accent",
      cssVar: "--accent-red",
      hex: "#FF2F00",
      share: "1.0%"
    },
    {
      roleZh: "冰蓝辅色点",
      roleEn: "Soft Ice Tint",
      cssVar: "--accent-ice",
      hex: "#BFE0FF",
      share: "0.5%"
    },
    {
      roleZh: "中性副文灰",
      roleEn: "Muted Copy Grey",
      cssVar: "--text-muted",
      hex: "#666666",
      share: "text"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Neue Montreal",
      freeAlternative: "DM Sans",
      size: "120px",
      weight: "600",
      lineHeight: "120px",
      tracking: "-0.02em",
      cssSnippet: "font: 600 120px/1.0 'DM Sans', sans-serif; letter-spacing: -0.02em;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Neue Montreal",
      freeAlternative: "DM Sans",
      size: "22px",
      weight: "500",
      lineHeight: "29px",
      tracking: "-0.01em",
      cssSnippet: "font: 500 22px/1.3 'DM Sans', sans-serif; letter-spacing: -0.01em;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Neue Montreal",
      freeAlternative: "DM Sans",
      size: "18px",
      weight: "600",
      lineHeight: "23px",
      tracking: "0em",
      cssSnippet: "font: 600 18px/1.3 'DM Sans', sans-serif;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Neue Montreal",
      freeAlternative: "Newsreader",
      size: "14px",
      weight: "500",
      lineHeight: "18px",
      tracking: "0em",
      cssSnippet: "font: 500 14px/1.3 'Newsreader', serif;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "海报胶囊按钮",
      targetEn: "Poster Pill Button",
      radius: "20px",
      border: "0px none",
      shadow: "none",
      extra: "height: 31px; padding: 0 23px",
      cssSnippet: "height: 31px; padding: 0 23px; border-radius: 20px; background: #EDEDED;"
    },
    {
      targetZh: "顶部导航栏",
      targetEn: "Slim Top Header",
      radius: "0px",
      border: "0px none",
      shadow: "none",
      extra: "height: 55px",
      cssSnippet: "height: 55px; background: rgba(250, 250, 250, 0.92);"
    },
    {
      targetZh: "样张矩阵分格",
      targetEn: "Specimen Grid Frame",
      radius: "0px",
      border: "1px solid #000000",
      shadow: "none",
      extra: "4-column desktop",
      cssSnippet: "border-top: 1px solid #000000; border-radius: 0px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "探索胶囊按钮",
      targetEn: "Explore Pill CTA",
      restBg: "#EDEDED",
      restBorder: "0px none",
      restColor: "#000000",
      hoverBg: "#000000",
      hoverBorder: "0px none",
      hoverColor: "#FAFAFA",
      transition: "background-color 0.2s, color 0.2s, transform 0.2s ease-out",
      cssSnippet: ".explore-pill:hover { background: #000000; color: #FAFAFA; }"
    },
    {
      targetZh: "字体样张卡片",
      targetEn: "Specimen Card",
      restBg: "#FAFAFA",
      restBorder: "1px solid transparent",
      restColor: "#000000",
      hoverBg: "#EDEDED",
      hoverBorder: "1px solid #000000",
      hoverColor: "#000000",
      transition: "background-color 0.2s ease",
      cssSnippet: ".specimen-card:hover { background: #EDEDED; border-color: #000000; }"
    }
  ]
};
