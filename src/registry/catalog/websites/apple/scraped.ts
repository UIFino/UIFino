import type { CatalogScrapedData } from "@/core/design-md";

export const appleScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-06",
  containerMaxWidth: "980px",
  pages: [
    {
      id: "home",
      titleZh: "品牌首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.apple.com/",
      desktopImg: "/catalog/apple/pages/home-desktop.webp",
      mobileImg: "/catalog/apple/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "超薄 44px 毛玻璃全球顶栏",
          nameEn: "44px Translucent Global Bar",
          layoutZh: "超薄极简栏",
          layoutEn: "44px Global Bar",
          noteZh: "实测高度 44px，微透明冷白底横排苹果标志、十项核心品类链及搜索与购物袋图标，极致克制留白。",
          noteEn: "Measured 44px translucent top bar uniting the Apple silhouette, 10 product categories, search, and bag icons.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.75 },
            mobile: { topPct: 0, heightPct: 0.68 }
          }
        },
        {
          index: "02",
          nameZh: "旗舰 iPhone 全幅棚拍首屏",
          nameEn: "iPhone Flagship Studio Hero",
          layoutZh: "居中棚拍屏",
          layoutEn: "Studio Hero",
          noteZh: "纯浅灰（#F5F5F7）满幅舞台居中呈现 56px SF Pro 标题、实心苹果蓝与细框双胶囊及超高精工业硬件渲染。",
          noteEn: "Full-bleed #F5F5F7 stage centering 56px SF Pro display type, solid/outline blue pills, and studio hardware photography.",
          bounds: {
            desktop: { topPct: 0.75, heightPct: 11.75 },
            mobile: { topPct: 0.68, heightPct: 6.82 }
          }
        },
        {
          index: "03",
          nameZh: "节日几何拼贴与 iPad 主推幅",
          nameEn: "Holiday Mosaic & iPad Hero",
          layoutZh: "拼贴接满幅",
          layoutEn: "Mosaic + iPad",
          noteZh: "深墨绿节庆硬件拼贴马赛克自然衔接多色 iPad 倾斜阵列满幅单品舞台，节奏明快克制。",
          noteEn: "Deep forest holiday hardware mosaic flowing into a full-width multi-color iPad product showcase.",
          bounds: {
            desktop: { topPct: 12.5, heightPct: 23.7 },
            mobile: { topPct: 7.5, heightPct: 15 }
          }
        },
        {
          index: "04",
          nameZh: "经典双列六格硬件产品矩阵",
          nameEn: "2-Col Modular Product Grid",
          layoutZh: "双列六方阵",
          layoutEn: "2-Col Promo Grid",
          noteZh: "12px 纯白间隙划出三行六格双列硬件橱窗，黑白交替排布 AirPods Pro 3、暗黑 Watch、MacBook Neo、iPad Air 与 Apple Card。",
          noteEn: "Six modular 2-column tiles divided by crisp 12px white gutters alternating light and pure-black product stages.",
          bounds: {
            desktop: { topPct: 36.2, heightPct: 30.3 },
            mobile: { topPct: 22.5, heightPct: 41.5 }
          }
        },
        {
          index: "05",
          nameZh: "Apple TV+ 与数字服务宽幅轮播",
          nameEn: "Apple TV+ & Services Carousel",
          layoutZh: "影剧双轮播",
          layoutEn: "Media Carousels",
          noteZh: "宽银幕原创剧集主图滑轨衔接 Apple Music、Fitness+、Arcade 等紧凑横向服务海报带。",
          noteEn: "Cinematic Apple TV+ marquee slider paired with a compact horizontal strip of Music, Fitness+, and Arcade tiles.",
          bounds: {
            desktop: { topPct: 66.5, heightPct: 16 },
            mobile: { topPct: 64, heightPct: 13.5 }
          }
        },
        {
          index: "06",
          nameZh: "浅灰细注脚与五列全站目录页脚",
          nameEn: "Footnotes & 5-Col Directory",
          layoutZh: "注脚五列脚",
          layoutEn: "Footnotes + 5 Cols",
          noteZh: "统一 #F5F5F7 底板先列 12px 细线条款脚注，下方五列清晰展开商店、账户、教育、商务与价值观目录。",
          noteEn: "Unified #F5F5F7 footer pairing hairline-separated 12px legal footnotes with Apple's signature 5-column sitemap.",
          bounds: {
            desktop: { topPct: 82.5, heightPct: 17.5 },
            mobile: { topPct: 77.5, heightPct: 22.5 }
          }
        }
      ]
    },
    {
      id: "mac",
      titleZh: "Mac 产品线",
      titleEn: "Mac Lineup",
      path: "/mac/",
      url: "https://www.apple.com/mac/",
      desktopImg: "/catalog/apple/pages/mac-desktop.jpg",
      mobileImg: "/catalog/apple/pages/mac-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "超薄 44px 毛玻璃全球顶栏",
          nameEn: "44px Translucent Global Bar",
          layoutZh: "超薄极简栏",
          layoutEn: "44px Global Bar",
          noteZh: "实测高度 44px，全站一致的超薄全局导航条。",
          noteEn: "Measured 44px consistent translucent Apple global navigation bar.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.47 },
            mobile: { topPct: 0, heightPct: 0.46 }
          }
        },
        {
          index: "02",
          nameZh: "产品图标子栏与全系 Mac 横评",
          nameEn: "Chapter Bar & Mac Lineup",
          layoutZh: "图标接横评",
          layoutEn: "Sub-Nav + Lineup",
          noteZh: "顶部精巧线绘硬件图标条引出大号 Mac 标题及按笔记本/台式机胶囊筛选的全系机型规格卡。",
          noteEn: "Iconic hardware silhouette sub-nav heading the Mac display title and pill-filtered laptop/desktop lineup cards.",
          bounds: {
            desktop: { topPct: 0.47, heightPct: 18.03 },
            mobile: { topPct: 0.46, heightPct: 12.04 }
          }
        },
        {
          index: "03",
          nameZh: "购机优势、智能导购与配件卡片",
          nameEn: "Benefits, Picker & Accessories",
          layoutZh: "圆角卡片流",
          layoutEn: "Rounded Card Flow",
          noteZh: "28px 大圆角浅灰卡片流依次展开免息分期、选机问答、跨系统迁移与 Studio Display 配件生态。",
          noteEn: "28px rounded #F5F5F7 cards laying out trade-in benefits, interactive Mac picker, migration, and Studio Display gear.",
          bounds: {
            desktop: { topPct: 18.5, heightPct: 37 },
            mobile: { topPct: 12.5, heightPct: 30.5 }
          }
        },
        {
          index: "04",
          nameZh: "跨端互联手风琴与 Mac 全索引",
          nameEn: "Ecosystem Accordion & Index",
          layoutZh: "折叠接索引",
          layoutEn: "Accordion + Index",
          noteZh: "大圆角卡片内折叠展示 Mac 与 iPhone/iPad/Watch 协同生态，下接极简三列 Mac 目录。",
          noteEn: "Rounded accordion card detailing Mac + iPhone/iPad continuity above a clean 3-column Mac directory.",
          bounds: {
            desktop: { topPct: 55.5, heightPct: 18.5 },
            mobile: { topPct: 43, heightPct: 17.5 }
          }
        },
        {
          index: "05",
          nameZh: "详细脚注与五列全局页脚",
          nameEn: "Footnotes & 5-Col Footer",
          layoutZh: "注脚五列脚",
          layoutEn: "Footnotes + 5 Cols",
          noteZh: "完整硬件测试说明脚注衔接经典五列浅灰目录页脚。",
          noteEn: "Comprehensive benchmark footnotes transitioning into Apple's classic 5-column footer.",
          bounds: {
            desktop: { topPct: 74, heightPct: 26 },
            mobile: { topPct: 60.5, heightPct: 39.5 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "apple-sec-01",
      index: "01",
      selector: "<nav>",
      bbox: "1440 × 44px (y: 0px)",
      img: "/catalog/apple/sections/01-header.webp",
      nameZh: "44px 极简全局产品顶栏",
      nameEn: "44px Global Navigation Bar",
      noteZh: "实测高度 44px，12px SF Pro Text 细密排布苹果标、十项产品入口与搜索购物袋，树立消费电子极简顶栏标尺。",
      noteEn: "Measured 44px bar spacing 12px SF Pro Text links, the Apple logo, search, and bag icon with hairline precision."
    },
    {
      id: "apple-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 680px (y: 44px)",
      img: "/catalog/apple/sections/02-hero-iphone.webp",
      nameZh: "iPhone 居中双胶囊棚拍首屏",
      nameEn: "iPhone Centered Studio Hero",
      noteZh: "浅灰冷白（#F5F5F7）画布配居中 56px 标题、#0071E3 苹果蓝实心与 1px 描边双全圆胶囊及高清硬件主体。",
      noteEn: "Centered #F5F5F7 hero pairing 56px display type with solid/outline #0071E3 pills and studio hardware rendering."
    },
    {
      id: "apple-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 730px (y: 736px)",
      img: "/catalog/apple/sections/03-holiday-mosaic.webp",
      nameZh: "墨绿几何拼贴节庆专题幅",
      nameEn: "Holiday Geometric Hardware Mosaic",
      noteZh: "深墨绿（#1A4C44）与明黄淡绿几何块将硬件细节与节庆礼品宣言融合为完整视觉墙，居中苹果蓝胶囊收口。",
      noteEn: "Deep emerald (#1A4C44) and citrus geometric blocks unifying product close-ups with a centered holiday CTA."
    },
    {
      id: "apple-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 1250px (y: 2090px)",
      img: "/catalog/apple/sections/04-bento-promos.webp",
      nameZh: "四格黑白交替硬件推广网格",
      nameEn: "2x2 Modular Hardware Grid",
      noteZh: "12px 白缝分割浅灰 AirPods Pro 3、纯黑 Watch Series 12、极简 MacBook Neo 与天蓝 iPad Air 四方硬件舞台。",
      noteEn: "12px white-gutter 2×2 grid contrasting light AirPods/MacBook/iPad stages with a pure-black Watch Series 12 tile."
    },
    {
      id: "apple-sec-05",
      index: "05",
      selector: "<footer>",
      bbox: "1440 × 605px (y: 5280px)",
      img: "/catalog/apple/sections/05-footer.webp",
      nameZh: "五列浅灰秩序目录页脚",
      nameEn: "5-Col Light Gray Footer",
      noteZh: "980px 居中版心在 #F5F5F7 浅灰底面上以 12px 紧凑字阶排布五列全站目录、门店直链与版权信息。",
      noteEn: "Centered 980px #F5F5F7 footer organizing Apple's global directory into 5 tight 12px columns and legal line."
    }
  ],
  measuredColors: [
    { roleZh: "苹果浅灰舞台", roleEn: "Apple Mist Surface", cssVar: "--brand-surface", hex: "#F5F5F7", share: "34.8%" },
    { roleZh: "纯净白分隔画布", roleEn: "Pure White Canvas", cssVar: "--brand-canvas", hex: "#FFFFFF", share: "28.4%" },
    { roleZh: "暗黑硬件舞台", roleEn: "Pure Black Stage", cssVar: "--brand-black", hex: "#000000", share: "24.2%" },
    { roleZh: "曜石炭黑主字", roleEn: "Apple Ink Black", cssVar: "--brand-ink", hex: "#1D1D1F", share: "6.4%" },
    { roleZh: "次级石板灰字", roleEn: "Secondary Slate", cssVar: "--brand-muted", hex: "#6E6E73", share: "3.9%" },
    { roleZh: "经典苹果蓝焦点", roleEn: "Apple Signal Blue", cssVar: "--brand-accent", hex: "#0071E3", share: "2.3%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "SF Pro Display",
      freeAlternative: "Inter",
      size: "56px",
      weight: "600",
      lineHeight: "60px (1.07)",
      tracking: "-0.02em",
      cssSnippet: 'font-family: "Inter", sans-serif; font-size: 56px; font-weight: 600; line-height: 1.07; letter-spacing: -0.02em; color: #1D1D1F;'
    },
    {
      level: "H2 Section",
      detectedFamily: "SF Pro Display",
      freeAlternative: "Inter",
      size: "40px",
      weight: "600",
      lineHeight: "44px (1.10)",
      tracking: "-0.015em",
      cssSnippet: 'font-family: "Inter", sans-serif; font-size: 40px; font-weight: 600; line-height: 1.1; letter-spacing: -0.015em; color: #1D1D1F;'
    },
    {
      level: "H3 Card Title",
      detectedFamily: "SF Pro Display",
      freeAlternative: "Inter",
      size: "24px",
      weight: "400",
      lineHeight: "30px (1.25)",
      tracking: "0em",
      cssSnippet: 'font-family: "Inter", sans-serif; font-size: 24px; font-weight: 400; line-height: 1.25; color: #1D1D1F;'
    },
    {
      level: "Body Copy",
      detectedFamily: "SF Pro Text",
      freeAlternative: "Inter",
      size: "17px",
      weight: "400",
      lineHeight: "25px (1.47)",
      tracking: "-0.01em",
      cssSnippet: 'font-family: "Inter", sans-serif; font-size: 17px; font-weight: 400; line-height: 1.47; letter-spacing: -0.01em; color: #1D1D1F;'
    },
    {
      level: "Code & Meta",
      detectedFamily: "SF Pro Text",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "400",
      lineHeight: "16px (1.33)",
      tracking: "-0.01em",
      cssSnippet: 'font-family: "JetBrains Mono", monospace; font-size: 12px; font-weight: 400; line-height: 1.33; letter-spacing: -0.01em; color: #6E6E73;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "半透饱和模糊极细顶栏（44px）",
      targetEn: "44px Frosted Global Nav Bar",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 44px · backdrop-filter: saturate(180%) blur(20px)",
      cssSnippet: "height: 44px; background: rgba(255, 255, 255, 0.8); backdrop-filter: saturate(180%) blur(20px);"
    },
    {
      targetZh: "经典苹果蓝全圆胶囊按钮（Learn more）",
      targetEn: "Apple Blue Full-Pill Primary CTA",
      radius: "980px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "height: 44px · padding: 0 21px · bg: #0071E3",
      cssSnippet: "height: 44px; padding: 0 21px; border-radius: 980px; background: #0071E3; color: #FFFFFF; font-size: 17px;"
    },
    {
      targetZh: "12px 白缝双列硬件陈列画布",
      targetEn: "Full-Bleed 2-Col Hardware Tile",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "padding: 48px · bg: #F5F5F7 · 12px white gutter",
      cssSnippet: "padding: 48px; border-radius: 0px; border: none; background: #F5F5F7;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "苹果蓝实心胶囊主按钮",
      targetEn: "Apple Blue Pill CTA",
      restBg: "#0071E3",
      restBorder: "#0071E3",
      restColor: "#FFFFFF",
      hoverBg: "#0077ED",
      hoverBorder: "#0077ED",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".apple-blue-pill { background: #0071E3; color: #FFFFFF; border-radius: 980px; transition: background-color 180ms ease; }\n.apple-blue-pill:hover { background: #0077ED; }"
    },
    {
      targetZh: "蓝框透明次级选购胶囊（Buy）",
      targetEn: "Outlined Blue Buy Pill",
      restBg: "transparent",
      restBorder: "#0071E3",
      restColor: "#0071E3",
      hoverBg: "#0071E3",
      hoverBorder: "#0071E3",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".apple-outline-pill { background: transparent; color: #0071E3; border: 1px solid #0071E3; border-radius: 980px; transition: background-color 180ms ease, color 180ms ease; }\n.apple-outline-pill:hover { background: #0071E3; color: #FFFFFF; }"
    }
  ]
};
