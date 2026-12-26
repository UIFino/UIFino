import type { CatalogScrapedData } from "@/core/design-md";

export const polestarScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1376px",
  pages: [
    {
      id: "home",
      titleZh: "品牌首页",
      titleEn: "Home",
      path: "/us/",
      url: "https://www.polestar.com/us/",
      desktopImg: "/catalog/polestar/pages/home-desktop.webp",
      mobileImg: "/catalog/polestar/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "透明瑞士吸顶导航栏",
          nameEn: "Minimal Swiss Navbar",
          layoutZh: "透明单行栏",
          layoutEn: "Minimal Nav Bar",
          noteZh: "高度 60px，无底边透明悬浮于浅灰首屏之上，左侧 Polestar 字标配居中精简车型导航与右侧搜索入口。",
          noteEn: "60px borderless top bar floating over the studio hero with the Polestar wordmark, compact model links, and right utility icons.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.48 },
            mobile: { topPct: 0, heightPct: 1.21 }
          }
        },
        {
          index: "02",
          nameZh: "Polestar 3 满幅棚拍首屏",
          nameEn: "Polestar 3 Studio Hero",
          layoutZh: "左文右车幅",
          layoutEn: "Full-Bleed Hero",
          noteZh: "浅灰棚拍展厅中右侧特写深灰 Polestar 3 车头，左侧 400 字重紧字距标题与 0px 细框直角按钮极度克制。",
          noteEn: "Studio-gray full-bleed Polestar 3 showcase pairing calm 400-weight left-aligned typography with a sharp 0px outlined button.",
          bounds: {
            desktop: { topPct: 1.48, heightPct: 20.77 },
            mobile: { topPct: 1.21, heightPct: 17.02 }
          }
        },
        {
          index: "03",
          nameZh: "Polestar 4 与 2 双车陈列卡",
          nameEn: "Polestar 4 & 2 Lineup Grid",
          layoutZh: "双列展车格",
          layoutEn: "2-Col Car Cards",
          noteZh: "纯白画布双列平铺 Polestar 4 与 Polestar 2 极简卡片，上方直列车型文案与购车链接，底部对齐纯侧视棚拍车影。",
          noteEn: "Two-column white showroom grid presenting Polestar 4 and Polestar 2 copy above crisp side-profile studio photography.",
          bounds: {
            desktop: { topPct: 22.25, heightPct: 12.29 },
            mobile: { topPct: 18.23, heightPct: 15.37 }
          }
        },
        {
          index: "04",
          nameZh: "超大号瑞士行动入口目录",
          nameEn: "Oversized Swiss Action List",
          layoutZh: "细线大字表",
          layoutEn: "Ruled Link List",
          noteZh: "三条贯穿细横线分隔试驾、优惠与门店超大无衬线入口，右侧精准对齐安全橙尖角箭标强化点击引导。",
          noteEn: "Three full-width hairline-divided display links (Book a test drive, View offers, Find a retailer) paired with right-aligned chevrons.",
          bounds: {
            desktop: { topPct: 34.54, heightPct: 12.9 },
            mobile: { topPct: 33.6, heightPct: 8.38 }
          }
        },
        {
          index: "05",
          nameZh: "深岩灰品牌承诺三车大片",
          nameEn: "Polestar Promise Dark Feature",
          layoutZh: "暗底左文右车",
          layoutEn: "Dark Slate Feature",
          noteZh: "全宽深岩灰建筑幕墙垂直层叠三款主力车型俯视剪影，左侧以纯白细字阐述全周期质保服务承诺。",
          noteEn: "Full-bleed dark slate studio band stacking three Polestar silhouettes beside restrained white warranty narrative and a sharp CTA.",
          bounds: {
            desktop: { topPct: 47.44, heightPct: 18.91 },
            mobile: { topPct: 41.98, heightPct: 15.48 }
          }
        },
        {
          index: "06",
          nameZh: "充电生态与三栏服务脚注区",
          nameEn: "Charging Split & Utility Links",
          layoutZh: "分栏加三列",
          layoutEn: "Split + 3-Col",
          noteZh: "大号箭头标题引出北美超充网络介绍，下方三列横线快捷入口衔接紧凑双栏金融与补贴细则脚注。",
          noteEn: "Oversized arrow-prefixed Charging editorial split above a 3-column utility link strip and compact legal footnote columns.",
          bounds: {
            desktop: { topPct: 66.35, heightPct: 18.2 },
            mobile: { topPct: 57.46, heightPct: 24.54 }
          }
        },
        {
          index: "07",
          nameZh: "冷灰极简订阅与五列页脚",
          nameEn: "Nordic Gray Newsletter Footer",
          layoutZh: "冷灰多列脚",
          layoutEn: "Gray 5-Col Footer",
          noteZh: "整块 #F0F0F0 石膏灰页脚左侧放置零圆角资讯订阅按钮，右侧五列清晰罗列购车、车主、支持与社媒目录。",
          noteEn: "Solid #F0F0F0 architectural footer pairing a sharp-cornered newsletter trigger on the left with 5 tidy sitemap columns.",
          bounds: {
            desktop: { topPct: 84.55, heightPct: 15.45 },
            mobile: { topPct: 82, heightPct: 18 }
          }
        }
      ]
    },
    {
      id: "offers",
      titleZh: "购车礼遇",
      titleEn: "Offers",
      path: "/us/offers/",
      url: "https://www.polestar.com/us/offers/",
      desktopImg: "/catalog/polestar/pages/offers-desktop.webp",
      mobileImg: "/catalog/polestar/pages/offers-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯白极简瑞士导航栏",
          nameEn: "Minimal Swiss Navbar",
          layoutZh: "单行三段式",
          layoutEn: "Minimal Nav Bar",
          noteZh: "高度 60px，纯白底板上沿袭首页一致的字标、精简频道菜单与右侧功能图标。",
          noteEn: "60px white navigation bar preserving exact global typography and chrome hierarchy from the homepage.",
          bounds: {
            desktop: { topPct: 0, heightPct: 3.12 },
            mobile: { topPct: 0, heightPct: 2.35 }
          }
        },
        {
          index: "02",
          nameZh: "新车与认证二手礼遇双列卡",
          nameEn: "New & Pre-Owned Offers Split",
          layoutZh: "三栏分列卡",
          layoutEn: "Title + 2 Cards",
          noteZh: "左栏展示当期礼遇总览导语，右侧双列留白卡片分列新车与官方认证二手优惠并配底部细箭入口。",
          noteEn: "Left editorial intro alongside two generous white offer cards separating New and Pre-owned incentives with directional arrows.",
          bounds: {
            desktop: { topPct: 3.12, heightPct: 22.02 },
            mobile: { topPct: 2.35, heightPct: 26.79 }
          }
        },
        {
          index: "03",
          nameZh: "浅灰线下展厅咨询通栏",
          nameEn: "Retail Location Callout Band",
          layoutZh: "灰底单栏框",
          layoutEn: "Gray Callout Band",
          noteZh: "#F0F0F0 全宽冷灰模块居中偏左排布咨询指引文案，下方落一枚高反差纯黑 0px 直角门店查询钮。",
          noteEn: "Full-width #F0F0F0 studio-gray band pairing consultation copy with a high-contrast solid black 0px rectangular button.",
          bounds: {
            desktop: { topPct: 25.14, heightPct: 19.54 },
            mobile: { topPct: 29.14, heightPct: 14.44 }
          }
        },
        {
          index: "04",
          nameZh: "礼遇政策细线问答折叠区",
          nameEn: "Offers FAQ Accordion",
          layoutZh: "左右问答表",
          layoutEn: "2-Col FAQ List",
          noteZh: "左列简短 FAQ 标目配右列五条 1px 细线分隔折叠项，以极简十字加号展开购车叠加与租购规则。",
          noteEn: "Asymmetric FAQ layout pairing a concise left heading with 5 hairline-divided expandable policy rows and plus toggles.",
          bounds: {
            desktop: { topPct: 44.68, heightPct: 22.85 },
            mobile: { topPct: 43.58, heightPct: 21.83 }
          }
        },
        {
          index: "05",
          nameZh: "冷灰极简订阅与五列页脚",
          nameEn: "Nordic Gray Newsletter Footer",
          layoutZh: "冷灰多列脚",
          layoutEn: "Gray 5-Col Footer",
          noteZh: "完整承接品牌 #F0F0F0 石膏灰页脚、资讯订阅入口、美国站点切换器及合规链接。",
          noteEn: "Consistent #F0F0F0 studio-gray global footer with newsletter CTA, 5 navigation columns, and region selector.",
          bounds: {
            desktop: { topPct: 67.53, heightPct: 32.47 },
            mobile: { topPct: 65.41, heightPct: 34.59 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "polestar-sec-01",
      index: "01",
      nameZh: "极简顶栏与 Polestar 3 棚拍首屏",
      nameEn: "Minimal Nav & Polestar 3 Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/polestar/sections/01-section.webp",
      noteZh: "60px 透明顶栏无缝融入浅灰建筑展厅，左侧 400 轻字重紧字距标题与 0px 直角线框钮衬托右侧暗灰车头。",
      noteEn: "60px transparent navbar over a neutral studio-gray stage framing left-aligned Polestar Unica copy and the Polestar 3 front profile."
    },
    {
      id: "polestar-sec-02",
      index: "02",
      nameZh: "Polestar 4 与 2 双列车型陈列",
      nameEn: "Polestar 4 & 2 Showroom Row",
      selector: "<section>",
      bbox: "1440 × 497px (y: 900px)",
      img: "/catalog/polestar/sections/02-section.webp",
      noteZh: "纯白画布双列展卡以精准留白分离车型卖点与底部齐平的纯侧视棚拍车身，零冗余角标与边框。",
      noteEn: "Two-column white showroom showcase aligning concise model specs above crisp, uncropped side-profile vehicle studio shots."
    },
    {
      id: "polestar-sec-03",
      index: "03",
      nameZh: "全宽细线瑞士行动入口目录",
      nameEn: "Full-Width Swiss Action Directory",
      selector: "<section>",
      bbox: "1440 × 522px (y: 1397px)",
      img: "/catalog/polestar/sections/03-section.webp",
      noteZh: "超大号左对齐行动短语配 1px 细横线与右置尖角箭头，以极高字号落差替代传统彩色营销横幅。",
      noteEn: "Oversized left-aligned actions divided by 1px architectural rules with right-aligned chevrons in pure Swiss grid fashion."
    },
    {
      id: "polestar-sec-04",
      index: "04",
      nameZh: "深岩灰品牌承诺三车对比大片",
      nameEn: "Polestar Promise Dark Slate Band",
      selector: "<section>",
      bbox: "1440 × 765px (y: 1919px)",
      img: "/catalog/polestar/sections/04-section.webp",
      noteZh: "中段唯一深色石板灰通栏，右侧层叠陈列三款纯电车顶弧线，左侧以反白轻字与直角钮承载售后保障。",
      noteEn: "Sole dark slate section on the homepage stacking three EV silhouettes beside crisp white service-promise typography."
    },
    {
      id: "polestar-sec-05",
      index: "05",
      nameZh: "巨型箭头充电生态分栏介绍",
      nameEn: "Oversized Arrow Charging Split",
      selector: "<section>",
      bbox: "1440 × 272px (y: 2684px)",
      img: "/catalog/polestar/sections/05-section.webp",
      noteZh: "左列箭头符号配大号 Charging 标题，右列以克制单栏正文简述北美公共快充接入体系。",
      noteEn: "Left arrow-prefixed Charging display label balanced against concise single-column EV charging network copy on pure white."
    },
    {
      id: "polestar-sec-06",
      index: "06",
      nameZh: "三列横线实用服务链接带",
      nameEn: "3-Column Ruled Utility Strip",
      selector: "<section>",
      bbox: "1440 × 144px (y: 2956px)",
      img: "/catalog/polestar/sections/06-section.webp",
      noteZh: "三条等宽顶细线规整排布服务网点、车队商务与邮件订阅快捷链接，右侧以细矢量箭头保持统一手势。",
      noteEn: "Three equal hairline-topped utility links (service points, fleet, newsletter) with uniform right-pointing vector arrows."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯白建筑主画布",
      roleEn: "Architectural White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "61.2%"
    },
    {
      roleZh: "石膏冷灰展厅面",
      roleEn: "Studio Plaster Gray Surface",
      cssVar: "--brand-surface",
      hex: "#F0F0F0",
      share: "37.4%"
    },
    {
      roleZh: "车展棚拍浅雾灰",
      roleEn: "Showroom Backdrop Gray",
      cssVar: "--brand-elevated",
      hex: "#E6E6E6",
      share: "4.8%"
    },
    {
      roleZh: "深岩黑墨主文字",
      roleEn: "Nordic Obsidian Ink",
      cssVar: "--brand-ink",
      hex: "#101820",
      share: "1.4%"
    },
    {
      roleZh: "工业石板灰次级字",
      roleEn: "Architectural Slate Muted",
      cssVar: "--brand-muted",
      hex: "#53565A",
      share: "1.9%"
    },
    {
      roleZh: "瑞典安全橙箭头点缀",
      roleEn: "Signature Safety-Orange Accent",
      cssVar: "--brand-accent",
      hex: "#FF7500",
      share: "0.4%"
    },
    {
      roleZh: "瑞士网格细线灰",
      roleEn: "Swiss Hairline Rule",
      cssVar: "--brand-border",
      hex: "#D4D4D4",
      share: "0.8%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Polestar Unica",
      freeAlternative: "Inter",
      size: "30px",
      weight: "400",
      lineHeight: "32px (1.07)",
      tracking: "-1.2px (-0.04em)",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 30px; font-weight: 400; line-height: 1.07; letter-spacing: -0.04em; color: #101820;'
    },
    {
      level: "Action Display",
      detectedFamily: "Polestar Unica",
      freeAlternative: "Inter",
      size: "48px",
      weight: "400",
      lineHeight: "52px (1.08)",
      tracking: "-1.6px (-0.035em)",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 48px; font-weight: 400; line-height: 1.08; letter-spacing: -0.035em; color: #101820;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Polestar Unica",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "22px (1.38)",
      tracking: "-0.3px (-0.018em)",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.38; letter-spacing: -0.018em; color: #53565A;'
    },
    {
      level: "Legal & Footnote",
      detectedFamily: "Polestar Unica",
      freeAlternative: "IBM Plex Mono",
      size: "11px",
      weight: "400",
      lineHeight: "15px (1.36)",
      tracking: "0px",
      cssSnippet: 'font-family: "IBM Plex Mono", ui-monospace, monospace; font-size: 11px; font-weight: 400; line-height: 1.36; font-variant-numeric: tabular-nums; color: #53565A;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "零圆角实心深黑行动按钮（View all retailers）",
      targetEn: "Zero-Radius Solid Black CTA",
      radius: "0px",
      border: "1px solid #101820",
      shadow: "none",
      extra: "height: 48px · padding: 0 24px",
      cssSnippet: "height: 48px; padding: 0 24px; border-radius: 0px; background: #101820; color: #FFFFFF; border: 1px solid #101820; font-size: 14px; font-weight: 400;"
    },
    {
      targetZh: "首屏 1px 细线直角幽灵按钮（View available cars）",
      targetEn: "Sharp Hairline Outlined Button",
      radius: "0px",
      border: "1px solid #101820",
      shadow: "none",
      extra: "height: 44px · padding: 0 20px",
      cssSnippet: "height: 44px; padding: 0 20px; border-radius: 0px; background: transparent; color: #101820; border: 1px solid #101820; font-size: 14px; font-weight: 400;"
    },
    {
      targetZh: "瑞士细线分隔行动条目行",
      targetEn: "Swiss Hairline Directory Row",
      radius: "0px",
      border: "1px solid #D4D4D4",
      shadow: "none",
      extra: "border-top: 1px solid #D4D4D4 · padding: 28px 0",
      cssSnippet: "border-top: 1px solid #D4D4D4; border-radius: 0px; padding: 28px 0; display: flex; justify-content: space-between; align-items: center;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "零圆角细线直角主按钮（View available cars）",
      targetEn: "Outlined Zero-Radius CTA",
      restBg: "#FFFFFF",
      restBorder: "#101820",
      restColor: "#101820",
      hoverBg: "#101820",
      hoverBorder: "#101820",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".ps-btn-outline { background: transparent; color: #101820; border: 1px solid #101820; border-radius: 0; transition: background-color 180ms ease, color 180ms ease; }\n.ps-btn-outline:hover { background: #101820; color: #FFFFFF; }"
    },
    {
      targetZh: "安全橙矢量箭头文字链接（Explore Polestar 4）",
      targetEn: "Safety-Orange Arrow Text Link",
      restBg: "#FFFFFF",
      restBorder: "#D4D4D4",
      restColor: "#101820",
      hoverBg: "#F0F0F0",
      hoverBorder: "#FF7500",
      hoverColor: "#FF7500",
      transition: "160ms ease",
      cssSnippet: ".ps-arrow-link { color: #101820; transition: color 160ms ease; }\n.ps-arrow-link:hover { color: #FF7500; }"
    },
    {
      targetZh: "深黑实心门店按钮（View all retailers）",
      targetEn: "Solid Obsidian Retail CTA",
      restBg: "#101820",
      restBorder: "#101820",
      restColor: "#FFFFFF",
      hoverBg: "#262E37",
      hoverBorder: "#262E37",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".ps-btn-solid { background: #101820; color: #FFFFFF; border: 1px solid #101820; border-radius: 0; transition: background-color 180ms ease; }\n.ps-btn-solid:hover { background: #262E37; }"
    }
  ]
};
