import type { CatalogScrapedData } from "@/core/design-md";

export const discourseScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-22",
  containerMaxWidth: "952px",
  pages: [
    {
      id: "home",
      path: "/badges",
      url: "https://try.discourse.org/badges",
      titleZh: "徽章目录",
      titleEn: "Badge catalog",
      desktopImg: "/catalog/discourse/pages/home-desktop.jpg",
      mobileImg: "/catalog/discourse/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "论坛顶栏",
          nameEn: "Forum toolbar",
          layoutZh: "品牌工具",
          layoutEn: "Forum toolbar",
          noteZh: "桌面含中间搜索框；手机保留登录和菜单，控件原样收窄。",
          noteEn: "Desktop keeps the center search field; the narrow toolbar keeps sign-in and menu controls.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 1.57986
            },
            mobile: {
              topPct: 0.0,
              heightPct: 0.66838
            }
          }
        },
        {
          index: "02",
          nameZh: "目录标题",
          nameEn: "Directory heading",
          layoutZh: "单列标题",
          layoutEn: "List heading",
          noteZh: "标题独立位于白色主区顶端，间距分隔第一组。",
          noteEn: "The title sits above the grouped grid with deliberate white space.",
          bounds: {
            desktop: {
              topPct: 1.57986,
              heightPct: 1.99457
            },
            mobile: {
              topPct: 0.66838,
              heightPct: 0.96792
            }
          }
        },
        {
          index: "03",
          nameZh: "入门徽章",
          nameEn: "Getting started",
          layoutZh: "图标卡片",
          layoutEn: "Icon cards",
          noteZh: "桌面三列；手机为单列。卡片左边是色彩图标，右边是说明。",
          noteEn: "Three desktop columns become one on mobile; a colorful icon sits left of the caption.",
          bounds: {
            desktop: {
              topPct: 3.57443,
              heightPct: 27.10318
            },
            mobile: {
              topPct: 1.6363,
              heightPct: 30.28014
            }
          }
        },
        {
          index: "04",
          nameZh: "社区徽章",
          nameEn: "Community badges",
          layoutZh: "图标卡片",
          layoutEn: "Icon cards",
          noteZh: "以铜、银、金区别等级，沿用同一种卡片结构。",
          noteEn: "Bronze, silver, and gold distinguish tiers within the same card pattern.",
          bounds: {
            desktop: {
              topPct: 30.67761,
              heightPct: 40.82671
            },
            mobile: {
              topPct: 31.91644,
              heightPct: 43.35525
            }
          }
        },
        {
          index: "05",
          nameZh: "发帖徽章",
          nameEn: "Posting badges",
          layoutZh: "图标卡片",
          layoutEn: "Icon cards",
          noteZh: "使用同一图文卡片表现不同的发帖与链接事件。",
          noteEn: "The same icon-and-copy card describes post and link milestones.",
          bounds: {
            desktop: {
              topPct: 71.50432,
              heightPct: 12.65885
            },
            mobile: {
              topPct: 75.27169,
              heightPct: 14.01838
            }
          }
        },
        {
          index: "06",
          nameZh: "信任等级",
          nameEn: "Trust levels",
          layoutZh: "等级卡片",
          layoutEn: "Trust cards",
          noteZh: "固定人物符号与变化的等级颜色形成一组连续卡。",
          noteEn: "An identical person glyph and tier colors create a coherent group.",
          bounds: {
            desktop: {
              topPct: 84.16317,
              heightPct: 10.82301
            },
            mobile: {
              topPct: 89.29007,
              heightPct: 8.47158
            }
          }
        },
        {
          index: "07",
          nameZh: "示例徽章",
          nameEn: "Example badge",
          layoutZh: "单卡收尾",
          layoutEn: "Single-card end",
          noteZh: "示范站保留一个宽卡示例，无描述或获奖人名。",
          noteEn: "The demo ends with one wide example card; it has no description or recipient name.",
          bounds: {
            desktop: {
              topPct: 94.98618,
              heightPct: 5.01382
            },
            mobile: {
              topPct: 97.76164,
              heightPct: 2.23836
            }
          }
        }
      ]
    },
    {
      id: "guidelines",
      path: "/guidelines",
      url: "https://try.discourse.org/guidelines",
      titleZh: "社区指南",
      titleEn: "Community guidelines",
      desktopImg: "/catalog/discourse/pages/guidelines-desktop.jpg",
      mobileImg: "/catalog/discourse/pages/guidelines-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "论坛顶栏",
          nameEn: "Forum toolbar",
          layoutZh: "品牌工具",
          layoutEn: "Forum toolbar",
          noteZh: "桌面含中间搜索框；手机保留登录和菜单，控件原样收窄。",
          noteEn: "Desktop keeps the center search field; the narrow toolbar keeps sign-in and menu controls.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 2.44555
            },
            mobile: {
              topPct: 0.0,
              heightPct: 1.53675
            }
          }
        },
        {
          index: "02",
          nameZh: "站务页签",
          nameEn: "Site information tabs",
          layoutZh: "横滚页签",
          layoutEn: "Scrollable tabs",
          noteZh: "手机页签条可原生横滑；初始端露出右侧后续页签。",
          noteEn: "The native mobile tab strip can scroll horizontally; its initial position shows the start of the next tab.",
          bounds: {
            desktop: {
              topPct: 2.44555,
              heightPct: 3.54528
            },
            mobile: {
              topPct: 1.53675,
              heightPct: 2.54016
            }
          }
        },
        {
          index: "03",
          nameZh: "讨论开篇",
          nameEn: "Conversation basics",
          layoutZh: "单列正文",
          layoutEn: "Single-column copy",
          noteZh: "短段和蓝紫色章节标题沿同一阅读轴。",
          noteEn: "Short paragraphs and violet headings follow one reading axis.",
          bounds: {
            desktop: {
              topPct: 5.99083,
              heightPct: 20.27742
            },
            mobile: {
              topPct: 4.0769,
              heightPct: 21.52178
            }
          }
        },
        {
          index: "04",
          nameZh: "参与讨论",
          nameEn: "Participation",
          layoutZh: "段落列表",
          layoutEn: "Prose and lists",
          noteZh: "列表与短段交替，标题链接用于指向本节。",
          noteEn: "Lists alternate with prose, and the linked heading points to its own section.",
          bounds: {
            desktop: {
              topPct: 26.26825,
              heightPct: 20.88842
            },
            mobile: {
              topPct: 25.59869,
              heightPct: 20.68215
            }
          }
        },
        {
          index: "05",
          nameZh: "举报与文明",
          nameEn: "Flags and conduct",
          layoutZh: "段落列表",
          layoutEn: "Prose and lists",
          noteZh: "同样的字阶容纳多段说明以及行为清单。",
          noteEn: "The same hierarchy accommodates repeated prose and behavioral lists.",
          bounds: {
            desktop: {
              topPct: 47.15667,
              heightPct: 27.91976
            },
            mobile: {
              topPct: 46.28084,
              heightPct: 29.25591
            }
          }
        },
        {
          index: "06",
          nameZh: "整理与原创",
          nameEn: "Order and ownership",
          layoutZh: "段落列表",
          layoutEn: "Prose and lists",
          noteZh: "在长段中保留足够行距，再用子项分解说明。",
          noteEn: "Consistent line height and bullet points break the longer rules into smaller units.",
          bounds: {
            desktop: {
              topPct: 75.07642,
              heightPct: 17.83187
            },
            mobile: {
              topPct: 75.53675,
              heightPct: 17.91759
            }
          }
        },
        {
          index: "07",
          nameZh: "条款入口",
          nameEn: "Terms link",
          layoutZh: "正文收尾",
          layoutEn: "Prose ending",
          noteZh: "最后短段以行内链接收尾，没有展开外部条款页面。",
          noteEn: "The last short paragraph uses inline links rather than embedding another legal page.",
          bounds: {
            desktop: {
              topPct: 92.90829,
              heightPct: 7.09171
            },
            mobile: {
              topPct: 93.45433,
              heightPct: 6.54567
            }
          }
        }
      ]
    },
    {
      id: "search",
      path: "/search",
      url: "https://try.discourse.org/search",
      titleZh: "搜索空态",
      titleEn: "Search empty state",
      desktopImg: "/catalog/discourse/pages/search-desktop.jpg",
      mobileImg: "/catalog/discourse/pages/search-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "论坛顶栏",
          nameEn: "Forum toolbar",
          layoutZh: "品牌工具",
          layoutEn: "Forum toolbar",
          noteZh: "桌面含中间搜索框；手机保留登录和菜单，控件原样收窄。",
          noteEn: "Desktop keeps the center search field; the narrow toolbar keeps sign-in and menu controls.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 7.11111
            },
            mobile: {
              topPct: 0.0,
              heightPct: 6.9372
            }
          }
        },
        {
          index: "02",
          nameZh: "搜索类型",
          nameEn: "Search types",
          layoutZh: "平排页签",
          layoutEn: "Search tabs",
          noteZh: "帖子、分组和用户三种搜索范围用下划线标记状态。",
          noteEn: "An underline identifies the selected scope among posts, categories and tags, and users.",
          bounds: {
            desktop: {
              topPct: 7.11111,
              heightPct: 8.55556
            },
            mobile: {
              topPct: 6.9372,
              heightPct: 7.99171
            }
          }
        },
        {
          index: "03",
          nameZh: "搜索控件",
          nameEn: "Search controls",
          layoutZh: "查询与筛选",
          layoutEn: "Query and filters",
          noteZh: "桌面查询框与按钮并排；手机改成整行按钮，下方仍是筛选。",
          noteEn: "The query and button share a desktop row; mobile stacks the full-width action above filters.",
          bounds: {
            desktop: {
              topPct: 15.66667,
              heightPct: 18.33333
            },
            mobile: {
              topPct: 14.92891,
              heightPct: 24.92062
            }
          }
        },
        {
          index: "04",
          nameZh: "未查询态",
          nameEn: "No query yet",
          layoutZh: "原生留白",
          layoutEn: "Native empty space",
          noteZh: "尚未提交关键词，搜索区域按原站保留留白，无用户内容。",
          noteEn: "No query was submitted; the original empty area contains no user content.",
          bounds: {
            desktop: {
              topPct: 34.0,
              heightPct: 66.0
            },
            mobile: {
              topPct: 39.84953,
              heightPct: 60.15047
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "header",
      index: "01",
      nameZh: "论坛顶栏",
      nameEn: "Forum toolbar",
      selector: ".d-header",
      bbox: "1440 × 64px (y: 0px)",
      img: "/catalog/discourse/sections/01-header.jpg",
      noteZh: "64px 栏内的品牌、搜索和账户入口。",
      noteEn: "The 64px toolbar combines the brand, search, and account controls."
    },
    {
      id: "opening",
      index: "02",
      nameZh: "入门徽章",
      nameEn: "Getting-started badges",
      selector: ".badge-grouping",
      bbox: "1440 × 430px (y: 64px)",
      img: "/catalog/discourse/sections/02-opening.jpg",
      noteZh: "主区标题及等宽三列卡片。",
      noteEn: "The title area and three equal-width card columns."
    },
    {
      id: "community",
      index: "03",
      nameZh: "社区徽章",
      nameEn: "Community badges",
      selector: ".badge-grouping:nth-of-type(2)",
      bbox: "1440 × 488px (y: 1243px)",
      img: "/catalog/discourse/sections/03-community.jpg",
      noteZh: "同一结构表达多种社区里程碑。",
      noteEn: "One reusable card pattern accommodates different community milestones."
    },
    {
      id: "trust-level",
      index: "04",
      nameZh: "信任等级",
      nameEn: "Trust levels",
      selector: ".badge-grouping:nth-of-type(4)",
      bbox: "1440 × 439px (y: 3409px)",
      img: "/catalog/discourse/sections/04-trust-level.jpg",
      noteZh: "同一人物图标和不同颜色标出信任等级。",
      noteEn: "One person glyph and different tier colors mark trust levels."
    }
  ],
  measuredColors: [
    {
      roleZh: "外框底色",
      roleEn: "Outer canvas",
      cssVar: "body background",
      hex: "#EEF1FF",
      share: "Live computed CSS (sRGB equivalent)"
    },
    {
      roleZh: "主区底色",
      roleEn: "Content canvas",
      cssVar: "#main-outlet background",
      hex: "#FFFFFF",
      share: "Live computed CSS (sRGB equivalent)"
    },
    {
      roleZh: "标题墨色",
      roleEn: "Heading ink",
      cssVar: "h1 color",
      hex: "#1A1A1A",
      share: "Live computed CSS (sRGB equivalent)"
    },
    {
      roleZh: "卡片边线",
      roleEn: "Card rule",
      cssVar: ".badge-card border",
      hex: "#E8E8E8",
      share: "Live computed CSS (sRGB equivalent)"
    },
    {
      roleZh: "区组灰字",
      roleEn: "Grouping gray",
      cssVar: ".badge-grouping h2 color",
      hex: "#8D8D8D",
      share: "Live computed CSS (sRGB equivalent)"
    },
    {
      roleZh: "主按钮色",
      roleEn: "Action indigo",
      cssVar: "button.btn-primary background",
      hex: "#595BCA",
      share: "Live computed CSS (sRGB equivalent)"
    },
    {
      roleZh: "铜级图标",
      roleEn: "Bronze icon",
      cssVar: ".badge-card svg fill",
      hex: "#CD7F32",
      share: "Live computed CSS (sRGB equivalent)"
    },
    {
      roleZh: "当前导航",
      roleEn: "Selected navigation",
      cssVar: "active sidebar background",
      hex: "#D7E0FF",
      share: "Live computed CSS (sRGB equivalent)"
    }
  ],
  measuredTypography: [
    {
      level: "Directory title",
      detectedFamily: "Open Sans",
      freeAlternative: "Inter",
      size: "32px",
      weight: "700",
      lineHeight: "44.8px",
      tracking: "normal",
      cssSnippet: "font: 700 32px/44.8px \"Open Sans\";"
    },
    {
      level: "Badge group",
      detectedFamily: "Open Sans",
      freeAlternative: "Inter",
      size: "24px",
      weight: "700",
      lineHeight: "33.6px",
      tracking: "normal",
      cssSnippet: "font: 700 24px/33.6px \"Open Sans\";"
    },
    {
      level: "Badge label",
      detectedFamily: "Open Sans",
      freeAlternative: "Inter",
      size: "21.112px",
      weight: "700",
      lineHeight: "29.5568px",
      tracking: "normal",
      cssSnippet: "font: 700 21.112px/29.5568px \"Open Sans\";"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "徽章卡片",
      targetEn: "Badge card",
      radius: "8px",
      border: "1px solid #E8E8E8",
      shadow: "none",
      extra: "306.66px wide; padding 0px.",
      cssSnippet: ".badge-card { border-radius: 8px; padding: 0px; }"
    },
    {
      targetZh: "白色主区",
      targetEn: "White content surface",
      radius: "20px",
      border: "none",
      shadow: "none",
      extra: "1141.28px wide; padding 16px 0px 24px.",
      cssSnippet: "#main-outlet { border-radius: 20px; padding: 16px 0px 24px; }"
    },
    {
      targetZh: "侧栏入口",
      targetEn: "Sidebar link",
      radius: "8px",
      border: "none",
      shadow: "none",
      extra: "256px wide; padding 0px 4px.",
      cssSnippet: ".sidebar-section-link { border-radius: 8px; padding: 0px 4px; }"
    },
    {
      targetZh: "主操作钮",
      targetEn: "Primary action",
      radius: "100px",
      border: "none",
      shadow: "none",
      extra: "72.09px wide; padding 6.9648px 9.05424px.",
      cssSnippet: "button.btn-primary { border-radius: 100px; padding: 6.9648px 9.05424px; }"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "侧栏项目",
      targetEn: "Sidebar item",
      restBg: "transparent",
      restBorder: "#494C65",
      restColor: "#494C65",
      hoverBg: "#D7E0FF",
      hoverBorder: "#1A1A1A",
      hoverColor: "#1A1A1A",
      transition: "Rest and hover measured after 210ms",
      cssSnippet: ".sidebar-section-link:hover { color: rgb(26, 26, 26); background: oklch(0.92 0.0841985 278.205); }"
    },
    {
      targetZh: "站务页签",
      targetEn: "Information tab",
      restBg: "transparent",
      restBorder: "#1A1A1A",
      restColor: "#1A1A1A",
      hoverBg: "transparent",
      hoverBorder: "#595BCA",
      hoverColor: "#595BCA",
      transition: "Rest and hover measured after 210ms",
      cssSnippet: ".nav-pills a:hover { color: oklch(0.529982 0.168397 278.205); background: rgba(0, 0, 0, 0); }"
    }
  ]
};
