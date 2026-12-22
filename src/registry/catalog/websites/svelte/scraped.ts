import type { CatalogScrapedData } from "@/core/design-md";

export const svelteScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-22",
  containerMaxWidth: "760px",
  pages: [
    {
      id: "home",
      titleZh: "概览",
      titleEn: "Overview",
      path: "/docs/svelte/overview",
      url: "https://svelte.dev/docs/svelte/overview",
      desktopImg: "/catalog/svelte/pages/home-desktop.jpg",
      mobileImg: "/catalog/svelte/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "文档首屏",
          nameEn: "Overview opening",
          layoutZh: "标题导语",
          layoutEn: "Reading header",
          noteZh: "面包屑指明章节，衬线标题下接简短定义；移动端不重复侧栏。",
          noteEn: "Breadcrumbs and a short definition introduce the serif heading; mobile drops the side rails.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 26.8997
            },
            mobile: {
              topPct: 0.0,
              heightPct: 20.8997
            }
          }
        },
        {
          index: "02",
          nameZh: "组件代码示例",
          nameEn: "Component example",
          layoutZh: "代码样例",
          layoutEn: "Code example",
          noteZh: "带文件名和语言选项的代码示例紧接第一段。",
          noteEn: "A filename and language control sit directly above the first inline example.",
          bounds: {
            desktop: {
              topPct: 26.8997,
              heightPct: 28.9514
            },
            mobile: {
              topPct: 20.8997,
              heightPct: 26.3668
            }
          }
        },
        {
          index: "03",
          nameZh: "入门阅读路径",
          nameEn: "Reading path",
          layoutZh: "单栏正文",
          layoutEn: "Single column",
          noteZh: "代码解释之后用短段与内嵌链接导向教程和实践。",
          noteEn: "After the code, prose links point to tutorials and practice.",
          bounds: {
            desktop: {
              topPct: 55.8511,
              heightPct: 28.6474
            },
            mobile: {
              topPct: 47.2664,
              heightPct: 38.6851
            }
          }
        },
        {
          index: "04",
          nameZh: "编辑与翻页",
          nameEn: "Edit and next page",
          layoutZh: "文档尾部",
          layoutEn: "Article end",
          noteZh: "底部收纳编辑、Markdown 和下一篇；手机文档入口只留在页尾。",
          noteEn: "Edit, Markdown and next-page links end the article; the mobile global control appears once below it.",
          bounds: {
            desktop: {
              topPct: 84.4985,
              heightPct: 15.5015
            },
            mobile: {
              topPct: 85.9516,
              heightPct: 14.0484
            }
          }
        }
      ]
    },
    {
      id: "start",
      titleZh: "快速开始",
      titleEn: "Getting started",
      path: "/docs/svelte/getting-started",
      url: "https://svelte.dev/docs/svelte/getting-started",
      desktopImg: "/catalog/svelte/pages/start-desktop.jpg",
      mobileImg: "/catalog/svelte/pages/start-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "快速开始首屏",
          nameEn: "Getting started opening",
          layoutZh: "标题命令",
          layoutEn: "Opening commands",
          noteZh: "先读推荐路径，再在代码框看到安装和运行命令；手机可展开页内提纲。",
          noteEn: "The recommended setup precedes installation commands; mobile can expand the local outline.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 36.6396
            },
            mobile: {
              topPct: 0.0,
              heightPct: 32.2217
            }
          }
        },
        {
          index: "02",
          nameZh: "其他搭建方式",
          nameEn: "Alternative setups",
          layoutZh: "说明引注",
          layoutEn: "Prose + note",
          noteZh: "用连续正文和浅底引注解释何时用 Vite 或其他后端集成。",
          noteEn: "Prose and a muted callout explain when to use Vite or integrate another backend.",
          bounds: {
            desktop: {
              topPct: 36.6396,
              heightPct: 30.7859
            },
            mobile: {
              topPct: 32.2217,
              heightPct: 37.4621
            }
          }
        },
        {
          index: "03",
          nameZh: "编辑器与帮助",
          nameEn: "Editor tooling and help",
          layoutZh: "分节正文",
          layoutEn: "Section prose",
          noteZh: "编辑器、命令行检查和帮助分节，不放到抢眼的促销卡片里。",
          noteEn: "Editor tooling, command-line checks and help remain short sections, not promotional cards.",
          bounds: {
            desktop: {
              topPct: 67.4255,
              heightPct: 21.5718
            },
            mobile: {
              topPct: 69.6838,
              heightPct: 21.4812
            }
          }
        },
        {
          index: "04",
          nameZh: "编辑与翻页",
          nameEn: "Edit and next page",
          layoutZh: "文档尾部",
          layoutEn: "Article end",
          noteZh: "前后篇让读者沿文档顺序继续。",
          noteEn: "Previous and next links keep the reader in sequence.",
          bounds: {
            desktop: {
              topPct: 88.9973,
              heightPct: 11.0027
            },
            mobile: {
              topPct: 91.165,
              heightPct: 8.835
            }
          }
        }
      ]
    },
    {
      id: "files",
      titleZh: "组件文件",
      titleEn: "Component files",
      path: "/docs/svelte/svelte-files",
      url: "https://svelte.dev/docs/svelte/svelte-files",
      desktopImg: "/catalog/svelte/pages/files-desktop.jpg",
      mobileImg: "/catalog/svelte/pages/files-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "组件文件首屏",
          nameEn: "Component files opening",
          layoutZh: "说明样例",
          layoutEn: "Intro and example",
          noteZh: "用一个完整组件展示脚本、标记和样式，不把三者拆成互不相干的模块。",
          noteEn: "One complete component demonstrates script, markup and styles in context.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 34.0659
            },
            mobile: {
              topPct: 0.0,
              heightPct: 28.9448
            }
          }
        },
        {
          index: "02",
          nameZh: "实例脚本",
          nameEn: "Instance script",
          layoutZh: "分节正文",
          layoutEn: "Section prose",
          noteZh: "实例脚本小节用比例较小的等宽字区分语法和叙述。",
          noteEn: "Inline monospace keeps syntax distinct from prose in the instance-script section.",
          bounds: {
            desktop: {
              topPct: 34.0659,
              heightPct: 11.9309
            },
            mobile: {
              topPct: 28.9448,
              heightPct: 15.3218
            }
          }
        },
        {
          index: "03",
          nameZh: "模块脚本",
          nameEn: "Module script",
          layoutZh: "样例提示",
          layoutEn: "Code and tip",
          noteZh: "模块脚本先解释执行范围，再用代码和提示交代细节。",
          noteEn: "The module-script section explains scope before showing code and a contextual note.",
          bounds: {
            desktop: {
              topPct: 45.9969,
              heightPct: 30.9262
            },
            mobile: {
              topPct: 44.2666,
              heightPct: 35.4459
            }
          }
        },
        {
          index: "04",
          nameZh: "组件样式",
          nameEn: "Component styling",
          layoutZh: "样式示例",
          layoutEn: "Style example",
          noteZh: "短样式示例强调作用范围，末尾给一个深入阅读的入口。",
          noteEn: "A short style example makes scope visible and leads to the styling guide.",
          bounds: {
            desktop: {
              topPct: 76.9231,
              heightPct: 15.0706
            },
            mobile: {
              topPct: 79.7125,
              heightPct: 13.623
            }
          }
        },
        {
          index: "05",
          nameZh: "编辑与翻页",
          nameEn: "Edit and next page",
          layoutZh: "文档尾部",
          layoutEn: "Article end",
          noteZh: "统一的编辑和翻页尾部让长篇与短篇结构一致。",
          noteEn: "The same edit and adjacent-page controls end short and long articles alike.",
          bounds: {
            desktop: {
              topPct: 91.9937,
              heightPct: 8.0063
            },
            mobile: {
              topPct: 93.3355,
              heightPct: 6.6645
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "global-nav",
      index: "01",
      nameZh: "全局导航",
      nameEn: "Global navigation",
      selector: "nav[aria-label=Primary]",
      bbox: "1440 × 60px (y: 0px)",
      img: "/catalog/svelte/sections/01-global-nav.jpg",
      noteZh: "用 60px 顶栏并排放站点标识、文档分类与检索，不挤占正文。",
      noteEn: "The 60px global bar groups site identity, documentation and search without crowding the article."
    },
    {
      id: "article-opening",
      index: "02",
      nameZh: "概览首段",
      nameEn: "Overview and rails",
      selector: "main header + .text",
      bbox: "1440 × 293px (y: 60px)",
      img: "/catalog/svelte/sections/02-article-opening.jpg",
      noteZh: "前两层面包屑、衬线主标题和导语说明阅读上下文；右边是页内提纲。",
      noteEn: "Breadcrumbs, a serif title and opening prose set context; the current-page outline sits on the right."
    },
    {
      id: "component-example",
      index: "03",
      nameZh: "组件代码示例",
      nameEn: "Component example",
      selector: ".code-block",
      bbox: "1440 × 380px (y: 353px)",
      img: "/catalog/svelte/sections/03-component-example.jpg",
      noteZh: "在浅色细边框里保留文件名、语言开关和一段高亮示例。",
      noteEn: "A pale hairline frame contains the filename, language toggle and highlighted example."
    },
    {
      id: "reading-column",
      index: "04",
      nameZh: "连续正文",
      nameEn: "Continuous article",
      selector: "main .text",
      bbox: "1440 × 379px (y: 733px)",
      img: "/catalog/svelte/sections/04-reading-column.jpg",
      noteZh: "长段落保持单栏，内嵌链接和等宽词承担引用，不做成卡片。",
      noteEn: "Long paragraphs stay in one column; inline links and monospace terms do the referencing instead of cards."
    },
    {
      id: "article-footer",
      index: "05",
      nameZh: "编辑与翻页",
      nameEn: "Edit links and pager",
      selector: "a.next",
      bbox: "1440 × 204px (y: 1112px)",
      img: "/catalog/svelte/sections/05-article-footer.jpg",
      noteZh: "编辑链接、Markdown 入口和下一篇导航收在小型尾部。",
      noteEn: "Edit, Markdown and next-page links end the article in a compact footer."
    }
  ],
  measuredColors: [
    {
      roleZh: "文档画布",
      roleEn: "Document canvas",
      cssVar: "--sk-bg-1",
      hex: "#FFFFFF",
      share: "Computed CSS token"
    },
    {
      roleZh: "代码表面",
      roleEn: "Code surface",
      cssVar: "--sk-bg-2",
      hex: "#FDFDFD",
      share: "Computed CSS token"
    },
    {
      roleZh: "抬升表面",
      roleEn: "Elevated neutral",
      cssVar: "--sk-bg-3",
      hex: "#FAFAFA",
      share: "Computed CSS token"
    },
    {
      roleZh: "细描边",
      roleEn: "Hairline border",
      cssVar: "--sk-border",
      hex: "#EBEBEB",
      share: "Computed CSS token"
    },
    {
      roleZh: "标题文字",
      roleEn: "Heading ink",
      cssVar: "--sk-fg-1",
      hex: "#141414",
      share: "Computed CSS token"
    },
    {
      roleZh: "正文文字",
      roleEn: "Prose ink",
      cssVar: "--sk-fg-2",
      hex: "#262626",
      share: "Computed CSS token"
    },
    {
      roleZh: "次级文字",
      roleEn: "Secondary ink",
      cssVar: "--sk-fg-3",
      hex: "#666666",
      share: "Computed CSS token"
    },
    {
      roleZh: "文档强调",
      roleEn: "Documentation accent",
      cssVar: "--sk-fg-accent",
      hex: "#D43008",
      share: "Computed CSS token"
    }
  ],
  measuredTypography: [
    {
      level: "H1 · Article",
      detectedFamily: "DM Serif Display",
      freeAlternative: "Playfair Display",
      size: "54px",
      weight: "500",
      lineHeight: "64.8px",
      tracking: "normal",
      cssSnippet: "font-family: \"DM Serif Display\", Georgia, serif; font-size: 54px; font-weight: 500; line-height: 64.8px; letter-spacing: normal;"
    },
    {
      level: "H2 · Topic",
      detectedFamily: "DM Serif Display",
      freeAlternative: "Playfair Display",
      size: "30px",
      weight: "500",
      lineHeight: "36px",
      tracking: "normal",
      cssSnippet: "font: 500 30px/36px \"DM Serif Display\", Georgia, serif;"
    },
    {
      level: "Body · Prose",
      detectedFamily: "EB Garamond",
      freeAlternative: "EB Garamond",
      size: "22px",
      weight: "400",
      lineHeight: "33px",
      tracking: "normal",
      cssSnippet: "font-family: \"EB Garamond\", Georgia, serif; font-size: 22px; font-weight: 400; line-height: 33px; letter-spacing: normal;"
    },
    {
      level: "Code · Snippet",
      detectedFamily: "Fira Mono",
      freeAlternative: "Fira Code",
      size: "14px",
      weight: "400",
      lineHeight: "23.8px",
      tracking: "normal",
      cssSnippet: "font-family: \"Fira Mono\", monospace; font-size: 14px; font-weight: 400; line-height: 23.8px; letter-spacing: normal;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "主导航",
      targetEn: "Primary navigation",
      radius: "0px",
      border: "0px none rgb(38, 38, 38)",
      shadow: "none",
      extra: "Measured on the .svelte files desktop page",
      cssSnippet: "background: rgb(255, 255, 255); border-top: 0px none rgb(38, 38, 38); border-radius: 0px; box-shadow: none;"
    },
    {
      targetZh: "代码示例边框",
      targetEn: "Code example frame",
      radius: "4px",
      border: "1px solid rgb(235, 235, 235)",
      shadow: "none",
      extra: "Measured on the .svelte files desktop page",
      cssSnippet: "background: rgb(253, 253, 253); border-top: 1px solid rgb(235, 235, 235); border-radius: 4px; box-shadow: none;"
    },
    {
      targetZh: "下一篇链接",
      targetEn: "Next-page link",
      radius: "0px",
      border: "0px none rgb(212, 48, 8)",
      shadow: "none",
      extra: "Measured on the .svelte files desktop page",
      cssSnippet: "background: rgba(0, 0, 0, 0); border-top: 0px none rgb(212, 48, 8); border-radius: 0px; box-shadow: none;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "提纲条目",
      targetEn: "Outline entry",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "0px none rgb(38, 38, 38)",
      restColor: "rgb(38, 38, 38)",
      hoverBg: "rgba(0, 0, 0, 0)",
      hoverBorder: "0px none rgb(38, 38, 38)",
      hoverColor: "rgb(38, 38, 38)",
      transition: "all",
      cssSnippet: "a[href=\"#script\"] { color: rgb(38, 38, 38); background: rgba(0, 0, 0, 0); border-top: 0px none rgb(38, 38, 38); text-decoration: none; box-shadow: none; }\na[href=\"#script\"]:hover { color: rgb(38, 38, 38); background: rgba(0, 0, 0, 0); border-top: 0px none rgb(38, 38, 38); text-decoration: underline; box-shadow: none; }"
    },
    {
      targetZh: "正文链接",
      targetEn: "Inline article link",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "0px none rgb(38, 38, 38)",
      restColor: "rgb(38, 38, 38)",
      hoverBg: "rgba(0, 0, 0, 0)",
      hoverBorder: "0px none rgb(38, 38, 38)",
      hoverColor: "rgb(38, 38, 38)",
      transition: "box-shadow 0.1s ease-in-out",
      cssSnippet: "main p a { color: rgb(38, 38, 38); background: rgba(0, 0, 0, 0); border-top: 0px none rgb(38, 38, 38); text-decoration: underline 1px; box-shadow: none; }\nmain p a:hover { color: rgb(38, 38, 38); background: rgba(0, 0, 0, 0); border-top: 0px none rgb(38, 38, 38); text-decoration: underline 2.64px; box-shadow: none; }"
    },
    {
      targetZh: "代码语言按钮",
      targetEn: "Code language switch",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "1px solid rgb(242, 242, 242)",
      restColor: "rgb(0, 0, 0)",
      hoverBg: "rgba(0, 0, 0, 0)",
      hoverBorder: "1px solid rgb(235, 235, 235)",
      hoverColor: "rgb(0, 0, 0)",
      transition: "all",
      cssSnippet: ".ts-toggle { color: rgb(0, 0, 0); background: rgba(0, 0, 0, 0); border-top: 1px solid rgb(242, 242, 242); text-decoration: none; box-shadow: none; }\n.ts-toggle:hover { color: rgb(0, 0, 0); background: rgba(0, 0, 0, 0); border-top: 1px solid rgb(235, 235, 235); text-decoration: none; box-shadow: none; }"
    }
  ]
};
