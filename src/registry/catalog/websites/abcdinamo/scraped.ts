import type { CatalogScrapedData } from "@/core/design-md";

export const abcdinamoScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1165px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://abcdinamo.com/",
      desktopImg: "/catalog/abcdinamo/pages/home-desktop.jpg",
      mobileImg: "/catalog/abcdinamo/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "三原色字厂导航顶栏",
          nameEn: "Foundry Giant Header",
          layoutZh: "横幅多导航",
          layoutEn: "Bold Top Bar",
          noteZh: "桌面高 98px（移动端 88px），标志性红三角、蓝圆与绿方 ABC 几何字厂徽标醒目突出。",
          noteEn: "98px desktop / 88px mobile foundry masthead framed by Dinamo's geometric ABC mark.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.78 },
            mobile: { topPct: 0, heightPct: 0.79 }
          }
        },
        {
          index: "02",
          nameZh: "实验插画与主视觉画幅",
          nameEn: "Experimental Visual Hero",
          layoutZh: "全幅海报带",
          layoutEn: "Full Poster",
          noteZh: "大胆混搭先锋街头摄影与趣味插画海报，展现柏林独立字体工作室气质。",
          noteEn: "Boldly pairs playful editorial illustration with raw Berlin street photography.",
          bounds: {
            desktop: { topPct: 0.78, heightPct: 8.72 },
            mobile: { topPct: 0.79, heightPct: 6.21 }
          }
        },
        {
          index: "03",
          nameZh: "明黄字体定制器横幅",
          nameEn: "Neon Yellow Customizer Band",
          layoutZh: "撞色宣言块",
          layoutEn: "Yellow Block",
          noteZh: "全幅 #FFEA00 亮黄纯平色块配合黑色 Monument Grotesk 巨字宣讲 Font Customizer。",
          noteEn: "Full-bleed #FFEA00 neon yellow manifesto introducing the Font Customizer workflow.",
          bounds: {
            desktop: { topPct: 9.5, heightPct: 11.5 },
            mobile: { topPct: 7.0, heightPct: 11.0 }
          }
        },
        {
          index: "04",
          nameZh: "周边商品与荧光绿章节",
          nameEn: "Hardware Merch & Acid Green",
          layoutZh: "商品加色块",
          layoutEn: "Merch + Green",
          noteZh: "暗黑 T 恤、白底配件网格衔接刺眼 #03C502 荧光绿 Early Access 授权区块。",
          noteEn: "Stark hardware merch shelf flowing into an electric #03C502 acid-green Early Access band.",
          bounds: {
            desktop: { topPct: 21.0, heightPct: 25.0 },
            mobile: { topPct: 18.0, heightPct: 27.0 }
          }
        },
        {
          index: "05",
          nameZh: "可变字体与薰衣草电台",
          nameEn: "Variable Fonts & Radio",
          layoutZh: "交互加粉紫",
          layoutEn: "Interactive Mix",
          noteZh: "深炭黑可变字体字重滑块与 #D497FE 亮薰衣草紫 NTS 电台专题并排切换。",
          noteEn: "Dark charcoal variable-font axis sliders paired with a vibrant #D497FE lavender radio block.",
          bounds: {
            desktop: { topPct: 46.0, heightPct: 39.0 },
            mobile: { topPct: 45.0, heightPct: 39.0 }
          }
        },
        {
          index: "06",
          nameZh: "授权宣言与极简页脚",
          nameEn: "Licensing Notes & Footer",
          layoutZh: "双栏收尾带",
          layoutEn: "Manifesto + End",
          noteZh: "以坦率轻松的字体授权问答衔接简洁黑灰底部版权与目录链接。",
          noteEn: "Candid worry-free licensing statement closing cleanly into the minimalist footer.",
          bounds: {
            desktop: { topPct: 85.0, heightPct: 15.0 },
            mobile: { topPct: 84.0, heightPct: 16.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "abcdinamo-sec-01",
      index: "01",
      nameZh: "几何三原色字厂顶栏",
      nameEn: "Geometric Foundry Header",
      selector: "<header>",
      bbox: "1440 × 98px (y: 0px)",
      img: "/catalog/abcdinamo/sections/01-header.webp",
      noteZh: "高辨识度导航条与锐利柏林独立字厂秩序。",
      noteEn: "Stark high-contrast navigation framing Dinamo's unmistakable foundry identity."
    },
    {
      id: "abcdinamo-sec-02",
      index: "02",
      nameZh: "先锋插画与城市摄影首屏",
      nameEn: "Editorial Type Poster Hero",
      selector: "<div>",
      bbox: "1440 × 840px (y: 248px)",
      img: "/catalog/abcdinamo/sections/02-div.webp",
      noteZh: "无修饰 0px 满幅图文构成极具张力的视觉杂志开篇。",
      noteEn: "Raw 0px full-bleed collage establishing an unmistakable independent type studio voice."
    },
    {
      id: "abcdinamo-sec-03",
      index: "03",
      nameZh: "荧光黄定制字体宣言带",
      nameEn: "Yellow Customizer Manifesto",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1198px)",
      img: "/catalog/abcdinamo/sections/03-customizer.webp",
      noteZh: "高饱和 #FFEA00 纯色背景承载大字号 Monument Grotesk 排印。",
      noteEn: "Flat #FFEA00 neon yellow canvas delivering maximum typographic punch."
    },
    {
      id: "abcdinamo-sec-04",
      index: "04",
      nameZh: "字厂周边与配件展示墙",
      nameEn: "Dinamo Hardware Merch",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2649px)",
      img: "/catalog/abcdinamo/sections/04-hardware.webp",
      noteZh: "黑底与纯白交替托起 foNTS 文化衫、水壶与帽饰实拍。",
      noteEn: "Stark black-and-white product photography showcasing Dinamo Hardware editions."
    },
    {
      id: "abcdinamo-sec-05",
      index: "05",
      nameZh: "可变字体与薰衣草专题带",
      nameEn: "Variable Axes & Lavender",
      selector: "<section>",
      bbox: "1440 × 840px (y: 5802px)",
      img: "/catalog/abcdinamo/sections/05-variable.webp",
      noteZh: "粗犷暗黑字重演练无缝切入 #D497FE 亮紫电台海报。",
      noteEn: "Interactive variable-axis darkness cutting straight into vibrant #D497FE lavender."
    },
    {
      id: "abcdinamo-sec-06",
      index: "06",
      nameZh: "无忧授权宣言与暗黑底栏",
      nameEn: "Licensing & Studio Footer",
      selector: "<footer>",
      bbox: "1440 × 1100px (y: 11515px)",
      img: "/catalog/abcdinamo/sections/06-footer.webp",
      noteZh: "轻松直观的授权说明与紧凑柏林工作室联系入口收尾。",
      noteEn: "Plain-spoken licensing reassurance grounded by a clean studio footer."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白画廊主画布底",
      roleEn: "Gallery White Main Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "42.4%"
    },
    {
      roleZh: "深炭黑可变字体展板",
      roleEn: "Charcoal Specimen Stage",
      cssVar: "--brand-charcoal",
      hex: "#121212",
      share: "12.6%"
    },
    {
      roleZh: "标志性荧光黄宣言块",
      roleEn: "Neon Yellow Manifesto",
      cssVar: "--brand-yellow",
      hex: "#FFEA00",
      share: "11.4%"
    },
    {
      roleZh: "酸性亮绿抢先体验块",
      roleEn: "Acid Green Highlight",
      cssVar: "--brand-green",
      hex: "#03C502",
      share: "9.3%"
    },
    {
      roleZh: "电薰衣草紫电台专题",
      roleEn: "Bright Lavender Radio",
      cssVar: "--brand-lavender",
      hex: "#D497FE",
      share: "8.5%"
    },
    {
      roleZh: "纯黑正文与巨字排印",
      roleEn: "Pure Black Primary Ink",
      cssVar: "--brand-ink",
      hex: "#030303",
      share: "8.4%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Monument Grotesk",
      freeAlternative: "Space Grotesk",
      size: "74px",
      weight: "500",
      lineHeight: "66px (0.90)",
      tracking: "-0.03em",
      cssSnippet: "font-family: \"Space Grotesk\", system-ui, sans-serif; font-size: 74px; font-weight: 500; line-height: 0.9; letter-spacing: -0.03em; color: #000000;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Monument Grotesk",
      freeAlternative: "Space Grotesk",
      size: "30px",
      weight: "500",
      lineHeight: "33px (1.10)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Space Grotesk\", system-ui, sans-serif; font-size: 30px; font-weight: 500; line-height: 1.1; color: #000000;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Monument Grotesk",
      freeAlternative: "Inter",
      size: "18px",
      weight: "400",
      lineHeight: "26px (1.44)",
      tracking: "0em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 18px; line-height: 1.44; color: #000000;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "400",
      lineHeight: "18px (1.38)",
      tracking: "0em",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 13px; color: #121212;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "0px 纯平撞色宣言块",
      targetEn: "Flat 0px Color Block Band",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "background: #FFEA00",
      cssSnippet: "border-radius: 0px; background: #FFEA00; color: #000000;"
    },
    {
      targetZh: "酸绿全幅高反差章节",
      targetEn: "Acid-Green Poster Band",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "background: #03C502",
      cssSnippet: "border-radius: 0px; background: #03C502; color: #000000;"
    },
    {
      targetZh: "极简无框周边陈列格",
      targetEn: "Frameless Merch Grid Cell",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "background: #FFFFFF",
      cssSnippet: "background: #FFFFFF; border-radius: 0px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯黑直角动作链接",
      targetEn: "Raw Black Foundry Action",
      restBg: "#030303",
      restBorder: "#030303",
      restColor: "#FFFFFF",
      hoverBg: "#FFEA00",
      hoverBorder: "#030303",
      hoverColor: "#030303",
      transition: "120ms steps(2)",
      cssSnippet: ".dinamo-btn { background: #030303; color: #FFFFFF; border: 1px solid #030303; border-radius: 0; }\n.dinamo-btn:hover { background: #FFEA00; color: #030303; }"
    },
    {
      targetZh: "电薰衣草紫专题按钮",
      targetEn: "Lavender Feature Trigger",
      restBg: "#D497FE",
      restBorder: "#030303",
      restColor: "#030303",
      hoverBg: "#030303",
      hoverBorder: "#030303",
      hoverColor: "#D497FE",
      transition: "120ms steps(2)",
      cssSnippet: ".dinamo-tag { background: #D497FE; color: #030303; border: 1px solid #030303; border-radius: 0; }\n.dinamo-tag:hover { background: #030303; color: #D497FE; }"
    }
  ]
};
