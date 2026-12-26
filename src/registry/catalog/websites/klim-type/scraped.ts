import type { CatalogScrapedData } from "@/core/design-md";

export const klimTypeScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-06",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "厂牌首页",
      titleEn: "Home",
      path: "/",
      url: "https://klim.co.nz/",
      desktopImg: "/catalog/klim-type/pages/home-desktop.jpg",
      mobileImg: "/catalog/klim-type/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纯黑极简厂牌顶栏",
          nameEn: "Minimal Black Foundry Bar",
          layoutZh: "极简黑顶栏",
          layoutEn: "Minimal Dark Bar",
          noteZh: "实测高度 52px，纯黑通栏左置极简 Klim Type Foundry 与 Fonts 入口，右置三横抽屉菜单图标。",
          noteEn: "Measured 52px pitch-black bar holding clean Klim Type Foundry and Fonts links on the left and a menu toggle on the right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.5 },
            mobile: { topPct: 0, heightPct: 0.55 }
          }
        },
        {
          index: "02",
          nameZh: "五大新作满幅色块展演卷",
          nameEn: "5 Full-Bleed Type Showcases",
          layoutZh: "满幅撞色卷",
          layoutEn: "Full-Bleed Bands",
          noteZh: "连续五幕满幅无边距画幅，以雕塑感 Die Grotesk、铬黄 Geograph、胶片人像 American Grotesk、书架摄影 Martina Plantijn 与天蓝 Family 构筑视觉冲击。",
          noteEn: "Five edge-to-edge typeface showcases cycling sculptural Die Grotesk, chrome yellow Geograph, film photography, library Martina Plantijn, and sky-blue Family.",
          bounds: {
            desktop: { topPct: 0.5, heightPct: 48 },
            mobile: { topPct: 0.55, heightPct: 39.95 }
          }
        },
        {
          index: "03",
          nameZh: "五大经典字族色带样张堆叠",
          nameEn: "Flagship Specimen Color Stack",
          layoutZh: "横幅字样栈",
          layoutEn: "Specimen Stack",
          noteZh: "黑、电光钴蓝、纯黑、暖白与水泥灰五道高反差横带直接用各字体本身排印 Founders Grotesk、Signifier、Söhne、Tiempos 与 Untitled。",
          noteEn: "Five full-width high-contrast bands setting Founders Grotesk, electric-blue Signifier, Söhne, Tiempos, and Untitled directly in their own faces.",
          bounds: {
            desktop: { topPct: 48.5, heightPct: 10.5 },
            mobile: { topPct: 40.5, heightPct: 10 }
          }
        },
        {
          index: "04",
          nameZh: "黑白实战案例（Fonts in use）画廊",
          nameEn: "Fonts in Use Monochrome Grid",
          layoutZh: "黑白瀑布墙",
          layoutEn: "Monochrome Wall",
          noteZh: "纯黑画布上采用极窄间距不对称排布葡萄酒标、艺术画册与咖啡包装黑白实景照片，底附精确字体注记。",
          noteEn: "Tight-gutter asymmetric monochrome gallery showcasing wine labels, art monographs, and packaging credited by typeface.",
          bounds: {
            desktop: { topPct: 59, heightPct: 15.5 },
            mobile: { topPct: 50.5, heightPct: 16 }
          }
        },
        {
          index: "05",
          nameZh: "字体考据长文六格矩阵",
          nameEn: "Design Information Blog Grid",
          layoutZh: "三列考据格",
          layoutEn: "3x2 Essay Grid",
          noteZh: "三列两行高反差黑白字形解剖封面呈现字族设计史考据长文与授权更新公告。",
          noteEn: "Six monochrome specimen thumbnails opening deep typographic histories and licensing notes on pitch black.",
          bounds: {
            desktop: { topPct: 74.5, heightPct: 16.5 },
            mobile: { topPct: 66.5, heightPct: 25 }
          }
        },
        {
          index: "06",
          nameZh: "哥特黑体字标与六列目录页脚",
          nameEn: "Blackletter Mark & 6-Col Footer",
          layoutZh: "黑体六列脚",
          layoutEn: "Gothic 6-Col Foot",
          noteZh: "标志性哥特黑体 Klim Type Foundry 字标配深灰邮件订阅栏及二十余款零售与定制字体索引目录。",
          noteEn: "Signature blackletter Klim Type Foundry wordmark paired with newsletter form and a 6-column retail/custom font index.",
          bounds: {
            desktop: { topPct: 91, heightPct: 9 },
            mobile: { topPct: 91.5, heightPct: 8.5 }
          }
        }
      ]
    },
    {
      id: "retail-fonts",
      titleZh: "零售字库",
      titleEn: "Retail Fonts",
      path: "/retail-fonts/",
      url: "https://klim.co.nz/retail-fonts/",
      desktopImg: "/catalog/klim-type/pages/retail-fonts-desktop.webp",
      mobileImg: "/catalog/klim-type/pages/retail-fonts-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "黑底极简顶栏",
          nameEn: "Minimal Black Bar",
          layoutZh: "极简黑顶栏",
          layoutEn: "Minimal Dark Bar",
          noteZh: "实测高度 52px，零干扰黑色导航条直接切入全量零售字库样张。",
          noteEn: "Measured 52px pitch-black bar opening directly into the retail font catalog.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.96 },
            mobile: { topPct: 0, heightPct: 1.77 }
          }
        },
        {
          index: "02",
          nameZh: "二十六款零售字体专属色带目录",
          nameEn: "26-Family Specimen Color Index",
          layoutZh: "全幅色带表",
          layoutEn: "26-Row Type Index",
          noteZh: "二十六款世界级字族逐行以各自专属品牌底色与真字体字标堆叠，零卡片圆角、零多余介绍文字，堪称数字字体索引教科书。",
          noteEn: "Twenty-six iconic retail families stacked edge-to-edge in unique signature colors and native typefaces with zero decorative chrome.",
          bounds: {
            desktop: { topPct: 0.96, heightPct: 84.04 },
            mobile: { topPct: 1.77, heightPct: 73.23 }
          }
        },
        {
          index: "03",
          nameZh: "哥特字标与全站目录页脚",
          nameEn: "Blackletter Directory Footer",
          layoutZh: "黑体六列脚",
          layoutEn: "Gothic 6-Col Foot",
          noteZh: "纯黑底面上承接 Klim Type Foundry 哥特字标、订阅表单与六列全量字库索引。",
          noteEn: "Pitch-black footer holding the blackletter wordmark, subscription bar, and 6-column font index.",
          bounds: {
            desktop: { topPct: 85, heightPct: 15 },
            mobile: { topPct: 75, heightPct: 25 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "klim-type-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 52px (y: 0px)",
      img: "/catalog/klim-type/sections/01-header.webp",
      nameZh: "黑底极简标牌顶栏",
      nameEn: "Minimal Black Tag Header",
      noteZh: "实测高度 52px，纯黑底栏仅留左端紧凑厂牌标签与右端极简三横菜单图标，绝不抢夺字样锋芒。",
      noteEn: "Measured 52px pitch-black bar displaying only compact left foundry pills and a minimal menu trigger."
    },
    {
      id: "klim-type-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 960px (y: 4950px)",
      img: "/catalog/klim-type/sections/02-specimen-stack.webp",
      nameZh: "五大经典字族色带样张栈",
      nameEn: "5-Family Specimen Color Stack",
      noteZh: "Founders Grotesk、电光蓝 Signifier、Söhne、暖白 Tiempos 与冷灰 Untitled 五层通栏色带直显字形气质与子族目录。",
      noteEn: "Full-bleed specimen stack setting Founders Grotesk, electric-blue Signifier, Söhne, Tiempos, and Untitled with Buy links."
    },
    {
      id: "klim-type-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 1240px (y: 6240px)",
      img: "/catalog/klim-type/sections/03-fonts-in-use.webp",
      nameZh: "黑白实物排印画廊",
      nameEn: "Fonts in Use Monochrome Wall",
      noteZh: "不对称黑白摄影画廊展示品牌包装、酒标与艺术书籍中的真实字体应用，底部配极小 Söhne 灰字索引。",
      noteEn: "Asymmetric monochrome gallery documenting real-world packaging, wine labels, and art books with subtle Söhne credits."
    },
    {
      id: "klim-type-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 1060px (y: 7780px)",
      img: "/catalog/klim-type/sections/04-blog-grid.webp",
      nameZh: "字体考据三列六格长文墙",
      nameEn: "Typographic Monograph Grid",
      noteZh: "三列等宽黑白微距字形封面统领 Die Grotesk、American Grotesk、Martina Plantijn 等深度字体史文章。",
      noteEn: "Three-column monochrome glyph macro cards presenting deep design-information monographs and EULA updates."
    },
    {
      id: "klim-type-sec-05",
      index: "05",
      selector: "<footer>",
      bbox: "1440 × 733px (y: 9620px)",
      img: "/catalog/klim-type/sections/05-footer.webp",
      nameZh: "哥特黑体字标与全字库页脚",
      nameEn: "Blackletter Foundry Footer",
      noteZh: "纯黑底面上展示历史感哥特 Klim Type Foundry 字标、极简边框订阅框与六列零售定制字库全索引。",
      noteEn: "Blackletter Klim Type Foundry masthead above a hairline newsletter bar and 6-column catalog directory."
    }
  ],
  measuredColors: [
    { roleZh: "纯粹黑暗房画布", roleEn: "Pure Black Canvas", cssVar: "--brand-canvas", hex: "#000000", share: "44.6%" },
    { roleZh: "深炭黑面板层", roleEn: "Dark Charcoal Panel", cssVar: "--brand-surface", hex: "#1C1C1C", share: "18.2%" },
    { roleZh: "朱红新作焦点", roleEn: "Vermilion Specimen", cssVar: "--brand-vermilion", hex: "#C53606", share: "13.4%" },
    { roleZh: "铬黄地理色带", roleEn: "Chrome Yellow Band", cssVar: "--brand-yellow", hex: "#FFCC01", share: "11.2%" },
    { roleZh: "电光钴蓝衬线带", roleEn: "Signifier Electric Blue", cssVar: "--brand-cobalt", hex: "#0D15F2", share: "7.8%" },
    { roleZh: "暖灰纸面样张", roleEn: "Archival Paper Tint", cssVar: "--brand-paper", hex: "#D6D6D3", share: "4.8%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Tiempos Headline",
      freeAlternative: "Newsreader",
      size: "68px",
      weight: "400",
      lineHeight: "74px (1.09)",
      tracking: "-0.02em",
      cssSnippet: 'font-family: "Newsreader", serif; font-size: 68px; font-weight: 400; line-height: 1.09; letter-spacing: -0.02em; color: #FFFFFF;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Söhne",
      freeAlternative: "Inter",
      size: "24px",
      weight: "500",
      lineHeight: "30px (1.25)",
      tracking: "-0.01em",
      cssSnippet: 'font-family: "Inter", sans-serif; font-size: 24px; font-weight: 500; line-height: 1.25; letter-spacing: -0.01em; color: #FFFFFF;'
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Söhne",
      freeAlternative: "Inter",
      size: "16px",
      weight: "500",
      lineHeight: "22px (1.38)",
      tracking: "0em",
      cssSnippet: 'font-family: "Inter", sans-serif; font-size: 16px; font-weight: 500; line-height: 1.38; color: #FFFFFF;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Söhne",
      freeAlternative: "Inter",
      size: "15px",
      weight: "400",
      lineHeight: "21px (1.40)",
      tracking: "0em",
      cssSnippet: 'font-family: "Inter", sans-serif; font-size: 15px; font-weight: 400; line-height: 1.4; color: #9A9A9A;'
    },
    {
      level: "Code & Meta",
      detectedFamily: "Söhne Mono",
      freeAlternative: "IBM Plex Mono",
      size: "12px",
      weight: "400",
      lineHeight: "16px (1.33)",
      tracking: "0.02em",
      cssSnippet: 'font-family: "IBM Plex Mono", monospace; font-size: 12px; font-weight: 400; line-height: 1.33; letter-spacing: 0.02em; color: #8D8D8D;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "零装饰纯黑铸字工坊顶栏（52px）",
      targetEn: "Zero-Chrome Black Foundry Header",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 52px · bg: #000000 · sharp Swiss grid",
      cssSnippet: "height: 52px; background: #000000; border-bottom: none;"
    },
    {
      targetZh: "零圆角朱红订阅按钮（Subscribe）",
      targetEn: "Sharp-Edge Vermilion Button",
      radius: "0px",
      border: "1px solid #333333",
      shadow: "none",
      extra: "height: 36px · padding: 0 16px · bg: #C53606",
      cssSnippet: "height: 36px; padding: 0 16px; border-radius: 0px; background: #C53606; color: #FFFFFF; border: 1px solid #333333;"
    },
    {
      targetZh: "零圆角满版高饱和字体样张海报卡",
      targetEn: "Full-Bleed Type Specimen Tile",
      radius: "0px",
      border: "1px solid #2C2C2C",
      shadow: "none",
      extra: "padding: 0 · 0px Swiss cut across all posters",
      cssSnippet: "padding: 0; border-radius: 0px; border: 1px solid #2C2C2C; background: #1C1C1C;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "朱红实心直角订阅按钮",
      targetEn: "Vermilion Subscribe Button",
      restBg: "#C53606",
      restBorder: "#333333",
      restColor: "#FFFFFF",
      hoverBg: "#DF400B",
      hoverBorder: "#DF400B",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".klim-sub-btn { background: #C53606; color: #FFFFFF; border: 1px solid #333333; border-radius: 0px; transition: background-color 150ms ease; }\n.klim-sub-btn:hover { background: #DF400B; border-color: #DF400B; }"
    },
    {
      targetZh: "深炭零售字体列表行",
      targetEn: "Retail Typeface Index Row",
      restBg: "#000000",
      restBorder: "#262626",
      restColor: "#FFFFFF",
      hoverBg: "#141414",
      hoverBorder: "#444444",
      hoverColor: "#FFCC01",
      transition: "120ms ease",
      cssSnippet: ".klim-index-row { background: #000000; color: #FFFFFF; border-bottom: 1px solid #262626; transition: background-color 120ms ease, color 120ms ease; }\n.klim-index-row:hover { background: #141414; color: #FFCC01; }"
    }
  ]
};
