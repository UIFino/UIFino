import type { CatalogScrapedData } from "@/core/design-md";

export const verveCoffeeScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1296px",
  pages: [
    {
      id: "home",
      titleZh: "烘焙首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.vervecoffee.com/",
      desktopImg: "/catalog/verve-coffee/pages/home-desktop.webp",
      mobileImg: "/catalog/verve-coffee/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "橄榄通告与双层咖啡主导航",
          nameEn: "Announcement Strip & Dual Header",
          layoutZh: "通告加双栏",
          layoutEn: "Strip + Header",
          noteZh: "高 124px，顶部 #7E876D 橄榄绿通告条下接居中 VERVE 字标栏与 #222222 深炭品类子导航带。",
          noteEn: "124px stacked header uniting the sage-olive announcement strip, centered VERVE wordmark bar, and #222222 sub-nav.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.33 },
            mobile: { topPct: 0, heightPct: 1.78 }
          }
        },
        {
          index: "02",
          nameZh: "暖米礼盒三袋咖啡首屏",
          nameEn: "Holiday Gift Box Hero Stage",
          layoutZh: "左文满幅图",
          layoutEn: "Hero Banner",
          noteZh: "柔和木纹与浅米背景陈列三款经典拼配豆袋，左侧宽字距标题配 #C50C0C 朱红 Shop & Save 按钮。",
          noteEn: "Sunlit tabletop lineup showcasing three signature roast bags beside left-aligned copy and a lone #C50C0C CTA.",
          bounds: {
            desktop: { topPct: 2.33, heightPct: 12.04 },
            mobile: { topPct: 1.78, heightPct: 10.22 }
          }
        },
        {
          index: "03",
          nameZh: "新品到店 1:3 非对称货架",
          nameEn: "New Arrivals Asymmetric Shelf",
          layoutZh: "左文三列卡",
          layoutEn: "1:3 Split Row",
          noteZh: "左侧窄列标题与深炭黑按钮搭配右侧三列 #E9E4DB 亚麻底豆袋滑轨与黄色角标。",
          noteEn: "Narrow left editorial intro paired with a 3-column slider of single-origin bags on tinted #E9E4DB studio tiles.",
          bounds: {
            desktop: { topPct: 14.37, heightPct: 12.6 },
            mobile: { topPct: 12.0, heightPct: 11.5 }
          }
        },
        {
          index: "04",
          nameZh: "经典热销拼配三列货架",
          nameEn: "Our Top Hits Product Shelf",
          layoutZh: "左文三列卡",
          layoutEn: "1:3 Split Row",
          noteZh: "延续非对称节奏展示假日拼配、Sermon 与 Streetlevel 招牌袋装，附风味标签与克重售价。",
          noteEn: "Signature 1:3 split repeating for bestselling blends with clean flavor notes and pricing underneath.",
          bounds: {
            desktop: { topPct: 26.97, heightPct: 12.6 },
            mobile: { topPct: 23.5, heightPct: 11.5 }
          }
        },
        {
          index: "05",
          nameZh: "用户证言与精选器具货架",
          nameEn: "Testimonial & Essential Goods",
          layoutZh: "双栏加三卡",
          layoutEn: "Quote + Gear",
          noteZh: "左右分栏呈现顾客好评与红袋特写，下方衔接黄杯、玻璃杯与帆布袋三列生活器具。",
          noteEn: "Warm quote split facing a festive coffee bag portrait, leading directly into a 3-column drinkware row.",
          bounds: {
            desktop: { topPct: 39.57, heightPct: 24.03 },
            mobile: { topPct: 35.0, heightPct: 22.0 }
          }
        },
        {
          index: "06",
          nameZh: "风味测试横幅与订阅热销",
          nameEn: "Coffee Quiz & Subscriptions",
          layoutZh: "横幅加三列",
          layoutEn: "Quiz + Subs",
          noteZh: "清爽双拼卡片引导 Take the Coffee Quiz 选豆问卷，下接三列常青订阅方案豆袋。",
          noteEn: "Split interactive quiz banner flowing directly into a crisp row of bestselling coffee subscriptions.",
          bounds: {
            desktop: { topPct: 63.6, heightPct: 22.4 },
            mobile: { topPct: 57.0, heightPct: 19.0 }
          }
        },
        {
          index: "07",
          nameZh: "暖米细线多列品牌页脚",
          nameEn: "Warm Parchment Brand Footer",
          layoutZh: "米底多列脚",
          layoutEn: "Light Footer",
          noteZh: "整块燕麦米底以纤细分隔线收束邮箱订阅、联系门店、支持频道、社媒图标与版权行。",
          noteEn: "Structured warm-cream footer framed by crisp hairlines for newsletter signup, stores, support, and legal links.",
          bounds: {
            desktop: { topPct: 86.0, heightPct: 14.0 },
            mobile: { topPct: 76.0, heightPct: 24.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "verve-coffee-sec-01",
      index: "01",
      nameZh: "橄榄通告与双层咖啡顶栏",
      nameEn: "Sage Strip & Stacked Header",
      selector: "<header>",
      bbox: "1440 × 124px (y: 0px)",
      img: "/catalog/verve-coffee/sections/01-header.webp",
      noteZh: "高 124px，依次叠置橄榄绿通告条、居中字标与深炭品类条。",
      noteEn: "124px layered chrome stacking sage announcements, centered VERVE mark, and dark category nav."
    },
    {
      id: "verve-coffee-sec-02",
      index: "02",
      nameZh: "三款豆袋节日礼遇首屏",
      nameEn: "Gift That Keeps Brewing Hero",
      selector: "<section>",
      bbox: "1440 × 640px (y: 124px)",
      img: "/catalog/verve-coffee/sections/02-section.webp",
      noteZh: "640px 暖调静物横幅仅以唯一朱红按钮锚定核心转化。",
      noteEn: "640px tabletop showcase pairing pastel bags with a lone #C50C0C CTA."
    },
    {
      id: "verve-coffee-sec-03",
      index: "03",
      nameZh: "新品到店 1:3 非对称货架",
      nameEn: "New Arrivals 1:3 Shelf",
      selector: "<section>",
      bbox: "1440 × 670px (y: 764px)",
      img: "/catalog/verve-coffee/sections/03-section.webp",
      noteZh: "左侧窄列说明与黑钮均衡引导右侧浅亚麻豆袋滑轨。",
      noteEn: "Signature asymmetric product shelf presenting seasonal single-origin drops."
    },
    {
      id: "verve-coffee-sec-04",
      index: "04",
      nameZh: "招牌热销豆单三列货架",
      nameEn: "Our Top Hits 1:3 Shelf",
      selector: "<section>",
      bbox: "1440 × 670px (y: 1434px)",
      img: "/catalog/verve-coffee/sections/04-section.webp",
      noteZh: "红/粉/灰三款豆袋袋型与明黄角标秩序井然。",
      noteEn: "Balanced studio trio spotlighting bestselling roasts and concise tasting notes."
    },
    {
      id: "verve-coffee-sec-05",
      index: "05",
      nameZh: "顾客评价与假日红袋双栏",
      nameEn: "Customer Quote Photo Split",
      selector: "<section>",
      bbox: "1440 × 630px (y: 2104px)",
      img: "/catalog/verve-coffee/sections/05-section.webp",
      noteZh: "大留白口碑短句配高质感手持深红豆袋生活特写。",
      noteEn: "Minimal quote panel framed beside warm red-bag editorial photography."
    },
    {
      id: "verve-coffee-sec-06",
      index: "06",
      nameZh: "日常必备咖啡器具三列货架",
      nameEn: "Essential Goods Gear Row",
      selector: "<section>",
      bbox: "1440 × 645px (y: 2734px)",
      img: "/catalog/verve-coffee/sections/06-section.webp",
      noteZh: "浅底整齐呈现保温杯、玻璃杯与帆布袋周边矩阵。",
      noteEn: "Clean lifestyle accessories shelf echoing the coffee-bag grid rhythm."
    }
  ],
  measuredColors: [
    {
      roleZh: "燕麦米白主画布",
      roleEn: "Oat Parchment Canvas",
      cssVar: "--brand-canvas",
      hex: "#F4EEE5",
      share: "87.1%"
    },
    {
      roleZh: "浅亚麻商品衬底",
      roleEn: "Linen Tile Surface",
      cssVar: "--brand-surface",
      hex: "#E9E4DB",
      share: "10.2%"
    },
    {
      roleZh: "深炭黑导航与按钮",
      roleEn: "Charcoal Nav & Buttons",
      cssVar: "--brand-ink",
      hex: "#222222",
      share: "1.8%"
    },
    {
      roleZh: "橄榄灰绿顶部通告",
      roleEn: "Sage Announcement Bar",
      cssVar: "--brand-sage",
      hex: "#7E876D",
      share: "0.8%"
    },
    {
      roleZh: "复古朱红首屏强调",
      roleEn: "Crimson Hero Accent",
      cssVar: "--brand-accent",
      hex: "#C50C0C",
      share: "0.5%"
    },
    {
      roleZh: "暖灰风味说明次文",
      roleEn: "Muted Stone Metadata",
      cssVar: "--brand-muted",
      hex: "#5C5852",
      share: "0.4%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Josefin Sans",
      freeAlternative: "DM Sans",
      size: "30px",
      weight: "500",
      lineHeight: "39px (1.30)",
      tracking: "1.8px (0.06em)",
      cssSnippet: 'font-family: "DM Sans", system-ui, sans-serif; font-size: 30px; font-weight: 500; line-height: 1.3; letter-spacing: 0.06em; text-transform: uppercase; color: #222222;'
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Typewriter Sans",
      freeAlternative: "Inter",
      size: "18px",
      weight: "500",
      lineHeight: "24px (1.33)",
      tracking: "1.2px",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 18px; font-weight: 500; line-height: 1.33; letter-spacing: 1.2px; text-transform: uppercase; color: #222222;'
    },
    {
      level: "Body & Meta",
      detectedFamily: "Noto Sans",
      freeAlternative: "IBM Plex Mono",
      size: "14px",
      weight: "400",
      lineHeight: "22px (1.57)",
      tracking: "0px",
      cssSnippet: 'font-family: "IBM Plex Mono", ui-monospace, monospace; font-size: 14px; font-weight: 400; line-height: 1.57; color: #5C5852;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "朱红首屏小圆角主按钮（Shop & Save）",
      targetEn: "Crimson Rectangular Hero CTA",
      radius: "3px",
      border: "0px none",
      shadow: "none",
      extra: "height: 43px · padding: 0 24px",
      cssSnippet: "height: 43px; padding: 0 24px; border-radius: 3px; background: #C50C0C; color: #FFFFFF; font-size: 12px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase;"
    },
    {
      targetZh: "深炭黑货架行动按钮",
      targetEn: "Charcoal Shelf Action Button",
      radius: "2px",
      border: "1px solid #222222",
      shadow: "none",
      extra: "height: 40px · padding: 0 20px",
      cssSnippet: "height: 40px; padding: 0 20px; border-radius: 2px; background: #222222; color: #FFFFFF; font-size: 12px; letter-spacing: 0.06em; text-transform: uppercase;"
    },
    {
      targetZh: "浅亚麻咖啡豆袋方框",
      targetEn: "Linen Coffee Bag Tile",
      radius: "0px",
      border: "0px none",
      shadow: "none",
      extra: "background: #E9E4DB · padding: 20px",
      cssSnippet: "background: #E9E4DB; border-radius: 0px; overflow: hidden;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "朱红首屏主按钮",
      targetEn: "Crimson Hero Button",
      restBg: "#C50C0C",
      restBorder: "#C50C0C",
      restColor: "#FFFFFF",
      hoverBg: "#9F0A0A",
      hoverBorder: "#9F0A0A",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".vc-hero-btn { background: #C50C0C; color: #FFFFFF; border-radius: 3px; transition: background-color 180ms ease; }\n.vc-hero-btn:hover { background: #9F0A0A; }"
    },
    {
      targetZh: "深炭黑货架按钮",
      targetEn: "Charcoal Shelf Button",
      restBg: "#222222",
      restBorder: "#222222",
      restColor: "#FFFFFF",
      hoverBg: "#403E3B",
      hoverBorder: "#403E3B",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".vc-btn { background: #222222; color: #FFFFFF; border-radius: 2px; transition: background-color 180ms ease; }\n.vc-btn:hover { background: #403E3B; }"
    }
  ]
};
