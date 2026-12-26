import type { CatalogScrapedData } from "@/core/design-md";

export const resyScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://resy.com/",
      desktopImg: "/catalog/resy/pages/home-desktop.webp",
      mobileImg: "/catalog/resy/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "白底红标双层搜索导航",
          nameEn: "Red Mark Search Header",
          layoutZh: "双层白顶栏",
          layoutEn: "2-Tier Header",
          noteZh: "桌面 99px（移动 50px）由顶部浅灰功能条与纯白 RESY 红块徽标、城市切换、全宽搜索框及 Log in 按钮组成。",
          noteEn: "99px desktop (50px mobile) utility bar and crisp white navbar housing the bold red RESY mark, city picker, search field, and Log in outline button.",
          bounds: {
            desktop: { topPct: 0, heightPct: 3.33 },
            mobile: { topPct: 0, heightPct: 1.39 }
          }
        },
        {
          index: "02",
          nameZh: "杂志感编辑指南焦点区",
          nameEn: "Editorial Guides Spotlight",
          layoutZh: "左大图右清单",
          layoutEn: "Hero + List",
          noteZh: "先以圆形线性分类图标栏承接搜索，主体采用 1200px 左大图餐厅特写与右侧精编美食榜单清单。",
          noteEn: "Circular icon filter strip leading into a crisp asymmetric dining hero photo paired with a right-hand curated guide rail.",
          bounds: {
            desktop: { topPct: 3.33, heightPct: 22.64 },
            mobile: { topPct: 1.39, heightPct: 19.81 }
          }
        },
        {
          index: "03",
          nameZh: "三大餐饮榜单横滑矩阵",
          nameEn: "Trending Restaurant Carousels",
          layoutZh: "三列精选卡",
          layoutEn: "3-Col Carousels",
          noteZh: "以极简 #EAEAEA 分割线并列呈现 Climbing、Top Rated、New on Resy 三列餐厅排行卡，辅以小巧图标与蓝字链接。",
          noteEn: "Three clean directory columns separated by #EAEAEA hairlines highlighting Climbing, Top Rated, and New on Resy picks.",
          bounds: {
            desktop: { topPct: 25.97, heightPct: 22.87 },
            mobile: { topPct: 21.2, heightPct: 18.78 }
          }
        },
        {
          index: "04",
          nameZh: "今晚可订餐厅大图横排",
          nameEn: "Book Tonight Photo Row",
          layoutZh: "五列图卡排",
          layoutEn: "5-Col Photo Row",
          noteZh: "鲜活菜品与门店实拍搭配餐厅名、菜系与 Notify / 时段蓝色快捷标签，直击即时订座决策。",
          noteEn: "High-appetite restaurant cards pairing editorial photography with concise cuisine labels and cobalt-blue Notify actions.",
          bounds: {
            desktop: { topPct: 48.84, heightPct: 17.7 },
            mobile: { topPct: 39.98, heightPct: 15.38 }
          }
        },
        {
          index: "05",
          nameZh: "红白高对比应用推广条",
          nameEn: "App Download Promo Band",
          layoutZh: "红底双栏带",
          layoutEn: "Red Promo Band",
          noteZh: "用招牌番茄红（#EB1700）全幅通栏搭配 App Store 入口与倾斜双手机界面样机形成强劲视觉高潮。",
          noteEn: "Vibrant full-bleed #EB1700 Resy-red banner highlighting mobile booking benefits beside tilted phone mockups.",
          bounds: {
            desktop: { topPct: 66.54, heightPct: 17.81 },
            mobile: { topPct: 55.36, heightPct: 19.09 }
          }
        },
        {
          index: "06",
          nameZh: "浅灰极简餐饮目录页脚",
          nameEn: "Light Directory Footer",
          layoutZh: "浅灰多列脚",
          layoutEn: "Light Footer",
          noteZh: "#FAFAFA 极淡灰白底板清晰收纳 Discover & Book、About、Support 多栏导航与版权声明。",
          noteEn: "Calm #FAFAFA footer organizing discovery links, hospitality partner resources, policies, and copyright info.",
          bounds: {
            desktop: { topPct: 84.35, heightPct: 15.65 },
            mobile: { topPct: 74.45, heightPct: 25.55 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "resy-sec-01",
      index: "01",
      nameZh: "白底红标与实时搜索顶栏",
      nameEn: "Red Logo & Search Header",
      selector: "<header>",
      bbox: "1440 × 99px (y: 0px)",
      img: "/catalog/resy/sections/01-header.webp",
      noteZh: "99px 轻量顶栏将红块 RESY 标志、城市筛选、搜索框与红边登录钮精准排布一行。",
      noteEn: "99px crisp white utility header uniting the red RESY badge, city selector, search input, and outlined Log in button."
    },
    {
      id: "resy-sec-02",
      index: "02",
      nameZh: "分类圆图标与杂志编辑首屏",
      nameEn: "Editorial Guides Hero Split",
      selector: "<div>",
      bbox: "1440 × 674px (y: 99px)",
      img: "/catalog/resy/sections/02-div.webp",
      noteZh: "极具纸媒品味的摆盘摄影主图与右侧白底精选导读并排，克制留白凸显餐厅格调。",
      noteEn: "Magazine-grade plated photography paired asymmetrically with a curated editorial reading list on pure white."
    },
    {
      id: "resy-sec-03",
      index: "03",
      nameZh: "三列精选餐厅热度排行榜",
      nameEn: "Three-Column Curated Lists",
      selector: "<article>",
      bbox: "1440 × 681px (y: 773px)",
      img: "/catalog/resy/sections/03-article.webp",
      noteZh: "以极细 #EAEAEA 灰框与紧凑缩略图清晰呈现 Climbing、Top Rated、New on Resy 榜单。",
      noteEn: "Structured three-column restaurant rankings relying on tight thumbnails, crisp Beatrice titles, and #EAEAEA hairlines."
    },
    {
      id: "resy-sec-04",
      index: "04",
      nameZh: "今晚可订热门餐厅横卡栏",
      nameEn: "Book Tonight Carousel",
      selector: "<article>",
      bbox: "1440 × 527px (y: 1454px)",
      img: "/catalog/resy/sections/04-article.webp",
      noteZh: "横向五列实景菜品照片带蓝色 Notify 链接与菜系短签，高效完成即时种草。",
      noteEn: "Five-column dining row pairing rich food photography with concise metadata and #336DDE booking actions."
    },
    {
      id: "resy-sec-05",
      index: "05",
      nameZh: "招牌红底手机端推广通栏",
      nameEn: "Signature Red App Promo",
      selector: "<article>",
      bbox: "1440 × 530px (y: 1981px)",
      img: "/catalog/resy/sections/05-article.webp",
      noteZh: "鲜明番茄红（#EB1700）打破全站 90% 留白克制节奏，突出移动订座核心转化。",
      noteEn: "Signature #EB1700 red band breaking the 90% white gallery rhythm to spotlight the iOS/Android booking app."
    },
    {
      id: "resy-sec-06",
      index: "06",
      nameZh: "淡雾灰多栏品牌目录页脚",
      nameEn: "Soft Gray Directory Footer",
      selector: "<footer>",
      bbox: "1440 × 466px (y: 2511px)",
      img: "/catalog/resy/sections/06-footer.webp",
      noteZh: "以极轻 #FAFAFA 底板承载全站分类与法律声明，视觉收束清爽通透。",
      noteEn: "Airy #FAFAFA footer balancing multi-column site links with clean Resy Network legal copy."
    }
  ],
  measuredColors: [
    {
      roleZh: "画廊纯白主背景画布",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "90.8%"
    },
    {
      roleZh: "极细发丝分割边框灰",
      roleEn: "Hairline Border Gray",
      cssVar: "--brand-border",
      hex: "#EAEAEA",
      share: "8.2%"
    },
    {
      roleZh: "极浅雾灰页脚承托底",
      roleEn: "Off-White Footer Tint",
      cssVar: "--brand-surface",
      hex: "#FAFAFA",
      share: "1.0%"
    },
    {
      roleZh: "深暖炭主标题阅读墨",
      roleEn: "Charcoal Primary Ink",
      cssVar: "--brand-ink",
      hex: "#2A2A2A",
      share: "0.5%"
    },
    {
      roleZh: "中性灰副文与位置字",
      roleEn: "Neutral Muted Text",
      cssVar: "--brand-muted",
      hex: "#737373",
      share: "0.5%"
    },
    {
      roleZh: "钴蓝预订与提醒链接",
      roleEn: "Cobalt Action Link",
      cssVar: "--brand-link",
      hex: "#336DDE",
      share: "0.5%"
    },
    {
      roleZh: "招牌番茄红品牌主色",
      roleEn: "Resy Signal Red",
      cssVar: "--brand-accent",
      hex: "#EB1700",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H2 Section",
      detectedFamily: "GT America",
      freeAlternative: "Public Sans",
      size: "12px",
      weight: "400",
      lineHeight: "16px (1.33)",
      tracking: "-0.2px",
      cssSnippet:
        "font-family: \"Public Sans\", system-ui, sans-serif; font-size: 12px; font-weight: 400; line-height: 1.33; letter-spacing: -0.015em; color: #737373;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Beatrice",
      freeAlternative: "Plus Jakarta Sans",
      size: "14px",
      weight: "700",
      lineHeight: "20px (1.43)",
      tracking: "-0.22px",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 14px; font-weight: 700; line-height: 1.43; letter-spacing: -0.015em; color: #2A2A2A;"
    },
    {
      level: "Body Copy",
      detectedFamily: "GT America",
      freeAlternative: "Public Sans",
      size: "14px",
      weight: "400",
      lineHeight: "20.02px (1.43)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Public Sans\", system-ui, sans-serif; font-size: 14px; font-weight: 400; line-height: 1.43; color: #737373;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "极细发丝分割列表卡片",
      targetEn: "Hairline Dining Card",
      radius: "8px",
      border: "1px solid #EAEAEA",
      shadow: "none",
      extra: "background: #FFFFFF · crisp thumbnail crop",
      cssSnippet:
        "background: #FFFFFF; border: 1px solid #EAEAEA; border-radius: 8px; overflow: hidden; box-shadow: none;"
    },
    {
      targetZh: "红边镂空登录主按钮",
      targetEn: "Outlined Red Log In",
      radius: "4px",
      border: "1px solid #EB1700",
      shadow: "none",
      extra: "height: 36px · color #EB1700 · bg #FFFFFF",
      cssSnippet:
        "height: 36px; padding: 0 16px; border: 1px solid #D91500; border-radius: 4px; background: #FFFFFF; color: #D91500;"
    },
    {
      targetZh: "白底圆角餐厅搜索输入框",
      targetEn: "Global Search Field",
      radius: "4px",
      border: "1px solid #EAEAEA",
      shadow: "none",
      extra: "height: 40px · clean magnifying glass icon",
      cssSnippet:
        "height: 40px; border: 1px solid #EAEAEA; border-radius: 4px; background: #FFFFFF; padding: 0 14px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "红边登录描边按钮",
      targetEn: "Outlined Login Button",
      restBg: "#FFFFFF",
      restBorder: "#D91500",
      restColor: "#D91500",
      hoverBg: "#D91500",
      hoverBorder: "#D91500",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet:
        ".resy-login { background: #FFFFFF; color: #D91500; border: 1px solid #D91500; border-radius: 4px; transition: all 180ms ease; }\n.resy-login:hover { background: #D91500; color: #FFFFFF; }"
    },
    {
      targetZh: "钴蓝提醒与预订文字链",
      targetEn: "Cobalt Notify Action",
      restBg: "#FFFFFF",
      restBorder: "#336DDE",
      restColor: "#336DDE",
      hoverBg: "#336DDE",
      hoverBorder: "#336DDE",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet:
        ".resy-notify { background: #FFFFFF; color: #336DDE; border: 1px solid #336DDE; border-radius: 4px; transition: all 150ms ease; }\n.resy-notify:hover { background: #336DDE; color: #FFFFFF; }"
    }
  ]
};
