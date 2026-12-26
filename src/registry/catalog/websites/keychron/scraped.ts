import type { CatalogScrapedData } from "@/core/design-md";

export const keychronScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1312px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.keychron.com/",
      desktopImg: "/catalog/keychron/pages/home-desktop.webp",
      mobileImg: "/catalog/keychron/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "促销通告与白底主导航",
          nameEn: "Announcement Strip & Navbar",
          layoutZh: "通告加单栏",
          layoutEn: "Strip + Navbar",
          noteZh: "高 103px，顶部 #000000 促销通告栏下接纯白单行导航，左侧为 Keychron 字标，右侧内嵌搜索框、账户与购物车。",
          noteEn: "103px top header combining the #000000 sale announcement strip with a crisp white nav bar, search box, and cart tools.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.4 },
            mobile: { topPct: 0, heightPct: 1.1 }
          }
        },
        {
          index: "02",
          nameZh: "全幅微距旗舰键盘首屏",
          nameEn: "Full-Bleed Flagship Carousel",
          layoutZh: "全幅轮播图",
          layoutEn: "Macro Hero",
          noteZh: "暖铜光效棚拍展示悬浮 Keychron Q19 HE 8K 磁轴键盘阵列，叠置白字标题与细线矩形 Shop Now 按钮。",
          noteEn: "Studio macro carousel featuring the anodized Keychron Q19 HE 8K with crisp white display type and a ghost outline button.",
          bounds: {
            desktop: { topPct: 1.4, heightPct: 9.28 },
            mobile: { topPct: 1.1, heightPct: 8.0 }
          }
        },
        {
          index: "03",
          nameZh: "机械键盘品类缩略导航",
          nameEn: "Mechanical Keyboard Categories",
          layoutZh: "六列图矩阵",
          layoutEn: "Category Grid",
          noteZh: "纯白底面横向陈列键盘、矮轴、无线鼠标、键帽与配件白底实拍缩略图，引导快速分流。",
          noteEn: "Clean white category shelf pairing studio cutouts for keyboards, low-profile boards, mice, and accessories.",
          bounds: {
            desktop: { topPct: 10.68, heightPct: 7.5 },
            mobile: { topPct: 9.1, heightPct: 11.1 }
          }
        },
        {
          index: "04",
          nameZh: "交互式键盘筛选向导",
          nameEn: "Keyboard Finder Split Card",
          layoutZh: "左文右斜拍",
          layoutEn: "Finder Split",
          noteZh: "浅灰圆角容器左置 Keyboard Finder 引导文案与深色矩形按钮，右置多款键盘斜角铺排实拍。",
          noteEn: "Tinted container pairing a concise Keyboard Finder callout with angled mechanical keyboard studio photography.",
          bounds: {
            desktop: { topPct: 18.18, heightPct: 8.82 },
            mobile: { topPct: 20.2, heightPct: 4.6 }
          }
        },
        {
          index: "05",
          nameZh: "全系商品货架与社区展示",
          nameEn: "All Products & Community Wall",
          layoutZh: "五列商品墙",
          layoutEn: "Product Grid",
          noteZh: "高密度商品货架直出型号、售价与快速浏览入口，紧接三栏用户桌面实拍社区精选。",
          noteEn: "Multi-column hardware shelf showing titles and pricing, followed by three-column desk setup photography.",
          bounds: {
            desktop: { topPct: 27.0, heightPct: 16.6 },
            mobile: { topPct: 24.8, heightPct: 11.8 }
          }
        },
        {
          index: "06",
          nameZh: "品牌特性、配列与评测专栏",
          nameEn: "Features, Layouts & Media",
          layoutZh: "图文交替列",
          layoutEn: "Feature Splits",
          noteZh: "左右交替呈现 AI 推荐、Mac 键位图解、全平台兼容、QMK 开源定制、无线连接、媒体徽章与博客资讯。",
          noteEn: "Alternating split bands covering AI awards, Mac keycap layout, OS support, QMK Launcher, wireless, press logos, and blog posts.",
          bounds: {
            desktop: { topPct: 43.6, heightPct: 43.4 },
            mobile: { topPct: 36.6, heightPct: 51.4 }
          }
        },
        {
          index: "07",
          nameZh: "浅灰多列品牌页脚",
          nameEn: "Light Multi-Column Footer",
          layoutZh: "白底多列脚",
          layoutEn: "Light Footer",
          noteZh: "简洁浅底收束 Keychron 字标、多组商店/支持链接、社媒图标、邮件订阅框与支付图标栏。",
          noteEn: "Structured light footer aligning the Keychron mark, sitemap groups, social icons, newsletter input, and payment badges.",
          bounds: {
            desktop: { topPct: 87.0, heightPct: 13.0 },
            mobile: { topPct: 88.0, heightPct: 12.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "keychron-sec-01",
      index: "01",
      nameZh: "促销通告与白底主导航",
      nameEn: "Announcement & Top Navbar",
      selector: "<header>",
      bbox: "1440 × 103px (y: 0px)",
      img: "/catalog/keychron/sections/01-header.webp",
      noteZh: "高 103px，包含 #000000 顶部促销通告栏与单行纯白主导航。",
      noteEn: "103px chrome pairing the #000000 holiday sale strip with the crisp white utility navbar."
    },
    {
      id: "keychron-sec-02",
      index: "02",
      nameZh: "Q19 HE 8K 旗舰轮播首屏",
      nameEn: "Q19 HE 8K Hero Stage",
      selector: "<section>",
      bbox: "1440 × 683px (y: 103px)",
      img: "/catalog/keychron/sections/02-section.webp",
      noteZh: "683px 暖铜光影棚拍聚焦悬浮金属键盘，配以左齐白字与细线描边按钮。",
      noteEn: "683px amber-lit studio banner showcasing floating anodized aluminum keyboards with crisp white typography."
    },
    {
      id: "keychron-sec-03",
      index: "03",
      nameZh: "多品类白底缩略导航栏",
      nameEn: "Hardware Category Shelf",
      selector: "<section>",
      bbox: "1440 × 483px (y: 877px)",
      img: "/catalog/keychron/sections/03-section.webp",
      noteZh: "极简白底卡片整齐排列各系列键盘、鼠标与配件入口。",
      noteEn: "Pure white grid guiding shoppers straight into key keyboard, mouse, and accessory collections."
    },
    {
      id: "keychron-sec-04",
      index: "04",
      nameZh: "键盘筛选向导图文分栏",
      nameEn: "Keyboard Finder Banner",
      selector: "<div>",
      bbox: "1440 × 630px (y: 1360px)",
      img: "/catalog/keychron/sections/04-div.webp",
      noteZh: "左侧简洁标题与黑底入口按钮直导选型工具，右侧斜置实拍填满画幅。",
      noteEn: "Guided selector card balancing crisp left-aligned copy against diagonal studio hardware photography."
    },
    {
      id: "keychron-sec-05",
      index: "05",
      nameZh: "全系商品货架矩阵",
      nameEn: "All Products Showcase Grid",
      selector: "<section>",
      bbox: "1440 × 691px (y: 1990px)",
      img: "/catalog/keychron/sections/05-section.webp",
      noteZh: "标准电商五列网格呈现新品实拍、简洁标题与直白售价。",
      noteEn: "Clean multi-column product grid emphasizing studio silhouettes, concise titles, and prices."
    },
    {
      id: "keychron-sec-06",
      index: "06",
      nameZh: "用户桌面实拍社区墙",
      nameEn: "Community Desk Setup Wall",
      selector: "<section>",
      bbox: "1440 × 534px (y: 2681px)",
      img: "/catalog/keychron/sections/06-section.webp",
      noteZh: "横向三格真实桌面场景强化外设生活感与社群归属。",
      noteEn: "Three-column user photography strip highlighting real desk builds and hardware aesthetics."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白主画布",
      roleEn: "Primary White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "60.1%"
    },
    {
      roleZh: "纯黑通告与轮播底",
      roleEn: "Pure Black Strip & Hero",
      cssVar: "--brand-black",
      hex: "#000000",
      share: "33.8%"
    },
    {
      roleZh: "极浅灰商品卡底",
      roleEn: "Catalog Mist Surface",
      cssVar: "--brand-surface",
      hex: "#FAFAFA",
      share: "6.1%"
    },
    {
      roleZh: "深炭黑主标题与按钮",
      roleEn: "Charcoal Heading & Button",
      cssVar: "--brand-ink",
      hex: "#2A2B2A",
      share: "0.9%"
    },
    {
      roleZh: "中性灰说明与次文",
      roleEn: "Neutral Muted Copy",
      cssVar: "--brand-muted",
      hex: "#525352",
      share: "0.5%"
    },
    {
      roleZh: "暖铜光影强调色",
      roleEn: "Amber Studio Highlight",
      cssVar: "--brand-accent",
      hex: "#E08B3E",
      share: "0.4%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "DM Sans",
      freeAlternative: "DM Sans",
      size: "48px",
      weight: "700",
      lineHeight: "54px (1.13)",
      tracking: "-0.02em",
      cssSnippet: 'font-family: "DM Sans", system-ui, sans-serif; font-size: 48px; font-weight: 700; line-height: 1.13; letter-spacing: -0.02em; color: #FFFFFF;'
    },
    {
      level: "H2 Section",
      detectedFamily: "DM Sans",
      freeAlternative: "Inter",
      size: "40px",
      weight: "700",
      lineHeight: "52px (1.30)",
      tracking: "0px",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 40px; font-weight: 700; line-height: 1.3; color: #2A2B2A;'
    },
    {
      level: "Body & Nav",
      detectedFamily: "DM Sans",
      freeAlternative: "JetBrains Mono",
      size: "14px",
      weight: "400",
      lineHeight: "22px (1.55)",
      tracking: "0px",
      cssSnippet: 'font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 14px; font-weight: 400; line-height: 1.55; color: #525352;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "主操作按钮与轮播细线按钮",
      targetEn: "Rectangular Action Button",
      radius: "8px",
      border: "1px solid #2A2B2A",
      shadow: "none",
      extra: "height: 44px · padding: 0 28px",
      cssSnippet: "height: 44px; padding: 0 28px; border-radius: 8px; background: #2A2B2A; color: #FFFFFF; font-size: 14px; font-weight: 600;"
    },
    {
      targetZh: "商品货架与分类白底卡片",
      targetEn: "Studio Product Tile",
      radius: "4px",
      border: "1px solid #E5E5E5",
      shadow: "none",
      extra: "background: #FAFAFA · overflow: hidden",
      cssSnippet: "background: #FAFAFA; border: 1px solid #E5E5E5; border-radius: 4px; overflow: hidden;"
    },
    {
      targetZh: "顶部通告与主导航容器",
      targetEn: "Announcement & Utility Header",
      radius: "0px",
      border: "1px solid #E5E5E5",
      shadow: "none",
      extra: "height: 103px · background: #FFFFFF",
      cssSnippet: "height: 103px; background: #FFFFFF; border-bottom: 1px solid #E5E5E5;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深炭黑主按钮",
      targetEn: "Solid Charcoal CTA",
      restBg: "#2A2B2A",
      restBorder: "#2A2B2A",
      restColor: "#FFFFFF",
      hoverBg: "#000000",
      hoverBorder: "#000000",
      hoverColor: "#FFFFFF",
      transition: "200ms ease",
      cssSnippet: ".kc-btn { background: #2A2B2A; color: #FFFFFF; border: 1px solid #2A2B2A; border-radius: 8px; transition: all 200ms ease; }\n.kc-btn:hover { background: #000000; border-color: #000000; }"
    },
    {
      targetZh: "首屏反白细线按钮",
      targetEn: "Hero Ghost Outline CTA",
      restBg: "transparent",
      restBorder: "#FFFFFF",
      restColor: "#FFFFFF",
      hoverBg: "#FFFFFF",
      hoverBorder: "#FFFFFF",
      hoverColor: "#111111",
      transition: "200ms ease",
      cssSnippet: ".kc-hero-btn { background: transparent; color: #FFFFFF; border: 1px solid #FFFFFF; transition: all 200ms ease; }\n.kc-hero-btn:hover { background: #FFFFFF; color: #111111; }"
    }
  ]
};
