import type { CatalogScrapedData } from "@/core/design-md";

export const zedScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-22",
  containerMaxWidth: "690px",
  pages: [
    {
      id: "home",
      path: "/docs/reference/cli",
      url: "https://zed.dev/docs/reference/cli",
      titleZh: "命令行参考",
      titleEn: "CLI Reference",
      desktopImg: "/catalog/zed/pages/home-desktop.jpg",
      mobileImg: "/catalog/zed/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "文档顶栏",
          nameEn: "Site navbar",
          layoutZh: "通栏导航",
          layoutEn: "Site toolbar",
          noteZh: "品牌、站内搜索和下载入口保持同一行，手机保留菜单图标。",
          noteEn: "Keep brand, search, and download in one row. Mobile shows a chapter-menu control.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 0.8638
            },
            mobile: {
              topPct: 0.0,
              heightPct: 0.8533
            }
          }
        },
        {
          index: "02",
          nameZh: "文章导语",
          nameEn: "Article opening",
          layoutZh: "文档开篇",
          layoutEn: "Article opening",
          noteZh: "蓝色衬线标题建立阅读入口，内容居中，桌面章节和提纲分居两侧。",
          noteEn: "Blue serif headings lead into a central article, between desktop chapter and outline rails.",
          bounds: {
            desktop: {
              topPct: 0.8638,
              heightPct: 3.129
            },
            mobile: {
              topPct: 0.8533,
              heightPct: 3.7767
            }
          }
        },
        {
          index: "03",
          nameZh: "安装入口",
          nameEn: "Installation",
          layoutZh: "分段说明",
          layoutEn: "Short sections",
          noteZh: "安装说明按操作系统分段，行内代码标注程序路径。",
          noteEn: "Short platform paragraphs use inline code for paths and commands.",
          bounds: {
            desktop: {
              topPct: 3.9928,
              heightPct: 4.6773
            },
            mobile: {
              topPct: 4.63,
              heightPct: 5.4833
            }
          }
        },
        {
          index: "04",
          nameZh: "命令用法",
          nameEn: "Usage",
          layoutZh: "代码示例",
          layoutEn: "Code examples",
          noteZh: "在实际用法前先给短命令框，再展开文件与目录样例。",
          noteEn: "A short command box introduces the usage before further examples.",
          bounds: {
            desktop: {
              topPct: 8.6701,
              heightPct: 10.1695
            },
            mobile: {
              topPct: 10.1133,
              heightPct: 8.7285
            }
          }
        },
        {
          index: "05",
          nameZh: "命令选项",
          nameEn: "Options",
          layoutZh: "参数表格",
          layoutEn: "Option table",
          noteZh: "紧凑表格把短选项、长选项和解释分栏。",
          noteEn: "A compact table separates abbreviated and full options from their descriptions.",
          bounds: {
            desktop: {
              topPct: 18.8396,
              heightPct: 60.3162
            },
            mobile: {
              topPct: 18.8418,
              heightPct: 59.5048
            }
          }
        },
        {
          index: "06",
          nameZh: "链接行为",
          nameEn: "URL handling",
          layoutZh: "命令说明",
          layoutEn: "Usage sequence",
          noteZh: "把路径、协议和系统默认编辑器说明按实际使用顺序展开。",
          noteEn: "Document paths, addresses, and default editor settings in context.",
          bounds: {
            desktop: {
              topPct: 79.1558,
              heightPct: 8.2464
            },
            mobile: {
              topPct: 78.3466,
              heightPct: 8.6306
            }
          }
        },
        {
          index: "07",
          nameZh: "平台差异",
          nameEn: "Platform details",
          layoutZh: "系统分段",
          layoutEn: "Platform sections",
          noteZh: "按平台分组，命令框与说明并排保持上下文。",
          noteEn: "Group platform-specific instructions, keeping commands close to the prose.",
          bounds: {
            desktop: {
              topPct: 87.4022,
              heightPct: 6.2908
            },
            mobile: {
              topPct: 86.9772,
              heightPct: 6.938
            }
          }
        },
        {
          index: "08",
          nameZh: "退出结果",
          nameEn: "Exit codes",
          layoutZh: "列表总结",
          layoutEn: "Status list",
          noteZh: "终端退出码集中在末尾便于查阅。",
          noteEn: "Place exit status codes together at the end.",
          bounds: {
            desktop: {
              topPct: 93.693,
              heightPct: 5.2314
            },
            mobile: {
              topPct: 93.9152,
              heightPct: 4.8539
            }
          }
        },
        {
          index: "09",
          nameZh: "文档页脚",
          nameEn: "Doc footer",
          layoutZh: "页尾链接",
          layoutEn: "Related links",
          noteZh: "站点链接和 Cookie 设置同正文分离。",
          noteEn: "Keep site navigation and cookie settings separate from the article.",
          bounds: {
            desktop: {
              topPct: 98.9244,
              heightPct: 1.0756
            },
            mobile: {
              topPct: 98.7691,
              heightPct: 1.2309
            }
          }
        }
      ]
    },
    {
      id: "guide",
      path: "/docs/",
      url: "https://zed.dev/docs/",
      titleZh: "快速上手",
      titleEn: "Getting Started",
      desktopImg: "/catalog/zed/pages/guide-desktop.jpg",
      mobileImg: "/catalog/zed/pages/guide-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "文档顶栏",
          nameEn: "Site navbar",
          layoutZh: "通栏导航",
          layoutEn: "Site toolbar",
          noteZh: "品牌、站内搜索和下载入口保持同一行，手机保留菜单图标。",
          noteEn: "Keep brand, search, and download in one row. Mobile shows a chapter-menu control.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 1.7053
            },
            mobile: {
              topPct: 0.0,
              heightPct: 1.4094
            }
          }
        },
        {
          index: "02",
          nameZh: "文章导语",
          nameEn: "Article opening",
          layoutZh: "文档开篇",
          layoutEn: "Article opening",
          noteZh: "蓝色衬线标题建立阅读入口，内容居中，桌面章节和提纲分居两侧。",
          noteEn: "Blue serif headings lead into a central article, between desktop chapter and outline rails.",
          bounds: {
            desktop: {
              topPct: 1.7053,
              heightPct: 7.5289
            },
            mobile: {
              topPct: 1.4094,
              heightPct: 7.2089
            }
          }
        },
        {
          index: "03",
          nameZh: "快速入门",
          nameEn: "Quick start",
          layoutZh: "步骤清单",
          layoutEn: "Task checklist",
          noteZh: "用带描述的步骤拆开安装、启动和基础操作，逐步引导读者。",
          noteEn: "Split installation, launch, and first actions into short progressive steps.",
          bounds: {
            desktop: {
              topPct: 9.2342,
              heightPct: 65.5084
            },
            mobile: {
              topPct: 8.6183,
              heightPct: 67.5601
            }
          }
        },
        {
          index: "04",
          nameZh: "迁移帮助",
          nameEn: "Editor migration",
          layoutZh: "链接清单",
          layoutEn: "Link list",
          noteZh: "用带上下文的链接指向其他编辑器迁移入口。",
          noteEn: "Contextual links point to dedicated editor migration guides.",
          bounds: {
            desktop: {
              topPct: 74.7426,
              heightPct: 12.7413
            },
            mobile: {
              topPct: 76.1784,
              heightPct: 13.7477
            }
          }
        },
        {
          index: "05",
          nameZh: "社区帮助",
          nameEn: "Community help",
          layoutZh: "延伸阅读",
          layoutEn: "Further reading",
          noteZh: "将社区渠道和进一步阅读放在文档末尾。",
          noteEn: "Community and onward-reading links belong at the end.",
          bounds: {
            desktop: {
              topPct: 87.4839,
              heightPct: 10.3925
            },
            mobile: {
              topPct: 89.9261,
              heightPct: 8.0406
            }
          }
        },
        {
          index: "06",
          nameZh: "文档页脚",
          nameEn: "Doc footer",
          layoutZh: "页尾链接",
          layoutEn: "Related links",
          noteZh: "站点链接和 Cookie 设置同正文分离。",
          noteEn: "Keep site navigation and cookie settings separate from the article.",
          bounds: {
            desktop: {
              topPct: 97.8764,
              heightPct: 2.1236
            },
            mobile: {
              topPct: 97.9667,
              heightPct: 2.0333
            }
          }
        }
      ]
    },
    {
      id: "appearance",
      path: "/docs/appearance",
      url: "https://zed.dev/docs/appearance",
      titleZh: "外观设置",
      titleEn: "Appearance",
      desktopImg: "/catalog/zed/pages/appearance-desktop.jpg",
      mobileImg: "/catalog/zed/pages/appearance-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "文档顶栏",
          nameEn: "Site navbar",
          layoutZh: "通栏导航",
          layoutEn: "Site toolbar",
          noteZh: "品牌、站内搜索和下载入口保持同一行，手机保留菜单图标。",
          noteEn: "Keep brand, search, and download in one row. Mobile shows a chapter-menu control.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 1.5091
            },
            mobile: {
              topPct: 0.0,
              heightPct: 1.377
            }
          }
        },
        {
          index: "02",
          nameZh: "文章导语",
          nameEn: "Article opening",
          layoutZh: "文档开篇",
          layoutEn: "Article opening",
          noteZh: "蓝色衬线标题建立阅读入口，内容居中，桌面章节和提纲分居两侧。",
          noteEn: "Blue serif headings lead into a central article, between desktop chapter and outline rails.",
          bounds: {
            desktop: {
              topPct: 1.5091,
              heightPct: 6.6629
            },
            mobile: {
              topPct: 1.377,
              heightPct: 7.6298
            }
          }
        },
        {
          index: "03",
          nameZh: "基础定制",
          nameEn: "First customization",
          layoutZh: "步骤说明",
          layoutEn: "Setup steps",
          noteZh: "先用短步骤介绍外观设置，再把专题分开。",
          noteEn: "Lead with short setup steps before covering each appearance topic.",
          bounds: {
            desktop: {
              topPct: 8.172,
              heightPct: 15.205
            },
            mobile: {
              topPct: 9.0068,
              heightPct: 17.9458
            }
          }
        },
        {
          index: "04",
          nameZh: "界面主题",
          nameEn: "Themes",
          layoutZh: "样例分组",
          layoutEn: "Grouped examples",
          noteZh: "说明主题而不挤压样例代码的阅读宽度。",
          noteEn: "Explain themes without crowding out their example code.",
          bounds: {
            desktop: {
              topPct: 23.377,
              heightPct: 13.2118
            },
            mobile: {
              topPct: 26.9526,
              heightPct: 12.8217
            }
          }
        },
        {
          index: "05",
          nameZh: "图标主题",
          nameEn: "Icon themes",
          layoutZh: "分段说明",
          layoutEn: "Short sections",
          noteZh: "独立的小节解释文件图标样式和切换方式。",
          noteEn: "File icon themes sit in their own section with switching instructions.",
          bounds: {
            desktop: {
              topPct: 36.5888,
              heightPct: 12.016
            },
            mobile: {
              topPct: 39.7743,
              heightPct: 11.2866
            }
          }
        },
        {
          index: "06",
          nameZh: "字体设置",
          nameEn: "Fonts",
          layoutZh: "配置举例",
          layoutEn: "Settings examples",
          noteZh: "通过配置键区分编辑区、界面和终端字号。",
          noteEn: "Setting names distinguish editor, interface, and terminal typography.",
          bounds: {
            desktop: {
              topPct: 48.6048,
              heightPct: 32.2323
            },
            mobile: {
              topPct: 51.0609,
              heightPct: 27.5396
            }
          }
        },
        {
          index: "07",
          nameZh: "界面元素",
          nameEn: "UI elements",
          layoutZh: "参数说明",
          layoutEn: "Setting options",
          noteZh: "将界面开关归在同一段落组，保持可快速扫读。",
          noteEn: "Group interface toggles together for easy scanning.",
          bounds: {
            desktop: {
              topPct: 80.8371,
              heightPct: 10.0228
            },
            mobile: {
              topPct: 78.6005,
              heightPct: 12.3702
            }
          }
        },
        {
          index: "08",
          nameZh: "接下来",
          nameEn: "Next steps",
          layoutZh: "延伸阅读",
          layoutEn: "Further reading",
          noteZh: "以简短的相关文档链接结束。",
          noteEn: "Close with short links to related documentation.",
          bounds: {
            desktop: {
              topPct: 90.8599,
              heightPct: 7.2608
            },
            mobile: {
              topPct: 90.9707,
              heightPct: 7.0428
            }
          }
        },
        {
          index: "09",
          nameZh: "文档页脚",
          nameEn: "Doc footer",
          layoutZh: "页尾链接",
          layoutEn: "Related links",
          noteZh: "站点链接和 Cookie 设置同正文分离。",
          noteEn: "Keep site navigation and cookie settings separate from the article.",
          bounds: {
            desktop: {
              topPct: 98.1207,
              heightPct: 1.8793
            },
            mobile: {
              topPct: 98.0135,
              heightPct: 1.9865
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
      nameZh: "文档顶栏",
      nameEn: "Documentation header",
      selector: "<header>",
      bbox: "1440 × 53px (y: 0px)",
      img: "/catalog/zed/sections/01-header.jpg",
      noteZh: "搜索在顶栏居中，右侧下载使用浅蓝色突出。",
      noteEn: "Search is centered; the download action uses a pale blue accent."
    },
    {
      id: "opening",
      index: "02",
      nameZh: "三栏开篇",
      nameEn: "Three-column opening",
      selector: "main h1",
      bbox: "1440 × 180px (y: 53px)",
      img: "/catalog/zed/sections/02-opening.jpg",
      noteZh: "中央蓝色衬线标题和导语位于两个导航区中间。",
      noteEn: "A blue serif title introduces the article between navigation rails."
    },
    {
      id: "commands",
      index: "03",
      nameZh: "命令示例",
      nameEn: "Command examples",
      selector: "main h2",
      bbox: "1440 × 620px (y: 520px)",
      img: "/catalog/zed/sections/03-commands.jpg",
      noteZh: "命令框随正文排列，等宽字体与正文分离。",
      noteEn: "Keep monospace command boxes aligned to the article."
    },
    {
      id: "continuation",
      index: "04",
      nameZh: "总结与续读",
      nameEn: "Summary and related links",
      selector: "main footer",
      bbox: "1440 × 399px (y: 5737px)",
      img: "/catalog/zed/sections/04-continuation.jpg",
      noteZh: "退出码与页脚分开，是技术说明之后的留白。",
      noteEn: "Exit status comes before the page footer, a clean transition out of the reference."
    }
  ],
  measuredColors: [
    {
      roleZh: "暖灰纸色",
      roleEn: "Warm canvas",
      cssVar: "Computed style",
      hex: "#F7F7F2",
      share: "Observed CSS property"
    },
    {
      roleZh: "顶栏底色",
      roleEn: "Toolbar surface",
      cssVar: "Computed style",
      hex: "#F4F2EC",
      share: "Observed CSS property"
    },
    {
      roleZh: "衬线标题蓝",
      roleEn: "Title blue",
      cssVar: "Computed style",
      hex: "#094ACE",
      share: "Observed CSS property"
    },
    {
      roleZh: "正文文字",
      roleEn: "Body ink",
      cssVar: "Computed style",
      hex: "#4B5362",
      share: "Observed CSS property"
    },
    {
      roleZh: "搜索文字",
      roleEn: "Search muted text",
      cssVar: "Computed style",
      hex: "#747474",
      share: "Observed CSS property"
    },
    {
      roleZh: "搜索底色",
      roleEn: "Search surface",
      cssVar: "Computed style",
      hex: "#FFFFFF",
      share: "Observed CSS property"
    },
    {
      roleZh: "按钮底色",
      roleEn: "Download surface",
      cssVar: "Computed style",
      hex: "#EBF0FA",
      share: "Observed CSS property"
    },
    {
      roleZh: "按钮文字",
      roleEn: "Download text",
      cssVar: "Computed style",
      hex: "#1F3D7A",
      share: "Observed CSS property"
    }
  ],
  measuredTypography: [
    {
      level: "Article title",
      detectedFamily: "IBM Plex Serif Var",
      freeAlternative: "Newsreader",
      size: "34px",
      weight: "400",
      lineHeight: "normal",
      tracking: "normal",
      cssSnippet: "font: 400 34px/normal \"IBM Plex Serif Var\";"
    },
    {
      level: "Section heading",
      detectedFamily: "IBM Plex Serif Var",
      freeAlternative: "Newsreader",
      size: "24px",
      weight: "400",
      lineHeight: "normal",
      tracking: "normal",
      cssSnippet: "font: 400 24px/normal \"IBM Plex Serif Var\";"
    },
    {
      level: "Article prose",
      detectedFamily: "iA Writer Quattro V",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "26px",
      tracking: "normal",
      cssSnippet: "font: 400 16px/26px \"iA Writer Quattro V\";"
    },
    {
      level: "CLI sample",
      detectedFamily: "Lilex",
      freeAlternative: "JetBrains Mono",
      size: "14px",
      weight: "400",
      lineHeight: "normal",
      tracking: "normal",
      cssSnippet: "font: 400 14px/normal \"Lilex\";"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "搜索框",
      targetEn: "Search field",
      radius: "4px",
      border: "1px solid rgba(57, 96, 172, 0.2)",
      shadow: "none",
      extra: "300px wide; padding 4px 4px 4px 8px.",
      cssSnippet: "border-radius: 4px; padding: 4px 4px 4px 8px; border-top: 1px solid rgba(57, 96, 172, 0.2);"
    },
    {
      targetZh: "下载入口",
      targetEn: "Download action",
      radius: "4px",
      border: "1px solid rgba(41, 82, 163, 0.2)",
      shadow: "rgba(112, 139, 194, 0.1) 0px -2px 0px 0px inset",
      extra: "85px wide; padding 4px 8px.",
      cssSnippet: "border-radius: 4px; padding: 4px 8px; border-top: 1px solid rgba(41, 82, 163, 0.2);"
    },
    {
      targetZh: "代码框",
      targetEn: "Code block",
      radius: "0px",
      border: "1px solid rgba(7, 74, 207, 0.3)",
      shadow: "rgba(7, 74, 207, 0.07) 4px 4px 0px 0px",
      extra: "690px wide; padding 0px.",
      cssSnippet: "border-radius: 0px; padding: 0px; border-top: 1px solid rgba(7, 74, 207, 0.3);"
    },
    {
      targetZh: "章节栏",
      targetEn: "Chapter rail",
      radius: "0px",
      border: "0px none rgb(0, 0, 0)",
      shadow: "none",
      extra: "280px wide; padding 0px.",
      cssSnippet: "border-radius: 0px; padding: 0px; border-top: 0px none rgb(0, 0, 0);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "文档搜索",
      targetEn: "Search docs",
      restBg: "#FFFFFF",
      restBorder: "1px solid rgba(57, 96, 172, 0.2)",
      restColor: "#747474",
      hoverBg: "#F9F9F5",
      hoverBorder: "1px solid rgba(57, 96, 172, 0.2)",
      hoverColor: "#747474",
      transition: "box-shadow 0.1s, border-color 0.1s, background-color 0.1s",
      cssSnippet: "#search-toggle:hover { color: rgb(116, 116, 116); background-color: rgb(249, 249, 245); border-top: 1px solid rgba(57, 96, 172, 0.2); }"
    },
    {
      targetZh: "下载按钮",
      targetEn: "Download",
      restBg: "#EBF0FA",
      restBorder: "1px solid rgba(41, 82, 163, 0.2)",
      restColor: "#1F3D7A",
      hoverBg: "#EBF0FA",
      hoverBorder: "1px solid rgba(51, 102, 204, 0.2)",
      hoverColor: "#1F3D7A",
      transition: "box-shadow 0.1s, border-color 0.1s, background-color 0.1s",
      cssSnippet: ".download-button:hover { color: rgb(31, 61, 122); background-color: rgb(235, 240, 250); border-top: 1px solid rgba(51, 102, 204, 0.2); }"
    },
    {
      targetZh: "主题按钮",
      targetEn: "Theme switch",
      restBg: "transparent",
      restBorder: "0px none rgb(116, 116, 116)",
      restColor: "#747474",
      hoverBg: "#D3DDED",
      hoverBorder: "0px none rgb(19, 19, 19)",
      hoverColor: "#131313",
      transition: "color 0.5s",
      cssSnippet: "#color-scheme-toggle:hover { color: rgb(19, 19, 19); background-color: rgba(7, 74, 207, 0.15); border-top: 0px none rgb(19, 19, 19); }"
    }
  ]
};
