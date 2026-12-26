import type { CatalogScrapedData } from "@/core/design-md";

export const spotheroScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1152px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://spothero.com/",
      desktopImg: "/catalog/spothero/pages/home-desktop.webp",
      mobileImg: "/catalog/spothero/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "清爽白底品牌顶栏",
          nameEn: "Clean White Utility Navbar",
          layoutZh: "单行白顶栏",
          layoutEn: "Simple Bar",
          noteZh: "高度 64px（移动 108px），左侧放置皇家蓝 SpotHero 标志，右侧精简排布帮助、商业与登录入口。",
          noteEn: "64px crisp white header featuring the royal-blue SpotHero wordmark left and clean utility links right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.15 },
            mobile: { topPct: 0, heightPct: 1.34 }
          }
        },
        {
          index: "02",
          nameZh: "停车检索首屏与三步卖点",
          nameEn: "Parking Hero & 3-Step Ease",
          layoutZh: "左搜右图加列",
          layoutEn: "Hero + 3-Col",
          noteZh: "纯白底左列放置 40px Plus Jakarta Sans 标题与简洁检索表单，右列配生活场景照；下方紧接三枚蓝橙扁平插画图标。",
          noteEn: "Crisp white hero pairing a 40px Plus Jakarta Sans headline and booking search beside lifestyle imagery above 3 benefit columns.",
          bounds: {
            desktop: { topPct: 1.15, heightPct: 17.8 },
            mobile: { topPct: 1.34, heightPct: 11.45 }
          }
        },
        {
          index: "03",
          nameZh: "千万车主信赖数据背书",
          nameEn: "Driver Trust Proof Band",
          layoutZh: "左图右文案",
          layoutEn: "2-Col Proof",
          noteZh: "浅灰冷底（#F6F7F9）上以真实司机照片、五星口碑数值与蓝色 Learn More 按钮建立本地服务信任。",
          noteEn: "Cool #F6F7F9 surface pairing driver photography, rating metrics, and a royal-blue #1271EB Learn More action.",
          bounds: {
            desktop: { topPct: 18.95, heightPct: 10.33 },
            mobile: { topPct: 12.79, heightPct: 8.27 }
          }
        },
        {
          index: "04",
          nameZh: "多场景停车城市图卡墙",
          nameEn: "Parking Use-Case Photo Grid",
          layoutZh: "四列圆角图卡",
          layoutEn: "4-Col Cards",
          noteZh: "按机场、活动场馆、通勤与市区四类场景横向展示压暗圆角摄影卡片；移动端纵向全幅展开。",
          noteEn: "Rounded photographic cards covering airport, event, monthly, and city parking; stacks vertically into tall cards on mobile.",
          bounds: {
            desktop: { topPct: 29.28, heightPct: 12.18 },
            mobile: { topPct: 21.06, heightPct: 19.55 }
          }
        },
        {
          index: "05",
          nameZh: "三步极速预订图标流程",
          nameEn: "Search-to-Booked 3 Steps",
          layoutZh: "三列步骤图",
          layoutEn: "3-Col Steps",
          noteZh: "白底居中排布搜索、比价、扫码入场三步扁平线框图标，色彩克制清爽。",
          noteEn: "Centered 3-step illustrated flow (Search, Compare, Park) using clean cobalt-blue and slate iconography.",
          bounds: {
            desktop: { topPct: 41.46, heightPct: 9.26 },
            mobile: { topPct: 40.61, heightPct: 8.26 }
          }
        },
        {
          index: "06",
          nameZh: "保障承诺与 App 扫码下载",
          nameEn: "Coverage Proof & App Promo",
          layoutZh: "双段图文分栏",
          layoutEn: "Split Banners",
          noteZh: "先后以暖调笑容人像说明订单保障与客服支持，紧接着手持手机实拍引导双端应用下载。",
          noteEn: "Warm portrait highlighting reservation guarantees followed by an in-hand mobile app showcase with store badges.",
          bounds: {
            desktop: { topPct: 50.72, heightPct: 20.65 },
            mobile: { topPct: 48.87, heightPct: 18.91 }
          }
        },
        {
          index: "07",
          nameZh: "合作场馆标志与多栏页脚",
          nameEn: "Venues Strip & Sitemap Footer",
          layoutZh: "徽标加多列脚",
          layoutEn: "Logos + Footer",
          noteZh: "浅灰底整齐陈列 United Center、Madison Square Garden 等单色场馆徽标，底部收束 100M+ 预订量与清晰多栏站点地图。",
          noteEn: "Monochrome venue partner logos (United Center, TD Garden, Oracle Park) leading into a structured multi-column sitemap footer.",
          bounds: {
            desktop: { topPct: 71.37, heightPct: 28.63 },
            mobile: { topPct: 67.78, heightPct: 32.22 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "spothero-sec-01",
      index: "01",
      nameZh: "清爽白底品牌顶栏",
      nameEn: "Crisp White Brand Header",
      selector: "<header>",
      bbox: "1440 × 64px (y: 0px)",
      img: "/catalog/spothero/sections/01-header.webp",
      noteZh: "64px 纯白顶栏，皇家蓝（#1271EB）SpotHero 字标醒目克制，无边框冗余装饰。",
      noteEn: "64px pure white bar anchored by the bold royal-blue SpotHero wordmark and minimal utility links."
    },
    {
      id: "spothero-sec-02",
      index: "02",
      nameZh: "停车检索首屏与三步卖点",
      nameEn: "Hero Search & 3-Step Ease",
      selector: "<section>",
      bbox: "1440 × 840px (y: 64px)",
      img: "/catalog/spothero/sections/02-section.webp",
      noteZh: "40px Plus Jakarta Sans 半粗主标配简洁圆角检索栏与明亮出行人像，亲和实用。",
      noteEn: "40px semi-bold Plus Jakarta Sans headline paired with crisp input search controls and bright commuter imagery."
    },
    {
      id: "spothero-sec-03",
      index: "03",
      nameZh: "千万车主信赖数据背书",
      nameEn: "Driver Trust Proof Panel",
      selector: "<section>",
      bbox: "1440 × 573px (y: 1052px)",
      img: "/catalog/spothero/sections/03-section.webp",
      noteZh: "浅雾灰（#F6F7F9）背景承载实拍司机肖像与 6px 圆角皇家蓝 Learn More 主钮。",
      noteEn: "Cool #F6F7F9 backdrop balancing human photography against a clean 6px #1271EB button."
    },
    {
      id: "spothero-sec-04",
      index: "04",
      nameZh: "多场景停车城市图卡墙",
      nameEn: "Parking Scenario Photo Cards",
      selector: "<section>",
      bbox: "1440 × 676px (y: 1625px)",
      img: "/catalog/spothero/sections/04-section.webp",
      noteZh: "整齐圆角摄影卡片分列机场、场馆与通勤场景，暗角文字反差清晰易读。",
      noteEn: "Rounded scenario cards for airports, events, and cities with clean bottom gradient scrims for white labels."
    },
    {
      id: "spothero-sec-05",
      index: "05",
      nameZh: "三步极速预订图标流程",
      nameEn: "3-Step Booking Icon Flow",
      selector: "<section>",
      bbox: "1440 × 514px (y: 2301px)",
      img: "/catalog/spothero/sections/05-section.webp",
      noteZh: "三列轻量矢量线框插画清晰讲解查位、比价、入场极速体验。",
      noteEn: "3-column line-art workflow diagram guiding drivers from search to parked in seconds."
    },
    {
      id: "spothero-sec-06",
      index: "06",
      nameZh: "保障承诺与客服支持分栏",
      nameEn: "Reservation Guarantee Split",
      selector: "<section>",
      bbox: "1440 × 573px (y: 2815px)",
      img: "/catalog/spothero/sections/06-section.webp",
      noteZh: "温暖人像与简练清单结合，消除出行预订顾虑。",
      noteEn: "Trust-focused split band pairing friendly photography with clear booking guarantee bullets."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白全局主画布",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "72.2%"
    },
    {
      roleZh: "冷雾灰辅助区块底",
      roleEn: "Cool Mist Surface",
      cssVar: "--brand-surface",
      hex: "#F6F7F9",
      share: "22.8%"
    },
    {
      roleZh: "纯黑主阅读标题墨色",
      roleEn: "Obsidian Headline Ink",
      cssVar: "--brand-ink",
      hex: "#000000",
      share: "3.0%"
    },
    {
      roleZh: "皇家蓝品牌核心强调",
      roleEn: "SpotHero Royal Blue",
      cssVar: "--brand-accent",
      hex: "#1271EB",
      share: "0.5%"
    },
    {
      roleZh: "浅蓝灰边框分割线",
      roleEn: "Slate Hairline Border",
      cssVar: "--brand-border",
      hex: "#E1E6EC",
      share: "0.5%"
    },
    {
      roleZh: "雾钢蓝次级辅助说明",
      roleEn: "Muted Steel Copy",
      cssVar: "--brand-muted",
      hex: "#537495",
      share: "0.5%"
    },
    {
      roleZh: "深石板灰图标辅助色",
      roleEn: "Deep Slate Icon Ink",
      cssVar: "--brand-elevated",
      hex: "#26323C",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Plus Jakarta Sans",
      freeAlternative: "Plus Jakarta Sans",
      size: "40px",
      weight: "600",
      lineHeight: "55px (1.38)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 40px; font-weight: 600; line-height: 1.38; color: #000000;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Plus Jakarta Sans",
      freeAlternative: "Plus Jakarta Sans",
      size: "32px",
      weight: "600",
      lineHeight: "48px (1.50)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 32px; font-weight: 600; line-height: 1.5; color: #000000;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Plus Jakarta Sans",
      freeAlternative: "Plus Jakarta Sans",
      size: "20px",
      weight: "600",
      lineHeight: "30px (1.50)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 20px; font-weight: 600; line-height: 1.5; color: #000000;"
    },
    {
      level: "Body & Nav",
      detectedFamily: "Plus Jakarta Sans",
      freeAlternative: "Inter",
      size: "16px",
      weight: "500",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 500; line-height: 1.5; color: #26323C;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "皇家蓝微圆角主按钮（Learn More）",
      targetEn: "Royal Blue Primary CTA",
      radius: "6px",
      border: "1px solid #1271EB",
      shadow: "none",
      extra: "height: 40px · padding: 0 32px · bg #1271EB",
      cssSnippet:
        "height: 40px; padding: 0 32px; border-radius: 6px; background: #1271EB; color: #FFFFFF; border: 1px solid #1271EB; font-size: 15px; font-weight: 600;"
    },
    {
      targetZh: "多场景圆角停车摄影卡片",
      targetEn: "Scenario Photo Card",
      radius: "12px",
      border: "none",
      shadow: "none",
      extra: "clean photo + bottom dark scrim",
      cssSnippet:
        "border-radius: 12px; overflow: hidden; box-shadow: none;"
    },
    {
      targetZh: "极简浅雾灰分割框",
      targetEn: "Mist Container Divider",
      radius: "8px",
      border: "1px solid #E1E6EC",
      shadow: "none",
      extra: "background: #F6F7F9",
      cssSnippet:
        "background: #F6F7F9; border: 1px solid #E1E6EC; border-radius: 8px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "皇家蓝核心操作钮（Learn More）",
      targetEn: "Royal Blue CTA",
      restBg: "#1271EB",
      restBorder: "#1271EB",
      restColor: "#FFFFFF",
      hoverBg: "#0D5CC4",
      hoverBorder: "#0D5CC4",
      hoverColor: "#FFFFFF",
      transition: "160ms ease",
      cssSnippet:
        ".sh-btn-primary { background: #1271EB; color: #FFFFFF; border-radius: 6px; transition: background-color 160ms ease; }\n.sh-btn-primary:hover { background: #0D5CC4; }"
    },
    {
      targetZh: "浅底次级描边链接按钮",
      targetEn: "Slate Outline Link Button",
      restBg: "#FFFFFF",
      restBorder: "#CBD4DE",
      restColor: "#26323C",
      hoverBg: "#F6F7F9",
      hoverBorder: "#1271EB",
      hoverColor: "#1271EB",
      transition: "160ms ease",
      cssSnippet:
        ".sh-btn-outline { background: #FFFFFF; color: #26323C; border: 1px solid #CBD4DE; border-radius: 6px; transition: all 160ms ease; }\n.sh-btn-outline:hover { background: #F6F7F9; border-color: #1271EB; color: #1271EB; }"
    }
  ]
};
