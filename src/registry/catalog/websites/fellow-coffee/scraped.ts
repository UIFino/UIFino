import type { CatalogScrapedData } from "@/core/design-md";

export const fellowCoffeeScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1380px",
  pages: [
    {
      id: "home",
      titleZh: "商城首页",
      titleEn: "Home",
      path: "/",
      url: "https://fellowproducts.com/",
      desktopImg: "/catalog/fellow-coffee/pages/home-desktop.webp",
      mobileImg: "/catalog/fellow-coffee/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "免邮通告与极简白底导航",
          nameEn: "Announcement Bar & Top Navbar",
          layoutZh: "通告加单栏",
          layoutEn: "Strip + Navbar",
          noteZh: "高 99px，顶部黑底免邮通告栏下接纯白单行导航，左侧为粗体 FELLOW 字标，右侧置搜索、账户与购物袋。",
          noteEn: "99px chrome pairing the dark free-shipping announcement strip with a crisp white navbar carrying the FELLOW wordmark and utility icons.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.39 },
            mobile: { topPct: 0, heightPct: 1.35 }
          }
        },
        {
          index: "02",
          nameZh: "三联咖啡生活摄影拼图首屏",
          nameEn: "3-Column Editorial Hero Grid",
          layoutZh: "三列满幅图",
          layoutEn: "3-Col Collage",
          noteZh: "满幅三列意式机、人物与不锈钢器具光影拼图衔接左下白底礼品指南文案与双胶囊黑钮。",
          noteEn: "Edge-to-edge editorial trio flowing directly into a crisp left-aligned Holiday Gift Guides callout with twin charcoal pills.",
          bounds: {
            desktop: { topPct: 1.39, heightPct: 9.86 },
            mobile: { topPct: 1.35, heightPct: 8.65 }
          }
        },
        {
          index: "03",
          nameZh: "四列器具品类方卡滑轨",
          nameEn: "Shop By Category Product Row",
          layoutZh: "四列方图墙",
          layoutEn: "Category Row",
          noteZh: "浅灰方底孤立展示调酒套装、意式机、电水壶与咖啡机，右上附圆点翻页与线框胶囊 Shop All。",
          noteEn: "Four crisp square studio tiles isolating flagship appliances beneath minimalist pagination and an outlined Shop All pill.",
          bounds: {
            desktop: { topPct: 11.25, heightPct: 7.24 },
            mobile: { topPct: 10.0, heightPct: 8.5 }
          }
        },
        {
          index: "04",
          nameZh: "调酒套装满幅宽银幕展板",
          nameEn: "Mixology Set Feature Banner",
          layoutZh: "左文满幅图",
          layoutEn: "Feature Hero",
          noteZh: "柔和冷灰渐变背景突出镀铬冰桶与量杯雕塑感构图，左下排布标题与黑色圆角按钮。",
          noteEn: "Soft gray studio backdrop showcasing brushed stainless barware beside left-aligned display type and a dark pill CTA.",
          bounds: {
            desktop: { topPct: 18.49, heightPct: 9.86 },
            mobile: { topPct: 18.5, heightPct: 8.5 }
          }
        },
        {
          index: "05",
          nameZh: "热销单品、套装优惠与订阅",
          nameEn: "Best Sellers, Bundles & Drops",
          layoutZh: "货架加双栏",
          layoutEn: "Shop + Splits",
          noteZh: "热销四格货架衔接 Grind/Brew/Save 优惠横幅、Fellow Drops 短信精选咖啡以及双列大场景卡片。",
          noteEn: "Best-seller carousel transitioning into a dark bundle banner, text-to-buy coffee subscription split, and dual promo cards.",
          bounds: {
            desktop: { topPct: 28.35, heightPct: 38.65 },
            mobile: { topPct: 27.0, heightPct: 34.0 }
          }
        },
        {
          index: "06",
          nameZh: "冲煮社区图墙与品牌故事",
          nameEn: "Community Grid & About Us",
          layoutZh: "拼贴加双栏",
          layoutEn: "Social + Story",
          noteZh: "多格用户冲煮视频与杂志实拍墙下方左右分栏呈现黑白线条设计手稿与 About us 品牌宣言。",
          noteEn: "Editorial community photo collage anchored above a split About Us story featuring kinetic monochrome design imagery.",
          bounds: {
            desktop: { topPct: 67.0, heightPct: 21.0 },
            mobile: { topPct: 61.0, heightPct: 24.5 }
          }
        },
        {
          index: "07",
          nameZh: "深炭黑多列商城页脚",
          nameEn: "Charcoal Multi-Column Footer",
          layoutZh: "暗底多列脚",
          layoutEn: "Dark Footer",
          noteZh: "整块 #1E1E1F 底面收束邮件订阅栏、三组目录导航、社媒图标及版权与地区切换。",
          noteEn: "Solid #1E1E1F footer uniting newsletter signup, sitemap columns, social links, and regional legal chrome.",
          bounds: {
            desktop: { topPct: 88.0, heightPct: 12.0 },
            mobile: { topPct: 85.5, heightPct: 14.5 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "fellow-coffee-sec-01",
      index: "01",
      nameZh: "免邮通告与极简顶栏",
      nameEn: "Announcement & Top Navbar",
      selector: "<header>",
      bbox: "1440 × 99px (y: 0px)",
      img: "/catalog/fellow-coffee/sections/01-header.webp",
      noteZh: "高 99px，顶部黑条免邮通告衔接清爽白底主导航。",
      noteEn: "99px top bar combining the black free-shipping banner with the white utility navbar."
    },
    {
      id: "fellow-coffee-sec-02",
      index: "02",
      nameZh: "三联生活摄影拼图横幅",
      nameEn: "3-Column Hero Photo Strip",
      selector: "<section>",
      bbox: "1440 × 383px (y: 99px)",
      img: "/catalog/fellow-coffee/sections/02-section.webp",
      noteZh: "三幅等高咖啡器具与人物实拍无缝并排，杂志质感鲜明。",
      noteEn: "Flush triptych of architectural espresso hardware and lifestyle photography."
    },
    {
      id: "fellow-coffee-sec-03",
      index: "03",
      nameZh: "礼品指南导语与双联摄影",
      nameEn: "Holiday Gift Guides Split",
      selector: "<article>",
      bbox: "1440 × 317px (y: 482px)",
      img: "/catalog/fellow-coffee/sections/03-article.webp",
      noteZh: "左下留白标题与双枚深炭黑胶囊按钮优雅过渡至早餐实拍。",
      noteEn: "Crisp white intro block with twin dark pill buttons paired against studio photography."
    },
    {
      id: "fellow-coffee-sec-04",
      index: "04",
      nameZh: "四列核心器具品类卡",
      nameEn: "Shop By Category Grid",
      selector: "<section>",
      bbox: "1440 × 514px (y: 799px)",
      img: "/catalog/fellow-coffee/sections/04-section.webp",
      noteZh: "浅灰方框衬托调酒、意式机、电水壶与咖啡机四款代表硬件。",
      noteEn: "Clean square studio tiles spotlighting flagship coffee hardware lines."
    },
    {
      id: "fellow-coffee-sec-05",
      index: "05",
      nameZh: "调酒套装满幅宽银幕展板",
      nameEn: "Mixology Set Hero Band",
      selector: "<section>",
      bbox: "1440 × 700px (y: 1313px)",
      img: "/catalog/fellow-coffee/sections/05-section.webp",
      noteZh: "700px 银灰棚拍构图平衡雕塑感金属光泽与左下简约标题。",
      noteEn: "700px brushed-metal studio banner framing the new Mixology Set launch."
    },
    {
      id: "fellow-coffee-sec-06",
      index: "06",
      nameZh: "热销单品精选四列货架",
      nameEn: "Best Sellers Shelf",
      selector: "<div>",
      bbox: "1440 × 617px (y: 2013px)",
      img: "/catalog/fellow-coffee/sections/06-div.webp",
      noteZh: "统一白灰货架直陈杯壶热销单品、颜色切换圆点与价格。",
      noteEn: "Balanced best-seller row showing crisp silhouettes, swatch dots, and concise metadata."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白主画布",
      roleEn: "Primary White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "68.5%"
    },
    {
      roleZh: "柔雾灰商品方底",
      roleEn: "Studio Tile Surface",
      cssVar: "--brand-surface",
      hex: "#F5F5F5",
      share: "18.2%"
    },
    {
      roleZh: "深炭黑主按钮与页脚",
      roleEn: "Charcoal Ink & Footer",
      cssVar: "--brand-ink",
      hex: "#1E1E1F",
      share: "10.6%"
    },
    {
      roleZh: "冷银灰辅助背景",
      roleEn: "Brushed Silver Backdrop",
      cssVar: "--brand-elevated",
      hex: "#D9D9DB",
      share: "1.4%"
    },
    {
      roleZh: "中性灰说明文字",
      roleEn: "Neutral Muted Copy",
      cssVar: "--brand-muted",
      hex: "#5A5A5E",
      share: "0.8%"
    },
    {
      roleZh: "克制细线分隔灰",
      roleEn: "Subtle Hairline Border",
      cssVar: "--brand-border",
      hex: "#E5E5E7",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Fellow Solar",
      freeAlternative: "Plus Jakarta Sans",
      size: "48px",
      weight: "500",
      lineHeight: "53px (1.10)",
      tracking: "-0.015em",
      cssSnippet: 'font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 48px; font-weight: 500; line-height: 1.1; letter-spacing: -0.015em; color: #1E1E1F;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Fellow Solar",
      freeAlternative: "Inter",
      size: "24px",
      weight: "400",
      lineHeight: "29px (1.20)",
      tracking: "0px",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 24px; font-weight: 400; line-height: 1.2; color: #1E1E1F;'
    },
    {
      level: "Body & Meta",
      detectedFamily: "Sohne",
      freeAlternative: "JetBrains Mono",
      size: "14px",
      weight: "400",
      lineHeight: "21px (1.50)",
      tracking: "0px",
      cssSnippet: 'font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 14px; font-weight: 400; line-height: 1.5; color: #5A5A5E;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "深炭黑全圆角主胶囊按钮",
      targetEn: "Charcoal Full-Pill CTA",
      radius: "9999px",
      border: "0px none",
      shadow: "none",
      extra: "height: 40px · padding: 0 30px",
      cssSnippet: "height: 40px; padding: 0 30px; border-radius: 9999px; background: #1E1E1F; color: #FFFFFF; font-size: 13px; font-weight: 500;"
    },
    {
      targetZh: "浅灰方底器具展示卡片",
      targetEn: "Square Studio Product Tile",
      radius: "0px",
      border: "0px none",
      shadow: "none",
      extra: "background: #F5F5F5 · aspect: 1/1",
      cssSnippet: "background: #F5F5F5; border-radius: 0px; overflow: hidden;"
    },
    {
      targetZh: "细线白底次级胶囊按钮（Shop All）",
      targetEn: "Outlined Shop All Pill",
      radius: "9999px",
      border: "1px solid #1E1E1F",
      shadow: "none",
      extra: "height: 36px · padding: 0 22px",
      cssSnippet: "height: 36px; padding: 0 22px; border-radius: 9999px; background: transparent; color: #1E1E1F; border: 1px solid #1E1E1F; font-size: 13px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深炭黑实心胶囊按钮",
      targetEn: "Solid Charcoal Pill CTA",
      restBg: "#1E1E1F",
      restBorder: "#1E1E1F",
      restColor: "#FFFFFF",
      hoverBg: "#3F3F44",
      hoverBorder: "#3F3F44",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".fl-btn { background: #1E1E1F; color: #FFFFFF; border-radius: 9999px; transition: background-color 180ms ease; }\n.fl-btn:hover { background: #3F3F44; }"
    },
    {
      targetZh: "细线 Shop All 胶囊按钮",
      targetEn: "Outlined Secondary Pill",
      restBg: "transparent",
      restBorder: "#1E1E1F",
      restColor: "#1E1E1F",
      hoverBg: "#1E1E1F",
      hoverBorder: "#1E1E1F",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".fl-btn-sec { background: transparent; color: #1E1E1F; border: 1px solid #1E1E1F; border-radius: 9999px; transition: all 180ms ease; }\n.fl-btn-sec:hover { background: #1E1E1F; color: #FFFFFF; }"
    }
  ]
};
