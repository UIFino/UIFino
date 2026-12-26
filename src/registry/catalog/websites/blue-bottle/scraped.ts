import type { CatalogScrapedData } from "@/core/design-md";

export const blueBottleScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1320px",
  pages: [
    {
      id: "home",
      titleZh: "咖啡首页",
      titleEn: "Home",
      path: "/",
      url: "https://bluebottlecoffee.com/",
      desktopImg: "/catalog/blue-bottle/pages/home-desktop.webp",
      mobileImg: "/catalog/blue-bottle/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "极简居中蓝瓶导航栏",
          nameEn: "Minimal Centered Bottle Header",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "顶部柔和浅灰免邮条下接纯白导航，左为宽距大写频道链，居中唯一一枚 #00A9E0 蓝瓶矢量标志。",
          noteEn: "Soft top shipping strip above an airy white header uniting left uppercase links, the centered #00A9E0 bottle emblem, and utility icons.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.38 },
            mobile: { topPct: 0, heightPct: 1.12 }
          }
        },
        {
          index: "02",
          nameZh: "暖光餐桌咖啡首屏章节",
          nameEn: "Crafted For Every Cup Hero",
          layoutZh: "上图下文幕",
          layoutEn: "Photo + Copy",
          noteZh: "全幅俯拍节庆咖啡与甜点实景下方配左齐宽字距标题及 #333333 深炭直角主按钮。",
          noteEn: "Full-bleed seasonal coffee table photography resting directly above crisp left-aligned copy and a 0px #333333 CTA.",
          bounds: {
            desktop: { topPct: 1.38, heightPct: 8.66 },
            mobile: { topPct: 1.12, heightPct: 6.88 }
          }
        },
        {
          index: "03",
          nameZh: "四列新品风味货架",
          nameEn: "New And Trending Product Row",
          layoutZh: "四列白底卡",
          layoutEn: "4-Col Shelf",
          noteZh: "#F6F6F3 和纸浅灰方框衬托焙茶罐、咖啡礼盒与随行杯，下挂价格与克制风味描述。",
          noteEn: "Four balanced #F6F6F3 studio tiles presenting seasonal releases with subtle corner badges, prices, and tasting notes.",
          bounds: {
            desktop: { topPct: 10.04, heightPct: 10.32 },
            mobile: { topPct: 8.0, heightPct: 9.0 }
          }
        },
        {
          index: "04",
          nameZh: "礼品卡与品类集合精选",
          nameEn: "Gifting Split & Collections",
          layoutZh: "双栏加四格",
          layoutEn: "Split + Grid",
          noteZh: "左文右黑礼盒 50/50 对比构图后紧接四列经典咖啡、礼盒、器具与即溶系列集合。",
          noteEn: "Asymmetric 50/50 dark gift-box showcase leading directly into a calm 4-column collection grid.",
          bounds: {
            desktop: { topPct: 20.36, heightPct: 18.54 },
            mobile: { topPct: 17.0, heightPct: 19.0 }
          }
        },
        {
          index: "05",
          nameZh: "焙茶回归与家庭咖啡订阅",
          nameEn: "Craft Hōjicha & Subscriptions",
          layoutZh: "双栏交替幕",
          layoutEn: "Feature Splits",
          noteZh: "交替排布手工焙茶特写、按期配送方案清单、满幅意式拉花摄影与会员俱乐部介绍。",
          noteEn: "Alternating editorial splits highlighting returning Craft Hōjicha, home subscription perks, latte art, and memberships.",
          bounds: {
            desktop: { topPct: 38.9, heightPct: 35.1 },
            mobile: { topPct: 36.0, heightPct: 36.0 }
          }
        },
        {
          index: "06",
          nameZh: "冲煮指南与顾客口碑轮播",
          nameEn: "Brew Guides & Customer Quotes",
          layoutZh: "图文加引言",
          layoutEn: "Guides + Quotes",
          noteZh: "并列手冲与摩卡壶教学入口，下方以素雅细线分割真实订阅顾客评价。",
          noteEn: "Quiet horizontal guide cards paired above understated customer review quotes on pure white.",
          bounds: {
            desktop: { topPct: 74.0, heightPct: 15.0 },
            mobile: { topPct: 72.0, heightPct: 12.5 }
          }
        },
        {
          index: "07",
          nameZh: "深炭黑多列品牌页脚",
          nameEn: "Charcoal Multi-Column Footer",
          layoutZh: "暗底多列脚",
          layoutEn: "Dark Footer",
          noteZh: "沉稳 #333333 灰黑底板收束公司、门店、订阅帮助、社媒图标与邮件订阅栏。",
          noteEn: "Quiet #333333 footer organizing company, cafe, support, newsletter signup, and regional links.",
          bounds: {
            desktop: { topPct: 89.0, heightPct: 11.0 },
            mobile: { topPct: 84.5, heightPct: 15.5 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "blue-bottle-sec-01",
      index: "01",
      nameZh: "极简顶栏与季节咖啡首屏",
      nameEn: "Header & Seasonal Coffee Hero",
      selector: "<div>",
      bbox: "1440 × 758px (y: 0px)",
      img: "/catalog/blue-bottle/sections/01-div.webp",
      noteZh: "居中蓝瓶徽标配暖调咖啡餐桌实拍与直角深炭主钮。",
      noteEn: "Centered blue bottle mark over seasonal coffee table imagery and a stark 0px CTA."
    },
    {
      id: "blue-bottle-sec-02",
      index: "02",
      nameZh: "新品趋势四列和纸货架",
      nameEn: "New & Trending 4-Col Shelf",
      selector: "<section>",
      bbox: "1440 × 779px (y: 758px)",
      img: "/catalog/blue-bottle/sections/02-section.webp",
      noteZh: "柔和 #F6F6F3 底框整齐展示风味豆单与随行器具。",
      noteEn: "Calm #F6F6F3 product tiles highlighting seasonal beans, sets, and travel mugs."
    },
    {
      id: "blue-bottle-sec-03",
      index: "03",
      nameZh: "礼遇之选 50/50 双栏幕",
      nameEn: "The Gift Of Choice Split",
      selector: "<section>",
      bbox: "1440 × 756px (y: 1537px)",
      img: "/catalog/blue-bottle/sections/03-section.webp",
      noteZh: "右侧暗绿金属礼盒特写强力托出左侧留白文字。",
      noteEn: "Balanced 50/50 split pitting calm white copy against a sleek dark gift card box."
    },
    {
      id: "blue-bottle-sec-04",
      index: "04",
      nameZh: "按系列选购四格集合墙",
      nameEn: "Shop By Collection Grid",
      selector: "<section>",
      bbox: "1440 × 644px (y: 2293px)",
      img: "/catalog/blue-bottle/sections/04-section.webp",
      noteZh: "极简无框白底静物清晰分类核心商品线。",
      noteEn: "Clean four-column studio row grouping coffees, gifts, drinkware, and instant."
    },
    {
      id: "blue-bottle-sec-05",
      index: "05",
      nameZh: "手工焙茶回归专题分栏",
      nameEn: "Craft Hōjicha Return Split",
      selector: "<section>",
      bbox: "1440 × 832px (y: 2937px)",
      img: "/catalog/blue-bottle/sections/05-section.webp",
      noteZh: "左置静物俯拍茶罐特写，右置舒缓介绍与直角白钮。",
      noteEn: "Overhead ceramic tea study beside understated copy and an outlined 0px button."
    },
    {
      id: "blue-bottle-sec-06",
      index: "06",
      nameZh: "家庭精品咖啡订阅介绍",
      nameEn: "Home Subscription Split",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3769px)",
      img: "/catalog/blue-bottle/sections/06-section.webp",
      noteZh: "清爽清单式权益说明搭配深色原木豆盒实拍。",
      noteEn: "Minimal benefit list paired directly with warm dark-table subscription box photography."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白主画布",
      roleEn: "Primary White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "55.8%"
    },
    {
      roleZh: "暖和纸灰货架底",
      roleEn: "Washi Mist Surface",
      cssVar: "--brand-surface",
      hex: "#F6F6F3",
      share: "41.8%"
    },
    {
      roleZh: "深炭灰主钮与页脚",
      roleEn: "Charcoal CTA & Footer",
      cssVar: "--brand-ink",
      hex: "#333333",
      share: "1.5%"
    },
    {
      roleZh: "浅米灰卡片微调",
      roleEn: "Muted Stone Tint",
      cssVar: "--brand-elevated",
      hex: "#EAEAE7",
      share: "0.8%"
    },
    {
      roleZh: "暖褐灰风味次文",
      roleEn: "Warm Taupe Metadata",
      cssVar: "--brand-muted",
      hex: "#6C6864",
      share: "0.6%"
    },
    {
      roleZh: "标志性蓝瓶徽标色",
      roleEn: "Signature Bottle Blue",
      cssVar: "--brand-accent",
      hex: "#00A9E0",
      share: "0.3%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "ABC Marfa Regular",
      freeAlternative: "DM Sans",
      size: "24px",
      weight: "400",
      lineHeight: "32px (1.33)",
      tracking: "1.6px (0.06em)",
      cssSnippet: 'font-family: "DM Sans", system-ui, sans-serif; font-size: 24px; font-weight: 400; line-height: 1.33; letter-spacing: 0.06em; text-transform: uppercase; color: #1A1A1A;'
    },
    {
      level: "H3 Card Title",
      detectedFamily: "ABC Marfa Regular",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "22px (1.38)",
      tracking: "1.6px",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.38; letter-spacing: 1.6px; text-transform: uppercase; color: #1A1A1A;'
    },
    {
      level: "Body & Meta",
      detectedFamily: "ABC Diatype Regular",
      freeAlternative: "IBM Plex Mono",
      size: "12px",
      weight: "400",
      lineHeight: "18px (1.50)",
      tracking: "0px",
      cssSnippet: 'font-family: "IBM Plex Mono", ui-monospace, monospace; font-size: 12px; font-weight: 400; line-height: 1.5; color: #6C6864;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "0px 直角实心深炭主按钮",
      targetEn: "0px Solid Charcoal CTA",
      radius: "0px",
      border: "1px solid #333333",
      shadow: "none",
      extra: "height: 48px · padding: 0 36px",
      cssSnippet: "height: 48px; padding: 0 36px; border-radius: 0px; background: #333333; color: #FFFFFF; border: 1px solid #333333; font-size: 13px;"
    },
    {
      targetZh: "和纸浅灰商品方框",
      targetEn: "Washi Tinted Product Tile",
      radius: "0px",
      border: "0px none",
      shadow: "none",
      extra: "background: #F6F6F3 · padding: 16px",
      cssSnippet: "background: #F6F6F3; border-radius: 0px; overflow: hidden;"
    },
    {
      targetZh: "细线描边次级按钮（Shop Now）",
      targetEn: "0px Outlined Secondary CTA",
      radius: "0px",
      border: "1px solid #333333",
      shadow: "none",
      extra: "height: 44px · padding: 0 32px",
      cssSnippet: "height: 44px; padding: 0 32px; border-radius: 0px; background: transparent; color: #1A1A1A; border: 1px solid #333333; font-size: 13px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深炭实心直角主钮",
      targetEn: "Solid Charcoal Button",
      restBg: "#333333",
      restBorder: "#333333",
      restColor: "#FFFFFF",
      hoverBg: "#1A1A1A",
      hoverBorder: "#1A1A1A",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".bb-btn { background: #333333; color: #FFFFFF; border: 1px solid #333333; transition: background-color 180ms ease; }\n.bb-btn:hover { background: #1A1A1A; }"
    },
    {
      targetZh: "细线框次级直角钮",
      targetEn: "Outlined Secondary Button",
      restBg: "transparent",
      restBorder: "#333333",
      restColor: "#1A1A1A",
      hoverBg: "#333333",
      hoverBorder: "#333333",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".bb-btn-sec { background: transparent; color: #1A1A1A; border: 1px solid #333333; transition: all 180ms ease; }\n.bb-btn-sec:hover { background: #333333; color: #FFFFFF; }"
    }
  ]
};
