import type { CatalogScrapedData } from "@/core/design-md";

export const codeSandboxScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-22",
  containerMaxWidth: "1440px",
  pages: [
    {
      id: "home",
      path: "/docs/guides/ssr",
      url: "https://sandpack.codesandbox.io/docs/guides/ssr",
      titleZh: "服务端渲染",
      titleEn: "Server-side rendering",
      desktopImg: "/catalog/codesandbox/pages/home-desktop.jpg",
      mobileImg: "/catalog/codesandbox/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "文档导航栏",
          nameEn: "Docs header",
          layoutZh: "折叠导航",
          layoutEn: "Adaptive menu",
          noteZh: "青绿识别线为 4px。桌面展示搜索及入口，手机只留品牌和菜单。",
          noteEn: "A 4px green accent strip precedes the nav; search sits in desktop chrome, while mobile keeps the mark and menu.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 3.5518
            },
            mobile: {
              topPct: 0.0,
              heightPct: 1.9221
            }
          }
        },
        {
          index: "02",
          nameZh: "文章开篇",
          nameEn: "Article lead",
          layoutZh: "大题引导",
          layoutEn: "Heading and lead",
          noteZh: "大字号标题接正文，眉栏下方保留实际留白。",
          noteEn: "A large title and short lead follow the native space below the global chrome.",
          bounds: {
            desktop: {
              topPct: 3.5518,
              heightPct: 11.1464
            },
            mobile: {
              topPct: 1.9221,
              heightPct: 15.4565
            }
          }
        },
        {
          index: "03",
          nameZh: "实现总述",
          nameEn: "Implementation notes",
          layoutZh: "要点提示",
          layoutEn: "Guided callout",
          noteZh: "浅色提示说明渲染衔接；标题与正文之间留出天然间隔。",
          noteEn: "A muted callout explains hydration without compressing the native spacing.",
          bounds: {
            desktop: {
              topPct: 14.6982,
              heightPct: 6.9304
            },
            mobile: {
              topPct: 17.3785,
              heightPct: 8.7827
            }
          }
        },
        {
          index: "04",
          nameZh: "框架示例",
          nameEn: "Framework examples",
          layoutZh: "代码串列",
          layoutEn: "Code sequence",
          noteZh: "不同框架标题下是静态只读示例，手机按原版缩窄。",
          noteEn: "Framework-specific static code blocks retain their narrow mobile layout.",
          bounds: {
            desktop: {
              topPct: 21.6286,
              heightPct: 69.3618
            },
            mobile: {
              topPct: 26.1612,
              heightPct: 64.1217
            }
          }
        },
        {
          index: "05",
          nameZh: "示例链接",
          nameEn: "Example links",
          layoutZh: "正文收束",
          layoutEn: "Closing examples",
          noteZh: "文本链接指回外部示例，此处未打开或执行。",
          noteEn: "Text links point to offsite examples; none was opened or executed.",
          bounds: {
            desktop: {
              topPct: 90.9905,
              heightPct: 4.6491
            },
            mobile: {
              topPct: 90.283,
              heightPct: 5.4191
            }
          }
        },
        {
          index: "06",
          nameZh: "文末翻页",
          nameEn: "Article pager",
          layoutZh: "双端跳转",
          layoutEn: "Previous and next",
          noteZh: "保留前后篇链接和正常页末余白。",
          noteEn: "Retain native previous/next links and the article-end whitespace.",
          bounds: {
            desktop: {
              topPct: 95.6396,
              heightPct: 4.3604
            },
            mobile: {
              topPct: 95.7021,
              heightPct: 4.2979
            }
          }
        }
      ]
    },
    {
      id: "guides",
      path: "/docs/guides",
      url: "https://sandpack.codesandbox.io/docs/guides",
      titleZh: "使用指南索引",
      titleEn: "Guides index",
      desktopImg: "/catalog/codesandbox/pages/guides-desktop.jpg",
      mobileImg: "/catalog/codesandbox/pages/guides-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "文档导航栏",
          nameEn: "Docs header",
          layoutZh: "折叠导航",
          layoutEn: "Adaptive menu",
          noteZh: "青绿识别线为 4px。桌面展示搜索及入口，手机只留品牌和菜单。",
          noteEn: "A 4px green accent strip precedes the nav; search sits in desktop chrome, while mobile keeps the mark and menu.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 12.8796
            },
            mobile: {
              topPct: 0.0,
              heightPct: 7.7586
            }
          }
        },
        {
          index: "02",
          nameZh: "文章开篇",
          nameEn: "Article lead",
          layoutZh: "大题引导",
          layoutEn: "Heading and lead",
          noteZh: "大字号标题接正文，眉栏下方保留实际留白。",
          noteEn: "A large title and short lead follow the native space below the global chrome.",
          bounds: {
            desktop: {
              topPct: 12.8796,
              heightPct: 26.178
            },
            mobile: {
              topPct: 7.7586,
              heightPct: 39.0086
            }
          }
        },
        {
          index: "03",
          nameZh: "教程目录",
          nameEn: "Recipe links",
          layoutZh: "条目清单",
          layoutEn: "Recipe list",
          noteZh: "绿下划线区分前往组件或示例的链接。",
          noteEn: "Green underlined links identify recipes and references.",
          bounds: {
            desktop: {
              topPct: 39.0576,
              heightPct: 25.5497
            },
            mobile: {
              topPct: 46.7672,
              heightPct: 34.5905
            }
          }
        },
        {
          index: "04",
          nameZh: "文末翻页",
          nameEn: "Article pager",
          layoutZh: "双端跳转",
          layoutEn: "Previous and next",
          noteZh: "保留前后篇链接和正常页末余白。",
          noteEn: "Retain native previous/next links and the article-end whitespace.",
          bounds: {
            desktop: {
              topPct: 64.6073,
              heightPct: 35.3927
            },
            mobile: {
              topPct: 81.3578,
              heightPct: 18.6422
            }
          }
        }
      ]
    },
    {
      id: "migration",
      path: "/docs/resources/migration-guide/v2",
      url: "https://sandpack.codesandbox.io/docs/resources/migration-guide/v2",
      titleZh: "迁移至 2.x",
      titleEn: "Migration to v2",
      desktopImg: "/catalog/codesandbox/pages/migration-desktop.jpg",
      mobileImg: "/catalog/codesandbox/pages/migration-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "文档导航栏",
          nameEn: "Docs header",
          layoutZh: "折叠导航",
          layoutEn: "Adaptive menu",
          noteZh: "青绿识别线为 4px。桌面展示搜索及入口，手机只留品牌和菜单。",
          noteEn: "A 4px green accent strip precedes the nav; search sits in desktop chrome, while mobile keeps the mark and menu.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 4.8368
            },
            mobile: {
              topPct: 0.0,
              heightPct: 2.101
            }
          }
        },
        {
          index: "02",
          nameZh: "文章开篇",
          nameEn: "Article lead",
          layoutZh: "大题引导",
          layoutEn: "Heading and lead",
          noteZh: "大字号标题接正文，眉栏下方保留实际留白。",
          noteEn: "A large title and short lead follow the native space below the global chrome.",
          bounds: {
            desktop: {
              topPct: 4.8368,
              heightPct: 18.1675
            },
            mobile: {
              topPct: 2.101,
              heightPct: 24.0735
            }
          }
        },
        {
          index: "03",
          nameZh: "新版客户端",
          nameEn: "Updated client",
          layoutZh: "对比样例",
          layoutEn: "Code comparisons",
          noteZh: "小标题说明新入口，成组的代码段对比旧用法和新用法。",
          noteEn: "A section heading introduces the entry point before side-by-side-in-prose code comparisons.",
          bounds: {
            desktop: {
              topPct: 23.0043,
              heightPct: 39.9135
            },
            mobile: {
              topPct: 26.1745,
              heightPct: 39.5973
            }
          }
        },
        {
          index: "04",
          nameZh: "弃用与更名",
          nameEn: "Deprecated and renamed",
          layoutZh: "变更小节",
          layoutEn: "Change notes",
          noteZh: "废弃说明与更名示例按层级逐条排列。",
          noteEn: "Removal and rename notes are organized under separate subheads.",
          bounds: {
            desktop: {
              topPct: 62.9178,
              heightPct: 31.1443
            },
            mobile: {
              topPct: 65.7718,
              heightPct: 29.9387
            }
          }
        },
        {
          index: "05",
          nameZh: "文末翻页",
          nameEn: "Article pager",
          layoutZh: "双端跳转",
          layoutEn: "Previous and next",
          noteZh: "保留前后篇链接和正常页末余白。",
          noteEn: "Retain native previous/next links and the article-end whitespace.",
          bounds: {
            desktop: {
              topPct: 94.0621,
              heightPct: 5.9379
            },
            mobile: {
              topPct: 95.7105,
              heightPct: 4.2895
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "topbar",
      index: "01",
      nameZh: "文档导航栏",
      nameEn: "Docs header",
      selector: "<header>",
      bbox: "1440 × 123px (y: 0px)",
      img: "/catalog/codesandbox/sections/01-topbar.jpg",
      noteZh: "青绿识别线为 4px。桌面展示搜索及入口，手机只留品牌和菜单。",
      noteEn: "A 4px green accent strip precedes the nav; search sits in desktop chrome, while mobile keeps the mark and menu."
    },
    {
      id: "lead",
      index: "02",
      nameZh: "文章开篇",
      nameEn: "Article lead",
      selector: "main > h1",
      bbox: "1440 × 386px (y: 123px)",
      img: "/catalog/codesandbox/sections/02-lead.jpg",
      noteZh: "大字号标题接正文，眉栏下方保留实际留白。",
      noteEn: "A large title and short lead follow the native space below the global chrome."
    },
    {
      id: "callout",
      index: "03",
      nameZh: "实现总述",
      nameEn: "Implementation notes",
      selector: "main h2",
      bbox: "1440 × 240px (y: 509px)",
      img: "/catalog/codesandbox/sections/03-callout.jpg",
      noteZh: "浅色提示说明渲染衔接；标题与正文之间留出天然间隔。",
      noteEn: "A muted callout explains hydration without compressing the native spacing."
    },
    {
      id: "examples",
      index: "04",
      nameZh: "框架示例",
      nameEn: "Framework examples",
      selector: "main h3",
      bbox: "1440 × 2402px (y: 749px)",
      img: "/catalog/codesandbox/sections/04-examples.jpg",
      noteZh: "不同框架标题下是静态只读示例，手机按原版缩窄。",
      noteEn: "Framework-specific static code blocks retain their narrow mobile layout."
    }
  ],
  measuredColors: [
    {
      roleZh: "原站画布",
      roleEn: "Canvas",
      cssVar: "Page canvas pixel",
      hex: "#FFFFFF",
      share: "Observed in the light capture"
    },
    {
      roleZh: "品牌细条",
      roleEn: "Green accent strip",
      cssVar: "Top accent raster pixel",
      hex: "#028922",
      share: "Observed in the light capture"
    },
    {
      roleZh: "主要正文",
      roleEn: "Primary ink",
      cssVar: "main h1 / color",
      hex: "#0E0E0E",
      share: "Observed in the light capture"
    },
    {
      roleZh: "导航次色",
      roleEn: "Secondary nav",
      cssVar: "Quickstart / color",
      hex: "#4B5563",
      share: "Observed in the light capture"
    },
    {
      roleZh: "导航悬停",
      roleEn: "Navigation hover",
      cssVar: "Quickstart:hover / color",
      hex: "#1F2937",
      share: "Observed in the light capture"
    },
    {
      roleZh: "代码前景",
      roleEn: "Code foreground",
      cssVar: "main pre / color",
      hex: "#000000",
      share: "Observed in the light capture"
    },
    {
      roleZh: "正文链接",
      roleEn: "Article link",
      cssVar: "Stitches reference link / color",
      hex: "#028922",
      share: "Observed in the light capture"
    },
    {
      roleZh: "线条边界",
      roleEn: "Hairline",
      cssVar: "main h1 / adjacent layout border",
      hex: "#E5E7EB",
      share: "Observed in the light capture"
    }
  ],
  measuredTypography: [
    {
      level: "Article title",
      detectedFamily: "Inter, \"Helvetica Neue\", Helvetica, Arial, \"sans-serif\"",
      freeAlternative: "Inter",
      size: "59.5px",
      weight: "700",
      lineHeight: "59.5px",
      tracking: "-2.975px",
      cssSnippet: "font: 700 59.5px/59.5px Inter, \"Helvetica Neue\", Helvetica, Arial, \"sans-serif\";"
    },
    {
      level: "Article body",
      detectedFamily: "Inter, \"Helvetica Neue\", Helvetica, Arial, \"sans-serif\"",
      freeAlternative: "Inter",
      size: "17px",
      weight: "400",
      lineHeight: "29.75px",
      tracking: "normal",
      cssSnippet: "font: 400 17px/29.75px Inter, \"Helvetica Neue\", Helvetica, Arial, \"sans-serif\";"
    },
    {
      level: "Code example",
      detectedFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "400",
      lineHeight: "normal",
      tracking: "normal",
      cssSnippet: "font: 400 13px/normal ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace;"
    },
    {
      level: "Search input",
      detectedFamily: "Inter, \"Helvetica Neue\", Helvetica, Arial, \"sans-serif\"",
      freeAlternative: "Inter",
      size: "14.875px",
      weight: "400",
      lineHeight: "18.5938px",
      tracking: "normal",
      cssSnippet: "font: 400 14.875px/18.5938px Inter, \"Helvetica Neue\", Helvetica, Arial, \"sans-serif\";"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "文档导航",
      targetEn: "Docs chrome",
      radius: "0px",
      border: "0px solid rgb(229, 231, 235)",
      shadow: "none",
      extra: "1440.0 × 119.0px CSS; 17px 42.5px padding.",
      cssSnippet: "border-radius: 0px; border-top: 0px solid rgb(229, 231, 235); padding: 17px 42.5px;"
    },
    {
      targetZh: "代码外框",
      targetEn: "Code container",
      radius: "0px",
      border: "0px solid rgb(229, 231, 235)",
      shadow: "none",
      extra: "828.0 × 94.0px CSS; 0px padding.",
      cssSnippet: "border-radius: 0px; border-top: 0px solid rgb(229, 231, 235); padding: 0px;"
    },
    {
      targetZh: "站内搜索",
      targetEn: "Docs search",
      radius: "8.5px",
      border: "0px solid rgb(229, 231, 235)",
      shadow: "none",
      extra: "272.0 × 35.6px CSS; 8.5px 12.75px padding.",
      cssSnippet: "border-radius: 8.5px; border-top: 0px solid rgb(229, 231, 235); padding: 8.5px 12.75px;"
    },
    {
      targetZh: "左栏条目",
      targetEn: "Sidebar item",
      radius: "4.25px",
      border: "0px solid rgb(229, 231, 235)",
      shadow: "none",
      extra: "211.0 × 33.5px CSS; 6.375px 8.5px padding.",
      cssSnippet: "border-radius: 4.25px; border-top: 0px solid rgb(229, 231, 235); padding: 6.375px 8.5px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "快速开始",
      targetEn: "Quickstart",
      restColor: "rgb(75, 85, 99)",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "0px solid rgb(229, 231, 235)",
      hoverColor: "rgb(31, 41, 55)",
      hoverBg: "rgba(0, 0, 0, 0)",
      hoverBorder: "0px solid rgb(229, 231, 235)",
      transition: "all 0s",
      cssSnippet: ":hover { color: rgb(31, 41, 55); background-color: rgba(0, 0, 0, 0); }"
    },
    {
      targetZh: "源码入口",
      targetEn: "GitHub",
      restColor: "rgb(75, 85, 99)",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "0px solid rgb(229, 231, 235)",
      hoverColor: "rgb(31, 41, 55)",
      hoverBg: "rgba(0, 0, 0, 0)",
      hoverBorder: "0px solid rgb(229, 231, 235)",
      transition: "all 0s",
      cssSnippet: ":hover { color: rgb(31, 41, 55); background-color: rgba(0, 0, 0, 0); }"
    },
    {
      targetZh: "指南目录",
      targetEn: "Overview",
      restColor: "rgb(14, 14, 14)",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "0px solid rgb(229, 231, 235)",
      hoverColor: "rgb(14, 14, 14)",
      hoverBg: "rgba(230, 230, 230, 0.376)",
      hoverBorder: "0px solid rgb(229, 231, 235)",
      transition: "color, background-color, border-color, -webkit-text-decoration-color, text-decoration-color, fill, stroke 0.15s",
      cssSnippet: ":hover { color: rgb(14, 14, 14); background-color: rgba(230, 230, 230, 0.376); }"
    }
  ]
};
