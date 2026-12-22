import type { CatalogScrapedData } from "@/core/design-md";

export const ghosttyScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-22",
  containerMaxWidth: "800px",
  pages: [
    {
      id: "home",
      path: "/docs/config/keybind",
      url: "https://ghostty.org/docs/config/keybind",
      titleZh: "快捷键指南",
      titleEn: "Keybindings",
      desktopImg: "/catalog/ghostty/pages/home-desktop.jpg",
      mobileImg: "/catalog/ghostty/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "全站顶栏",
          nameEn: "Global navbar",
          layoutZh: "通栏导航",
          layoutEn: "Global toolbar",
          noteZh: "桌面字标、搜索和站点入口同排；手机保留搜索与折叠菜单。",
          noteEn: "The desktop wordmark, search and site links share a row; mobile retains search and a menu.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 1.8391
            },
            mobile: {
              topPct: 0.0,
              heightPct: 1.2316
            }
          }
        },
        {
          index: "02",
          nameZh: "文档导语",
          nameEn: "Documentation intro",
          layoutZh: "文档开篇",
          layoutEn: "Article opening",
          noteZh: "面包屑、主标题和导语各自成层；桌面同时提供章节树和页内提纲。",
          noteEn: "Breadcrumbs, title and introduction each have their own level, with chapter and outline rails on desktop.",
          bounds: {
            desktop: {
              topPct: 1.8391,
              heightPct: 18.212
            },
            mobile: {
              topPct: 1.2316,
              heightPct: 15.1386
            }
          }
        },
        {
          index: "03",
          nameZh: "触发条件",
          nameEn: "Trigger",
          layoutZh: "分层小节",
          layoutEn: "Nested sections",
          noteZh: "将修饰键和触发前缀下沉二级小节并提供行内例子。",
          noteEn: "Modifiers and prefixes sit in nested subheadings with inline examples.",
          bounds: {
            desktop: {
              topPct: 20.0511,
              heightPct: 60.5875
            },
            mobile: {
              topPct: 16.3702,
              heightPct: 63.7701
            }
          }
        },
        {
          index: "04",
          nameZh: "动作设置",
          nameEn: "Action",
          layoutZh: "紧凑表格",
          layoutEn: "Compact table",
          noteZh: "在说明后面放两栏表格，逐项交代动作和含义。",
          noteEn: "A two-column table separates action names and explanations.",
          bounds: {
            desktop: {
              topPct: 80.6386,
              heightPct: 14.023
            },
            mobile: {
              topPct: 80.1403,
              heightPct: 15.0188
            }
          }
        },
        {
          index: "05",
          nameZh: "文章后记",
          nameEn: "After the article",
          layoutZh: "编辑入口",
          layoutEn: "Edit link",
          noteZh: "编辑入口沿正文列，随后留出阅读结束的空隙。",
          noteEn: "The edit link stays in the article column, with space before the end of the page.",
          bounds: {
            desktop: {
              topPct: 94.6616,
              heightPct: 3.1162
            },
            mobile: {
              topPct: 95.1591,
              heightPct: 1.5053
            }
          }
        },
        {
          index: "06",
          nameZh: "网站页脚",
          nameEn: "Site footer",
          layoutZh: "页尾链接",
          layoutEn: "Footer links",
          noteZh: "重复关键入口与版权文字，不与正文混在一起。",
          noteEn: "Key site links and the copyright notice stay separate from the article.",
          bounds: {
            desktop: {
              topPct: 97.7778,
              heightPct: 2.2222
            },
            mobile: {
              topPct: 96.6644,
              heightPct: 3.3356
            }
          }
        }
      ]
    },
    {
      id: "gtk",
      path: "/docs/help/gtk-single-instance",
      url: "https://ghostty.org/docs/help/gtk-single-instance",
      titleZh: "单实例模式",
      titleEn: "GTK single instance",
      desktopImg: "/catalog/ghostty/pages/gtk-desktop.jpg",
      mobileImg: "/catalog/ghostty/pages/gtk-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "全站顶栏",
          nameEn: "Global navbar",
          layoutZh: "通栏导航",
          layoutEn: "Global toolbar",
          noteZh: "桌面字标、搜索和站点入口同排；手机保留搜索与折叠菜单。",
          noteEn: "The desktop wordmark, search and site links share a row; mobile retains search and a menu.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 3.9669
            },
            mobile: {
              topPct: 0.0,
              heightPct: 2.6163
            }
          }
        },
        {
          index: "02",
          nameZh: "文档导语",
          nameEn: "Documentation intro",
          layoutZh: "文档开篇",
          layoutEn: "Article opening",
          noteZh: "面包屑、主标题和导语各自成层；桌面同时提供章节树和页内提纲。",
          noteEn: "Breadcrumbs, title and introduction each have their own level, with chapter and outline rails on desktop.",
          bounds: {
            desktop: {
              topPct: 3.9669,
              heightPct: 33.6089
            },
            mobile: {
              topPct: 2.6163,
              heightPct: 32.3764
            }
          }
        },
        {
          index: "03",
          nameZh: "环境检测",
          nameEn: "CLI environment",
          layoutZh: "说明序列",
          layoutEn: "Prose sequence",
          noteZh: "在正文中用内联等宽格式标明环境变量。",
          noteEn: "Inline fixed-width type identifies environment variable names.",
          bounds: {
            desktop: {
              topPct: 37.5758,
              heightPct: 24.7933
            },
            mobile: {
              topPct: 34.9927,
              heightPct: 27.471
            }
          }
        },
        {
          index: "04",
          nameZh: "强制配置",
          nameEn: "Forcing the mode",
          layoutZh: "步骤示例",
          layoutEn: "Step examples",
          noteZh: "把模式配置独立分节说明，避免与检测逻辑混写。",
          noteEn: "Give mode overrides their own section, separate from environment detection.",
          bounds: {
            desktop: {
              topPct: 62.3691,
              heightPct: 14.6557
            },
            mobile: {
              topPct: 62.4637,
              heightPct: 14.2078
            }
          }
        },
        {
          index: "05",
          nameZh: "性能与内存",
          nameEn: "Performance and memory",
          layoutZh: "解释段落",
          layoutEn: "Explanatory prose",
          noteZh: "把性能取舍收在文末，先完成核心配置说明。",
          noteEn: "Discuss tradeoffs after the core settings.",
          bounds: {
            desktop: {
              topPct: 77.0248,
              heightPct: 11.46
            },
            mobile: {
              topPct: 76.6715,
              heightPct: 13.0087
            }
          }
        },
        {
          index: "06",
          nameZh: "文章后记",
          nameEn: "After the article",
          layoutZh: "编辑入口",
          layoutEn: "Edit link",
          noteZh: "编辑入口沿正文列，随后留出阅读结束的空隙。",
          noteEn: "The edit link stays in the article column, with space before the end of the page.",
          bounds: {
            desktop: {
              topPct: 88.4848,
              heightPct: 6.7218
            },
            mobile: {
              topPct: 89.6802,
              heightPct: 3.1977
            }
          }
        },
        {
          index: "07",
          nameZh: "网站页脚",
          nameEn: "Site footer",
          layoutZh: "页尾链接",
          layoutEn: "Footer links",
          noteZh: "重复关键入口与版权文字，不与正文混在一起。",
          noteEn: "Key site links and the copyright notice stay separate from the article.",
          bounds: {
            desktop: {
              topPct: 95.2066,
              heightPct: 4.7934
            },
            mobile: {
              topPct: 92.8779,
              heightPct: 7.1221
            }
          }
        }
      ]
    },
    {
      id: "features",
      path: "/docs/features",
      url: "https://ghostty.org/docs/features",
      titleZh: "功能概览",
      titleEn: "Features",
      desktopImg: "/catalog/ghostty/pages/features-desktop.jpg",
      mobileImg: "/catalog/ghostty/pages/features-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "全站顶栏",
          nameEn: "Global navbar",
          layoutZh: "通栏导航",
          layoutEn: "Global toolbar",
          noteZh: "桌面字标、搜索和站点入口同排；手机保留搜索与折叠菜单。",
          noteEn: "The desktop wordmark, search and site links share a row; mobile retains search and a menu.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 2.7533
            },
            mobile: {
              topPct: 0.0,
              heightPct: 1.6838
            }
          }
        },
        {
          index: "02",
          nameZh: "文档导语",
          nameEn: "Documentation intro",
          layoutZh: "文档开篇",
          layoutEn: "Article opening",
          noteZh: "面包屑、主标题和导语各自成层；桌面同时提供章节树和页内提纲。",
          noteEn: "Breadcrumbs, title and introduction each have their own level, with chapter and outline rails on desktop.",
          bounds: {
            desktop: {
              topPct: 2.7533,
              heightPct: 23.2505
            },
            mobile: {
              topPct: 1.6838,
              heightPct: 20.0187
            }
          }
        },
        {
          index: "03",
          nameZh: "重点功能",
          nameEn: "Feature highlights",
          layoutZh: "功能清单",
          layoutEn: "Feature list",
          noteZh: "将主要功能整理成可扫读的列表并附链接。",
          noteEn: "A linked list presents the main features for scanning.",
          bounds: {
            desktop: {
              topPct: 26.0038,
              heightPct: 40.6884
            },
            mobile: {
              topPct: 21.7025,
              heightPct: 44.8784
            }
          }
        },
        {
          index: "04",
          nameZh: "终端能力",
          nameEn: "Terminal features",
          layoutZh: "分组清单",
          layoutEn: "Grouped list",
          noteZh: "把终端特性与产品级功能独立分组。",
          noteEn: "Group terminal-specific features separately from product highlights.",
          bounds: {
            desktop: {
              topPct: 66.6922,
              heightPct: 18.3556
            },
            mobile: {
              topPct: 66.5809,
              heightPct: 20.1824
            }
          }
        },
        {
          index: "05",
          nameZh: "注释与链接",
          nameEn: "Footnotes",
          layoutZh: "页底注释",
          layoutEn: "End notes",
          noteZh: "在页面末尾集中给出补充说明。",
          noteEn: "Collate supplementary explanations at the end of the article.",
          bounds: {
            desktop: {
              topPct: 85.0478,
              heightPct: 6.9598
            },
            mobile: {
              topPct: 86.7633,
              heightPct: 6.6184
            }
          }
        },
        {
          index: "06",
          nameZh: "文章后记",
          nameEn: "After the article",
          layoutZh: "编辑入口",
          layoutEn: "Edit link",
          noteZh: "编辑入口沿正文列，随后留出阅读结束的空隙。",
          noteEn: "The edit link stays in the article column, with space before the end of the page.",
          bounds: {
            desktop: {
              topPct: 92.0076,
              heightPct: 4.6654
            },
            mobile: {
              topPct: 93.3817,
              heightPct: 2.058
            }
          }
        },
        {
          index: "07",
          nameZh: "网站页脚",
          nameEn: "Site footer",
          layoutZh: "页尾链接",
          layoutEn: "Footer links",
          noteZh: "重复关键入口与版权文字，不与正文混在一起。",
          noteEn: "Key site links and the copyright notice stay separate from the article.",
          bounds: {
            desktop: {
              topPct: 96.673,
              heightPct: 3.327
            },
            mobile: {
              topPct: 95.4397,
              heightPct: 4.5603
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "nav",
      index: "01",
      nameZh: "顶部导航",
      nameEn: "Top navigation",
      selector: "<header>",
      bbox: "1440 × 72px (y: 0px)",
      img: "/catalog/ghostty/sections/01-nav.jpg",
      noteZh: "品牌、搜索、站点入口并排布局。",
      noteEn: "Branding, search and site links align in one row."
    },
    {
      id: "opening",
      index: "02",
      nameZh: "文章开篇",
      nameEn: "Article opening",
      selector: "main",
      bbox: "1440 × 690px (y: 72px)",
      img: "/catalog/ghostty/sections/02-opening.jpg",
      noteZh: "同时呈现面包屑、标题、导语和三栏阅读。",
      noteEn: "The chapter tree and outline frame breadcrumbs, title and introduction."
    },
    {
      id: "trigger",
      index: "03",
      nameZh: "触发键示例",
      nameEn: "Trigger examples",
      selector: "main h2",
      bbox: "1440 × 760px (y: 775px)",
      img: "/catalog/ghostty/sections/03-trigger.jpg",
      noteZh: "用分节标题与等宽语法示例解释按键触发。",
      noteEn: "A section heading and monospace examples explain shortcut triggers."
    },
    {
      id: "footer",
      index: "04",
      nameZh: "网站页脚",
      nameEn: "Site footer",
      selector: "<footer>",
      bbox: "1440 × 87px (y: 3828px)",
      img: "/catalog/ghostty/sections/04-footer.jpg",
      noteZh: "页尾链接与版权独立成行。",
      noteEn: "Site links and attribution form their own band."
    }
  ],
  measuredColors: [
    {
      roleZh: "暗色画布",
      roleEn: "Canvas",
      cssVar: "--gray-0",
      hex: "#0F0F11",
      share: "Observed CSS / computed style"
    },
    {
      roleZh: "搜索表面",
      roleEn: "Search surface",
      cssVar: "--gray-1",
      hex: "#16161A",
      share: "Observed CSS / computed style"
    },
    {
      roleZh: "搜索分隔",
      roleEn: "Search border",
      cssVar: "--gray-2",
      hex: "#242428",
      share: "Observed CSS / computed style"
    },
    {
      roleZh: "代码描边",
      roleEn: "Code outline",
      cssVar: "--gray-3",
      hex: "#4C4C50",
      share: "Observed CSS / computed style"
    },
    {
      roleZh: "导语文字",
      roleEn: "Muted prose",
      cssVar: "--gray-5",
      hex: "#959597",
      share: "Observed CSS / computed style"
    },
    {
      roleZh: "标题文字",
      roleEn: "Heading ink",
      cssVar: "--gray-9",
      hex: "#F0F0F4",
      share: "Observed CSS / computed style"
    },
    {
      roleZh: "下载描边",
      roleEn: "Primary stroke",
      cssVar: "--brand-color",
      hex: "#3551F3",
      share: "Observed CSS / computed style"
    }
  ],
  measuredTypography: [
    {
      level: "Article title",
      detectedFamily: "Pretendard Std Variable",
      freeAlternative: "Inter",
      size: "35px",
      weight: "500",
      lineHeight: "42px",
      tracking: "normal",
      cssSnippet: "font: 500 35px/42px \"Pretendard Std Variable\";"
    },
    {
      level: "Introduction",
      detectedFamily: "Pretendard Std Variable",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "22.4px",
      tracking: "normal",
      cssSnippet: "font: 400 16px/22.4px \"Pretendard Std Variable\";"
    },
    {
      level: "Section heading",
      detectedFamily: "Pretendard Std Variable",
      freeAlternative: "Inter",
      size: "25px",
      weight: "500",
      lineHeight: "30px",
      tracking: "normal",
      cssSnippet: "font: 500 25px/30px \"Pretendard Std Variable\";"
    },
    {
      level: "Code sample",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "16px",
      weight: "400",
      lineHeight: "normal",
      tracking: "normal",
      cssSnippet: "font: 400 16px/normal \"JetBrains Mono\";"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "搜索按钮",
      targetEn: "Search button",
      radius: "6px",
      border: "1px solid rgb(36, 36, 40)",
      shadow: "none",
      extra: "192px wide; padding 0px 10px.",
      cssSnippet: "border-radius: 6px; padding: 0px 10px; border-top: 1px solid rgb(36, 36, 40);"
    },
    {
      targetZh: "下载按钮",
      targetEn: "Download action",
      radius: "6px",
      border: "1px solid rgb(53, 81, 243)",
      shadow: "none",
      extra: "140px wide; padding 10px 34px.",
      cssSnippet: "border-radius: 6px; padding: 10px 34px; border-top: 1px solid rgb(53, 81, 243);"
    },
    {
      targetZh: "代码容器",
      targetEn: "Code block",
      radius: "5px",
      border: "1px solid rgb(76, 76, 80)",
      shadow: "none",
      extra: "709px wide; padding 0px.",
      cssSnippet: "border-radius: 5px; padding: 0px; border-top: 1px solid rgb(76, 76, 80);"
    },
    {
      targetZh: "文章容器",
      targetEn: "Article container",
      radius: "0px",
      border: "0px none rgb(255, 255, 255)",
      shadow: "none",
      extra: "800px wide; padding 0px 24px.",
      cssSnippet: "border-radius: 0px; padding: 0px 24px; border-top: 0px none rgb(255, 255, 255);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "站内搜索",
      targetEn: "Search docs",
      restBg: "#16161A",
      restBorder: "1px solid rgb(36, 36, 40)",
      restColor: "#959597",
      hoverBg: "#16161A",
      hoverBorder: "1px solid rgb(76, 76, 80)",
      hoverColor: "#F0F0F4",
      transition: "all",
      cssSnippet: "nav button[aria-label*='Search' i]:hover { color: rgb(240, 240, 244); background: rgb(22, 22, 26); border-top: 1px solid rgb(76, 76, 80); }"
    },
    {
      targetZh: "下载入口",
      targetEn: "Download",
      restBg: "transparent",
      restBorder: "1px solid rgb(53, 81, 243)",
      restColor: "#F0F0F4",
      hoverBg: "#3551F3",
      hoverBorder: "1px solid rgb(53, 81, 243)",
      hoverColor: "#F0F0F4",
      transition: "background-color 0.15s",
      cssSnippet: "nav a[href='/download']:hover { color: rgb(240, 240, 244); background: rgb(53, 81, 243); border-top: 1px solid rgb(53, 81, 243); }"
    }
  ]
};
