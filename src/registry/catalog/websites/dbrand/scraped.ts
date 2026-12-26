import type { CatalogScrapedData } from "@/core/design-md";

export const dbrandScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "商城首页",
      titleEn: "Home",
      path: "/",
      url: "https://dbrand.com/",
      desktopImg: "/catalog/dbrand/pages/home-desktop.webp",
      mobileImg: "/catalog/dbrand/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯黑紧凑单行主导航",
          nameEn: "Pure Black Global Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高 80px，#000000 纯黑顶栏左置纯白 dbrand 字标，中部精简系列导航，右侧排布搜索、账户与购物车。",
          noteEn: "80px stark black header aligning the white dbrand wordmark, compact category links, and crisp utility icons.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.37 },
            mobile: { topPct: 0, heightPct: 1.1 }
          }
        },
        {
          index: "02",
          nameZh: "旗舰折叠屏保护壳暗场首屏",
          nameEn: "iPhone Duo Hero Carousel",
          layoutZh: "左图右文卡",
          layoutEn: "Hero Carousel",
          noteZh: "圆角 #141414 深框左置纯白产品方图，右侧排布 #FFBB00 等宽副标、大号白标与亮黄 SHOP DUO 按钮。",
          noteEn: "Dark rounded slide uniting an isolated white hardware cutout with a yellow eyebrow, bold heading, and #FFBB00 CTA.",
          bounds: {
            desktop: { topPct: 1.37, heightPct: 12.13 },
            mobile: { topPct: 1.1, heightPct: 9.9 }
          }
        },
        {
          index: "03",
          nameZh: "热门设备白底橱窗四列架",
          nameEn: "Popular Devices 4-Col Shelf",
          layoutZh: "白卡四列排",
          layoutEn: "4-Col Shelf",
          noteZh: "高对比纯白圆角方卡孤立展示 Switch 2、iPhone、Galaxy 与 AirPods，暗底配白字与直白短评。",
          noteEn: "Luminous white square product tiles popping cleanly off pure black with concise witty hardware copy below.",
          bounds: {
            desktop: { topPct: 13.5, heightPct: 11.0 },
            mobile: { topPct: 11.0, heightPct: 9.0 }
          }
        },
        {
          index: "04",
          nameZh: "全球两千三百万用户晒单墙",
          nameEn: "Social Proof Review Carousel",
          layoutZh: "图文晒单墙",
          layoutEn: "Social Carousel",
          noteZh: "横向滑动真实买家开箱摄影与社媒原声卡片，延续极黑底面强化社群信任感。",
          noteEn: "Scrolling strip of authentic buyer photos and social callouts framed cleanly in dark neutral cards.",
          bounds: {
            desktop: { topPct: 24.5, heightPct: 10.7 },
            mobile: { topPct: 20.0, heightPct: 10.0 }
          }
        },
        {
          index: "05",
          nameZh: "壳膜与游戏配件分类货架",
          nameEn: "Cases, Gaming, Skins & More",
          layoutZh: "多行白卡墙",
          layoutEn: "Category Rows",
          noteZh: "连续陈列保护壳、主机套件、钢化膜、贴膜与周边五组高密度白底橱窗商品滑轨。",
          noteEn: "Stacked dark-ground shelves highlighting Cases, Gaming, Screen Protectors, Skins, and collector Artifacts.",
          bounds: {
            desktop: { topPct: 35.2, heightPct: 46.8 },
            mobile: { topPct: 30.0, heightPct: 38.0 }
          }
        },
        {
          index: "06",
          nameZh: "黑黄撞色订阅与多列页脚",
          nameEn: "Black & Yellow Brand Footer",
          layoutZh: "暗底黄标脚",
          layoutEn: "Dark Footer",
          noteZh: "极黑底面配亮黄订阅按钮、高亮栏目头、全机型快捷索引矩阵与支付徽标完整收尾。",
          noteEn: "Structured obsidian footer anchored by #FFBB00 newsletter CTA, yellow directory headers, and payment icons.",
          bounds: {
            desktop: { topPct: 82.0, heightPct: 18.0 },
            mobile: { topPct: 68.0, heightPct: 32.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "dbrand-sec-01",
      index: "01",
      nameZh: "纯黑紧凑单行主导航",
      nameEn: "Pure Black Global Header",
      selector: "<header>",
      bbox: "1440 × 80px (y: 0px)",
      img: "/catalog/dbrand/sections/01-header.webp",
      noteZh: "高 80px，极黑底板整齐呈现 dbrand 字标与核心品类。",
      noteEn: "80px black top bar uniting the white dbrand logo, product links, and utility icons."
    },
    {
      id: "dbrand-sec-02",
      index: "02",
      nameZh: "iPhone Duo 黑黄首屏轮播",
      nameEn: "iPhone Duo Hero Stage",
      selector: "<section>",
      bbox: "1440 × 710px (y: 80px)",
      img: "/catalog/dbrand/sections/02-hero.webp",
      noteZh: "左侧白底孤立折叠壳与右侧亮黄按钮形成凌厉对比。",
      noteEn: "Dark rounded frame pairing an isolated product cutout with crisp copy and a #FFBB00 button."
    },
    {
      id: "dbrand-sec-03",
      index: "03",
      nameZh: "热门设备纯白橱窗四列",
      nameEn: "Popular Devices Shelf",
      selector: "<section>",
      bbox: "1440 × 640px (y: 790px)",
      img: "/catalog/dbrand/sections/03-devices.webp",
      noteZh: "四张发光白卡整齐聚焦主流手机、掌机与耳机品类。",
      noteEn: "Four high-contrast white tiles spotlighting Switch 2, iPhone, Galaxy, and AirPods."
    },
    {
      id: "dbrand-sec-04",
      index: "04",
      nameZh: "全球买家晒单社媒横轨",
      nameEn: "Global Customer Wall",
      selector: "<section>",
      bbox: "1440 × 630px (y: 1430px)",
      img: "/catalog/dbrand/sections/04-social.webp",
      noteZh: "真实用户开箱照片与推文原话直陈 2300 万用户背书。",
      noteEn: "Authentic buyer photography and quote tiles validating 23M+ global customers."
    },
    {
      id: "dbrand-sec-05",
      index: "05",
      nameZh: "保护壳系列高对比货架",
      nameEn: "Cases Showcase Row",
      selector: "<section>",
      bbox: "1440 × 740px (y: 2060px)",
      img: "/catalog/dbrand/sections/05-cases.webp",
      noteZh: "极简白底壳体特写延续整站黑黄陈列韵律。",
      noteEn: "Clean product showcase framing flagship transparent and rugged cases on pure white."
    },
    {
      id: "dbrand-sec-06",
      index: "06",
      nameZh: "黑黄撞色全机型目录页脚",
      nameEn: "Yellow-Accented Footer",
      selector: "<footer>",
      bbox: "1440 × 1048px (y: 4800px)",
      img: "/catalog/dbrand/sections/06-footer.webp",
      noteZh: "高亮琥珀黄标题组织海量设备索引、订阅框与支付图标。",
      noteEn: "Comprehensive obsidian footer organizing device directories with punchy #FFBB00 headers."
    }
  ],
  measuredColors: [
    {
      roleZh: "极致纯黑底色",
      roleEn: "Pure Obsidian Black",
      cssVar: "--brand-black",
      hex: "#000000",
      share: "56.8%"
    },
    {
      roleZh: "深炭黑主画布",
      roleEn: "Deep Neutral Canvas",
      cssVar: "--brand-canvas",
      hex: "#0A0A0A",
      share: "40.3%"
    },
    {
      roleZh: "工业琥珀黄强调",
      roleEn: "Robot Yellow Accent",
      cssVar: "--brand-accent",
      hex: "#FFBB00",
      share: "1.5%"
    },
    {
      roleZh: "暗灰卡片与描边",
      roleEn: "Surface Panel Gray",
      cssVar: "--brand-surface",
      hex: "#141414",
      share: "1.3%"
    },
    {
      roleZh: "纯白橱窗方卡底",
      roleEn: "Vitrined White Tile",
      cssVar: "--brand-white",
      hex: "#FFFFFF",
      share: "0.5%"
    },
    {
      roleZh: "中性灰说明文字",
      roleEn: "Muted Neutral Gray",
      cssVar: "--brand-muted",
      hex: "#9A9A9A",
      share: "0.4%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Replica",
      freeAlternative: "Space Grotesk",
      size: "36px",
      weight: "500",
      lineHeight: "40px (1.11)",
      tracking: "-0.01em",
      cssSnippet: 'font-family: "Space Grotesk", system-ui, sans-serif; font-size: 36px; font-weight: 500; line-height: 1.11; color: #FFFFFF;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Replica",
      freeAlternative: "Inter",
      size: "24px",
      weight: "500",
      lineHeight: "32px (1.33)",
      tracking: "0px",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 24px; font-weight: 500; line-height: 1.33; color: #FFFFFF;'
    },
    {
      level: "Eyebrow & Meta",
      detectedFamily: "Replica Mono",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "500",
      lineHeight: "18px (1.38)",
      tracking: "0.06em",
      cssSnippet: 'font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 13px; font-weight: 500; letter-spacing: 0.06em; text-transform: uppercase; color: #FFBB00;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "亮黄实心主按钮（SHOP DUO）",
      targetEn: "Yellow Solid Primary CTA",
      radius: "6px",
      border: "0px none",
      shadow: "none",
      extra: "height: 40px · padding: 0 16px",
      cssSnippet: "height: 40px; padding: 0 16px; border-radius: 6px; background: #FFBB00; color: #000000; font-size: 13px; font-weight: 700; text-transform: uppercase;"
    },
    {
      targetZh: "纯白橱窗产品方卡",
      targetEn: "Stark White Product Tile",
      radius: "10px",
      border: "0px none",
      shadow: "none",
      extra: "background: #FFFFFF · aspect: 1/1",
      cssSnippet: "background: #FFFFFF; border-radius: 10px; overflow: hidden;"
    },
    {
      targetZh: "深灰圆角首屏容器",
      targetEn: "Dark Hero Slide Container",
      radius: "12px",
      border: "1px solid #292929",
      shadow: "none",
      extra: "background: #141414 · overflow: hidden",
      cssSnippet: "background: #141414; border: 1px solid #292929; border-radius: 12px; overflow: hidden;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "琥珀黄主行动按钮",
      targetEn: "Robot Yellow Primary CTA",
      restBg: "#FFBB00",
      restBorder: "#FFBB00",
      restColor: "#000000",
      hoverBg: "#FFCC33",
      hoverBorder: "#FFCC33",
      hoverColor: "#000000",
      transition: "150ms ease",
      cssSnippet: ".db-btn { background: #FFBB00; color: #000000; border-radius: 6px; transition: background-color 150ms ease; }\n.db-btn:hover { background: #FFCC33; }"
    },
    {
      targetZh: "圆形白色翻页箭头钮",
      targetEn: "White Circular Nav Control",
      restBg: "#FFFFFF",
      restBorder: "#FFFFFF",
      restColor: "#000000",
      hoverBg: "#FFBB00",
      hoverBorder: "#FFBB00",
      hoverColor: "#000000",
      transition: "150ms ease",
      cssSnippet: ".db-arrow { background: #FFFFFF; color: #000000; border-radius: 9999px; transition: background-color 150ms ease; }\n.db-arrow:hover { background: #FFBB00; }"
    }
  ]
};
