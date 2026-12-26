import type { CatalogScrapedData } from "@/core/design-md";

export const logitechGScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.logitech.com/",
      desktopImg: "/catalog/logitech-g/pages/home-desktop.webp",
      mobileImg: "/catalog/logitech-g/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯净白底品牌顶栏",
          nameEn: "Clean White Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "113px 极简白底顶栏预留呼吸留白，平稳衔接下方深青主视觉。",
          noteEn: "113px crisp white header frame transitioning smoothly into the deep-teal hero.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.69 },
            mobile: { topPct: 0, heightPct: 1.49 }
          }
        },
        {
          index: "02",
          nameZh: "深青主屏与键盘特写",
          nameEn: "Deep Teal Hero Banner",
          layoutZh: "左右图文首屏",
          layoutEn: "Split Hero Band",
          noteZh: "#0D3A38 深森林青满幅幕布搭配 64px 粗体白字标题与机械键盘俯拍实景。",
          noteEn: "Full-bleed #0D3A38 forest-teal stage pairing 64px bold copy with overhead hardware photography.",
          bounds: {
            desktop: { topPct: 1.69, heightPct: 9.97 },
            mobile: { topPct: 1.49, heightPct: 14.13 }
          }
        },
        {
          index: "03",
          nameZh: "重点推荐三栏场景卡",
          nameEn: "Featured Promo Cards",
          layoutZh: "三列圆角图卡",
          layoutEn: "3-Col Media Row",
          noteZh: "白底三栏并排展示平板键盘套装、办公桌面与优惠券活动卡片。",
          noteEn: "Three balanced editorial cards spotlighting tablet folios, desk setups, and store promos.",
          bounds: {
            desktop: { topPct: 11.66, heightPct: 14.25 },
            mobile: { topPct: 15.62, heightPct: 9.6 }
          }
        },
        {
          index: "04",
          nameZh: "热门硬件分类橱窗",
          nameEn: "Popular Hardware Tiles",
          layoutZh: "三列大图橱窗",
          layoutEn: "3-Col Product Row",
          noteZh: "大幅微距拍摄键盘、紫色鼠标与摄像头，凸显工业质感与极简底部标签。",
          noteEn: "Macro photography cards highlighting keyboards, mice, and webcams with minimal captions.",
          bounds: {
            desktop: { topPct: 25.91, heightPct: 10.12 },
            mobile: { topPct: 25.22, heightPct: 7.93 }
          }
        },
        {
          index: "05",
          nameZh: "环保设计深青专题区",
          nameEn: "Sustainability Teal Band",
          layoutZh: "暗青居中专题",
          layoutEn: "Teal Feature Band",
          noteZh: "回归 #0D3A38 深青色调并借 #00FDCF 荧光薄荷绿胶囊按钮强化环保主张。",
          noteEn: "Returns to #0D3A38 forest teal accented by crisp #00FDCF mint pill CTAs.",
          bounds: {
            desktop: { topPct: 36.03, heightPct: 13.85 },
            mobile: { topPct: 33.15, heightPct: 12.43 }
          }
        },
        {
          index: "06",
          nameZh: "全品类硬件矩阵网格",
          nameEn: "Full Category Icon Grid",
          layoutZh: "六列浅灰图格",
          layoutEn: "6-Col Shop Grid",
          noteZh: "规范排布纯白棚拍产品缩略图与 #EAEBED 轻底方块，覆盖办公与影音全品类。",
          noteEn: "Tidy studio-lit product silhouettes housed inside neutral #EAEBED square tiles.",
          bounds: {
            desktop: { topPct: 49.88, heightPct: 12.92 },
            mobile: { topPct: 45.58, heightPct: 10.35 }
          }
        },
        {
          index: "07",
          nameZh: "使用场景三大分流卡",
          nameEn: "Use-Case Discovery Row",
          layoutZh: "三列场景图卡",
          layoutEn: "3-Col Scene Cards",
          noteZh: "以暗调真实人像分别导流商务办公、电竞游戏与教育创作人群。",
          noteEn: "Atmospheric lifestyle photography channeling visitors into business, gaming, and study lines.",
          bounds: {
            desktop: { topPct: 62.8, heightPct: 10.12 },
            mobile: { topPct: 55.93, heightPct: 7.57 }
          }
        },
        {
          index: "08",
          nameZh: "商城保障与超大字标页脚",
          nameEn: "Store Perks & Giant Footer",
          layoutZh: "青黑巨标页脚",
          layoutEn: "Teal Giant Footer",
          noteZh: "承接直营服务说明后进入深青订阅栏，末屏以纯黑超宽品牌字标霸气收口。",
          noteEn: "Pairs direct-store trust points with a teal newsletter band and oversized #000000 wordmark footer.",
          bounds: {
            desktop: { topPct: 72.92, heightPct: 27.08 },
            mobile: { topPct: 63.5, heightPct: 36.5 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "logitech-g-sec-01",
      index: "01",
      nameZh: "深青主视觉与键盘特写",
      nameEn: "Teal Hero Showcase",
      selector: "<section>",
      bbox: "1440 × 667px (y: 113px)",
      img: "/catalog/logitech-g/sections/02-section.webp",
      noteZh: "#0D3A38 深森林青满幅主屏搭配干脆白色大标题与工业级外设特写。",
      noteEn: "Full-bleed #0D3A38 canvas framed with bold white typography and overhead keyboard detail."
    },
    {
      id: "logitech-g-sec-02",
      index: "02",
      nameZh: "三栏重点场景推荐卡",
      nameEn: "Featured Promo Trio",
      selector: "<section>",
      bbox: "1440 × 840px (y: 780px)",
      img: "/catalog/logitech-g/sections/03-section.webp",
      noteZh: "留白充足的白底三列卡片混合真实人像与优惠活动图文。",
      noteEn: "Airy white three-column layout balancing lifestyle shots with crisp promotional cards."
    },
    {
      id: "logitech-g-sec-03",
      index: "03",
      nameZh: "热门外设微距分类卡片",
      nameEn: "Popular Hardware Row",
      selector: "<section>",
      bbox: "1440 × 677px (y: 1733px)",
      img: "/catalog/logitech-g/sections/04-section.webp",
      noteZh: "高辨识度局部微距裁剪让鼠标、键盘与摄像头成为视觉绝对主角。",
      noteEn: "Tight macro framing puts industrial textures of keyboards, mice, and webcams front and center."
    },
    {
      id: "logitech-g-sec-04",
      index: "04",
      nameZh: "可持续设计深青专题区",
      nameEn: "Sustainability Teal Band",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2410px)",
      img: "/catalog/logitech-g/sections/05-div.webp",
      noteZh: "以深青背景配 #00FDCF 荧光薄荷绿胶囊行动钮突出品牌环保叙事。",
      noteEn: "Editorial #0D3A38 sustainability block sharpened by electric #00FDCF mint pill actions."
    },
    {
      id: "logitech-g-sec-05",
      index: "05",
      nameZh: "全品类棚拍产品矩阵",
      nameEn: "Product Category Grid",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3336px)",
      img: "/catalog/logitech-g/sections/06-section.webp",
      noteZh: "六列对称浅灰方格整齐陈列外设白底棚拍图，高效直达产品线。",
      noteEn: "Symmetrical six-column tile grid organizing crisp studio silhouettes for rapid browsing."
    },
    {
      id: "logitech-g-sec-06",
      index: "06",
      nameZh: "深青订阅与超大字标页脚",
      nameEn: "Teal Bar & Giant Footer",
      selector: "<footer>",
      bbox: "1440 × 970px (y: 5718px)",
      img: "/catalog/logitech-g/sections/07-footer.webp",
      noteZh: "深青邮件条与纯黑超宽品牌字标构成极具辨识度的硬件品牌收尾。",
      noteEn: "Deep-teal newsletter strip flowing into a stark #000000 oversized wordmark footer."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白主画布底色",
      roleEn: "Pure White Canvas",
      cssVar: "--lg-canvas",
      hex: "#FFFFFF",
      share: "42.0%"
    },
    {
      roleZh: "标志深森林青主色",
      roleEn: "Deep Forest Teal",
      cssVar: "--lg-teal",
      hex: "#0D3A38",
      share: "14.2%"
    },
    {
      roleZh: "荧光薄荷绿点睛色",
      roleEn: "Electric Mint Accent",
      cssVar: "--lg-mint",
      hex: "#00FDCF",
      share: "2.4%"
    },
    {
      roleZh: "炭黑标题与深色区",
      roleEn: "Charcoal Ink & Base",
      cssVar: "--lg-ink",
      hex: "#1B1B1B",
      share: "17.7%"
    },
    {
      roleZh: "纯黑巨标页脚底色",
      roleEn: "Pure Black Footer",
      cssVar: "--lg-black",
      hex: "#000000",
      share: "9.6%"
    },
    {
      roleZh: "浅灰方格卡片底色",
      roleEn: "Neutral Tile Surface",
      cssVar: "--lg-tile",
      hex: "#EAEBED",
      share: "6.8%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Brown",
      freeAlternative: "DM Sans",
      size: "64px",
      weight: "700",
      lineHeight: "70.4px (1.10)",
      tracking: "-0.03em",
      cssSnippet:
        'font-family: "DM Sans", sans-serif; font-size: 64px; font-weight: 700; line-height: 1.1; letter-spacing: -0.03em; color: #FFFFFF;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Brown",
      freeAlternative: "DM Sans",
      size: "36px",
      weight: "700",
      lineHeight: "39.6px (1.10)",
      tracking: "-0.025em",
      cssSnippet:
        'font-family: "DM Sans", sans-serif; font-size: 36px; font-weight: 700; line-height: 1.1; letter-spacing: -0.025em; color: #1B1B1B;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Brown",
      freeAlternative: "DM Sans",
      size: "14px",
      weight: "400",
      lineHeight: "18.2px (1.30)",
      tracking: "-0.03em",
      cssSnippet:
        'font-family: "DM Sans", sans-serif; font-size: 14px; font-weight: 400; line-height: 1.3; letter-spacing: -0.03em; color: #1B1B1B;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "荧光薄荷绿胶囊按钮",
      targetEn: "Mint Pill Action CTA",
      radius: "60px",
      border: "none",
      shadow: "none",
      extra: "height: 40px · #00FDCF fill",
      cssSnippet:
        "height: 40px; padding: 0 22px; border-radius: 60px; background: #00FDCF; color: #0D3A38; font-weight: 700;"
    },
    {
      targetZh: "浅灰品类矩阵方块",
      targetEn: "Category Square Tile",
      radius: "8px",
      border: "none",
      shadow: "none",
      extra: "background: #EAEBED",
      cssSnippet:
        "padding: 20px; border-radius: 8px; background: #EAEBED; box-shadow: none;"
    },
    {
      targetZh: "微距分类大圆角图卡",
      targetEn: "Macro Product Card",
      radius: "12px",
      border: "none",
      shadow: "none",
      extra: "flat overflow-hidden frame",
      cssSnippet:
        "border-radius: 12px; overflow: hidden; background: #F5F6F8; box-shadow: none;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "荧光薄荷绿胶囊按钮",
      targetEn: "Primary Mint Pill",
      restBg: "#00FDCF",
      restBorder: "transparent",
      restColor: "#0D3A38",
      hoverBg: "#FFFFFF",
      hoverBorder: "transparent",
      hoverColor: "#0D3A38",
      transition: "background-color 180ms ease, color 180ms ease",
      cssSnippet:
        ".lg-btn { background: #00FDCF; color: #0D3A38; border-radius: 60px; transition: background-color 180ms ease; }\n.lg-btn:hover { background: #FFFFFF; }"
    },
    {
      targetZh: "浅灰品类方块卡片",
      targetEn: "Category Tile Hover",
      restBg: "#EAEBED",
      restBorder: "transparent",
      restColor: "#1B1B1B",
      hoverBg: "#D6F5F0",
      hoverBorder: "transparent",
      hoverColor: "#0D3A38",
      transition: "background-color 180ms ease",
      cssSnippet:
        ".lg-tile { background: #EAEBED; border-radius: 8px; }\n.lg-tile:hover { background: #D6F5F0; }"
    }
  ]
};
