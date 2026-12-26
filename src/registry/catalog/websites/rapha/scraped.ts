import type { CatalogScrapedData } from "@/core/design-md";

export const raphaScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1376px",
  pages: [
    {
      id: "home",
      titleZh: "骑行首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.rapha.cc/",
      desktopImg: "/catalog/rapha/pages/home-desktop.webp",
      mobileImg: "/catalog/rapha/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "通告条与手写徽标顶栏",
          nameEn: "Announcement & Script Header",
          layoutZh: "双层极简顶栏",
          layoutEn: "2-Tier Light Nav",
          noteZh: "110px 白底通栏顶栏含细窄顶部通告条、居中手写体 Rapha 标志与精简主导航链接。",
          noteEn: "110px light header pairing a slim announcement strip with the centered handwritten Rapha script mark.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.42 },
            mobile: { topPct: 0, heightPct: 1.91 }
          }
        },
        {
          index: "02",
          nameZh: "骑行大片全幅首屏",
          nameEn: "Full-Bleed Cycling Hero",
          layoutZh: "全幅纪实主屏",
          layoutEn: "Full-Bleed Hero",
          noteZh: "低饱和纪实摄影铺满全宽，底部居中排布 48px 粗体大写副标题与纤细文字行动入口。",
          noteEn: "Full-bleed editorial peloton portrait framing bold 48px condensed uppercase type along the lower third.",
          bounds: {
            desktop: { topPct: 2.42, heightPct: 17.81 },
            mobile: { topPct: 1.91, heightPct: 9.91 }
          }
        },
        {
          index: "03",
          nameZh: "新品四列棚拍货架",
          nameEn: "New In 4-Column Shelf",
          layoutZh: "四列棚拍商品",
          layoutEn: "4-Col Studio Row",
          noteZh: "统一 #F2F2F2 灰棚背景陈列四等列骑行服模特图，底部配极简品名、色块圆点与价格。",
          noteEn: "Four-column apparel shelf on uniform #F2F2F2 studio backdrops with crisp product titles and color dots.",
          bounds: {
            desktop: { topPct: 20.23, heightPct: 17.08 },
            mobile: { topPct: 11.82, heightPct: 14.94 }
          }
        },
        {
          index: "04",
          nameZh: "三大核心品类硬切屏",
          nameEn: "3-Column Category Feature",
          layoutZh: "三列满幅大图",
          layoutEn: "3-Col Full Bleed",
          noteZh: "零缝隙或极窄缝隙横排 Jerseys、Jackets、Bibs 三幅深色面料特写摄影与居中白字入口。",
          noteEn: "Edge-to-edge editorial trio spotlighting Jerseys, Jackets & Gilets, and Bibs & Tights with white labels.",
          bounds: {
            desktop: { topPct: 37.31, heightPct: 14.23 },
            mobile: { topPct: 26.76, heightPct: 30.3 }
          }
        },
        {
          index: "05",
          nameZh: "骑行俱乐部主题横幅",
          nameEn: "Rapha Cycling Club Banner",
          layoutZh: "全幅俱乐部屏",
          layoutEn: "Full-Width Story",
          noteZh: "逆光山路双人骑行宽幅大片承托俱乐部权益标题与双线简约链接。",
          noteEn: "Golden-hour mountain ride panorama introducing Rapha Cycling Club membership benefits and links.",
          bounds: {
            desktop: { topPct: 51.54, heightPct: 17.85 },
            mobile: { topPct: 57.06, heightPct: 9.95 }
          }
        },
        {
          index: "06",
          nameZh: "杂志故事四列资讯墙",
          nameEn: "Latest Stories Editorial Row",
          layoutZh: "四列杂志图文",
          layoutEn: "4-Col Magazine",
          noteZh: "高反差彩色海报与黑白纪实摄影并列呈现四篇品牌故事，保持锐利直角与精炼摘要。",
          noteEn: "Sharp-cornered four-column editorial row mixing bold poster graphics with monochrome ride reportage.",
          bounds: {
            desktop: { topPct: 69.39, heightPct: 16.63 },
            mobile: { topPct: 67.01, heightPct: 13.09 }
          }
        },
        {
          index: "07",
          nameZh: "浅灰极简新闻与页脚",
          nameEn: "Minimalist Sitemap Footer",
          layoutZh: "浅底多列页脚",
          layoutEn: "Light Footer",
          noteZh: "纯白底色上配极细水平分割线，左置邮件订阅与应用入口，右侧展开服务与地区切换。",
          noteEn: "Restrained white footer divided by 1px rules, pairing newsletter signup with clean service columns.",
          bounds: {
            desktop: { topPct: 86.02, heightPct: 13.98 },
            mobile: { topPct: 80.1, heightPct: 19.9 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "rapha-sec-01",
      index: "01",
      nameZh: "通告与居中徽标顶栏",
      nameEn: "Strip & Centered Script Header",
      selector: "<header>",
      bbox: "1440 × 110px (y: 0px)",
      img: "/catalog/rapha/sections/01-header.webp",
      noteZh: "110px 白底双层顶栏，居中手写体 Rapha 徽标留白舒展，导航克制干净。",
      noteEn: "110px two-tier header centering the signature Rapha script logo with generous whitespace."
    },
    {
      id: "rapha-sec-02",
      index: "02",
      nameZh: "骑行纪实首屏主视觉",
      nameEn: "Editorial Cycling Hero",
      selector: "<div>",
      bbox: "1440 × 810px (y: 110px)",
      img: "/catalog/rapha/sections/02-div.webp",
      noteZh: "职业车手肖像全幅铺展，以紧致大号无衬线体压住底端构图。",
      noteEn: "Full-bleed rider portrait anchored by bold condensed white display typography."
    },
    {
      id: "rapha-sec-03",
      index: "03",
      nameZh: "新品四列棚拍陈列",
      nameEn: "New In Studio Product Shelf",
      selector: "<section>",
      bbox: "1440 × 777px (y: 920px)",
      img: "/catalog/rapha/sections/03-section.webp",
      noteZh: "统一 #F2F2F2 灰棚底衬托四列修身骑行服，文字精炼居中且零卡片边框。",
      noteEn: "Uniform #F2F2F2 studio grid presenting four cycling apparel items with borderless typography."
    },
    {
      id: "rapha-sec-04",
      index: "04",
      nameZh: "核心品类三列特写",
      nameEn: "3-Column Apparel Categories",
      selector: "<section>",
      bbox: "1440 × 647px (y: 1697px)",
      img: "/catalog/rapha/sections/04-section.webp",
      noteZh: "暗调布料褶皱与剪影三联画，白字标题与下划线快捷链接悬浮下方。",
      noteEn: "Moody textile photography trio topped with clean uppercase labels and underlined shop triggers."
    },
    {
      id: "rapha-sec-05",
      index: "05",
      nameZh: "俱乐部全景叙事横幅",
      nameEn: "Cycling Club Panorama",
      selector: "<section>",
      bbox: "1440 × 812px (y: 2344px)",
      img: "/catalog/rapha/sections/05-section.webp",
      noteZh: "暖调逆光山路双骑大片横贯全屏，传达高端骑行社群归属感。",
      noteEn: "Wide sunlit mountain road panorama evoking premium cycling club culture and craft."
    },
    {
      id: "rapha-sec-06",
      index: "06",
      nameZh: "杂志故事四列资讯墙",
      nameEn: "Latest Stories 4-Col Grid",
      selector: "<section>",
      bbox: "1440 × 756px (y: 3156px)",
      img: "/catalog/rapha/sections/06-section.webp",
      noteZh: "海报设计与纪实黑白并置，零圆角杂志画幅彰显出版物美学。",
      noteEn: "Sharp-cornered magazine row combining vibrant campaign posters with classic black-and-white imagery."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白画廊主画布",
      roleEn: "Gallery Pure White",
      cssVar: "--rapha-canvas",
      hex: "#FFFFFF",
      share: "42.0%"
    },
    {
      roleZh: "统一影棚商品灰衬底",
      roleEn: "Studio Backdrop Gray",
      cssVar: "--rapha-surface",
      hex: "#F2F2F2",
      share: "51.5%"
    },
    {
      roleZh: "纯粹曜石黑文字主色",
      roleEn: "Obsidian Print Ink",
      cssVar: "--rapha-ink",
      hex: "#000000",
      share: "4.2%"
    },
    {
      roleZh: "次级中性灰说明文字",
      roleEn: "Editorial Muted Gray",
      cssVar: "--rapha-muted",
      hex: "#595959",
      share: "1.3%"
    },
    {
      roleZh: "极细水平分隔描边",
      roleEn: "Hairline Rule Border",
      cssVar: "--rapha-border",
      hex: "#DCDCDC",
      share: "0.6%"
    },
    {
      roleZh: "经典节日限量暖橙点缀",
      roleEn: "Festive Campaign Orange",
      cssVar: "--rapha-accent",
      hex: "#D95D24",
      share: "0.4%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "tradeGothic20",
      freeAlternative: "Archivo",
      size: "48px",
      weight: "700",
      lineHeight: "57.6px (1.20)",
      tracking: "0.05em",
      cssSnippet:
        'font-family: "Archivo", sans-serif; font-size: 48px; font-weight: 700; line-height: 1.2; letter-spacing: 0.05em; text-transform: uppercase; color: #FFFFFF;'
    },
    {
      level: "H2 Section",
      detectedFamily: "tradeGothic20",
      freeAlternative: "Archivo",
      size: "36px",
      weight: "700",
      lineHeight: "43.2px (1.20)",
      tracking: "0.04em",
      cssSnippet:
        'font-family: "Archivo", sans-serif; font-size: 36px; font-weight: 700; line-height: 1.2; letter-spacing: 0.04em; text-transform: uppercase; color: #000000;'
    },
    {
      level: "Product Title",
      detectedFamily: "trade-gothic-next",
      freeAlternative: "Work Sans",
      size: "14px",
      weight: "400",
      lineHeight: "18.2px (1.30)",
      tracking: "0px",
      cssSnippet:
        'font-family: "Work Sans", sans-serif; font-size: 14px; font-weight: 400; line-height: 1.3; color: #000000;'
    },
    {
      level: "Editorial Meta",
      detectedFamily: "trade-gothic-next",
      freeAlternative: "Work Sans",
      size: "13px",
      weight: "400",
      lineHeight: "18px (1.38)",
      tracking: "0.02em",
      cssSnippet:
        'font-family: "Work Sans", sans-serif; font-size: 13px; font-weight: 400; line-height: 1.38; letter-spacing: 0.02em; color: #595959;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "零圆角杂志摄影画幅",
      targetEn: "Sharp-Cornered Photo Frame",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "background: #F2F2F2",
      cssSnippet: "border-radius: 0px; border: none; box-shadow: none; background: #F2F2F2;"
    },
    {
      targetZh: "极简下划线行动链接",
      targetEn: "Underlined Editorial Link",
      radius: "0px",
      border: "1px solid #000000",
      shadow: "none",
      extra: "text-underline-offset: 4px",
      cssSnippet:
        "display: inline-block; padding-bottom: 2px; border-bottom: 1px solid #000000; font-size: 13px; letter-spacing: 0.04em;"
    },
    {
      targetZh: "双层白底居中徽标顶栏",
      targetEn: "Centered Logo Light Header",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 110px",
      cssSnippet: "height: 110px; background: #FFFFFF; color: #000000; border: none;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "商品卡片下划线文字链",
      targetEn: "Editorial Shop Trigger",
      restBg: "transparent",
      restBorder: "#000000",
      restColor: "#000000",
      hoverBg: "transparent",
      hoverBorder: "#595959",
      hoverColor: "#595959",
      transition: "color 180ms ease, opacity 180ms ease",
      cssSnippet:
        ".rapha-link { color: #000000; border-bottom: 1px solid #000000; transition: opacity 180ms ease; }\n.rapha-link:hover { opacity: 0.65; }"
    },
    {
      targetZh: "白字摄影覆盖行动钮",
      targetEn: "Inverse Hero Text Link",
      restBg: "transparent",
      restBorder: "#FFFFFF",
      restColor: "#FFFFFF",
      hoverBg: "#FFFFFF",
      hoverBorder: "#FFFFFF",
      hoverColor: "#000000",
      transition: "background-color 200ms ease, color 200ms ease",
      cssSnippet:
        ".rapha-hero-btn { color: #FFFFFF; border: 1px solid #FFFFFF; transition: all 200ms ease; }\n.rapha-hero-btn:hover { background: #FFFFFF; color: #000000; }"
    }
  ]
};
