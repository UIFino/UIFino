import type { CatalogScrapedData } from "@/core/design-md";

export const olipopScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "饮品首页",
      titleEn: "Home",
      path: "/",
      url: "https://drinkolipop.com/",
      desktopImg: "/catalog/olipop/pages/home-desktop.webp",
      mobileImg: "/catalog/olipop/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "促销通告与奶油顶栏",
          nameEn: "Announcement Bar & Cream Header",
          layoutZh: "通告加居中",
          layoutEn: "Strip + Header",
          noteZh: "高 106px，顶部嫩绿促销通告条衔接 #FFF6EA 奶油白导航栏，正中置墨绿 OLIPOP 复古字标。",
          noteEn: "106px top bar uniting the lime promo announcement strip with the cream header and centered forest-green OLIPOP wordmark.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.74 },
            mobile: { topPct: 0, heightPct: 1.8 }
          }
        },
        {
          index: "02",
          nameZh: "樱桃红满幅买一送一首屏",
          nameEn: "Cherry-Red BOGO Hero Split",
          layoutZh: "撞色双分栏",
          layoutEn: "Color Split",
          noteZh: "左半樱桃红配粗衬线白标与青柠绿胶囊按钮，右半呈现礼盒汽水插画实拍。",
          noteEn: "Split cherry-red campaign hero pairing bold serif copy and a lime pill CTA against festive canned-soda photography.",
          bounds: {
            desktop: { topPct: 1.74, heightPct: 11.56 },
            mobile: { topPct: 1.8, heightPct: 11.2 }
          }
        },
        {
          index: "03",
          nameZh: "奶油底汽水口味筛选滑轨",
          nameEn: "Flavor Collections Carousel",
          layoutZh: "胶囊加五罐",
          layoutEn: "Can Carousel",
          noteZh: "居中排布 9g/6g 纤维与限量装切换胶囊，下方五款多彩易拉罐悬浮于暖白画布。",
          noteEn: "Pill-based fiber filters sitting cleanly above a floating carousel of vibrant studio soda cans.",
          bounds: {
            desktop: { topPct: 13.3, heightPct: 13.8 },
            mobile: { topPct: 13.0, heightPct: 11.0 }
          }
        },
        {
          index: "04",
          nameZh: "天青蓝品牌理念与全系列罐阵",
          nameEn: "Why OLIPOP Sky-Blue Band",
          layoutZh: "居中蓝横幅",
          layoutEn: "Info Banner",
          noteZh: "清爽天青蓝区块突出低糖益生元卖点，紧接整排彩虹易拉罐全景实拍与墨绿引语幕。",
          noteEn: "Sky-blue nutrition overview flowing directly into a full-width lineup photograph and deep-green quote band.",
          bounds: {
            desktop: { topPct: 27.1, heightPct: 24.4 },
            mobile: { topPct: 24.0, heightPct: 16.0 }
          }
        },
        {
          index: "05",
          nameZh: "按纤维系列选购双卡对比",
          nameEn: "Shop By Fiber Line Split",
          layoutZh: "双列彩卡排",
          layoutEn: "Dual Feature",
          noteZh: "两列圆角产品卡分别呈现冷藏 9g 纤维与常温 6g 纤维两条产品线。",
          noteEn: "Twin colorful product cards distinguishing the refrigerated 9g and shelf-stable 6g fiber lines.",
          bounds: {
            desktop: { topPct: 51.5, heightPct: 15.5 },
            mobile: { topPct: 40.0, heightPct: 27.0 }
          }
        },
        {
          index: "06",
          nameZh: "天然原料故事与线下渠道",
          nameEn: "Real Ingredients & Store Logos",
          layoutZh: "图文加渠道",
          layoutEn: "Story + Retail",
          noteZh: "珊瑚粉左右分栏讲述天然植萃原料，紧接 Walmart 等零售商标志矩阵。",
          noteEn: "Blush editorial ingredient split anchored above a clean cream retail-partner logo band.",
          bounds: {
            desktop: { topPct: 67.0, heightPct: 19.0 },
            mobile: { topPct: 67.0, heightPct: 15.5 }
          }
        },
        {
          index: "07",
          nameZh: "墨绿订阅与多列品牌页脚",
          nameEn: "Forest-Green Brand Footer",
          layoutZh: "绿底多列脚",
          layoutEn: "Green Footer",
          noteZh: "饱和 #034638 墨绿整块底面收束邮件订阅、社媒圆标、双组导航与 B-Corp 认证标识。",
          noteEn: "Rich #034638 footer uniting the newsletter pill signup, directory columns, social links, and B-Corp seal.",
          bounds: {
            desktop: { topPct: 86.0, heightPct: 14.0 },
            mobile: { topPct: 82.5, heightPct: 17.5 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "olipop-sec-01",
      index: "01",
      nameZh: "促销通告与奶油顶栏",
      nameEn: "Promo Strip & Cream Navbar",
      selector: "<header>",
      bbox: "1440 × 106px (y: 0px)",
      img: "/catalog/olipop/sections/01-header.webp",
      noteZh: "高 106px，嫩绿公告条搭配居中墨绿复古字标。",
      noteEn: "106px header pairing the lime sale strip with the centered forest-green OLIPOP logo."
    },
    {
      id: "olipop-sec-02",
      index: "02",
      nameZh: "樱桃红买一送一首屏",
      nameEn: "Cherry-Red Campaign Hero",
      selector: "<section>",
      bbox: "1440 × 704px (y: 106px)",
      img: "/catalog/olipop/sections/02-hero.webp",
      noteZh: "饱满樱桃红左文配礼盒汽水撞色视觉，转化焦点明确。",
      noteEn: "High-energy split campaign pairing serif display copy with festive soda photography."
    },
    {
      id: "olipop-sec-03",
      index: "03",
      nameZh: "口味分类滑轨与易拉罐",
      nameEn: "Collections Filter & Cans",
      selector: "<section>",
      bbox: "1440 × 840px (y: 810px)",
      img: "/catalog/olipop/sections/03-collections.webp",
      noteZh: "圆润切换胶囊下托举五罐高饱和果汁汽水实拍。",
      noteEn: "Warm cream shelf framing interactive fiber pills above vibrant floating soda cans."
    },
    {
      id: "olipop-sec-04",
      index: "04",
      nameZh: "天青蓝品牌理念与罐阵",
      nameEn: "Why OLIPOP Blue Chapter",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1650px)",
      img: "/catalog/olipop/sections/04-why.webp",
      noteZh: "清爽蓝底阐述低糖益生元差异化并连接全系全家福。",
      noteEn: "Sky-blue health narrative flowing seamlessly into a panoramic multi-flavor lineup."
    },
    {
      id: "olipop-sec-05",
      index: "05",
      nameZh: "双纤维线产品对比卡",
      nameEn: "Fiber Line Comparison Split",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3240px)",
      img: "/catalog/olipop/sections/05-fiber.webp",
      noteZh: "圆角双列清晰区隔 9g 冷藏与 6g 常温系列。",
      noteEn: "Dual rounded showcase differentiating refrigerated 9g and shelf-stable 6g products."
    },
    {
      id: "olipop-sec-06",
      index: "06",
      nameZh: "墨绿订阅与多列页脚",
      nameEn: "Forest-Green Brand Footer",
      selector: "<footer>",
      bbox: "1440 × 733px (y: 5360px)",
      img: "/catalog/olipop/sections/06-footer.webp",
      noteZh: "深墨绿整块底板收束订阅框、导航列与 B-Corp 标志。",
      noteEn: "Deep #034638 footer uniting newsletter capture, help/company links, and certification."
    }
  ],
  measuredColors: [
    {
      roleZh: "温润奶油白主画布",
      roleEn: "Warm Cream Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFF6EA",
      share: "58.2%"
    },
    {
      roleZh: "复古墨绿主字与页脚",
      roleEn: "Botanical Forest Green",
      cssVar: "--brand-ink",
      hex: "#034638",
      share: "18.6%"
    },
    {
      roleZh: "樱桃红促销色块",
      roleEn: "Cherry Campaign Red",
      cssVar: "--brand-cherry",
      hex: "#D60036",
      share: "10.4%"
    },
    {
      roleZh: "天青蓝科普区块",
      roleEn: "Sky Blue Feature Band",
      cssVar: "--brand-sky",
      hex: "#7ECAF6",
      share: "8.2%"
    },
    {
      roleZh: "青柠绿强调胶囊",
      roleEn: "Zesty Lime Pill Accent",
      cssVar: "--brand-lime",
      hex: "#A8E05F",
      share: "3.1%"
    },
    {
      roleZh: "纯白对比文字层",
      roleEn: "Crisp White Surface",
      cssVar: "--brand-surface",
      hex: "#FFFFFF",
      share: "1.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "WindsorEF",
      freeAlternative: "Fraunces",
      size: "52px",
      weight: "800",
      lineHeight: "55px (1.06)",
      tracking: "-0.015em",
      cssSnippet: 'font-family: "Fraunces", Georgia, serif; font-size: 52px; font-weight: 800; line-height: 1.06; letter-spacing: -0.015em; color: #034638;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Ano",
      freeAlternative: "Plus Jakarta Sans",
      size: "24px",
      weight: "700",
      lineHeight: "28px (1.17)",
      tracking: "0px",
      cssSnippet: 'font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 24px; font-weight: 700; line-height: 1.17; color: #034638;'
    },
    {
      level: "Body & Nav",
      detectedFamily: "Ano",
      freeAlternative: "JetBrains Mono",
      size: "14px",
      weight: "500",
      lineHeight: "21px (1.50)",
      tracking: "0px",
      cssSnippet: 'font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 14px; font-weight: 500; line-height: 1.5; color: #3B5E54;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "墨绿与青柠全圆角胶囊按钮",
      targetEn: "Retro Full-Pill Action Button",
      radius: "9999px",
      border: "1px solid #034638",
      shadow: "none",
      extra: "height: 44px · padding: 0 28px",
      cssSnippet: "height: 44px; padding: 0 28px; border-radius: 9999px; background: #034638; color: #FFF6EA; font-size: 14px; font-weight: 700;"
    },
    {
      targetZh: "口味纤维分类筛选胶囊",
      targetEn: "Flavor Filter Pill Chip",
      radius: "9999px",
      border: "1px solid #034638",
      shadow: "none",
      extra: "height: 36px · padding: 0 18px",
      cssSnippet: "height: 36px; padding: 0 18px; border-radius: 9999px; background: #FFF6EA; color: #034638; border: 1px solid #034638; font-size: 13px;"
    },
    {
      targetZh: "纤维系列双列大圆角卡片",
      targetEn: "Rounded Fiber Feature Card",
      radius: "20px",
      border: "0px none",
      shadow: "none",
      extra: "overflow: hidden · background: #FFFFFF",
      cssSnippet: "background: #FFFFFF; border-radius: 20px; overflow: hidden;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "墨绿主胶囊按钮",
      targetEn: "Forest-Green Pill CTA",
      restBg: "#034638",
      restBorder: "#034638",
      restColor: "#FFF6EA",
      hoverBg: "#0B6651",
      hoverBorder: "#0B6651",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".op-btn { background: #034638; color: #FFF6EA; border-radius: 9999px; transition: background-color 180ms ease; }\n.op-btn:hover { background: #0B6651; }"
    },
    {
      targetZh: "品类切换线框胶囊",
      targetEn: "Filter Outline Pill",
      restBg: "transparent",
      restBorder: "#034638",
      restColor: "#034638",
      hoverBg: "#034638",
      hoverBorder: "#034638",
      hoverColor: "#FFF6EA",
      transition: "180ms ease",
      cssSnippet: ".op-pill { background: transparent; color: #034638; border: 1px solid #034638; border-radius: 9999px; transition: all 180ms ease; }\n.op-pill:hover { background: #034638; color: #FFF6EA; }"
    }
  ]
};
