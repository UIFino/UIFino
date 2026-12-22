import type { CatalogScrapedData } from "@/core/design-md";

export const vitestScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-22",
  containerMaxWidth: "688px",
  pages: [
    {
      id: "guide",
      titleZh: "入门指南",
      titleEn: "Getting Started",
      path: "/guide/",
      url: "https://vitest.dev/guide/",
      desktopImg: "/catalog/vitest/pages/guide-desktop.jpg",
      mobileImg: "/catalog/vitest/pages/guide-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "文档导航",
          nameEn: "Documentation navigation",
          layoutZh: "全宽顶栏",
          layoutEn: "Site nav",
          noteZh: "用字标、产品导航和检索入口识别文档站，手机收为字标与菜单。",
          noteEn:
            "The wordmark, product links and search identify the docs; mobile condenses the bar into a mark and menu.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 1.7393
            },
            mobile: {
              topPct: 0.0,
              heightPct: 1.4529
            }
          }
        },
        {
          index: "02",
          nameZh: "指南入口与试用",
          nameEn: "Introduction and playground",
          layoutZh: "文档导语",
          layoutEn: "Guide entry",
          noteZh: "在同一阅读栏介绍工具定位，给出理由页与在线试用入口。",
          noteEn:
            "Introduce the tool and link to its rationale and online playground within the reading column.",
          bounds: {
            desktop: {
              topPct: 1.7393,
              heightPct: 10.8869
            },
            mobile: {
              topPct: 1.4529,
              heightPct: 11.6592
            }
          }
        },
        {
          index: "03",
          nameZh: "安装与环境",
          nameEn: "Install and prerequisites",
          layoutZh: "标签代码",
          layoutEn: "Tabbed commands",
          noteZh: "用包管理器标签切换命令，再通过提示块交代版本与配置文件。",
          noteEn:
            "Package-manager tabs share one installer block; a tip calls out versions and setup.",
          bounds: {
            desktop: {
              topPct: 12.6262,
              heightPct: 18.6815
            },
            mobile: {
              topPct: 13.1121,
              heightPct: 20.6278
            }
          }
        },
        {
          index: "04",
          nameZh: "编写第一个测试",
          nameEn: "Write the first test",
          layoutZh: "示例串联",
          layoutEn: "Example sequence",
          noteZh: "从被测函数、测试代码、运行脚本到终端结果逐段展示。",
          noteEn:
            "The function, test, run script and terminal output are separate steps in one sequence.",
          bounds: {
            desktop: {
              topPct: 31.3077,
              heightPct: 34.0348
            },
            mobile: {
              topPct: 33.7399,
              heightPct: 33.3453
            }
          }
        },
        {
          index: "05",
          nameZh: "配置与编辑器",
          nameEn: "Configuration and IDEs",
          layoutZh: "短节索引",
          layoutEn: "Short sections",
          noteZh: "配置文档和编辑器扩展分别给出入口，避免挤进示例代码。",
          noteEn:
            "Configuration and editor integration use short link-led sections separate from the code walkthrough.",
          bounds: {
            desktop: {
              topPct: 65.3425,
              heightPct: 10.1782
            },
            mobile: {
              topPct: 67.0852,
              heightPct: 10.009
            }
          }
        },
        {
          index: "06",
          nameZh: "示例与交流",
          nameEn: "Examples and community",
          layoutZh: "链接表格",
          layoutEn: "Example table",
          noteZh: "按框架列出示例、源码与在线运行入口，再给出社区链接。",
          noteEn:
            "A framework table pairs source links with online examples before community links.",
          bounds: {
            desktop: {
              topPct: 75.5207,
              heightPct: 18.7889
            },
            mobile: {
              topPct: 77.0942,
              heightPct: 16.8968
            }
          }
        },
        {
          index: "07",
          nameZh: "编辑与翻页",
          nameEn: "Edit and pagination",
          layoutZh: "前后翻页",
          layoutEn: "Article footer",
          noteZh: "正文后提供编辑入口、更新时间和相邻文档链接，手机把翻页链接叠放。",
          noteEn:
            "The edit link, update note and neighboring pages follow the article. Mobile stacks the pager links.",
          bounds: {
            desktop: {
              topPct: 94.3096,
              heightPct: 5.6904
            },
            mobile: {
              topPct: 93.991,
              heightPct: 6.009
            }
          }
        }
      ]
    },
    {
      id: "types",
      titleZh: "类型断言索引",
      titleEn: "expectTypeOf reference",
      path: "/api/expect-typeof",
      url: "https://vitest.dev/api/expect-typeof",
      desktopImg: "/catalog/vitest/pages/types-desktop.jpg",
      mobileImg: "/catalog/vitest/pages/types-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "文档导航",
          nameEn: "Documentation navigation",
          layoutZh: "全宽顶栏",
          layoutEn: "Site nav",
          noteZh: "用字标、产品导航和检索入口识别文档站，手机收为字标与菜单。",
          noteEn:
            "The wordmark, product links and search identify the docs; mobile condenses the bar into a mark and menu.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 0.4942
            },
            mobile: {
              topPct: 0.0,
              heightPct: 0.4416
            }
          }
        },
        {
          index: "02",
          nameZh: "断言入口与示例",
          nameEn: "Type assertion overview",
          layoutZh: "警示示例",
          layoutEn: "Warning and code",
          noteZh: "先说明类型检查不产生运行时行为，随后给出签名与例子。",
          noteEn: "Start with the typechecking caveat before signatures, usage and examples.",
          bounds: {
            desktop: {
              topPct: 0.4942,
              heightPct: 1.9218
            },
            mobile: {
              topPct: 0.4416,
              heightPct: 2.1805
            }
          }
        },
        {
          index: "03",
          nameZh: "匹配与提取",
          nameEn: "Matching and extraction",
          layoutZh: "签名列表",
          layoutEn: "Signature list",
          noteZh: "从反向断言、精确比较到提取与排除，用重复的签名和短示例组织阅读。",
          noteEn:
            "Negation, exact matching, extraction and exclusion share a repeated signature-and-example rhythm.",
          bounds: {
            desktop: {
              topPct: 2.416,
              heightPct: 23.6227
            },
            mobile: {
              topPct: 2.6221,
              heightPct: 23.877
            }
          }
        },
        {
          index: "04",
          nameZh: "返回值与参数",
          nameEn: "Return and parameter types",
          layoutZh: "代码索引",
          layoutEn: "Code index",
          noteZh: "返回值、实参、实例、集合元素和异步解析依次展开。",
          noteEn:
            "Return types, parameters, instances, collection items and resolved values each get a section.",
          bounds: {
            desktop: {
              topPct: 26.0387,
              heightPct: 30.0348
            },
            mobile: {
              topPct: 26.4991,
              heightPct: 30.446
            }
          }
        },
        {
          index: "05",
          nameZh: "基本类型断言",
          nameEn: "Primitive type matchers",
          layoutZh: "紧凑参考",
          layoutEn: "Matcher reference",
          noteZh: "按基本类型逐项解释检查方法，让扫描者借标题定位而不是通读。",
          noteEn:
            "Individual primitive-type matchers are locatable by headings without reading every example.",
          bounds: {
            desktop: {
              topPct: 56.0735,
              heightPct: 29.0891
            },
            mobile: {
              topPct: 56.9451,
              heightPct: 27.682
            }
          }
        },
        {
          index: "06",
          nameZh: "调用与属性",
          nameEn: "Calls and properties",
          layoutZh: "示例参考",
          layoutEn: "Example reference",
          noteZh: "可调用、可构造与属性断言收束到品牌类型的边界说明。",
          noteEn: "Callable, constructible and property examples lead to the branded-types caveat.",
          bounds: {
            desktop: {
              topPct: 85.1626,
              heightPct: 13.2207
            },
            mobile: {
              topPct: 84.6271,
              heightPct: 13.5467
            }
          }
        },
        {
          index: "07",
          nameZh: "编辑与翻页",
          nameEn: "Edit and pagination",
          layoutZh: "前后翻页",
          layoutEn: "Article footer",
          noteZh: "正文后提供编辑入口、更新时间和相邻文档链接，手机把翻页链接叠放。",
          noteEn:
            "The edit link, update note and neighboring pages follow the article. Mobile stacks the pager links.",
          bounds: {
            desktop: {
              topPct: 98.3833,
              heightPct: 1.6167
            },
            mobile: {
              topPct: 98.1738,
              heightPct: 1.8262
            }
          }
        }
      ]
    },
    {
      id: "assert",
      titleZh: "单个签名示例",
      titleEn: "assertType example",
      path: "/api/assert-type",
      url: "https://vitest.dev/api/assert-type",
      desktopImg: "/catalog/vitest/pages/assert-desktop.jpg",
      mobileImg: "/catalog/vitest/pages/assert-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "文档导航",
          nameEn: "Documentation navigation",
          layoutZh: "全宽顶栏",
          layoutEn: "Site nav",
          noteZh: "用字标、产品导航和检索入口识别文档站，手机收为字标与菜单。",
          noteEn:
            "The wordmark, product links and search identify the docs; mobile condenses the bar into a mark and menu.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 7.7512
            },
            mobile: {
              topPct: 0.0,
              heightPct: 6.7613
            }
          }
        },
        {
          index: "02",
          nameZh: "单函数类型断言",
          nameEn: "Single-function assertion",
          layoutZh: "警示签名",
          layoutEn: "Warning and type",
          noteZh: "标题下用警告分清编译期与运行时，随后说明泛型签名和替代入口。",
          noteEn:
            "A runtime warning precedes the generic signature and a link to the alternative API.",
          bounds: {
            desktop: {
              topPct: 7.7512,
              heightPct: 34.1627
            },
            mobile: {
              topPct: 6.7613,
              heightPct: 36.7278
            }
          }
        },
        {
          index: "03",
          nameZh: "重载示例",
          nameEn: "Overload example",
          layoutZh: "代码示例",
          layoutEn: "Code example",
          noteZh: "同一示例展示字符串和数字两种重载，以及预期类型错误。",
          noteEn:
            "One code example covers string and number overloads together with the expected type error.",
          bounds: {
            desktop: {
              topPct: 41.9139,
              heightPct: 32.7272
            },
            mobile: {
              topPct: 43.4891,
              heightPct: 28.5476
            }
          }
        },
        {
          index: "04",
          nameZh: "编辑与翻页",
          nameEn: "Edit and pagination",
          layoutZh: "前后翻页",
          layoutEn: "Article footer",
          noteZh: "正文后提供编辑入口、更新时间和相邻文档链接，手机把翻页链接叠放。",
          noteEn:
            "The edit link, update note and neighboring pages follow the article. Mobile stacks the pager links.",
          bounds: {
            desktop: {
              topPct: 74.6411,
              heightPct: 25.3589
            },
            mobile: {
              topPct: 72.0367,
              heightPct: 27.9633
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
      nameZh: "文档顶部导航",
      nameEn: "Docs header",
      selector: "header",
      bbox: "1440 × 81px @ y=0px",
      img: "/catalog/vitest/sections/01-header.jpg",
      noteZh: "字标、分类、版本和搜索占据同一条细边导航。",
      noteEn: "The wordmark, categories, version and search occupy one hairline header."
    },
    {
      id: "opening",
      index: "02",
      nameZh: "文档阅读架构",
      nameEn: "Reading architecture",
      selector: ".VPDoc",
      bbox: "1440 × 507px @ y=81px",
      img: "/catalog/vitest/sections/02-opening.jpg",
      noteZh: "章节树、正文与页内目录共同定位阅读位置。",
      noteEn: "Chapter tree, article and page outline position readers within the guide."
    },
    {
      id: "install",
      index: "03",
      nameZh: "安装命令标签",
      nameEn: "Installation tabs",
      selector: ".vp-code-group",
      bbox: "1440 × 446px @ y=588px",
      img: "/catalog/vitest/sections/03-install.jpg",
      noteZh: "包管理器标签、代码与版本提示连成一组。",
      noteEn: "Package tabs, commands and the version notice form a single sequence."
    },
    {
      id: "examples",
      index: "04",
      nameZh: "示例索引",
      nameEn: "Examples index",
      selector: ".vp-doc table",
      bbox: "1440 × 680px @ y=3517px",
      img: "/catalog/vitest/sections/04-examples.jpg",
      noteZh: "示例名、源码与在线演示在同一表格中对齐。",
      noteEn: "Example names, source and playground links align within one table."
    },
    {
      id: "pager",
      index: "05",
      nameZh: "文章结束与翻页",
      nameEn: "Article closing",
      selector: ".VPDocFooter",
      bbox: "1440 × 265px @ y=4392px",
      img: "/catalog/vitest/sections/05-pager.jpg",
      noteZh: "编辑入口、更新时间与相邻两页构成可扫读的收尾。",
      noteEn: "Editing, update metadata and two neighbors close the article."
    }
  ],
  measuredColors: [
    {
      roleZh: "纸白画布",
      roleEn: "Page canvas",
      cssVar: "--vp-c-bg",
      hex: "#FFFFFF",
      share: "Computed root CSS variable"
    },
    {
      roleZh: "代码底色",
      roleEn: "Code background",
      cssVar: "--vp-c-bg-soft",
      hex: "#F6F6F7",
      share: "Computed root CSS variable"
    },
    {
      roleZh: "正文墨色",
      roleEn: "Primary type",
      cssVar: "--vp-c-text-1",
      hex: "#3C3C43",
      share: "Computed root CSS variable"
    },
    {
      roleZh: "次级文字",
      roleEn: "Secondary type",
      cssVar: "--vp-c-text-2",
      hex: "#67676C",
      share: "Computed root CSS variable"
    },
    {
      roleZh: "链接绿",
      roleEn: "Link green",
      cssVar: "--vp-c-brand-1",
      hex: "#008039",
      share: "Computed root CSS variable"
    },
    {
      roleZh: "分隔细线",
      roleEn: "Divider",
      cssVar: "--vp-c-divider",
      hex: "#E2E2E3",
      share: "Computed root CSS variable"
    },
    {
      roleZh: "控件边线",
      roleEn: "Control border",
      cssVar: "--vp-c-border",
      hex: "#C2C2C4",
      share: "Computed root CSS variable"
    }
  ],
  measuredTypography: [
    {
      level: "Page title",
      detectedFamily: "APK Protocol",
      freeAlternative: "Space Grotesk",
      size: "32px",
      weight: "600",
      lineHeight: "40px",
      tracking: "-0.64px",
      cssSnippet: 'font: 600 32px/40px "APK Protocol";'
    },
    {
      level: "Section title",
      detectedFamily: "APK Protocol",
      freeAlternative: "Space Grotesk",
      size: "24px",
      weight: "600",
      lineHeight: "32px",
      tracking: "-0.48px",
      cssSnippet: 'font: 600 24px/32px "APK Protocol";'
    },
    {
      level: "Document prose",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "28px",
      tracking: "normal",
      cssSnippet: 'font: 400 16px/28px "Inter";'
    },
    {
      level: "Code sample",
      detectedFamily: "KH Teka Mono",
      freeAlternative: "JetBrains Mono",
      size: "16px",
      weight: "400",
      lineHeight: "22.4px",
      tracking: "normal",
      cssSnippet: 'font: 400 16px/22.4px "KH Teka Mono";'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "代码标签行",
      targetEn: "Code tabs",
      radius: "8px 8px 0px 0px",
      border: "0px solid rgb(0, 0, 0)",
      shadow: "rgb(226, 226, 227) 0px -1px 0px 0px inset",
      extra: "49px high, padding 0px 12px.",
      cssSnippet: "border-radius: 8px 8px 0px 0px; padding: 0px 12px;"
    },
    {
      targetZh: "绿色提示块",
      targetEn: "Tip block",
      radius: "8px",
      border: "1px solid rgba(0, 0, 0, 0)",
      shadow: "none",
      extra: "90px high, padding 16px 16px 8px.",
      cssSnippet: "border-radius: 8px; padding: 16px 16px 8px;"
    },
    {
      targetZh: "相邻页面",
      targetEn: "Previous page",
      radius: "8px",
      border: "1px solid rgb(226, 226, 227)",
      shadow: "none",
      extra: "66px high, padding 11px 16px 13px.",
      cssSnippet: "border-radius: 8px; padding: 11px 16px 13px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "顶部分类链接",
      targetEn: "Header navigation link",
      restBg: "transparent",
      restBorder: "none",
      restColor: "#16171D",
      hoverBg: "transparent",
      hoverBorder: "none",
      hoverColor: "#008039",
      transition: "opacity 0.15s cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".VPLink.link:hover { color: #008039; }"
    },
    {
      targetZh: "相邻页面卡片",
      targetEn: "Adjacent page link",
      restBg: "transparent",
      restBorder: "1px solid #E2E2E3",
      restColor: "#000000",
      hoverBg: "transparent",
      hoverBorder: "1px solid #008039",
      hoverColor: "#000000",
      transition: "border-color 0.25s",
      cssSnippet: "a.pager-link:hover { border-color: #008039; }"
    }
  ]
};
