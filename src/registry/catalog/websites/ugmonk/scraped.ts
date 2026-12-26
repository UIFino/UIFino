import type { CatalogScrapedData } from "@/core/design-md";

export const ugmonkScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-01",
  containerMaxWidth: "1360px",
  pages: [
    {
      id: "home",
      titleZh: "商城首页",
      titleEn: "Storefront Home",
      path: "/",
      url: "https://ugmonk.com/",
      desktopImg: "/catalog/ugmonk/pages/home-desktop.webp",
      mobileImg: "/catalog/ugmonk/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "砖红促销条与暖白字标顶栏",
          nameEn: "Brick Promo & Wordmark Nav",
          layoutZh: "红条配白顶栏",
          layoutEn: "Promo + White Bar",
          noteZh: "41px #BA2B20 砖红倒计时通告条下接 66px 清爽顶栏，左置宽字距 `UGMONK` 大写字标，居中五组器物分类，右置美元与购物袋。",
          noteEn: "41px #BA2B20 countdown bar above a 66px header pairing the spaced `UGMONK` wordmark, 5 category links, and `USD $` bag.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.12 },
            mobile: { topPct: 0, heightPct: 1.28 }
          }
        },
        {
          index: "02",
          nameZh: "胡桃木暗调首屏与三礼盒",
          nameEn: "Walnut Hero & 3 Gift Kits",
          layoutZh: "暗木配三礼盒",
          layoutEn: "Walnut + 3 Kits",
          noteZh: "深胡桃木纸卡盒特写首屏配媒体背书灰绿带，下接三列大画幅礼盒卡与 #363B2F 深森林绿纸卡包阶梯折扣选配台。",
          noteEn: "Moody walnut Analog tray hero and press strip above 3 gift cards and a #363B2F forest-olive 6-card pack configurator.",
          bounds: {
            desktop: { topPct: 1.12, heightPct: 25.38 },
            mobile: { topPct: 1.28, heightPct: 35.39 }
          }
        },
        {
          index: "03",
          nameZh: "四类入口与十六宫畅销榜",
          nameEn: "4 Categories & 4x4 Sellers",
          layoutZh: "四类配十六格",
          layoutEn: "4-Cat + 4x4 Grid",
          noteZh: "四张暖光桌面分类图后展开 4×4 十六宫格畅销器物矩阵，统一采用无框 #F1EEE4 暖沙底座，底部由琥珀黄横钮收束。",
          noteEn: "4 category tiles leading into a calm 4x4 #F1EEE4 warm-sand Best Sellers grid crowned by a #FEBD1A `Shop All` bar.",
          bounds: {
            desktop: { topPct: 26.5, heightPct: 26.76 },
            mobile: { topPct: 36.67, heightPct: 25.83 }
          }
        },
        {
          index: "04",
          nameZh: "平摊笔记本口碑墙与工坊",
          nameEn: "Layflat Banner, Proof & HQ",
          layoutZh: "大片配晒图墙",
          layoutEn: "Banners + 4-Review",
          noteZh: "平摊装订笔记本大片、十五万用户真实手持晒图四联卡，以及宾夕法尼亚自家仓库打包纪实横幅。",
          noteEn: "Full-bleed Layflat Notebook banner, 4-up customer photo testimonials, and a Pennsylvania warehouse fulfillment band.",
          bounds: {
            desktop: { topPct: 53.26, heightPct: 21.74 },
            mobile: { topPct: 62.5, heightPct: 16.5 }
          }
        },
        {
          index: "05",
          nameZh: "新品画廊主理人手记与页脚",
          nameEn: "New Arrivals, Story & Foot",
          layoutZh: "新品配手记底",
          layoutEn: "Arrivals + Founder",
          noteZh: "新品横向画廊下方，左置创始人工作室肖像、右叙十八年独立打磨初心，最后落入 #D5DED3 鼠尾草浅绿页脚。",
          noteEn: "New Arrivals row and 2-column founder portrait letter (`18 Years Obsessing`) above 3 trust icons and #D5DED3 sage footer.",
          bounds: {
            desktop: { topPct: 75.0, heightPct: 25.0 },
            mobile: { topPct: 79.0, heightPct: 21.0 }
          }
        }
      ]
    },
    {
      id: "analog",
      titleZh: "桌面套装",
      titleEn: "Starter Kits",
      path: "/collections/analog-kits",
      url: "https://ugmonk.com/collections/analog-kits",
      desktopImg: "/catalog/ugmonk/pages/analog-desktop.webp",
      mobileImg: "/catalog/ugmonk/pages/analog-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "促销红条与字标全局顶栏",
          nameEn: "Promo Strip & Wordmark Bar",
          layoutZh: "红条配白顶栏",
          layoutEn: "Promo + White Bar",
          noteZh: "107px 顶部双层导航与下方胡桃木书写窄横幅自然衔接。",
          noteEn: "107px dual-row header opening onto a warm close-up banner of handwritten Analog cards.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.68 },
            mobile: { topPct: 0, heightPct: 2.22 }
          }
        },
        {
          index: "02",
          nameZh: "手写横幅与九宫套装矩阵",
          nameEn: "Banner & 3x3 Kit Showcase",
          layoutZh: "横幅配九宫格",
          layoutEn: "Banner + 3x3 Kits",
          noteZh: "3×3 九宫格暖沙方卡陈列胡桃木卡座、铝合金长条架与活页本套装，每卡附 `#E2EBE1` 浅绿起步价胶囊。",
          noteEn: "3x3 #F1EEE4 warm-sand grid comparing Walnut, Aluminum, and Discbound kits with `#E2EBE1` sage `From $51` pills.",
          bounds: {
            desktop: { topPct: 2.68, heightPct: 65.71 },
            mobile: { topPct: 2.22, heightPct: 67.44 }
          }
        },
        {
          index: "03",
          nameZh: "纸上思考桌面大片与页脚",
          nameEn: "Paper Philosophy & Footer",
          layoutZh: "大片配鼠尾底",
          layoutEn: "Photo CTA + Foot",
          noteZh: "`Think Better on Paper` 实木圆桌俯拍大片配琥珀黄按钮，底部衔接鼠尾草浅绿四列页脚。",
          noteEn: "`Think Better on Paper` walnut-desk banner (#FEBD1A CTA) above the #D5DED3 sage newsletter and 4-column footer.",
          bounds: {
            desktop: { topPct: 68.39, heightPct: 31.61 },
            mobile: { topPct: 69.66, heightPct: 30.34 }
          }
        }
      ]
    },
    {
      id: "product",
      titleZh: "单品详情",
      titleEn: "Product Detail",
      path: "/products/analog-starter-kit",
      url: "https://ugmonk.com/products/analog-starter-kit",
      desktopImg: "/catalog/ugmonk/pages/product-desktop.webp",
      mobileImg: "/catalog/ugmonk/pages/product-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "砖红通告与全局商城顶栏",
          nameEn: "Sale Banner & Store Topbar",
          layoutZh: "红条配白顶栏",
          layoutEn: "Promo + White Bar",
          noteZh: "107px 顶栏下方紧跟细字号面包屑路径。",
          noteEn: "107px header followed immediately by clean `Home / Analog Daily Focus Kit` breadcrumbs.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.99 },
            mobile: { topPct: 0, heightPct: 0.84 }
          }
        },
        {
          index: "02",
          nameZh: "胡桃木主图与四档套装选配",
          nameEn: "Walnut Gallery & Kit Picker",
          layoutZh: "左主图右选配",
          layoutEn: "Gallery + Kit Spec",
          noteZh: "左侧竖排八张缩略图配胡桃木卡座棚拍主图，右栏提供三种材质色块、四档卡片周期套装单选框与琥珀黄加购通栏按钮。",
          noteEn: "8-thumb studio gallery beside wood/metal finish swatches, 4 kit-tier radio cards, and a full-width #FEBD1A `Add to cart` CTA.",
          bounds: {
            desktop: { topPct: 0.99, heightPct: 15.99 },
            mobile: { topPct: 0.84, heightPct: 17.14 }
          }
        },
        {
          index: "03",
          nameZh: "六十秒演示视频搭售与匠心",
          nameEn: "60s Video, Cross-Sell & Craft",
          layoutZh: "视频配三原则",
          layoutEn: "Video + 3 Pillars",
          noteZh: "主理人六十秒实拍讲解视频、用户晒图、五列同系配件搭售，以及“少而精、经久耐用、细节执念”三列制物原则。",
          noteEn: "60-second founder demo video, photo reviews, 5-up cross-sell row, and 3 `The Ugmonk Way` craft principles.",
          bounds: {
            desktop: { topPct: 16.98, heightPct: 33.02 },
            mobile: { topPct: 17.98, heightPct: 22.02 }
          }
        },
        {
          index: "04",
          nameZh: "四点八分买家长评流与页脚",
          nameEn: "4.8-Star Reviews & Footer",
          layoutZh: "评分条配长评",
          layoutEn: "4.8 Bar + Reviews",
          noteZh: "`4.8 ★` 星级分布条与实拍买家秀缩略图下方，平铺二十条真实认证购买评价，文末接浅灰绿页脚。",
          noteEn: "`4.8` star histogram and buyer photo grid above 20 verified customer reviews and the #D5DED3 sage footer.",
          bounds: {
            desktop: { topPct: 50.0, heightPct: 50.0 },
            mobile: { topPct: 40.0, heightPct: 60.0 }
          }
        }
      ]
    },
    {
      id: "about",
      titleZh: "品牌故事",
      titleEn: "Our Story",
      path: "/pages/about",
      url: "https://ugmonk.com/pages/about",
      desktopImg: "/catalog/ugmonk/pages/about-desktop.webp",
      mobileImg: "/catalog/ugmonk/pages/about-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "砖红通告与全局字标顶栏",
          nameEn: "Sale Banner & Wordmark Nav",
          layoutZh: "红条配白顶栏",
          layoutEn: "Promo + White Bar",
          noteZh: "107px 顶栏开启俯拍设计师切割垫手稿首屏。",
          noteEn: "107px header above an overhead designer cutting-mat hero photograph.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.01 },
            mobile: { topPct: 0, heightPct: 2.31 }
          }
        },
        {
          index: "02",
          nameZh: "渔夫寓言与不融资独立长信",
          nameEn: "Fisherman Parable & Essay",
          layoutZh: "窄栏居中长信",
          layoutEn: "Centered Essay",
          noteZh: "560px 居中衬线窄栏讲述渔夫与银行家寓言，阐明十七年零风投、四人小团队专注耐用品的品牌哲学，配 `Now, Go Fish →` 按钮。",
          noteEn: "Centered 560px editorial parable explaining Ugmonk's zero-VC, 4-person craft philosophy above a #FEBD1A `Now, Go Fish →` pill.",
          bounds: {
            desktop: { topPct: 2.01, heightPct: 42.99 },
            mobile: { topPct: 2.31, heightPct: 40.69 }
          }
        },
        {
          index: "03",
          nameZh: "红谷仓总部实拍与代表作",
          nameEn: "Red-Barn HQ & Best Sellers",
          layoutZh: "谷仓照配五卡",
          layoutEn: "HQ Photos + 5-Up",
          noteZh: "宾夕法尼亚木石红谷仓工作室实拍画廊下方，陈列五款当家胡桃木与黄铜桌面代表作。",
          noteEn: "Downingtown red-barn studio photo carousel followed by a 5-card Best Sellers showcase.",
          bounds: {
            desktop: { topPct: 45.0, heightPct: 31.32 },
            mobile: { topPct: 43.0, heightPct: 25.45 }
          }
        },
        {
          index: "04",
          nameZh: "本土发货横幅与鼠尾草页脚",
          nameEn: "PA Fulfillment & Sage Foot",
          layoutZh: "仓库配鼠尾底",
          layoutEn: "Warehouse + Foot",
          noteZh: "仓库纸箱实拍横幅衔接 `#D5DED3` 浅灰绿订阅与四列导航页脚。",
          noteEn: "`Designed and Shipped in Pennsylvania` banner above the #D5DED3 newsletter and 4-column footer.",
          bounds: {
            desktop: { topPct: 76.32, heightPct: 23.68 },
            mobile: { topPct: 68.45, heightPct: 31.55 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "ugmonk-sec-01",
      index: "01",
      nameZh: "砖红促销横条与宽字距字标栏",
      nameEn: "Brick Sale Bar & Spaced Wordmark Nav",
      selector: "<header>",
      bbox: "1440 × 107px (y: 0px)",
      img: "/catalog/ugmonk/sections/01-header.webp",
      noteZh: "41px #BA2B20 砖红活动条搭配 66px 暖白导航栏，左置几何无衬线宽字距 `UGMONK` 字标。",
      noteEn: "107px dual header combining a 41px #BA2B20 sale banner with a 66px nav bar and `USD $` selector."
    },
    {
      id: "ugmonk-sec-02",
      index: "02",
      nameZh: "深胡桃木纸卡盒光影大片首屏",
      nameEn: "Moody Walnut Card-Tray Hero",
      selector: "<section>",
      bbox: "1440 × 915px (y: 107px)",
      img: "/catalog/ugmonk/sections/02-section.webp",
      noteZh: "温润实木桌面翻动纸卡特写衬托 48px 古典衬线大标题，底部紧贴《华尔街日报》《连线》灰绿背书条。",
      noteEn: "Warm walnut studio photography framing 48px `Albra Book` serif display copy above a #636251 press-logo bar."
    },
    {
      id: "ugmonk-sec-03",
      index: "03",
      nameZh: "深森林绿纸卡套装阶梯选配台",
      nameEn: "#363B2F Forest-Olive Pack Configurator",
      selector: "<section>",
      bbox: "1440 × 940px (y: 2290px)",
      img: "/catalog/ugmonk/sections/03-section.webp",
      noteZh: "#363B2F 深橄榄绿通栏顶部置四档数量切换器，下方一字排开六款不同内页格式纸卡包与浅绿价格钮。",
      noteEn: "#363B2F olive band featuring 1/3/6/12-pack quantity tabs above 6 ruled/dotted card-refill tiles."
    },
    {
      id: "ugmonk-sec-04",
      index: "04",
      nameZh: "暖沙灰底座畅销器物四列矩阵",
      nameEn: "#F1EEE4 Warm-Sand Best Sellers Grid",
      selector: "<section>",
      bbox: "1440 × 940px (y: 4500px)",
      img: "/catalog/ugmonk/sections/04-section.webp",
      noteZh: "在 #F8F6EF 亚麻底上铺开无描边 #F1EEE4 暖沙商品方图，展示黄铜沙漏、金属笔与木质旅行盒。",
      noteEn: "4-column #F1EEE4 sand product tiles highlighting the 15-Minute Hourglass, Ugmonk Pen, and Walnut Travel Case."
    },
    {
      id: "ugmonk-sec-05",
      index: "05",
      nameZh: "十五万用户手持晒图与仓库大片",
      nameEn: "150,000+ Customer Photos & PA Warehouse",
      selector: "<section>",
      bbox: "1440 × 940px (y: 6710px)",
      img: "/catalog/ugmonk/sections/05-section.webp",
      noteZh: "上半部为四张真实读者手持纸卡生活照与感言，下半部切入宾夕法尼亚自有仓库打包纪实摄影。",
      noteEn: "4-column authentic customer portrait cards above a full-bleed Pennsylvania fulfillment banner."
    },
    {
      id: "ugmonk-sec-06",
      index: "06",
      nameZh: "鼠尾草浅灰绿订阅与四列页脚",
      nameEn: "#D5DED3 Sage-Mist Newsletter Footer",
      selector: "<footer>",
      bbox: "1440 × 613px (y: 8923px)",
      img: "/catalog/ugmonk/sections/06-footer.webp",
      noteZh: "柔和舒缓的 #D5DED3 鼠尾草灰绿通栏，上方引导七万八千名订阅读者邮件通讯，下方分列四组商城导航。",
      noteEn: "Calming #D5DED3 sage footer pairing the 78,000-subscriber `5 Things I'm Digging` signup with 4 sitemap columns."
    }
  ],
  measuredColors: [
    {
      roleZh: "未漂白亚麻纸暖米画布",
      roleEn: "Unbleached Linen Cream Canvas",
      cssVar: "--ugmonk-canvas",
      hex: "#F8F6EF",
      share: "74.8%"
    },
    {
      roleZh: "单品棚拍图暖沙灰底座",
      roleEn: "Warm Sand Product Pedestal",
      cssVar: "--ugmonk-surface",
      hex: "#F1EEE4",
      share: "11.2%"
    },
    {
      roleZh: "套装专区深森林橄榄绿",
      roleEn: "Forest Olive Bundle Band",
      cssVar: "--ugmonk-olive",
      hex: "#363B2F",
      share: "5.4%"
    },
    {
      roleZh: "页脚与价格胶囊鼠尾草绿",
      roleEn: "Sage-Mist Footer & Pill",
      cssVar: "--ugmonk-sage",
      hex: "#D5DED3",
      share: "4.3%"
    },
    {
      roleZh: "主行动点暖赭石琥珀黄",
      roleEn: "Warm Ochre Primary CTA",
      cssVar: "--ugmonk-ochre",
      hex: "#FEBD1A",
      share: "2.2%"
    },
    {
      roleZh: "浓黑衬线标题与正文字",
      roleEn: "Rich Ink Serif & Body",
      cssVar: "--ugmonk-ink",
      hex: "#010101",
      share: "2.1%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Display",
      detectedFamily: "Albra Book Regular",
      freeAlternative: "Fraunces",
      size: "48px",
      weight: "400",
      lineHeight: "57.6px (1.20)",
      tracking: "-1.44px (-0.03em)",
      cssSnippet:
        'font-family: "Fraunces", Georgia, serif; font-size: 48px; font-weight: 400; line-height: 1.2; letter-spacing: -0.03em; color: #010101;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Albra Book Regular",
      freeAlternative: "Fraunces",
      size: "36px",
      weight: "400",
      lineHeight: "43px (1.19)",
      tracking: "-1.08px (-0.03em)",
      cssSnippet:
        'font-family: "Fraunces", Georgia, serif; font-size: 36px; font-weight: 400; line-height: 1.19; letter-spacing: -0.03em; color: #010101;'
    },
    {
      level: "Product & Body",
      detectedFamily: "GT Pressura Standard",
      freeAlternative: "DM Sans",
      size: "15px",
      weight: "400",
      lineHeight: "22.5px (1.50)",
      tracking: "0.01em",
      cssSnippet:
        'font-family: "DM Sans", system-ui, sans-serif; font-size: 15px; font-weight: 400; line-height: 1.5; color: #2B2A27;'
    },
    {
      level: "Badges & Prices",
      detectedFamily: "GT Pressura Standard",
      freeAlternative: "IBM Plex Mono",
      size: "12px",
      weight: "600",
      lineHeight: "16px (1.33)",
      tracking: "0.04em",
      cssSnippet:
        'font-family: "IBM Plex Mono", ui-monospace, monospace; font-size: 12px; font-weight: 600; letter-spacing: 0.04em; text-transform: uppercase;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "琥珀黄加购与畅销主按钮（Add to cart →）",
      targetEn: "Warm Ochre 8px Primary CTA",
      radius: "8px",
      border: "none",
      shadow: "none",
      extra: "height: 45px · #010101 black ink",
      cssSnippet:
        "height: 45px; padding: 0 28px; border-radius: 8px; background: #FEBD1A; color: #010101; font-size: 15px; font-weight: 500;"
    },
    {
      targetZh: "鼠尾草浅绿单品价格胶囊（$59 →）",
      targetEn: "Sage-Mint Price Action Pill",
      radius: "6px",
      border: "none",
      shadow: "none",
      extra: "width: 184px · height: 42px · #E2EBE1 fill",
      cssSnippet:
        "height: 42px; padding: 0 18px; border-radius: 6px; background: #E2EBE1; color: #010101; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "无描边暖沙灰单品棚拍底座",
      targetEn: "Borderless #F1EEE4 Product Tile",
      radius: "8px",
      border: "none",
      shadow: "none",
      extra: "aspect: ~4:5 · natural warm-sand ground",
      cssSnippet:
        "border-radius: 8px; background: #F1EEE4; overflow: hidden;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "琥珀黄主行动按钮（Shop All Best Sellers →）",
      targetEn: "Ochre 8px Primary Button",
      restBg: "#FEBD1A",
      restBorder: "transparent",
      restColor: "#010101",
      hoverBg: "#E8A90C",
      hoverBorder: "transparent",
      hoverColor: "#010101",
      transition: "background-color 180ms ease, transform 180ms ease",
      cssSnippet:
        ".ugmonk-btn-ochre { background: #FEBD1A; color: #010101; border-radius: 8px; transition: background-color 180ms ease; }\n.ugmonk-btn-ochre:hover { background: #E8A90C; }"
    },
    {
      targetZh: "鼠尾草浅绿商品价格钮（From $51 →）",
      targetEn: "Sage-Mint Price Pill",
      restBg: "#E2EBE1",
      restBorder: "transparent",
      restColor: "#010101",
      hoverBg: "#CFE0CD",
      hoverBorder: "transparent",
      hoverColor: "#010101",
      transition: "background-color 180ms ease",
      cssSnippet:
        ".ugmonk-price-pill { background: #E2EBE1; color: #010101; border-radius: 6px; transition: background-color 180ms ease; }\n.ugmonk-price-pill:hover { background: #CFE0CD; }"
    },
    {
      targetZh: "森林绿专区数量切换卡（12 packs）",
      targetEn: "Olive Pack-Size Selector",
      restBg: "transparent",
      restBorder: "#565D4C",
      restColor: "#F8F6EF",
      hoverBg: "#F8F6EF",
      hoverBorder: "#F8F6EF",
      hoverColor: "#010101",
      transition: "all 150ms ease",
      cssSnippet:
        ".ugmonk-pack-tab { border: 1px solid #565D4C; color: #F8F6EF; border-radius: 7px; transition: all 150ms ease; }\n.ugmonk-pack-tab:hover { background: #F8F6EF; color: #010101; }"
    }
  ]
};
