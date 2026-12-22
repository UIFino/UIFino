import type { CatalogScrapedData } from "@/core/design-md";

export const nuxtScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-22",
  containerMaxWidth: "810px",
  pages: [
    {
      id: "home",
      titleZh: "简介",
      titleEn: "Introduction",
      path: "/docs/4.x/getting-started/introduction",
      url: "https://nuxt.com/docs/4.x/getting-started/introduction",
      desktopImg: "/catalog/nuxt/pages/home-desktop.jpg",
      mobileImg: "/catalog/nuxt/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "站点顶栏",
          nameEn: "Site navigation",
          layoutZh: "全宽顶栏",
          layoutEn: "Full-width bar",
          noteZh: "桌面分两排展示站点与文档入口；手机保留标志与操作。",
          noteEn: "Desktop layers site and docs navigation; mobile keeps the mark and controls.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 2.7764
            },
            mobile: {
              topPct: 0.0,
              heightPct: 0.97904
            }
          }
        },
        {
          index: "02",
          nameZh: "简介与导语",
          nameEn: "Title and lead",
          layoutZh: "双线分隔",
          layoutEn: "Ruled intro",
          noteZh: "面包屑、标题与说明依次铺陈；桌面页内提纲独立在右侧。",
          noteEn: "Breadcrumbs, title and lead establish hierarchy, with the desktop outline to the right.",
          bounds: {
            desktop: {
              topPct: 2.7764,
              heightPct: 13.55974
            },
            mobile: {
              topPct: 0.97904,
              heightPct: 13.21707
            }
          }
        },
        {
          index: "03",
          nameZh: "自动化约定",
          nameEn: "Automation conventions",
          layoutZh: "清单速览",
          layoutEn: "Bulleted list",
          noteZh: "以粗体词头组织列表，内联链接与提示使用品牌绿。",
          noteEn: "Bold list leads aid scanning; inline links and tips use brand green.",
          bounds: {
            desktop: {
              topPct: 16.33614,
              heightPct: 17.74913
            },
            mobile: {
              topPct: 14.19611,
              heightPct: 19.94799
            }
          }
        },
        {
          index: "04",
          nameZh: "渲染与架构",
          nameEn: "Rendering and architecture",
          layoutZh: "文段连排",
          layoutEn: "Article flow",
          noteZh: "用逐级标题和延伸入口串联渲染、模块与架构，不拆成平级大卡。",
          noteEn: "Nested headings and related links connect rendering, modules and architecture without turning them into tiles.",
          bounds: {
            desktop: {
              topPct: 34.08528,
              heightPct: 47.79375
            },
            mobile: {
              topPct: 34.1441,
              heightPct: 46.68808
            }
          }
        },
        {
          index: "05",
          nameZh: "文章尾部",
          nameEn: "Article end",
          layoutZh: "前后翻页",
          layoutEn: "Adjacent links",
          noteZh: "反馈和编辑控制结束阅读区；窄屏将前后篇卡片纵排。",
          noteEn: "Feedback and edit controls close the article; narrow screens stack the previous and next cards.",
          bounds: {
            desktop: {
              topPct: 81.87903,
              heightPct: 10.75855
            },
            mobile: {
              topPct: 80.83219,
              heightPct: 7.09806
            }
          }
        },
        {
          index: "06",
          nameZh: "站点页脚",
          nameEn: "Site footer",
          layoutZh: "栏目订阅",
          layoutEn: "Links and signup",
          noteZh: "社区与探索链接在桌面分列，在移动端逐段下排。",
          noteEn: "Community and exploration links appear in desktop columns and stack on mobile.",
          bounds: {
            desktop: {
              topPct: 92.63758,
              heightPct: 7.36242
            },
            mobile: {
              topPct: 87.93024,
              heightPct: 12.06976
            }
          }
        }
      ]
    },
    {
      id: "installation",
      titleZh: "安装",
      titleEn: "Installation",
      path: "/docs/4.x/getting-started/installation",
      url: "https://nuxt.com/docs/4.x/getting-started/installation",
      desktopImg: "/catalog/nuxt/pages/installation-desktop.jpg",
      mobileImg: "/catalog/nuxt/pages/installation-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "站点顶栏",
          nameEn: "Site navigation",
          layoutZh: "全宽顶栏",
          layoutEn: "Full-width bar",
          noteZh: "桌面分两排展示站点与文档入口；手机保留标志与操作。",
          noteEn: "Desktop layers site and docs navigation; mobile keeps the mark and controls.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 3.76218
            },
            mobile: {
              topPct: 0.0,
              heightPct: 1.45587
            }
          }
        },
        {
          index: "02",
          nameZh: "安装导语",
          nameEn: "Installation lead",
          layoutZh: "标题导语",
          layoutEn: "Title and lead",
          noteZh: "在步骤之前以一句导语交代在线和本地两条路径。",
          noteEn: "One lead names the online and local routes before the steps.",
          bounds: {
            desktop: {
              topPct: 3.76218,
              heightPct: 6.95331
            },
            mobile: {
              topPct: 1.45587,
              heightPct: 7.00637
            }
          }
        },
        {
          index: "03",
          nameZh: "在线试用",
          nameEn: "Online trial",
          layoutZh: "入口小卡",
          layoutEn: "Linked card",
          noteZh: "用站内山形标的独立入口代替内嵌试用画布。",
          noteEn: "A linked card with Nuxt’s own mark replaces an embedded playground.",
          bounds: {
            desktop: {
              topPct: 10.71549,
              heightPct: 11.25294
            },
            mobile: {
              topPct: 8.46224,
              heightPct: 7.89354
            }
          }
        },
        {
          index: "04",
          nameZh: "项目与命令",
          nameEn: "Project and commands",
          layoutZh: "纵向步骤",
          layoutEn: "Step stack",
          noteZh: "先决条件、创建项目和运行服务按编号依次出现；同组命令通过标签切换。",
          noteEn: "Prerequisites, creation and server startup follow numbered steps; tabs swap commands inside a shared panel.",
          bounds: {
            desktop: {
              topPct: 21.96842,
              heightPct: 53.47665
            },
            mobile: {
              topPct: 16.35578,
              heightPct: 50.31847
            }
          }
        },
        {
          index: "05",
          nameZh: "文章尾部",
          nameEn: "Article end",
          layoutZh: "前后翻页",
          layoutEn: "Adjacent links",
          noteZh: "反馈和编辑控制结束阅读区；窄屏将前后篇卡片纵排。",
          noteEn: "Feedback and edit controls close the article; narrow screens stack the previous and next cards.",
          bounds: {
            desktop: {
              topPct: 75.44508,
              heightPct: 14.57843
            },
            mobile: {
              topPct: 66.67425,
              heightPct: 15.37762
            }
          }
        },
        {
          index: "06",
          nameZh: "站点页脚",
          nameEn: "Site footer",
          layoutZh: "栏目订阅",
          layoutEn: "Links and signup",
          noteZh: "社区与探索链接在桌面分列，在移动端逐段下排。",
          noteEn: "Community and exploration links appear in desktop columns and stack on mobile.",
          bounds: {
            desktop: {
              topPct: 90.02351,
              heightPct: 9.97649
            },
            mobile: {
              topPct: 82.05187,
              heightPct: 17.94813
            }
          }
        }
      ]
    },
    {
      id: "routing",
      titleZh: "路由",
      titleEn: "Routing",
      path: "/docs/4.x/getting-started/routing",
      url: "https://nuxt.com/docs/4.x/getting-started/routing",
      desktopImg: "/catalog/nuxt/pages/routing-desktop.jpg",
      mobileImg: "/catalog/nuxt/pages/routing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "站点顶栏",
          nameEn: "Site navigation",
          layoutZh: "全宽顶栏",
          layoutEn: "Full-width bar",
          noteZh: "桌面分两排展示站点与文档入口；手机保留标志与操作。",
          noteEn: "Desktop layers site and docs navigation; mobile keeps the mark and controls.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 2.20169
            },
            mobile: {
              topPct: 0.0,
              heightPct: 0.84903
            }
          }
        },
        {
          index: "02",
          nameZh: "路由导语",
          nameEn: "Routing lead",
          layoutZh: "标题导语",
          layoutEn: "Title and lead",
          noteZh: "标题和正文定义文件路由；说明框在进入页面示例前补充默认行为。",
          noteEn: "The title and lead define file routing; a callout explains the default before page examples.",
          bounds: {
            desktop: {
              topPct: 2.20169,
              heightPct: 16.88618
            },
            mobile: {
              topPct: 0.84903,
              heightPct: 15.70708
            }
          }
        },
        {
          index: "03",
          nameZh: "页面与跳转",
          nameEn: "Pages and navigation",
          layoutZh: "代码串联",
          layoutEn: "Code sequence",
          noteZh: "目录树、链接与参数示例均紧跟各自的小节标题。",
          noteEn: "Directory, link and parameter examples follow their corresponding headings.",
          bounds: {
            desktop: {
              topPct: 19.08787,
              heightPct: 32.69117
            },
            mobile: {
              topPct: 16.55612,
              heightPct: 29.57018
            }
          }
        },
        {
          index: "04",
          nameZh: "中间件校验",
          nameEn: "Middleware and validation",
          layoutZh: "提示嵌套",
          layoutEn: "Inline callouts",
          noteZh: "蓝紫提示区分语境，校验示例继续留在同一列。",
          noteEn: "Blue and purple callouts distinguish context; validation continues in the same article column.",
          bounds: {
            desktop: {
              topPct: 51.77904,
              heightPct: 33.85099
            },
            mobile: {
              topPct: 46.12629,
              heightPct: 34.43884
            }
          }
        },
        {
          index: "05",
          nameZh: "文章尾部",
          nameEn: "Article end",
          layoutZh: "前后翻页",
          layoutEn: "Adjacent links",
          noteZh: "反馈和编辑控制结束阅读区；窄屏将前后篇卡片纵排。",
          noteEn: "Feedback and edit controls close the article; narrow screens stack the previous and next cards.",
          bounds: {
            desktop: {
              topPct: 85.63004,
              heightPct: 8.53155
            },
            mobile: {
              topPct: 80.56514,
              heightPct: 8.9679
            }
          }
        },
        {
          index: "06",
          nameZh: "站点页脚",
          nameEn: "Site footer",
          layoutZh: "栏目订阅",
          layoutEn: "Links and signup",
          noteZh: "社区与探索链接在桌面分列，在移动端逐段下排。",
          noteEn: "Community and exploration links appear in desktop columns and stack on mobile.",
          bounds: {
            desktop: {
              topPct: 94.16159,
              heightPct: 5.83841
            },
            mobile: {
              topPct: 89.53303,
              heightPct: 10.46697
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "nuxt-01",
      index: "01",
      nameZh: "站点导航",
      nameEn: "Site navigation",
      selector: "<header>",
      bbox: "1440 × 112px (y: 0px)",
      img: "/catalog/nuxt/sections/01-header.jpg",
      noteZh: "双排组合站点、文档入口和检索控件。",
      noteEn: "Two rows contain site and docs navigation plus search controls."
    },
    {
      id: "nuxt-02",
      index: "02",
      nameZh: "简介起始",
      nameEn: "Introduction opening",
      selector: "<div>",
      bbox: "1440 × 840px (y: 112px)",
      img: "/catalog/nuxt/sections/02-div.jpg",
      noteZh: "标题和导语占中间列，链接与当前项用品牌绿。",
      noteEn: "The title and lead occupy the center; green marks links and selections."
    },
    {
      id: "nuxt-03",
      index: "03",
      nameZh: "站点页脚",
      nameEn: "Site footer",
      selector: "<footer>",
      bbox: "1440 × 297px (y: 3737px)",
      img: "/catalog/nuxt/sections/03-footer.jpg",
      noteZh: "社区、探索、企业与订阅排列在同一层。",
      noteEn: "Community, exploration, enterprise and newsletter columns share one row."
    }
  ],
  measuredColors: [
    {
      roleZh: "阅读底色",
      roleEn: "Reading canvas",
      cssVar: "--nuxt-catalog-canvas",
      hex: "#0A0A0A",
      share: "91.2%"
    },
    {
      roleZh: "代码与卡面",
      roleEn: "Code and cards",
      cssVar: "--nuxt-catalog-surface",
      hex: "#171717",
      share: "4.3%"
    },
    {
      roleZh: "细分割线",
      roleEn: "Divider",
      cssVar: "--nuxt-catalog-divider",
      hex: "#262626",
      share: "5 border samples"
    },
    {
      roleZh: "主标题",
      roleEn: "Heading ink",
      cssVar: "--nuxt-catalog-heading",
      hex: "#FFFFFF",
      share: "12 text samples"
    },
    {
      roleZh: "正文",
      roleEn: "Prose ink",
      cssVar: "--nuxt-catalog-body",
      hex: "#E5E5E5",
      share: "101 text samples"
    },
    {
      roleZh: "次级索引",
      roleEn: "Muted text",
      cssVar: "--nuxt-catalog-muted",
      hex: "#A1A1A1",
      share: "63 text samples"
    },
    {
      roleZh: "链接与高亮",
      roleEn: "Link and selection",
      cssVar: "--nuxt-catalog-accent",
      hex: "#00DC82",
      share: "24 text samples"
    }
  ],
  measuredTypography: [
    {
      level: "H1 · Article",
      detectedFamily: "Outfit",
      freeAlternative: "Outfit",
      size: "36px",
      weight: "500",
      lineHeight: "40px",
      tracking: "normal",
      cssSnippet: "font-family: Outfit, \"Outfit Fallback: Segoe UI\", \"Outfit Fallback: Helvetica Neue\", \"Outfit Fallback: Arial\", \"Outfit Fallback: Noto Sans\", \"Outfit Fallback: Liberation Sans\", Inter, \"Inter Fallback: Segoe UI\", \"Inter Fallback: Helvetica Neue\", \"Inter Fallback: Arial\", \"Inter Fallback: Noto Sans\", \"Inter Fallback: Liberation Sans\", ui-sans-serif, system-ui, sans-serif; font-size: 36px; font-weight: 500; line-height: 40px; letter-spacing: normal;"
    },
    {
      level: "H2 · Section",
      detectedFamily: "Outfit",
      freeAlternative: "Outfit",
      size: "24px",
      weight: "500",
      lineHeight: "32px",
      tracking: "normal",
      cssSnippet: "font-family: Outfit, \"Outfit Fallback: Segoe UI\", \"Outfit Fallback: Helvetica Neue\", \"Outfit Fallback: Arial\", \"Outfit Fallback: Noto Sans\", \"Outfit Fallback: Liberation Sans\", Inter, \"Inter Fallback: Segoe UI\", \"Inter Fallback: Helvetica Neue\", \"Inter Fallback: Arial\", \"Inter Fallback: Noto Sans\", \"Inter Fallback: Liberation Sans\", ui-sans-serif, system-ui, sans-serif; font-size: 24px; font-weight: 500; line-height: 32px; letter-spacing: normal;"
    },
    {
      level: "Body · Prose",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "28px",
      tracking: "normal",
      cssSnippet: "font-family: Inter, \"Inter Fallback: Segoe UI\", \"Inter Fallback: Helvetica Neue\", \"Inter Fallback: Arial\", \"Inter Fallback: Noto Sans\", \"Inter Fallback: Liberation Sans\", ui-sans-serif, system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 28px; letter-spacing: normal;"
    },
    {
      level: "Code · Block",
      detectedFamily: "ui-monospace",
      freeAlternative: "JetBrains Mono",
      size: "14px",
      weight: "400",
      lineHeight: "24px",
      tracking: "normal",
      cssSnippet: "font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace; font-size: 14px; font-weight: 400; line-height: 24px; letter-spacing: normal;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "站点导航",
      targetEn: "Site navigation",
      radius: "0px",
      border: "1px solid oklch(0.269 0 none)",
      shadow: "none",
      extra: "1440×112 CSS px",
      cssSnippet: "background-color: oklab(0.145 0 0 / 0.75); border-radius: 0px; border-bottom: 1px solid oklch(0.269 0 none); box-shadow: none;"
    },
    {
      targetZh: "命令框",
      targetEn: "Command panel",
      radius: "0px 0px 6px 6px",
      border: "1px solid oklch(0.371 0 none)",
      shadow: "none",
      extra: "761×50 CSS px",
      cssSnippet: "background-color: oklch(0.205 0 none); border-radius: 0px 0px 6px 6px; border-top: 1px solid oklch(0.371 0 none); box-shadow: none;"
    },
    {
      targetZh: "站点工具",
      targetEn: "Header control",
      radius: "6px",
      border: "0px solid oklch(0.922 0 none)",
      shadow: "none",
      extra: "116×32 CSS px",
      cssSnippet: "background-color: rgba(0, 0, 0, 0); border-radius: 6px; border-top: 0px solid oklch(0.922 0 none); box-shadow: none;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "主题切换",
      targetEn: "Theme toggle",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "0px solid oklch(0.922 0 none)",
      restColor: "oklch(0.922 0 none)",
      hoverBg: "oklch(0.205 0 none)",
      hoverBorder: "0px solid oklch(0.922 0 none)",
      hoverColor: "oklch(0.922 0 none)",
      transition: "0.15s",
      cssSnippet: "header button[aria-label*=\"mode\"] { background-color: rgba(0, 0, 0, 0); color: oklch(0.922 0 none); border-bottom: 0px solid oklch(0.922 0 none); }\nheader button[aria-label*=\"mode\"]:hover { background-color: oklch(0.205 0 none); color: oklch(0.922 0 none); border-bottom: 0px solid oklch(0.922 0 none); }"
    },
    {
      targetZh: "模块入口",
      targetEn: "Modules entry",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "0px solid oklch(0.708 0 none)",
      restColor: "oklch(0.708 0 none)",
      hoverBg: "rgba(0, 0, 0, 0)",
      hoverBorder: "0px solid rgb(255, 255, 255)",
      hoverColor: "rgb(255, 255, 255)",
      transition: "0.15s",
      cssSnippet: "header a[href=\"/modules\"] { background-color: rgba(0, 0, 0, 0); color: oklch(0.708 0 none); border-bottom: 0px solid oklch(0.708 0 none); }\nheader a[href=\"/modules\"]:hover { background-color: rgba(0, 0, 0, 0); color: rgb(255, 255, 255); border-bottom: 0px solid rgb(255, 255, 255); }"
    },
    {
      targetZh: "正文链接",
      targetEn: "Inline article link",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "1px solid rgba(0, 0, 0, 0)",
      restColor: "rgb(0, 220, 130)",
      hoverBg: "rgba(0, 0, 0, 0)",
      hoverBorder: "1px solid rgb(0, 220, 130)",
      hoverColor: "rgb(0, 220, 130)",
      transition: "0.15s",
      cssSnippet: "main p a[href=\"https://github.com/nuxt/nuxt\"] { background-color: rgba(0, 0, 0, 0); color: rgb(0, 220, 130); border-bottom: 1px solid rgba(0, 0, 0, 0); }\nmain p a[href=\"https://github.com/nuxt/nuxt\"]:hover { background-color: rgba(0, 0, 0, 0); color: rgb(0, 220, 130); border-bottom: 1px solid rgb(0, 220, 130); }"
    },
    {
      targetZh: "章节入口",
      targetEn: "Installation chapter",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "0px solid oklch(0.708 0 none)",
      restColor: "oklch(0.708 0 none)",
      hoverBg: "rgba(0, 0, 0, 0)",
      hoverBorder: "0px solid rgb(255, 255, 255)",
      hoverColor: "rgb(255, 255, 255)",
      transition: "0.15s",
      cssSnippet: "main a[href=\"/docs/4.x/getting-started/installation\"] { background-color: rgba(0, 0, 0, 0); color: oklch(0.708 0 none); border-bottom: 0px solid oklch(0.708 0 none); }\nmain a[href=\"/docs/4.x/getting-started/installation\"]:hover { background-color: rgba(0, 0, 0, 0); color: rgb(255, 255, 255); border-bottom: 0px solid rgb(255, 255, 255); }"
    }
  ]
};
