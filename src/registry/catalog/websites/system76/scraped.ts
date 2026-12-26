import type { CatalogScrapedData } from "@/core/design-md";

export const system76ScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "硬件首页",
      titleEn: "Home",
      path: "/",
      url: "https://system76.com/",
      desktopImg: "/catalog/system76/pages/home-desktop.webp",
      mobileImg: "/catalog/system76/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "深红赠品公告与顶部工具条",
          nameEn: "Promo Strip & Utility Bar",
          layoutZh: "单栏通告条",
          layoutEn: "Top Strip",
          noteZh: "高 44px 顶部 #A0252B 深红赠品通告条直连搜索、支持与账户工具栏，简洁拉开浏览序幕。",
          noteEn: "44px crimson announcement strip framing concise account, support, and cart utility links.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.85 },
            mobile: { topPct: 0, heightPct: 0.6 }
          }
        },
        {
          index: "02",
          nameZh: "居中字标、品类导航与双首屏",
          nameEn: "Masthead & Dual Hero Cards",
          layoutZh: "字标加双卡",
          layoutEn: "Nav + 2 Heroes",
          noteZh: "居中 System76 徽标与横排硬件导航下方并列 Thelio Prime 朱红卡与双赠品湖青卡。",
          noteEn: "Centered masthead and hardware nav stacked directly above twin crimson and Pop!_OS teal hero cards.",
          bounds: {
            desktop: { topPct: 0.85, heightPct: 19.63 },
            mobile: { topPct: 0.6, heightPct: 16.4 }
          }
        },
        {
          index: "03",
          nameZh: "精选工作站与笔记本三列架",
          nameEn: "Featured 3-Col Hardware Shelf",
          layoutZh: "三列灰底卡",
          layoutEn: "3-Col Shelf",
          noteZh: "浅灰 #F5F5F5 圆角卡片陈列 Thelio Mira、Serval WS 与 Thelio Major 主机，配湖青 SHOP 按钮。",
          noteEn: "Tinted #F5F5F5 rounded tiles spotlighting flagship Linux workstations with calm teal SHOP buttons.",
          bounds: {
            desktop: { topPct: 20.48, heightPct: 16.3 },
            mobile: { topPct: 17.0, heightPct: 20.0 }
          }
        },
        {
          index: "04",
          nameZh: "场景探索与品牌工艺差异条",
          nameEn: "Explore & Brand Difference",
          layoutZh: "三栏加四栏",
          layoutEn: "Specs + Proof",
          noteZh: "AI/Web/创客三场景引导衔接四列 The System76 Difference 工程服务保障要点。",
          noteEn: "Three-column workflow guidance above a concise four-column open-source support and craft guarantee.",
          bounds: {
            desktop: { topPct: 36.78, heightPct: 23.8 },
            mobile: { topPct: 37.0, heightPct: 22.0 }
          }
        },
        {
          index: "05",
          nameZh: "开源动态博客与美国制造双栏",
          nameEn: "Blog News & US Craftsmanship",
          layoutZh: "三卡加双徽",
          layoutEn: "News + Craft",
          noteZh: "三列 Pop!_OS 与评测图文资讯配琥珀黄按钮，下接国际配送与美国本土制造双图块。",
          noteEn: "Editorial news cards with an amber CTA leading into dual global-shipping and US-assembly highlights.",
          bounds: {
            desktop: { topPct: 60.58, heightPct: 31.35 },
            mobile: { topPct: 59.0, heightPct: 33.0 }
          }
        },
        {
          index: "06",
          nameZh: "暖灰棕多列品牌页脚",
          nameEn: "Warm Taupe Brand Footer",
          layoutZh: "棕底多列脚",
          layoutEn: "Taupe Footer",
          noteZh: "整块 #574F4A 暖灰棕收束公司支持、开源社区、邮件订阅及社媒图标，稳重呼应全站色调。",
          noteEn: "Solid #574F4A footer aligning directory links, newsletter input, social icons, and copyright.",
          bounds: {
            desktop: { topPct: 91.93, heightPct: 8.07 },
            mobile: { topPct: 92.0, heightPct: 8.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "system76-sec-01",
      index: "01",
      nameZh: "深红通告与居中品牌报头",
      nameEn: "Crimson Strip & Masthead",
      selector: "<section>",
      bbox: "1440 × 216px (y: 0px)",
      img: "/catalog/system76/sections/01-header.webp",
      noteZh: "包含顶部深红通告条、居中 System76 字标与宽距产品导航栏。",
      noteEn: "Stacked crimson promo bar, centered System76 wordmark, and full hardware category strip."
    },
    {
      id: "system76-sec-02",
      index: "02",
      nameZh: "双列红青主机促销首屏",
      nameEn: "Dual Red & Teal Hero Cards",
      selector: "<div>",
      bbox: "1440 × 840px (y: 216px)",
      img: "/catalog/system76/sections/02-hero.webp",
      noteZh: "左右对置 Thelio Prime 与赠品工具包，琥珀黄按钮醒目统一。",
      noteEn: "Twin rounded hero cards pairing red and teal hardware art with amber LEARN MORE buttons."
    },
    {
      id: "system76-sec-03",
      index: "03",
      nameZh: "三大主力 Linux 主机精选",
      nameEn: "Featured 3-Col Workstations",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1056px)",
      img: "/catalog/system76/sections/03-featured.webp",
      noteZh: "柔和浅灰卡片直出木质塔式机箱与湖青 SHOP 按钮。",
      noteEn: "Clean three-column product shelf showcasing handcrafted desktops and laptops."
    },
    {
      id: "system76-sec-04",
      index: "04",
      nameZh: "应用场景与工艺差异保障",
      nameEn: "Explore & Difference Strip",
      selector: "<section>",
      bbox: "1440 × 804px (y: 1896px)",
      img: "/catalog/system76/sections/04-explore.webp",
      noteZh: "覆盖 AI、开发与极客场景并阐明美国组装与开源承诺。",
      noteEn: "Scenario guide paired cleanly with core hardware engineering and support pillars."
    },
    {
      id: "system76-sec-05",
      index: "05",
      nameZh: "开源资讯博客三列墙",
      nameEn: "New & Noteworthy Blog Row",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3125px)",
      img: "/catalog/system76/sections/05-news.webp",
      noteZh: "展示 Pop!_OS 更新、播客评测与硬件技术动态。",
      noteEn: "Three-column blog shelf covering Pop!_OS releases, reviews, and open-source news."
    },
    {
      id: "system76-sec-06",
      index: "06",
      nameZh: "暖灰棕多列品牌页脚",
      nameEn: "Warm Taupe Brand Footer",
      selector: "<footer>",
      bbox: "1440 × 416px (y: 4740px)",
      img: "/catalog/system76/sections/06-footer.webp",
      noteZh: "温润 #574F4A 棕灰收束全部站点目录与社区图标。",
      noteEn: "Grounds the open-source hardware catalog with warm neutral hierarchy and clean links."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白主画布",
      roleEn: "Primary White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "51.5%"
    },
    {
      roleZh: "浅雾灰商品卡片底",
      roleEn: "Soft Gray Card Surface",
      cssVar: "--brand-surface",
      hex: "#F5F5F5",
      share: "41.6%"
    },
    {
      roleZh: "暖灰棕页脚与字色",
      roleEn: "Warm Taupe Footer & Ink",
      cssVar: "--brand-taupe",
      hex: "#574F4A",
      share: "6.0%"
    },
    {
      roleZh: "深红促销通告与卡面",
      roleEn: "Crimson Promo Accent",
      cssVar: "--brand-crimson",
      hex: "#A0252B",
      share: "0.7%"
    },
    {
      roleZh: "湖青 Pop!_OS 强调色",
      roleEn: "Pop!_OS Teal Accent",
      cssVar: "--brand-teal",
      hex: "#48B9C7",
      share: "0.5%"
    },
    {
      roleZh: "琥珀黄行动主按钮",
      roleEn: "Amber Action Button",
      cssVar: "--brand-amber",
      hex: "#FFAD00",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Roboto Slab",
      freeAlternative: "Fraunces",
      size: "64px",
      weight: "700",
      lineHeight: "64px (1.00)",
      tracking: "0px",
      cssSnippet: 'font-family: "Fraunces", Georgia, serif; font-size: 64px; font-weight: 700; line-height: 1; color: #554742;'
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Roboto Slab",
      freeAlternative: "Inter",
      size: "32px",
      weight: "400",
      lineHeight: "40px (1.25)",
      tracking: "0.25px",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 32px; font-weight: 400; line-height: 1.25; color: #554742;'
    },
    {
      level: "Body & Meta",
      detectedFamily: "Fira Sans",
      freeAlternative: "JetBrains Mono",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "0px",
      cssSnippet: 'font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 16px; font-weight: 400; line-height: 1.5; color: #6B615C;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "琥珀黄小圆角主按钮（LEARN MORE）",
      targetEn: "Amber Rectangular Primary CTA",
      radius: "4px",
      border: "1px solid #FFAD00",
      shadow: "none",
      extra: "height: 44px · padding: 0 24px",
      cssSnippet: "height: 44px; padding: 0 24px; border-radius: 4px; background: #FFAD00; color: #0E0B04; font-size: 13px; font-weight: 600;"
    },
    {
      targetZh: "浅灰圆角主机展示卡片",
      targetEn: "Soft Gray Hardware Card",
      radius: "12px",
      border: "0px none",
      shadow: "none",
      extra: "background: #F5F5F5 · padding: 24px",
      cssSnippet: "background: #F5F5F5; border-radius: 12px; padding: 24px; overflow: hidden;"
    },
    {
      targetZh: "湖青精选商品按钮（SHOP）",
      targetEn: "Teal Shelf Action Button",
      radius: "4px",
      border: "0px none",
      shadow: "none",
      extra: "height: 36px · background: #48B9C7",
      cssSnippet: "height: 36px; padding: 0 20px; border-radius: 4px; background: #48B9C7; color: #0E282B; font-size: 13px; font-weight: 600;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "琥珀黄主行动按钮",
      targetEn: "Amber Primary Button",
      restBg: "#FFAD00",
      restBorder: "#FFAD00",
      restColor: "#0E0B04",
      hoverBg: "#FFC133",
      hoverBorder: "#FFC133",
      hoverColor: "#0E0B04",
      transition: "150ms ease",
      cssSnippet: ".s76-btn { background: #FFAD00; color: #0E0B04; border-radius: 4px; transition: background-color 150ms ease; }\n.s76-btn:hover { background: #FFC133; }"
    },
    {
      targetZh: "湖青货架购买按钮",
      targetEn: "Teal Shelf CTA",
      restBg: "#48B9C7",
      restBorder: "#48B9C7",
      restColor: "#0E282B",
      hoverBg: "#5FC9D6",
      hoverBorder: "#5FC9D6",
      hoverColor: "#0E282B",
      transition: "150ms ease",
      cssSnippet: ".s76-teal { background: #48B9C7; color: #0E282B; border-radius: 4px; transition: background-color 150ms ease; }\n.s76-teal:hover { background: #5FC9D6; }"
    }
  ]
};
