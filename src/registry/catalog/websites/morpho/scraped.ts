import type { CatalogScrapedData } from "@/core/design-md";

export const morphoScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-06",
  containerMaxWidth: "1332px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://morpho.org/",
      desktopImg: "/catalog/morpho/pages/home-desktop.webp",
      mobileImg: "/catalog/morpho/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "冰蓝通栏顶栏导航",
          nameEn: "Ice-Blue Top Header",
          layoutZh: "三段冰蓝栏",
          layoutEn: "3-Zone Header",
          noteZh: "实测高度 74px，冰蓝画布（#EDF3FE）上左置蓝蝶品牌标、中置五项导航、右配蝴蝶蓝圆角胶囊按钮。",
          noteEn: "Measured 74px ice-blue (#EDF3FE) header pairing the butterfly emblem, 5 links, and blue pill CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.15 },
            mobile: { topPct: 0, heightPct: 0.94 }
          }
        },
        {
          index: "02",
          nameZh: "坐标细格与实时存款首屏",
          nameEn: "Coordinate Grid & TVL Hero",
          layoutZh: "坐标网首屏",
          layoutEn: "Grid + Live TVL",
          noteZh: "精密数学细格承托轻盈 300 字重主标与抽象汇聚光线，右下实时滚动展示 116 亿美元存款与 37 亿美元借贷额。",
          noteEn: "Fine blueprint grid framing 300-weight display type, radiating radial lines, and live $11.6B deposit / $3.7B loan counters.",
          bounds: {
            desktop: { topPct: 1.15, heightPct: 12.85 },
            mobile: { topPct: 0.94, heightPct: 10.56 }
          }
        },
        {
          index: "03",
          nameZh: "机构与金融科技三段双栏卡",
          nameEn: "Institutions & Fintechs Split",
          layoutZh: "三段蓝卡对",
          layoutEn: "3 Blue Split Bands",
          noteZh: "交替排布蝴蝶蓝发光几何卡片与 Bitwise、Wintermute、Apollo、Kraken、Ledger 生态徽标带，拆解三类客户方案。",
          noteEn: "Alternating cobalt-blue frosted geometric tiles and partner logo strips serving Institutions, Fintechs, and Users.",
          bounds: {
            desktop: { topPct: 14, heightPct: 33.63 },
            mobile: { topPct: 11.5, heightPct: 36.96 }
          }
        },
        {
          index: "04",
          nameZh: "底层协议矩阵与 Solidity 代码",
          nameEn: "Protocol Architecture & Code",
          layoutZh: "拓扑配代码",
          layoutEn: "Topology + Code",
          noteZh: "以 Morpho Vaults / Blue / Midnight 三卡连线呈现协议分层，下接 550 行 Solidity 核心代码框、安全审计与投资人墙。",
          noteEn: "Connected protocol diagram (Vaults, Blue, Midnight) descending into a live Solidity snippet, audit highlights, and backers grid.",
          bounds: {
            desktop: { topPct: 47.63, heightPct: 37.35 },
            mobile: { topPct: 48.46, heightPct: 35.22 }
          }
        },
        {
          index: "05",
          nameZh: "纯白订阅栏与六列目录页脚",
          nameEn: "White Newsletter & 6-Col Footer",
          layoutZh: "六列纯白脚",
          layoutEn: "6-Col White Footer",
          noteZh: "页面底部切至纯白圆角容器，上方留邮箱订阅胶囊，下方整齐排布六列机构与开发者文档地图。",
          noteEn: "Crisp white closing footer pairing a pill email input above 6 structured navigation columns and butterfly tagline.",
          bounds: {
            desktop: { topPct: 84.98, heightPct: 15.02 },
            mobile: { topPct: 83.68, heightPct: 16.32 }
          }
        }
      ]
    },
    {
      id: "resources",
      titleZh: "资源中心",
      titleEn: "Resources Hub",
      path: "/resources",
      url: "https://morpho.org/resources",
      desktopImg: "/catalog/morpho/pages/resources-desktop.webp",
      mobileImg: "/catalog/morpho/pages/resources-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "冰蓝通栏顶栏导航",
          nameEn: "Ice-Blue Top Header",
          layoutZh: "三段冰蓝栏",
          layoutEn: "3-Zone Header",
          noteZh: "实测高度 74px，延续冰蓝底全站导航与蝴蝶蓝胶囊按钮。",
          noteEn: "Measured 74px ice-blue navigation bar.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.23 },
            mobile: { topPct: 0, heightPct: 0.85 }
          }
        },
        {
          index: "02",
          nameZh: "资源中心页头与入门蓝卡",
          nameEn: "Hub Masthead & Intro Banner",
          layoutZh: "蓝卡导览头",
          layoutEn: "Blue Intro Card",
          noteZh: "清爽页头下置通栏蝴蝶蓝渐变入门横幅，直达 Morpho 101 与核心文档入口。",
          noteEn: "Clean page heading above a full-width cobalt-blue introduction card linking to Morpho 101 and Docs.",
          bounds: {
            desktop: { topPct: 1.23, heightPct: 15.77 },
            mobile: { topPct: 0.85, heightPct: 11.15 }
          }
        },
        {
          index: "03",
          nameZh: "生态集成案例与审计指标",
          nameEn: "Ecosystem Grid & Audits",
          layoutZh: "案例接审计",
          layoutEn: "Cases + Audits",
          noteZh: "纯白多列生态卡片矩阵（Deel、OKX、Robinhood、Bitwise）下接 SDK 工具链、Cantina/OpenZeppelin 审计及数据看板。",
          noteEn: "White ecosystem card matrix followed by developer SDK links, smart-contract audit partners, and Dune/DeFiLlama analytics.",
          bounds: {
            desktop: { topPct: 17, heightPct: 35 },
            mobile: { topPct: 12, heightPct: 36 }
          }
        },
        {
          index: "04",
          nameZh: "新闻动态卡与常见问答",
          nameEn: "News Grid & Resource FAQs",
          layoutZh: "资讯配问答",
          layoutEn: "News + FAQ Rows",
          noteZh: "三列蓝黑媒体卡片呈现最新生态动态，下方以左右分栏细线手风琴解答开发者与合规常见问题。",
          noteEn: "3-column news digest cards leading into a split hairline FAQ accordion on compliance and developer architecture.",
          bounds: {
            desktop: { topPct: 52, heightPct: 31.98 },
            mobile: { topPct: 48, heightPct: 37.26 }
          }
        },
        {
          index: "05",
          nameZh: "纯白订阅栏与六列目录页脚",
          nameEn: "White Newsletter & 6-Col Footer",
          layoutZh: "六列纯白脚",
          layoutEn: "6-Col White Footer",
          noteZh: "全站统一的纯白订阅胶囊与六列站点目录页脚。",
          noteEn: "Consistent pure-white newsletter and 6-column sitemap footer.",
          bounds: {
            desktop: { topPct: 83.98, heightPct: 16.02 },
            mobile: { topPct: 85.26, heightPct: 14.74 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "morpho-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 74px (y: 0px)",
      img: "/catalog/morpho/sections/01-header.webp",
      nameZh: "冰蓝极简三段导航栏",
      nameEn: "Ice-Blue 3-Zone Header",
      noteZh: "实测高度 74px，冰蓝画布左置蝴蝶标、右排五项轻盈菜单与蝴蝶蓝胶囊下拉钮。",
      noteEn: "Measured 74px ice-blue navigation bar with butterfly emblem and cobalt pill action button."
    },
    {
      id: "morpho-sec-02",
      index: "02",
      selector: "<div>",
      bbox: "1440 × 840px (y: 74px)",
      img: "/catalog/morpho/sections/02-div.webp",
      nameZh: "数学坐标网格与实时资产首屏",
      nameEn: "Blueprint Grid & Live TVL Hero",
      noteZh: "细蓝工程网格配收敛点阵光束、59px 300 纤细无衬线主标及右侧实时美元存贷额读数。",
      noteEn: "Fine engineering coordinate grid hosting 59px light grotesk typography and live tabular deposit/loan metrics."
    },
    {
      id: "morpho-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3057px)",
      img: "/catalog/morpho/sections/03-header.webp",
      nameZh: "协议架构拓扑三卡图",
      nameEn: "Protocol Architecture Diagram",
      noteZh: "纯白 Vaults 卡居中衔接下方浅蓝 Blue 与深蓝 Midnight 协议卡，配虚线拓扑与精细网格底纹。",
      noteEn: "White Vaults node branching via dotted lines into cobalt Morpho Blue and deep navy Morpho Midnight protocol cards."
    },
    {
      id: "morpho-sec-04",
      index: "04",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 5454px)",
      img: "/catalog/morpho/sections/04-footer.webp",
      nameZh: "纯白订阅条与六列地图页脚",
      nameEn: "Pure-White 6-Col Sitemap Footer",
      noteZh: "清爽纯白底部模块呈现胶囊邮箱输入框、六列清晰链接以及左下蓝蝶口号。",
      noteEn: "Pure-white footer featuring a pill email bar, 6 organized navigation columns, and bottom butterfly mark."
    }
  ],
  measuredColors: [
    { roleZh: "冰蓝工程画布", roleEn: "Ice-Blue Grid Canvas", cssVar: "--brand-canvas", hex: "#EDF3FE", share: "70.0%" },
    { roleZh: "纯净白卡片底", roleEn: "Pure White Surface", cssVar: "--brand-surface", hex: "#FFFFFF", share: "21.0%" },
    { roleZh: "蝴蝶蓝品牌主色", roleEn: "Butterfly Cobalt Blue", cssVar: "--brand-accent", hex: "#3C80FF", share: "5.4%" },
    { roleZh: "深海蓝协议卡片", roleEn: "Deep Navy Protocol", cssVar: "--brand-navy", hex: "#003185", share: "1.6%" },
    { roleZh: "浅蓝网格细边框", roleEn: "Blueprint Grid Hairline", cssVar: "--brand-border", hex: "#D0DDF7", share: "1.1%" },
    { roleZh: "石墨黑主文字", roleEn: "Graphite Primary Ink", cssVar: "--brand-ink", hex: "#15181A", share: "0.9%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "FK Grotesk",
      freeAlternative: "Plus Jakarta Sans",
      size: "59.2px",
      weight: "300",
      lineHeight: "75.8px (1.28)",
      tracking: "normal",
      cssSnippet: 'font-family: "Plus Jakarta Sans", sans-serif; font-size: 59.2px; font-weight: 300; line-height: 1.28; color: #15181A;'
    },
    {
      level: "H2 Section",
      detectedFamily: "FK Grotesk",
      freeAlternative: "Plus Jakarta Sans",
      size: "29.6px",
      weight: "400",
      lineHeight: "37.9px (1.28)",
      tracking: "normal",
      cssSnippet: 'font-family: "Plus Jakarta Sans", sans-serif; font-size: 29.6px; font-weight: 400; line-height: 1.28; color: #15181A;'
    },
    {
      level: "H3 Card Title",
      detectedFamily: "FK Grotesk",
      freeAlternative: "Inter",
      size: "20.4px",
      weight: "400",
      lineHeight: "23.4px (1.15)",
      tracking: "normal",
      cssSnippet: 'font-family: "Inter", sans-serif; font-size: 20.4px; font-weight: 400; line-height: 1.15; color: #15181A;'
    },
    {
      level: "Code & Meta",
      detectedFamily: "FK Grotesk Mono",
      freeAlternative: "IBM Plex Mono",
      size: "12px",
      weight: "500",
      lineHeight: "18px (1.50)",
      tracking: "0.06em",
      cssSnippet: 'font-family: "IBM Plex Mono", monospace; font-size: 12px; font-weight: 500; letter-spacing: 0.06em; color: #5B677E;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "顶栏蝴蝶蓝全圆胶囊按钮（Use Morpho）",
      targetEn: "Header Cobalt Pill CTA",
      radius: "9999px",
      border: "none",
      shadow: "none",
      extra: "height: 41px · padding: 0 22px · bg: #3C80FF",
      cssSnippet: "height: 41px; padding: 0 22px; border-radius: 9999px; background: #3C80FF; color: #FFFFFF; font-weight: 500;"
    },
    {
      targetZh: "深墨黑次级圆角胶囊钮",
      targetEn: "Graphite Secondary Pill",
      radius: "20px",
      border: "none",
      shadow: "none",
      extra: "height: 41px · bg: #15181A · ink: #FFFFFF",
      cssSnippet: "height: 41px; padding: 0 22px; border-radius: 20px; background: #15181A; color: #FFFFFF;"
    },
    {
      targetZh: "蝴蝶蓝发光几何展示方块",
      targetEn: "Cobalt Frosted Visual Block",
      radius: "16px",
      border: "1px solid #D0DDF7",
      shadow: "0 16px 40px rgba(0, 49, 133, 0.12)",
      extra: "background: linear-gradient(135deg, #5792FF, #3C80FF)",
      cssSnippet: "border-radius: 16px; border: 1px solid #D0DDF7; background: linear-gradient(135deg, #5792FF, #3C80FF);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "蝴蝶蓝全圆主钮",
      targetEn: "Cobalt Primary Pill",
      restBg: "#2563EB",
      restBorder: "none",
      restColor: "#FFFFFF",
      hoverBg: "#1D4ED8",
      hoverBorder: "none",
      hoverColor: "#FFFFFF",
      transition: "300ms cubic-bezier(0.36, 0.2, 0.07, 1)",
      cssSnippet: ".morpho-btn { background: #2563EB; color: #FFFFFF; border-radius: 9999px; transition: background-color 300ms cubic-bezier(0.36, 0.2, 0.07, 1); }\n.morpho-btn:hover { background: #1D4ED8; }"
    },
    {
      targetZh: "白底蓝箭头 Discover 胶囊",
      targetEn: "White Discover Action Pill",
      restBg: "#FFFFFF",
      restBorder: "#D0DDF7",
      restColor: "#15181A",
      hoverBg: "#F4F7FF",
      hoverBorder: "#3C80FF",
      hoverColor: "#003185",
      transition: "300ms cubic-bezier(0.36, 0.2, 0.07, 1)",
      cssSnippet: ".morpho-discover { background: #FFFFFF; border: 1px solid #D0DDF7; color: #15181A; border-radius: 9999px; transition: all 300ms ease; }\n.morpho-discover:hover { background: #F4F7FF; border-color: #3C80FF; color: #003185; }"
    }
  ]
};
