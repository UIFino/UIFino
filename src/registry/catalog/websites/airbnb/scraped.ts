import type { CatalogScrapedData } from "@/core/design-md";

export const airbnbScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-01",
  containerMaxWidth: "1360px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.airbnb.com/",
      desktopImg: "/catalog/airbnb/pages/home-desktop.webp",
      mobileImg: "/catalog/airbnb/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "立体分类图标与品牌顶栏",
          nameEn: "3D Category Tabs & Brand Navbar",
          layoutZh: "左标中类右钮",
          layoutEn: "Logo + 3D Tabs",
          noteZh: "实测高度 80px，左侧 Rausch 珊瑚红 Bélo 徽标，居中排列微物化立体分类图标（All / Homes / Hotels / Experiences / Services），右侧为 Become a host 入口。",
          noteEn: "80px height pairing the Rausch Bélo mark left, tactile 3D category tabs center, and host/account controls right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 3.22 },
            mobile: { topPct: 0, heightPct: 1.19 }
          }
        },
        {
          index: "02",
          nameZh: "居中三段式大胶囊搜索与体验圆角横廊",
          nameEn: "Pill Search Bar & Experience Carousels",
          layoutZh: "胶囊框加图廊",
          layoutEn: "Pill + Photo Rows",
          noteZh: "1px #DDDDDD 细框大胶囊按 Where / When / Who 分段并配珊瑚红圆形搜索钮，下方展开目的地与在地体验双排圆角实拍卡片。",
          noteEn: "3-segment Where/When/Who pill search bar with coral round CTA above destination and local experience shelves.",
          bounds: {
            desktop: { topPct: 3.22, heightPct: 33.78 },
            mobile: { topPct: 1.19, heightPct: 18.81 }
          }
        },
        {
          index: "03",
          nameZh: "七列高密度精选房源与热门体验书架",
          nameEn: "7-Column Trending & Guest-Favorite Shelves",
          layoutZh: "七列摄影卡架",
          layoutEn: "7-Col Photo Grid",
          noteZh: "规整铺陈 7 列无边框 20px 圆角实拍房源与体验卡片，左上叠白底 Trending / Guest favorite 徽章与双行价格评分注脚。",
          noteEn: "Frameless 20px-rounded 7-column listing shelves topped with frosted Trending and Guest favorite badges.",
          bounds: {
            desktop: { topPct: 37, heightPct: 32.5 },
            mobile: { topPct: 20, heightPct: 67 }
          }
        },
        {
          index: "04",
          nameZh: "灵感度假索引与 #F7F7F7 三栏页脚",
          nameEn: "Future Getaways & #F7F7F7 Footer",
          layoutZh: "六列索引三栏",
          layoutEn: "6-Col + Sitemap",
          noteZh: "暖灰 #F7F7F7 容器上部提供分类度假目的地六列索引，下部规整排布 Support / Hosting / Airbnb 三栏链接与版权栏。",
          noteEn: "Warm #F7F7F7 footer pairing a 6-column getaway index with Support, Hosting, and Airbnb directories.",
          bounds: {
            desktop: { topPct: 69.5, heightPct: 30.5 },
            mobile: { topPct: 87, heightPct: 13 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "精选房源",
      titleEn: "Homes",
      path: "/homes",
      url: "https://www.airbnb.com/homes",
      desktopImg: "/catalog/airbnb/pages/pricing-desktop.webp",
      mobileImg: "/catalog/airbnb/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "Homes 频道激活态顶栏",
          nameEn: "Homes Active Category Navbar",
          layoutZh: "左标中类右钮",
          layoutEn: "Shared Header",
          noteZh: "实测高度 80px，底部黑色指示横线锚定 Homes 独立房源视图。",
          noteEn: "80px height highlighting the active 3D Homes category tab.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.64 },
            mobile: { topPct: 0, heightPct: 1.43 }
          }
        },
        {
          index: "02",
          nameZh: "胶囊搜索栏与跨城精选民宿货架",
          nameEn: "Pill Search & Multi-City Home Shelves",
          layoutZh: "胶囊加七列架",
          layoutEn: "Pill + 7-Col Grid",
          noteZh: "围绕大阪、巴黎精品酒店、京都町屋、曼谷与新宿公寓展开 7 列无边框圆角摄影墙，统一双行价格评分注脚。",
          noteEn: "7-column borderless rounded photo shelves spanning Osaka, Paris hotels, Kyoto townhouses, and Shinjuku stays.",
          bounds: {
            desktop: { topPct: 1.64, heightPct: 82.86 },
            mobile: { topPct: 1.43, heightPct: 82.57 }
          }
        },
        {
          index: "03",
          nameZh: "灵感度假矩阵与三栏暖灰页脚",
          nameEn: "Getaways Index & 3-Column Footer",
          layoutZh: "六列索引三栏",
          layoutEn: "Getaways + Footer",
          noteZh: "延续 #F7F7F7 浅暖灰高信任度多列收口架构。",
          noteEn: "Consistent #F7F7F7 getaway tabs and 3-column support/hosting sitemap.",
          bounds: {
            desktop: { topPct: 84.5, heightPct: 15.5 },
            mobile: { topPct: 84, heightPct: 16 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "在地体验",
      titleEn: "Experiences",
      path: "/experiences",
      url: "https://www.airbnb.com/experiences",
      desktopImg: "/catalog/airbnb/pages/changelog-desktop.webp",
      mobileImg: "/catalog/airbnb/pages/changelog-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "Experiences 热气球图标激活顶栏",
          nameEn: "Experiences Active Navbar",
          layoutZh: "左标中类右钮",
          layoutEn: "Shared Header",
          noteZh: "实测高度 80px，热气球立体图标高亮当前在地体验频道。",
          noteEn: "80px height highlighting the 3D hot-air-balloon Experiences tab.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.21 },
            mobile: { topPct: 0, heightPct: 1.81 }
          }
        },
        {
          index: "02",
          nameZh: "立体玩法分类卡与 Airbnb Originals 严选架",
          nameEn: "3D Theme Tiles & Originals Carousels",
          layoutZh: "立体卡加严选",
          layoutEn: "3D Tiles + Shelves",
          noteZh: "顶部 10 枚立体玩法方卡（Hidden gems / Taste the city）领起相扑观摩、金缮工艺与金羽标 Originals 独家体验。",
          noteEn: "10 tactile theme tiles above sumo, kintsugi craft, and feather-badged Airbnb Originals carousels.",
          bounds: {
            desktop: { topPct: 2.21, heightPct: 76.79 },
            mobile: { topPct: 1.81, heightPct: 79.19 }
          }
        },
        {
          index: "03",
          nameZh: "灵感度假矩阵与三栏暖灰页脚",
          nameEn: "Getaways Index & 3-Column Footer",
          layoutZh: "六列索引三栏",
          layoutEn: "Getaways + Footer",
          noteZh: "底部统一收束至 #F7F7F7 暖灰多列目录与币种语言栏。",
          noteEn: "Shared #F7F7F7 getaway links, 3-column directory, and currency/locale bar.",
          bounds: {
            desktop: { topPct: 79, heightPct: 21 },
            mobile: { topPct: 81, heightPct: 19 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "成为房东",
      titleEn: "Airbnb It",
      path: "/host/homes",
      url: "https://www.airbnb.com/host/homes",
      desktopImg: "/catalog/airbnb/pages/docs-desktop.webp",
      mobileImg: "/catalog/airbnb/pages/docs-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "极简徽标与珊瑚红开店顶栏",
          nameEn: "Minimal Host Onboarding Topbar",
          layoutZh: "左徽标右主钮",
          layoutEn: "Mark + Coral Pill",
          noteZh: "高度 80px，仅保留左侧 Bélo 符号与右侧高饱和 Rausch 珊瑚红 Get started 胶囊按钮，消除分心。",
          noteEn: "80px height stripping away browse links to focus strictly on the Bélo symbol and coral Get started pill.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.04 },
            mobile: { topPct: 0, heightPct: 0.76 }
          }
        },
        {
          index: "02",
          nameZh: "等轴测微缩住宅首屏与收益估算地图",
          nameEn: "Isometric Home Hero & Earnings Map",
          layoutZh: "微缩屋加地图",
          layoutEn: "3D House + Map",
          noteZh: "居中大字配精细双层庭院微缩建筑模型，下方双栏联动滑块实时计算 ¥205,604 预估收益与周边房源地图标价。",
          noteEn: "Centered headline over a 3D cutaway house model, followed by an interactive slider and live neighborhood rate map.",
          bounds: {
            desktop: { topPct: 1.04, heightPct: 36.96 },
            mobile: { topPct: 0.76, heightPct: 33.24 }
          }
        },
        {
          index: "03",
          nameZh: "三步开店指引、联合房东肖像与安心保障",
          nameEn: "3-Step Onboarding, Co-Hosts & AirCover",
          layoutZh: "三步加四肖像",
          layoutEn: "3 Steps + Co-Hosts",
          noteZh: "三列图标拆解牌照与上架步骤，四张暖白圆角卡呈现真实高分联合房东肖像，辅以六宫格房东保障说明。",
          noteEn: "3-column onboarding steps, 4 portrait cards of top-rated Co-Hosts, and a 6-point host protection grid.",
          bounds: {
            desktop: { topPct: 38, heightPct: 33 },
            mobile: { topPct: 34, heightPct: 36 }
          }
        },
        {
          index: "04",
          nameZh: "暖灰法规问答区与三栏全局页脚",
          nameEn: "Warm-Gray FAQ Band & Global Footer",
          layoutZh: "问答带加页脚",
          layoutEn: "FAQ + 3-Col Footer",
          noteZh: "在 #F7F7F7 暖灰底上详解短租牌照分类与常见疑问，平滑衔接收尾三行动钮与全站页脚。",
          noteEn: "Answers licensing and fee questions on a #F7F7F7 surface before closing with 3 action buttons and footer.",
          bounds: {
            desktop: { topPct: 71, heightPct: 29 },
            mobile: { topPct: 70, heightPct: 30 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "airbnb-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 80px (y: 0px)",
      img: "/catalog/airbnb/sections/01-header.webp",
      nameZh: "立体微物化分类导航顶栏",
      nameEn: "Tactile 3D Category Navigation Header",
      noteZh: "实测高度 80px，左侧 Rausch 珊瑚红徽标，中央五枚立体微缩图标（地球、小屋、行李车、热气球、服务铃），右侧房东入口。",
      noteEn: "Measured 80px top bar pairing the Rausch Bélo mark with 5 tactile 3D category icons and Become a host."
    },
    {
      id: "airbnb-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 820px (y: 80px)",
      img: "/catalog/airbnb/sections/02-hero.webp",
      nameZh: "三段式胶囊搜索栏与在地体验首屏",
      nameEn: "3-Segment Pill Search & Experiences Stage",
      noteZh: "居中大圆角胶囊以 1px #DDDDDD 竖线切分地点、日期、人数并嵌珊瑚红搜索圆钮，下方铺开两排高饱和实拍卡片。",
      noteEn: "1px #DDDDDD bordered pill search bar with coral search CTA above two crisp photographic carousels."
    },
    {
      id: "airbnb-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 820px (y: 900px)",
      img: "/catalog/airbnb/sections/03-section.webp",
      nameZh: "七列 Guest Favorite 房源实拍卡片墙",
      nameEn: "7-Column Guest-Favorite Listing Grid",
      noteZh: "20px 大圆角照片无外框直落纯白底，左上叠半透明白底口碑胶囊，下方严格限制在两行标题与晚均价评分。",
      noteEn: "Frameless 20px-rounded listing photos with frosted Guest favorite pills and clean 2-line price/rating metadata."
    },
    {
      id: "airbnb-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 820px (/pricing y: 900px)",
      img: "/catalog/airbnb/sections/04-section.webp",
      nameZh: "跨城建筑与旅拍主题横向书架",
      nameEn: "Cross-City Stays & Boutique Shelves",
      noteZh: "统一圆角比例与 24px 行距维持极高浏览密度而毫不杂乱，把全部色彩让位给目的地实景。",
      noteEn: "Uniform card proportions and airy gutters sustain high browsing density while letting destination photos shine."
    },
    {
      id: "airbnb-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 840px (/docs y: 80px)",
      img: "/catalog/airbnb/sections/05-pricing-tiers.webp",
      nameZh: "房东招募等轴测微缩建筑首屏",
      nameEn: "Host Onboarding Isometric House Hero",
      noteZh: "大面积纯白留白烘托双层木石玻璃微缩住宅模型，展现消费平台温暖可亲的品牌调性。",
      noteEn: "Generous pure-white breathing room framing a detailed isometric cutaway home on /host/homes."
    },
    {
      id: "airbnb-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 760px (y: 1728px)",
      img: "/catalog/airbnb/sections/06-footer.webp",
      nameZh: "灵感目的地索引与暖灰三栏页脚",
      nameEn: "Inspiration Getaways & #F7F7F7 Footer",
      noteZh: "#F7F7F7 浅暖灰底面上半部为六列热门度假地标签切换，下半部为三栏支持目录与无障碍隐私标识。",
      noteEn: "Warm #F7F7F7 surface combining a 6-column getaway tab matrix with 3 sitemap columns and privacy controls."
    }
  ],
  measuredColors: [
    {
      roleZh: "主页面与卡片网格画布",
      roleEn: "Canvas Pure White",
      cssVar: "--brand-c1",
      hex: "#FFFFFF",
      share: "60.0%"
    },
    {
      roleZh: "页脚与柔和分区容器底色",
      roleEn: "Surface Warm Gray",
      cssVar: "--brand-c2",
      hex: "#F7F7F7",
      share: "30.6%"
    },
    {
      roleZh: "胶囊搜索栏描边与分区细线",
      roleEn: "Hairline Border",
      cssVar: "--brand-c3",
      hex: "#DDDDDD",
      share: "4.8%"
    },
    {
      roleZh: "次级深炭强调按钮底",
      roleEn: "Charcoal Action Fill",
      cssVar: "--brand-c4",
      hex: "#282828",
      share: "3.0%"
    },
    {
      roleZh: "主标题、地名与强对比文字",
      roleEn: "Primary Ink",
      cssVar: "--brand-c5",
      hex: "#222222",
      share: "1.0%"
    },
    {
      roleZh: "副文案、价格晚数与页脚链接",
      roleEn: "Muted Ink",
      cssVar: "--brand-c6",
      hex: "#6C6C6C",
      share: "0.4%"
    },
    {
      roleZh: "圆形搜索主按钮与品牌徽标",
      roleEn: "Rausch Brand Accent",
      cssVar: "--brand-c7",
      hex: "#DA1249",
      share: "0.2%"
    }
  ],
  measuredTypography: [
    {
      level: "H2 Section",
      detectedFamily: "Airbnb Cereal VF",
      freeAlternative: "Plus Jakarta Sans",
      size: "22px",
      weight: "600",
      lineHeight: "26px (1.18)",
      tracking: "-0.44px",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 22px; font-weight: 600; line-height: 26px; letter-spacing: -0.44px; color: #222222;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Airbnb Cereal VF",
      freeAlternative: "Plus Jakarta Sans",
      size: "15px",
      weight: "500",
      lineHeight: "19px (1.27)",
      tracking: "0px",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 15px; font-weight: 500; line-height: 19px; color: #222222;"
    },
    {
      level: "Body / Meta",
      detectedFamily: "Airbnb Cereal VF",
      freeAlternative: "DM Sans",
      size: "14px",
      weight: "400",
      lineHeight: "20px (1.43)",
      tracking: "0px",
      cssSnippet: "font-family: \"DM Sans\", sans-serif; font-size: 14px; font-weight: 400; line-height: 20px; color: #6C6C6C;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "居中三段式大胶囊搜索框",
      targetEn: "3-Segment Pill Search Bar",
      radius: "9999px",
      border: "1px solid #DDDDDD",
      shadow: "0 3px 12px rgba(0,0,0,0.08)",
      extra: "height: 66px · bg: #FFFFFF · embedded 48px coral CTA",
      cssSnippet: "height: 66px; border-radius: 9999px; background: #FFFFFF; border: 1px solid #DDDDDD; box-shadow: 0 3px 12px rgba(0,0,0,0.08);"
    },
    {
      targetZh: "无外框大圆角房源实拍图卡",
      targetEn: "Listing Card Photo",
      radius: "20px",
      border: "none",
      shadow: "none",
      extra: "20px radius · 1:0.95 aspect · borderless on #FFFFFF",
      cssSnippet: "border-radius: 20px; overflow: hidden; background: #F7F7F7;"
    },
    {
      targetZh: "浅暖灰多列灵感与目录页脚",
      targetEn: "Warm Gray Footer Matrix",
      radius: "0px",
      border: "1px solid #DDDDDD",
      shadow: "none",
      extra: "#F7F7F7 surface · 6-col getaways + 3-col sitemap",
      cssSnippet: "background: #F7F7F7; border-top: 1px solid #DDDDDD; padding: 48px 0;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "搜索胶囊分段悬停态",
      targetEn: "Search Pill Segment",
      restBg: "#FFFFFF",
      restBorder: "#DDDDDD",
      restColor: "#222222",
      hoverBg: "#EBEBEB",
      hoverBorder: "#DDDDDD",
      hoverColor: "#222222",
      transition: "180ms cubic-bezier(0.2, 0.8, 0.2, 1)",
      cssSnippet: ".airbnb-seg { background: #FFFFFF; color: #222222; border-radius: 9999px; transition: background-color 180ms cubic-bezier(0.2,0.8,0.2,1); }\n.airbnb-seg:hover { background: #EBEBEB; }"
    },
    {
      targetZh: "圆形搜索主按钮悬停加深珊瑚红",
      targetEn: "Primary Rausch Search CTA",
      restBg: "#FF385C",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#DA1249",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "180ms cubic-bezier(0.2, 0.8, 0.2, 1)",
      cssSnippet: ".airbnb-cta { background: #FF385C; color: #FFFFFF; border-radius: 9999px; transition: background-color 180ms cubic-bezier(0.2,0.8,0.2,1); }\n.airbnb-cta:hover { background: #DA1249; }"
    }
  ]
};
