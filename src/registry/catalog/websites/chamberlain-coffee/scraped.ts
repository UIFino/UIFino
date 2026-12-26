import type { CatalogScrapedData } from "@/core/design-md";

export const chamberlainCoffeeScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1344px",
  pages: [
    {
      id: "home",
      titleZh: "饮品首页",
      titleEn: "Home",
      path: "/",
      url: "https://chamberlaincoffee.com/",
      desktopImg: "/catalog/chamberlain-coffee/pages/home-desktop.webp",
      mobileImg: "/catalog/chamberlain-coffee/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "海军蓝免邮通告与白底导航",
          nameEn: "Announcement Strip & Top Header",
          layoutZh: "通告加单栏",
          layoutEn: "Strip + Header",
          noteZh: "高 127px，顶部 #102341 深海军蓝免邮通告栏下接纯白单行导航，左侧为拱形品牌字标，右侧置门店按钮与购物袋。",
          noteEn: "127px chrome pairing the navy free-shipping announcement strip with a crisp white navbar, arched wordmark, and store button.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.33 },
            mobile: { topPct: 0, heightPct: 2.0 }
          }
        },
        {
          index: "02",
          nameZh: "香蕉面包咖啡暖调实拍首屏",
          nameEn: "Banana Bread Blend Hero",
          layoutZh: "左文满幅图",
          layoutEn: "Hero Banner",
          noteZh: "木质厨房暖调静物铺满画幅，左侧排布粗衬线白标与高对比白底圆角按钮。",
          noteEn: "Cozy wooden-pantry photography anchored by crisp left-aligned serif copy and a stark white rounded CTA.",
          bounds: {
            desktop: { topPct: 2.33, heightPct: 14.17 },
            mobile: { topPct: 2.0, heightPct: 12.5 }
          }
        },
        {
          index: "03",
          nameZh: "热销抹茶与咖啡豆四列货架",
          nameEn: "Shop Best-Sellers Shelf",
          layoutZh: "四列白底卡",
          layoutEn: "Best-Sellers",
          noteZh: "白底孤立展示抹茶罐、咖啡粉与礼盒套装，下挂五星评分与 #215732 抹茶绿加购按钮。",
          noteEn: "Clean four-column product row displaying tins, beans, star ratings, and matcha-green Add to cart buttons.",
          bounds: {
            desktop: { topPct: 16.5, heightPct: 15.4 },
            mobile: { topPct: 14.5, heightPct: 14.5 }
          }
        },
        {
          index: "04",
          nameZh: "全品类缩略与超值套装推荐",
          nameEn: "Categories & Favorite Bundles",
          layoutZh: "品类加套装",
          layoutEn: "Cats + Bundles",
          noteZh: "横向陈列全系列轻巧分类图，紧接四列礼盒组合卡突出组合优惠卖点。",
          noteEn: "Clean category selector leading directly into curated multi-pack bundle cards.",
          bounds: {
            desktop: { topPct: 31.9, heightPct: 25.1 },
            mobile: { topPct: 29.0, heightPct: 21.0 }
          }
        },
        {
          index: "05",
          nameZh: "顾客口碑评论与创始人故事",
          nameEn: "Buzz Reviews & Founder Story",
          layoutZh: "口碑加双栏",
          layoutEn: "Proof + Story",
          noteZh: "四列真实图文评价下方衔接整块 #102341 深海军蓝 Created by Emma Chamberlain 双栏品牌故事。",
          noteEn: "Four-column review cards anchored above a rich navy editorial founder-story split.",
          bounds: {
            desktop: { topPct: 57.0, heightPct: 29.5 },
            mobile: { topPct: 50.0, heightPct: 36.0 }
          }
        },
        {
          index: "06",
          nameZh: "浅底多列订阅与品牌页脚",
          nameEn: "Light Multi-Column Footer",
          layoutZh: "白底多列脚",
          layoutEn: "Light Footer",
          noteZh: "清爽浅底整合 15% 订阅框、插画杯具、商店与服务导航列及社媒隐私链接。",
          noteEn: "Structured white footer uniting email signup, playful mascot art, sitemap columns, and social links.",
          bounds: {
            desktop: { topPct: 86.5, heightPct: 13.5 },
            mobile: { topPct: 86.0, heightPct: 14.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "chamberlain-coffee-sec-01",
      index: "01",
      nameZh: "海军蓝免邮通告与主导航",
      nameEn: "Navy Strip & White Navbar",
      selector: "<header>",
      bbox: "1440 × 127px (y: 0px)",
      img: "/catalog/chamberlain-coffee/sections/01-header.webp",
      noteZh: "高 127px，深蓝通告条搭配清爽白底单行导航栏。",
      noteEn: "127px chrome combining the navy shipping bar with the clean white utility nav."
    },
    {
      id: "chamberlain-coffee-sec-02",
      index: "02",
      nameZh: "香蕉面包咖啡满幅首屏",
      nameEn: "Banana Bread Hero Stage",
      selector: "<div>",
      bbox: "1440 × 773px (y: 127px)",
      img: "/catalog/chamberlain-coffee/sections/02-hero.webp",
      noteZh: "暖光木柜烘焙场景左置白字大标与纯白圆角按钮。",
      noteEn: "Warm lifestyle hero framing crisp white serif copy and a rounded white CTA."
    },
    {
      id: "chamberlain-coffee-sec-03",
      index: "03",
      nameZh: "热销单品四列星级货架",
      nameEn: "Best-Sellers 4-Col Row",
      selector: "<section>",
      bbox: "1440 × 840px (y: 900px)",
      img: "/catalog/chamberlain-coffee/sections/03-bestsellers.webp",
      noteZh: "高亮抹茶绿加购钮与五星评分布局清晰醒目。",
      noteEn: "Crisp white best-seller shelf anchored by matcha-green buttons and star ratings."
    },
    {
      id: "chamberlain-coffee-sec-04",
      index: "04",
      nameZh: "全品类轻巧导航横排",
      nameEn: "Category Discovery Strip",
      selector: "<section>",
      bbox: "1440 × 660px (y: 1740px)",
      img: "/catalog/chamberlain-coffee/sections/04-categories.webp",
      noteZh: "简洁呈现咖啡豆、冷萃、抹茶、礼盒与杯具入口。",
      noteEn: "Airy icon-free lineup of photographed drink categories for quick browsing."
    },
    {
      id: "chamberlain-coffee-sec-05",
      index: "05",
      nameZh: "超值礼盒套装精选行",
      nameEn: "Favorite Bundles Showcase",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2400px)",
      img: "/catalog/chamberlain-coffee/sections/05-bundles.webp",
      noteZh: "直观展示组合装包装与价格对比，拉升客单价。",
      noteEn: "Multi-pack product cards highlighting starter bundles and curated flavor pairings."
    },
    {
      id: "chamberlain-coffee-sec-06",
      index: "06",
      nameZh: "深海军蓝创始人故事分栏",
      nameEn: "Navy Founder Story Band",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3925px)",
      img: "/catalog/chamberlain-coffee/sections/06-story.webp",
      noteZh: "浓郁海军蓝背景承载创始人叙事与质感摄影。",
      noteEn: "Deep navy storytelling split giving emotional warmth above the white footer."
    }
  ],
  measuredColors: [
    {
      roleZh: "清透冰蓝雾面底",
      roleEn: "Ice Sky Mist Surface",
      cssVar: "--brand-surface",
      hex: "#E3ECF1",
      share: "46.4%"
    },
    {
      roleZh: "纯净白商品画布",
      roleEn: "Crisp White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "29.1%"
    },
    {
      roleZh: "深海军蓝主色与字",
      roleEn: "Deep Navy Brand Ink",
      cssVar: "--brand-ink",
      hex: "#102341",
      share: "18.8%"
    },
    {
      roleZh: "抹茶绿加购强调色",
      roleEn: "Matcha Green CTA",
      cssVar: "--brand-matcha",
      hex: "#215732",
      share: "3.2%"
    },
    {
      roleZh: "深灰辅助说明文",
      roleEn: "Slate Muted Copy",
      cssVar: "--brand-muted",
      hex: "#475A70",
      share: "1.6%"
    },
    {
      roleZh: "柔和冰蓝分割线",
      roleEn: "Mist Hairline Border",
      cssVar: "--brand-border",
      hex: "#CCD8DF",
      share: "0.9%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Wunderpunkt",
      freeAlternative: "Fraunces",
      size: "50px",
      weight: "700",
      lineHeight: "52px (1.04)",
      tracking: "-1.5px",
      cssSnippet: 'font-family: "Fraunces", Georgia, serif; font-size: 50px; font-weight: 700; line-height: 1.04; letter-spacing: -1.5px; color: #FFFFFF;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Wunderpunkt",
      freeAlternative: "Plus Jakarta Sans",
      size: "32px",
      weight: "700",
      lineHeight: "36px (1.13)",
      tracking: "-0.6px",
      cssSnippet: 'font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 32px; font-weight: 700; line-height: 1.13; color: #102341;'
    },
    {
      level: "Body & Meta",
      detectedFamily: "Plus Jakarta Sans",
      freeAlternative: "JetBrains Mono",
      size: "14px",
      weight: "500",
      lineHeight: "20px (1.43)",
      tracking: "0px",
      cssSnippet: 'font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 14px; font-weight: 500; line-height: 1.43; color: #475A70;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "首屏圆角纯白按钮（Shop now）",
      targetEn: "Rounded White Hero CTA",
      radius: "12px",
      border: "1px solid #FFFFFF",
      shadow: "none",
      extra: "height: 46px · padding: 0 24px",
      cssSnippet: "height: 46px; padding: 0 24px; border-radius: 12px; background: #FFFFFF; color: #102341; font-size: 14px; font-weight: 600;"
    },
    {
      targetZh: "抹茶绿加购按钮（Add to cart）",
      targetEn: "Matcha Add-to-Cart Button",
      radius: "8px",
      border: "0px none",
      shadow: "none",
      extra: "height: 36px · background: #215732",
      cssSnippet: "height: 36px; padding: 0 16px; border-radius: 8px; background: #215732; color: #FFFFFF; font-size: 13px; font-weight: 600;"
    },
    {
      targetZh: "冰蓝底色产品展示卡片",
      targetEn: "Rounded Beverage Tile",
      radius: "12px",
      border: "1px solid #CCD8DF",
      shadow: "none",
      extra: "background: #FFFFFF · overflow: hidden",
      cssSnippet: "background: #FFFFFF; border: 1px solid #CCD8DF; border-radius: 12px; overflow: hidden;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "抹茶绿主加购按钮",
      targetEn: "Matcha Green CTA",
      restBg: "#215732",
      restBorder: "#215732",
      restColor: "#FFFFFF",
      hoverBg: "#173F24",
      hoverBorder: "#173F24",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".cc-btn { background: #215732; color: #FFFFFF; border-radius: 8px; transition: background-color 180ms ease; }\n.cc-btn:hover { background: #173F24; }"
    },
    {
      targetZh: "深海军蓝店铺入口钮",
      targetEn: "Navy Utility Pill",
      restBg: "#102341",
      restBorder: "#102341",
      restColor: "#FFFFFF",
      hoverBg: "#1D3B6B",
      hoverBorder: "#1D3B6B",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".cc-navy { background: #102341; color: #FFFFFF; border-radius: 9999px; transition: background-color 180ms ease; }\n.cc-navy:hover { background: #1D3B6B; }"
    }
  ]
};
