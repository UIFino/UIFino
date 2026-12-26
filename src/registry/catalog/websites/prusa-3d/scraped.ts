import type { CatalogScrapedData } from "@/core/design-md";

export const prusa3dScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1308px",
  pages: [
    {
      id: "home",
      titleZh: "品牌首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.prusa3d.com/",
      desktopImg: "/catalog/prusa-3d/pages/home-desktop.jpg",
      mobileImg: "/catalog/prusa-3d/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纯黑工业主导航栏",
          nameEn: "Dark Industrial Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 64px，纯黑底栏左置 PRUSA 字标，居中排列商城、软件、社区与支持入口，右侧配置搜索与购物车。",
          noteEn: "64px solid black bar aligning the PRUSA wordmark, store/community links, search trigger, and cart utility.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.71 },
            mobile: { topPct: 0, heightPct: 0.43 }
          }
        },
        {
          index: "02",
          nameZh: "百万零件打印农场黑底首屏",
          nameEn: "Print-Farm Obsidian Hero",
          layoutZh: "左文满幅暗图",
          layoutEn: "Dark Hero Stage",
          noteZh: "左侧 43px Inter Tight 细字重反白主标配橙标行动条，右背景满铺壮观的橘黑 3D 打印农场实景。",
          noteEn: "43px light-weight white display headline anchored over moody macro orange-and-black print-farm photography.",
          bounds: {
            desktop: { topPct: 0.71, heightPct: 8.62 },
            mobile: { topPct: 0.43, heightPct: 4.57 }
          }
        },
        {
          index: "03",
          nameZh: "家用与工业打印机三列矩阵",
          nameEn: "3-Column Printer Catalog Grid",
          layoutZh: "三列产品墙",
          layoutEn: "3-Col SKU Grid",
          noteZh: "#F8F9FB 浅冷灰底板规整排列 CORE One、XL、MK4S、Pro 与全系机器卡片，清晰展示白棚图与直购入口。",
          noteEn: "Clean 3-column grid on #F8F9FB presenting desktop and industrial printers with crisp studio cutouts.",
          bounds: {
            desktop: { topPct: 9.33, heightPct: 11.67 },
            mobile: { topPct: 5, heightPct: 16 }
          }
        },
        {
          index: "04",
          nameZh: "动态资讯与企业客户墙",
          nameEn: "Latest News & Customer Logos",
          layoutZh: "三卡加徽标",
          layoutEn: "News + Logos",
          noteZh: "下方先铺三张展会与固件更新图文卡，再以客户案例卡片与 110,000+ 全球企业单色标志带承接。",
          noteEn: "Three news cards above customer story spotlights and a monochrome 110,000+ business trust strip.",
          bounds: {
            desktop: { topPct: 21, heightPct: 17.5 },
            mobile: { topPct: 21, heightPct: 19.5 }
          }
        },
        {
          index: "05",
          nameZh: "欧洲原厂制造与媒体评测",
          nameEn: "Factory Film, Grid & Reviews",
          layoutZh: "暗幕加六宫格",
          layoutEn: "Film + 6-Card Grid",
          noteZh: "纯黑工厂纪实横幅过渡至白底六格制造透明度图文（自产电路板、开源精神、耐修结构）与独立媒体评测栏。",
          noteEn: "Dark factory documentary banner leading into a 6-tile EU manufacturing proof grid and independent review quotes.",
          bounds: {
            desktop: { topPct: 38.5, heightPct: 25.5 },
            mobile: { topPct: 40.5, heightPct: 21.5 }
          }
        },
        {
          index: "06",
          nameZh: "选购指引电子书与问答区",
          nameEn: "Buyer Paths, E-Book & FAQ",
          layoutZh: "分栏加双列问",
          layoutEn: "Guide + 2-Col FAQ",
          noteZh: "四档应用场景卡片引出真人顾问咨询、3D 打印入门电子书、双列问答折叠列表与橙标订阅框。",
          noteEn: "Four buyer-intent cards, live support callout, beginner e-book promotion, 2-column FAQ, and newsletter bar.",
          bounds: {
            desktop: { topPct: 64, heightPct: 29.3 },
            mobile: { topPct: 62, heightPct: 31 }
          }
        },
        {
          index: "07",
          nameZh: "纯黑五列站点地图页脚",
          nameEn: "Obsidian 5-Column Footer",
          layoutZh: "黑底五列脚",
          layoutEn: "Black 5-Col Footer",
          noteZh: "整块 #000000 底板收束五列商城/支持/开源链接、社媒图标及版权合规信息。",
          noteEn: "Solid #000000 footer aligning 5 compact directory columns, social links, and legal notices.",
          bounds: {
            desktop: { topPct: 93.3, heightPct: 6.7 },
            mobile: { topPct: 93, heightPct: 7 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "prusa-3d-sec-01",
      index: "01",
      nameZh: "纯黑导航与百万零件首屏",
      nameEn: "Dark Navbar & Print-Farm Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/prusa-3d/sections/01-hero.webp",
      noteZh: "顶部 64px 纯黑导航无缝融入硬核橘黑打印农场大片，右侧高亮橙色促销徽章直击核心视觉。",
      noteEn: "64px black navbar integrated into the print-farm hero featuring crisp white Inter Tight display typography."
    },
    {
      id: "prusa-3d-sec-02",
      index: "02",
      nameZh: "家用与工业全系打印机网格",
      nameEn: "Home & Industrial Printer Grid",
      selector: "<section>",
      bbox: "1440 × 800px (y: 840px)",
      img: "/catalog/prusa-3d/sections/02-products.webp",
      noteZh: "三列等高白底工程卡片规整陈列六款核心机型，统一留白突出工业外观轮廓。",
      noteEn: "Three-column balanced product grid showcasing desktop and industrial 3D printers on #F8F9FB."
    },
    {
      id: "prusa-3d-sec-03",
      index: "03",
      nameZh: "客户故事与企业背书墙",
      nameEn: "Customer Stories & Trust Logos",
      selector: "<section>",
      bbox: "1440 × 760px (y: 2250px)",
      img: "/catalog/prusa-3d/sections/03-stories.webp",
      noteZh: "左文右实景展示制造企业落地案例，下方单色陈列全球头部机构标志。",
      noteEn: "Enterprise case study feature beside documentary imagery above a monochrome logo trust strip."
    },
    {
      id: "prusa-3d-sec-04",
      index: "04",
      nameZh: "欧洲自产工厂透明六宫格",
      nameEn: "Factory Transparency 6-Tile Grid",
      selector: "<section>",
      bbox: "1440 × 780px (y: 4120px)",
      img: "/catalog/prusa-3d/sections/04-factory.webp",
      noteZh: "亮橙点缀图标配产线、主板与开源机械实拍，直接证明自主研发制造实力。",
      noteEn: "Six transparent engineering tiles detailing EU assembly, in-house electronics, and open-source repairability."
    },
    {
      id: "prusa-3d-sec-05",
      index: "05",
      nameZh: "纯黑五列工业页脚",
      nameEn: "Solid Black 5-Column Footer",
      selector: "<footer>",
      bbox: "1440 × 600px (y: 8398px)",
      img: "/catalog/prusa-3d/sections/05-footer.webp",
      noteZh: "纯黑底板上以极细分隔线规整排列 PRUSA 标、五列目录与底层版权信息。",
      noteEn: "High-contrast #000000 footer organizing the PRUSA mark and 5 concise sitemap columns."
    }
  ],
  measuredColors: [
    {
      roleZh: "冷灰白主画布",
      roleEn: "Cool Studio Canvas",
      cssVar: "--brand-canvas",
      hex: "#F8F9FB",
      share: "42.9%"
    },
    {
      roleZh: "纯黑首屏与页脚",
      roleEn: "Industrial Obsidian Black",
      cssVar: "--brand-obsidian",
      hex: "#000000",
      share: "28.5%"
    },
    {
      roleZh: "纯白工程卡片底",
      roleEn: "Pure White Card Surface",
      cssVar: "--brand-surface",
      hex: "#FFFFFF",
      share: "26.6%"
    },
    {
      roleZh: "浅灰次级分隔槽",
      roleEn: "Soft Neutral Well",
      cssVar: "--brand-elevated",
      hex: "#EFF0F3",
      share: "1.8%"
    },
    {
      roleZh: "标志普鲁沙工业橙",
      roleEn: "Signature Prusa Orange",
      cssVar: "--brand-accent",
      hex: "#FD5000",
      share: "0.5%"
    },
    {
      roleZh: "炭黑工程主墨字",
      roleEn: "Primary Charcoal Ink",
      cssVar: "--brand-ink",
      hex: "#1E1F24",
      share: "0.9%"
    },
    {
      roleZh: "次级石板说明字",
      roleEn: "Muted Engineering Slate",
      cssVar: "--brand-muted",
      hex: "#595B65",
      share: "0.6%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter Tight",
      freeAlternative: "Space Grotesk",
      size: "43px",
      weight: "300",
      lineHeight: "45.15px (1.05)",
      tracking: "-0.86px (-0.02em)",
      cssSnippet: 'font-family: "Space Grotesk", system-ui, sans-serif; font-size: 43px; font-weight: 400; line-height: 1.05; letter-spacing: -0.02em; color: #EDEEF0;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter Tight",
      freeAlternative: "Inter",
      size: "30px",
      weight: "700",
      lineHeight: "36px (1.20)",
      tracking: "-0.015em",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 30px; font-weight: 700; line-height: 1.2; color: #1E1F24;'
    },
    {
      level: "Meta & Spec",
      detectedFamily: "Inter Embed",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "700",
      lineHeight: "16.8px (1.40)",
      tracking: "0.48px",
      cssSnippet: 'font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 12px; font-weight: 700; letter-spacing: 0.04em; color: #2A2A3A;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "工业亮橙主行动按钮",
      targetEn: "Prusa Orange 4px Action Button",
      radius: "4px",
      border: "none",
      shadow: "none",
      extra: "height: 44px · padding: 0 22px",
      cssSnippet: "height: 44px; padding: 0 22px; border-radius: 4px; background: #FD5000; color: #140800; font-size: 14px; font-weight: 700;"
    },
    {
      targetZh: "白底细框打印机工程卡片",
      targetEn: "Crisp Printer Catalog Card",
      radius: "4px",
      border: "1px solid #DCDEE4",
      shadow: "none",
      extra: "background: #FFFFFF · padding: 20px",
      cssSnippet: "background: #FFFFFF; border: 1px solid #DCDEE4; border-radius: 4px; padding: 20px;"
    },
    {
      targetZh: "纯黑紧凑顶部导航栏",
      targetEn: "Solid Obsidian Top Header",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 64px · background: #000000",
      cssSnippet: "height: 64px; background: #000000; color: #EDEEF0;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "工业亮橙核心按钮",
      targetEn: "Signal Orange Primary CTA",
      restBg: "#FD5000",
      restBorder: "#FD5000",
      restColor: "#140800",
      hoverBg: "#FF6A24",
      hoverBorder: "#FF6A24",
      hoverColor: "#140800",
      transition: "180ms ease",
      cssSnippet: ".prusa-cta { background: #FD5000; color: #140800; border-radius: 4px; transition: background-color 180ms ease; }\n.prusa-cta:hover { background: #FF6A24; }"
    },
    {
      targetZh: "次级深黑线框产品卡",
      targetEn: "Product Card Border Highlight",
      restBg: "#FFFFFF",
      restBorder: "#DCDEE4",
      restColor: "#1E1F24",
      hoverBg: "#FFFFFF",
      hoverBorder: "#FD5000",
      hoverColor: "#1E1F24",
      transition: "180ms ease",
      cssSnippet: ".prusa-card { background: #FFFFFF; border: 1px solid #DCDEE4; border-radius: 4px; transition: border-color 180ms ease; }\n.prusa-card:hover { border-color: #FD5000; }"
    }
  ]
};
