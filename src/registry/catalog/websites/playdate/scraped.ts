import type { CatalogScrapedData } from "@/core/design-md";

export const playdateScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-01",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "掌机主页",
      titleEn: "System Home",
      path: "/",
      url: "https://play.date/",
      desktopImg: "/catalog/playdate/pages/home-desktop.webp",
      mobileImg: "/catalog/playdate/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "像素小图标与紫胶囊顶栏",
          nameEn: "Pixel-Icon & Purple Pill Bar",
          layoutZh: "图标配紫胶囊",
          layoutEn: "Icons + Shop Pill",
          noteZh: "59px 板岩灰通栏导航，左侧圆润无衬线徽标，右侧每个栏目皆配一枚像素小图标并以电光紫 Shop 胶囊收尾。",
          noteEn: "59px slate topbar pairing custom pixel glyphs per nav link with a vibrant #6C00FF `Shop` pill.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.42 },
            mobile: { topPct: 0, heightPct: 0.58 }
          }
        },
        {
          index: "02",
          nameZh: "掌机正面棚拍与铬黄巨字",
          nameEn: "Handheld Hero & Yellow Stack",
          layoutZh: "掌机配双行标",
          layoutEn: "Console + Big Type",
          noteZh: "#7A8085 板岩灰画布中央悬浮铬黄掌机与第三季斜贴纸，下接三行白字导语、双行巨型 `playdate` 黄字与紫胶囊。",
          noteEn: "#7A8085 slate stage framing the chrome-yellow console, tilted Season 3 badge, and stacked `playdate` wordmark.",
          bounds: {
            desktop: { topPct: 0.42, heightPct: 12.03 },
            mobile: { topPct: 0.58, heightPct: 11.42 }
          }
        },
        {
          index: "03",
          nameZh: "铬黄爆炸拆解与摇柄游戏季",
          nameEn: "Yellow Crank & 24-Game Grid",
          layoutZh: "拆解图配矩阵",
          layoutEn: "Exploded + 24 Grid",
          noteZh: "整屏 #FFC833 铬黄色带依次展开零部件爆炸图、手持特写、金属摇柄互动演示及第一季二十四款黑白像素游戏墙。",
          noteEn: "Full-bleed #FFC833 chapter showcasing the Teenage Engineering exploded view, fold-out crank, and 24-game 1-bit grid.",
          bounds: {
            desktop: { topPct: 12.45, heightPct: 59.95 },
            mobile: { topPct: 12.0, heightPct: 62.5 }
          }
        },
        {
          index: "04",
          nameZh: "薄荷教育碳黑参数与紫页脚",
          nameEn: "Mint Edu, Dark Specs & Foot",
          layoutZh: "参数格配紫底",
          layoutEn: "Specs + Purple End",
          noteZh: "薄荷绿校园计划后切入 #212223 暗炭双列硬件规格表与三视图，底部以 #6C00FF 电光紫 Panic 徽章页脚收官。",
          noteEn: "Mint education band and #212223 2-column hardware spec ledger grounded by a bold #6C00FF purple footer.",
          bounds: {
            desktop: { topPct: 72.4, heightPct: 27.6 },
            mobile: { topPct: 74.5, heightPct: 25.5 }
          }
        }
      ]
    },
    {
      id: "shop",
      titleZh: "官方商店",
      titleEn: "Hardware Shop",
      path: "/shop/",
      url: "https://play.date/shop/",
      desktopImg: "/catalog/playdate/pages/shop-desktop.webp",
      mobileImg: "/catalog/playdate/pages/shop-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "铬黄横幅顶栏与购物车钮",
          nameEn: "Chrome-Yellow Shop Topbar",
          layoutZh: "亮黄横幅顶栏",
          layoutEn: "Yellow Shop Bar",
          noteZh: "59px 铬黄顶栏直接融入产品导语卡片，右上角切换为电光紫 `View Cart` 按钮。",
          noteEn: "59px #FFC833 topbar flowing into a yellow product ribbon with a #6C00FF `View Cart` pill.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.64 },
            mobile: { topPct: 0, heightPct: 0.62 }
          }
        },
        {
          index: "02",
          nameZh: "到货提醒框与双旗舰套装",
          nameEn: "Stock Alert & Console Bundles",
          layoutZh: "双横卡主机套",
          layoutEn: "Alert + 2 Bundles",
          noteZh: "黄框邮件提醒下方，以左右交错大横卡展示 `$229` 单机与 `$249` 磁吸紫套组合及五图缩略预览。",
          noteEn: "Yellow-bordered restock card above alternating 2-column hero cards for the $229 system and $249 Cover Bundle.",
          bounds: {
            desktop: { topPct: 0.64, heightPct: 24.8 },
            mobile: { topPct: 0.62, heightPct: 29.38 }
          }
        },
        {
          index: "03",
          nameZh: "十款撞色周边配件双列墙",
          nameEn: "10-Item Color-Blocked Merch",
          layoutZh: "双列撞色周边",
          layoutEn: "2-Col Merch Grid",
          noteZh: "用亮黄、电蓝、朱红、切割垫绿纯色方图托起挂绳、保护套、帆布包、数据线与摇柄维修包十款周边。",
          noteEn: "2-column accessory grid staging yellow cables, pins, covers, and repair kits on saturated blue, red, and yellow squares.",
          bounds: {
            desktop: { topPct: 25.44, heightPct: 59.5 },
            mobile: { topPct: 30.0, heightPct: 58.0 }
          }
        },
        {
          index: "04",
          nameZh: "三栏质保承诺与浅灰页脚",
          nameEn: "3-Pillar Warranty & Footer",
          layoutZh: "三保配灰页脚",
          layoutEn: "3 Perks + Footer",
          noteZh: "发货时效、一年保修、含税直邮三栏图标下方，并列双枚紫色订单支持胶囊与 Panic 版权页脚。",
          noteEn: "Shipping, 1-year warranty, and duties-included icons above dual #6C00FF support pills and footer.",
          bounds: {
            desktop: { topPct: 84.94, heightPct: 15.06 },
            mobile: { topPct: 88.0, heightPct: 12.0 }
          }
        }
      ]
    },
    {
      id: "games",
      titleZh: "游戏目录",
      titleEn: "Catalog Games",
      path: "/games/",
      url: "https://play.date/games/",
      desktopImg: "/catalog/playdate/pages/games-desktop.webp",
      mobileImg: "/catalog/playdate/pages/games-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "暖灰游戏库导航与黑旗标",
          nameEn: "Catalog Pennant Masthead",
          layoutZh: "灰栏配黑旗标",
          layoutEn: "Nav + Flag Logo",
          noteZh: "59px 暖灰顶栏下居中悬挂微倾的黑色 `Catalog` 星芒徽标，奠定独立游戏商店调性。",
          noteEn: "59px light-gray topbar above the tilted black `Catalog` pennant emblem.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.4 },
            mobile: { topPct: 0, heightPct: 1.91 }
          }
        },
        {
          index: "02",
          nameZh: "手绘分类轮播与彩色胶囊筛",
          nameEn: "Genre Carousel & Filter Pills",
          layoutZh: "类目滑块筛栏",
          layoutEn: "Carousel + Filters",
          noteZh: "红蓝黑白手绘插画游戏类型卡片横向滚动，下方紧随紫、橙、绿实心筛选胶囊与精选开关。",
          noteEn: "Illustrated Action/Adventure/Rhythm genre cards above multi-colored `New Games`, `On Sale`, and `Coming Soon` pills.",
          bounds: {
            desktop: { topPct: 1.4, heightPct: 9.67 },
            mobile: { topPct: 1.91, heightPct: 13.09 }
          }
        },
        {
          index: "03",
          nameZh: "单双列混排季播与独立佳作",
          nameEn: "Mixed 1/2-Col Season Cards",
          layoutZh: "大小卡混排墙",
          layoutEn: "1/2-Col Game Feed",
          noteZh: "通栏第三季巨幅黄卡、横幅独立新游与双列黑白像素佳作交替排布，穿插合集横幅与第一季黑金卡。",
          noteEn: "Rhythmic 1-up and 2-up showcase mixing the yellow `S3 OUT NOW` banner, indie 1-bit titles, and `S1`/`S2` bundles.",
          bounds: {
            desktop: { topPct: 11.07, heightPct: 74.49 },
            mobile: { topPct: 15.0, heightPct: 72.0 }
          }
        },
        {
          index: "04",
          nameZh: "开发者投稿白条与页脚",
          nameEn: "Game Submission & Footer",
          layoutZh: "投稿条配页脚",
          layoutEn: "Submit Pill + Foot",
          noteZh: "纯白圆角投稿横幅邀请全球开发者上架作品，下方落入四列简洁页脚。",
          noteEn: "Clean white `Submit your finished Playdate game` pill banner above the 4-column Panic colophon.",
          bounds: {
            desktop: { topPct: 85.56, heightPct: 14.44 },
            mobile: { topPct: 87.0, heightPct: 13.0 }
          }
        }
      ]
    },
    {
      id: "dev",
      titleZh: "开发中心",
      titleEn: "Developer Hub",
      path: "/dev/",
      url: "https://play.date/dev/",
      desktopImg: "/catalog/playdate/pages/dev-desktop.webp",
      mobileImg: "/catalog/playdate/pages/dev-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "双层开发锚点标签顶栏",
          nameEn: "Two-Tier SDK Anchor Bar",
          layoutZh: "双层锚点顶栏",
          layoutEn: "2-Tier Dev Subnav",
          noteZh: "全局顶栏下方增设 `SDK`、`PULP`、`LINKS`、`DEV HELP` 四个粗体跳转标签。",
          noteEn: "Global header paired with a centered 4-item subnav (`SDK`, `PULP`, `LINKS`, `DEV HELP`).",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.72 },
            mobile: { topPct: 0, heightPct: 2.9 }
          }
        },
        {
          index: "02",
          nameZh: "工程蓝开发包与白底文档格",
          nameEn: "Cobalt SDK Hero & Docs Grid",
          layoutZh: "蓝主卡配双格",
          layoutEn: "Blue SDK + 2-Col",
          noteZh: "宝蓝主卡并列掌机模拟器与代码窗口，下接三行灰底箭头技术文档及开发论坛双列白卡。",
          noteEn: "Cobalt-blue SDK download card featuring Simulator + code editors above documentation links and 2-column forum cards.",
          bounds: {
            desktop: { topPct: 2.72, heightPct: 36.78 },
            mobile: { topPct: 2.9, heightPct: 40.6 }
          }
        },
        {
          index: "03",
          nameZh: "薄荷绿网页游戏编辑器专区",
          nameEn: "Mint Pulp Web-Editor Band",
          layoutZh: "绿底网页工坊",
          layoutEn: "Mint Pulp Studio",
          noteZh: "满幅薄荷绿腰带托起翠绿 `pulp` 零代码网页编辑器预览与两枚教程社区卡片。",
          noteEn: "Full-width mint band framing the emerald `pulp` browser game maker card and 2-column resource tiles.",
          bounds: {
            desktop: { topPct: 39.5, heightPct: 26.99 },
            mobile: { topPct: 43.5, heightPct: 27.5 }
          }
        },
        {
          index: "04",
          nameZh: "投屏工具黄框订阅与页脚",
          nameEn: "Mirror Tool, Newsletter & Foot",
          layoutZh: "双工具配黄框",
          layoutEn: "Tools + Yellow Box",
          noteZh: "桌面投屏与徽章下载双白卡下方，嵌入 2px 铬黄描边开发者通讯订阅框与 Panic 页脚。",
          noteEn: "`Playdate Mirror` and `Link badges` cards above a yellow-outlined developer newsletter box and footer.",
          bounds: {
            desktop: { topPct: 66.49, heightPct: 33.51 },
            mobile: { topPct: 71.0, heightPct: 29.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "playdate-sec-01",
      index: "01",
      nameZh: "像素小图标与电光紫购买顶栏",
      nameEn: "Pixel-Icon Slate Bar & Shop Pill",
      selector: "<header>",
      bbox: "1440 × 59px (y: 0px)",
      img: "/catalog/playdate/sections/01-header.webp",
      noteZh: "#7A8085 板岩蓝灰顶栏，每个文字入口前置精致像素小图标，最右以 #6C00FF 高饱和紫胶囊收束。",
      noteEn: "59px slate topbar pairing custom 1-bit pixel icons beside each link with a #6C00FF `Shop` pill."
    },
    {
      id: "playdate-sec-02",
      index: "02",
      nameZh: "铬黄掌机微距与双行巨字首屏",
      nameEn: "Chrome-Yellow Handheld & Wordmark",
      selector: "<section>",
      bbox: "1440 × 920px (y: 60px)",
      img: "/catalog/playdate/sections/02-section.webp",
      noteZh: "正面悬浮铬黄掌机配黑白像素游戏画面与第三季斜角贴纸，下压三行白字导语与巨幅黄色品牌字。",
      noteEn: "Centered Playdate handheld showing 1-bit pixel art above white Roobert lead copy and oversized yellow `playdate` type."
    },
    {
      id: "playdate-sec-03",
      index: "03",
      nameZh: "Teenage Engineering 联名爆炸图",
      nameEn: "Exploded Industrial Anatomy Band",
      selector: "<section>",
      bbox: "1440 × 920px (y: 1744px)",
      img: "/catalog/playdate/sections/03-section.webp",
      noteZh: "#FFC833 纯正铬黄整屏背景上，左列粗黑体讲述反射式屏幕原理，右侧斜向展开主板、扬声器与摇柄爆炸图。",
      noteEn: "#FFC833 full-bleed band pairing `The System.` / `The Design.` copy with an isometric exploded hardware render."
    },
    {
      id: "playdate-sec-04",
      index: "04",
      nameZh: "第一季二十四款黑白像素游戏墙",
      nameEn: "Season One 24-Game 1-Bit Matrix",
      selector: "<section>",
      bbox: "1440 × 920px (y: 4309px)",
      img: "/catalog/playdate/sections/04-section.webp",
      noteZh: "内置防剧透模糊开关按钮，下方以紧凑三列网格陈列二十四款高反差黑白点阵游戏标题卡。",
      noteEn: "`Wait! No spoilers, please!` toggle pill above a dense 3-column grid of 1-bit monochrome game title cards."
    },
    {
      id: "playdate-sec-05",
      index: "05",
      nameZh: "暗炭线框底双列硬件规格矩阵",
      nameEn: "Dark Carbon Blueprint Spec Matrix",
      selector: "<section>",
      bbox: "1440 × 920px (y: 10150px)",
      img: "/catalog/playdate/sections/05-section.webp",
      noteZh: "#212223 暗炭背景两侧若隐若现掌机工程线框图，中央以黄色小图标分两列详列处理器、内存与接口规格。",
      noteEn: "#212223 dark-slate spec table flanked by faint CAD wireframes and accented with #FFC833 technical icons."
    },
    {
      id: "playdate-sec-06",
      index: "06",
      nameZh: "电光紫掌机四视图与品牌页脚",
      nameEn: "Electric-Purple Orthographic Footer",
      selector: "<footer>",
      bbox: "1440 × 1099px (y: 12904px)",
      img: "/catalog/playdate/sections/06-footer.webp",
      noteZh: "#6C00FF 高饱和电光紫底板上平铺掌机正背侧底工程四视图，下方居中白色齿轮 Panic 徽标与四列链接。",
      noteEn: "#6C00FF electric-purple finale staging orthographic Playdate views above the white Panic badge and 4-column links."
    }
  ],
  measuredColors: [
    {
      roleZh: "标志性机身铬黄章节主色",
      roleEn: "Signature Console Chrome Yellow",
      cssVar: "--pd-yellow",
      hex: "#FFC833",
      share: "38.4%"
    },
    {
      roleZh: "首屏工业板岩蓝灰舞台底",
      roleEn: "Hero Industrial Slate Backdrop",
      cssVar: "--pd-slate",
      hex: "#7A8085",
      share: "24.2%"
    },
    {
      roleZh: "暗炭硬件参数底板黑",
      roleEn: "Specs Blueprint Carbon Dark",
      cssVar: "--pd-carbon",
      hex: "#212223",
      share: "13.6%"
    },
    {
      roleZh: "季播与页脚高饱和电光紫",
      roleEn: "Season & Footer Electric Purple",
      cssVar: "--pd-purple",
      hex: "#6C00FF",
      share: "10.8%"
    },
    {
      roleZh: "商店与开发页暖灰工程底",
      roleEn: "Warm Putty Storefront Canvas",
      cssVar: "--pd-putty",
      hex: "#E8E4DA",
      share: "8.2%"
    },
    {
      roleZh: "黄底高对比深褐黑印刷墨色",
      roleEn: "Warm Charcoal Print Ink",
      cssVar: "--pd-ink",
      hex: "#312F28",
      share: "4.8%"
    }
  ],
  measuredTypography: [
    {
      level: "Chapter H2",
      detectedFamily: "Roobert",
      freeAlternative: "Plus Jakarta Sans",
      size: "68.4px",
      weight: "800",
      lineHeight: "68.4px (1.00)",
      tracking: "-0.02em",
      cssSnippet:
        'font-family: "Plus Jakarta Sans", sans-serif; font-size: 68px; font-weight: 800; line-height: 1.0; letter-spacing: -0.02em; color: #312F28;'
    },
    {
      level: "Hero Statement",
      detectedFamily: "Roobert",
      freeAlternative: "Plus Jakarta Sans",
      size: "57px",
      weight: "700",
      lineHeight: "62.7px (1.10)",
      tracking: "-0.015em",
      cssSnippet:
        'font-family: "Plus Jakarta Sans", sans-serif; font-size: 57px; font-weight: 700; line-height: 1.1; color: #FFFFFF;'
    },
    {
      level: "Editorial Body",
      detectedFamily: "Roobert",
      freeAlternative: "DM Sans",
      size: "19px",
      weight: "500",
      lineHeight: "28.5px (1.50)",
      tracking: "0em",
      cssSnippet:
        'font-family: "DM Sans", sans-serif; font-size: 19px; font-weight: 500; line-height: 1.5; color: #312F28;'
    },
    {
      level: "Hardware Spec",
      detectedFamily: "Panic Sans Mono",
      freeAlternative: "Space Mono",
      size: "13px",
      weight: "700",
      lineHeight: "19px (1.46)",
      tracking: "0.02em",
      cssSnippet:
        'font-family: "Space Mono", ui-monospace, monospace; font-size: 13px; font-weight: 700; letter-spacing: 0.02em; color: #F5F3EE;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "铬黄实心通知与表单行动钮（Notify Me!）",
      targetEn: "Chrome-Yellow Action Button",
      radius: "6px",
      border: "none",
      shadow: "none",
      extra: "width: 194px · height: 45px · flat matte fill",
      cssSnippet:
        "height: 45px; padding: 0 24px; border-radius: 6px; background: #FFC833; color: #312F28; font-weight: 800;"
    },
    {
      targetZh: "纯白防剧透切换按钮（No spoilers）",
      targetEn: "White Spoiler-Toggle Button",
      radius: "10px",
      border: "none",
      shadow: "none",
      extra: "width: 351px · height: 54px",
      cssSnippet:
        "height: 54px; padding: 0 28px; border-radius: 10px; background: #FFFFFF; color: #000000; font-weight: 700;"
    },
    {
      targetZh: "电光紫胶囊购买主按钮（Shop Now!!）",
      targetEn: "Electric-Purple Shop Pill",
      radius: "999px",
      border: "2px solid rgba(255, 255, 255, 0.28)",
      shadow: "0 4px 0 rgba(0, 0, 0, 0.22)",
      extra: "tactile toy-button press feel",
      cssSnippet:
        "height: 52px; padding: 0 32px; border-radius: 999px; background: #6C00FF; color: #FFFFFF; font-weight: 800; box-shadow: 0 4px 0 rgba(0, 0, 0, 0.22);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "电光紫首屏购买胶囊（Shop Now!!）",
      targetEn: "Electric-Purple Shop CTA",
      restBg: "#6C00FF",
      restBorder: "rgba(255,255,255,0.28)",
      restColor: "#FFFFFF",
      hoverBg: "#7D1FFF",
      hoverBorder: "#FFFFFF",
      hoverColor: "#FFFFFF",
      transition: "transform 140ms ease, background-color 140ms ease",
      cssSnippet:
        ".pd-shop-pill { background: #6C00FF; color: #FFFFFF; border-radius: 999px; transition: transform 140ms ease, background-color 140ms ease; }\n.pd-shop-pill:hover { background: #7D1FFF; transform: translateY(-2px); }"
    },
    {
      targetZh: "铬黄实心提交按钮（Notify Me!）",
      targetEn: "Chrome-Yellow Submit CTA",
      restBg: "#FFC833",
      restBorder: "transparent",
      restColor: "#312F28",
      hoverBg: "#FFD45E",
      hoverBorder: "transparent",
      hoverColor: "#000000",
      transition: "background-color 150ms ease",
      cssSnippet:
        ".pd-yellow-btn { background: #FFC833; color: #312F28; border-radius: 6px; transition: background-color 150ms ease; }\n.pd-yellow-btn:hover { background: #FFD45E; color: #000000; }"
    },
    {
      targetZh: "第一季黑白像素游戏卡片",
      targetEn: "Season One 1-Bit Game Tile",
      restBg: "#1F1D18",
      restBorder: "#312F28",
      restColor: "#FFFFFF",
      hoverBg: "#000000",
      hoverBorder: "#FFFFFF",
      hoverColor: "#FFC833",
      transition: "transform 160ms cubic-bezier(0.2, 0.8, 0.2, 1)",
      cssSnippet:
        ".pd-game-tile { border: 2px solid #312F28; transition: transform 160ms cubic-bezier(0.2, 0.8, 0.2, 1); }\n.pd-game-tile:hover { transform: scale(1.03); border-color: #FFFFFF; }"
    }
  ]
};
