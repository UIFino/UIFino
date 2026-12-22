import type { CatalogScrapedData } from "@/core/design-md";

export const denoScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-22",
  containerMaxWidth: "768px",
  pages: [
    {
      id: "home",
      path: "/runtime/reference/cli/fmt/",
      url: "https://docs.deno.com/runtime/reference/cli/fmt/",
      titleZh: "格式化命令",
      titleEn: "deno fmt",
      desktopImg: "/catalog/deno/pages/home-desktop.jpg",
      mobileImg: "/catalog/deno/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "文档顶栏",
          nameEn: "Global navbar",
          layoutZh: "通栏导航",
          layoutEn: "Global toolbar",
          noteZh: "桌面同排显示字标、文档区切换、搜索和主题切换；手机把文档区放到下一排。",
          noteEn: "Desktop shows branding, section tabs, search, and theme in one bar; mobile puts the tabs on a second row.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 0.8789
            },
            mobile: {
              topPct: 0.0,
              heightPct: 0.9611
            }
          }
        },
        {
          index: "02",
          nameZh: "文章导语",
          nameEn: "Article opening",
          layoutZh: "三栏阅读",
          layoutEn: "Reading rails",
          noteZh: "章节树与页内提纲夹住正文，手机在标题前保留折叠页内索引。",
          noteEn: "The chapter tree and outline flank the article; mobile uses a collapsible outline before the title.",
          bounds: {
            desktop: {
              topPct: 0.8789,
              heightPct: 2.4801
            },
            mobile: {
              topPct: 0.9611,
              heightPct: 3.0318
            }
          }
        },
        {
          index: "03",
          nameZh: "基本命令",
          nameEn: "Basic commands",
          layoutZh: "命令示例",
          layoutEn: "Code examples",
          noteZh: "先给常见命令，再分段给出相关变体。",
          noteEn: "Start with the common command, followed by variations.",
          bounds: {
            desktop: {
              topPct: 3.359,
              heightPct: 8.1508
            },
            mobile: {
              topPct: 3.9929,
              heightPct: 7.1832
            }
          }
        },
        {
          index: "04",
          nameZh: "持续集成",
          nameEn: "Check in CI",
          layoutZh: "示例分段",
          layoutEn: "Example groups",
          noteZh: "在短段中给出检查行为与命令示例。",
          noteEn: "Pair the checking behavior with short command examples.",
          bounds: {
            desktop: {
              topPct: 11.5098,
              heightPct: 8.7767
            },
            mobile: {
              topPct: 11.1761,
              heightPct: 8.1739
            }
          }
        },
        {
          index: "05",
          nameZh: "格式化配置",
          nameEn: "Formatter settings",
          layoutZh: "配置示例",
          layoutEn: "Settings examples",
          noteZh: "使用不同代码块展示 JSON 配置和后续路径范围。",
          noteEn: "Give JSON settings and later path rules their own code examples.",
          bounds: {
            desktop: {
              topPct: 20.2865,
              heightPct: 16.3135
            },
            mobile: {
              topPct: 19.35,
              heightPct: 15.9022
            }
          }
        },
        {
          index: "06",
          nameZh: "文件类型",
          nameEn: "File types",
          layoutZh: "表格列表",
          layoutEn: "Reference table",
          noteZh: "用表格整齐列出文件格式，再将例外收纳归组。",
          noteEn: "Present file types in a reference table and group exceptions separately.",
          bounds: {
            desktop: {
              topPct: 36.6,
              heightPct: 16.3015
            },
            mobile: {
              topPct: 35.2522,
              heightPct: 15.05
            }
          }
        },
        {
          index: "07",
          nameZh: "忽略规则",
          nameEn: "Ignore rules",
          layoutZh: "短节示例",
          layoutEn: "Compact examples",
          noteZh: "将例外与命令分成短例子，避免挤压选项表宽度。",
          noteEn: "Keep short exceptions separate from the later option list.",
          bounds: {
            desktop: {
              topPct: 52.9015,
              heightPct: 16.8192
            },
            mobile: {
              topPct: 50.3022,
              heightPct: 15.7931
            }
          }
        },
        {
          index: "08",
          nameZh: "选项参考",
          nameEn: "Option reference",
          layoutZh: "分层参考",
          layoutEn: "Nested reference",
          noteZh: "以分节和等宽参数排好命令行选项。",
          noteEn: "Separate command-line flags with subheadings and monospace settings.",
          bounds: {
            desktop: {
              topPct: 69.7207,
              heightPct: 25.8849
            },
            mobile: {
              topPct: 66.0953,
              heightPct: 23.4816
            }
          }
        },
        {
          index: "09",
          nameZh: "网站页尾",
          nameEn: "Site footer",
          layoutZh: "链接分组",
          layoutEn: "Grouped links",
          noteZh: "页脚将文档、社区和帮助链接分组；手机自然纵向排列。",
          noteEn: "Group docs, community, and help links, stacking the groups on mobile.",
          bounds: {
            desktop: {
              topPct: 95.6056,
              heightPct: 4.3944
            },
            mobile: {
              topPct: 89.5769,
              heightPct: 10.4231
            }
          }
        }
      ]
    },
    {
      id: "check",
      path: "/runtime/reference/cli/check/",
      url: "https://docs.deno.com/runtime/reference/cli/check/",
      titleZh: "类型检查",
      titleEn: "deno check",
      desktopImg: "/catalog/deno/pages/check-desktop.jpg",
      mobileImg: "/catalog/deno/pages/check-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "文档顶栏",
          nameEn: "Global navbar",
          layoutZh: "通栏导航",
          layoutEn: "Global toolbar",
          noteZh: "桌面同排显示字标、文档区切换、搜索和主题切换；手机把文档区放到下一排。",
          noteEn: "Desktop shows branding, section tabs, search, and theme in one bar; mobile puts the tabs on a second row.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 1.1087
            },
            mobile: {
              topPct: 0.0,
              heightPct: 1.142
            }
          }
        },
        {
          index: "02",
          nameZh: "文章导语",
          nameEn: "Article opening",
          layoutZh: "三栏阅读",
          layoutEn: "Reading rails",
          noteZh: "章节树与页内提纲夹住正文，手机在标题前保留折叠页内索引。",
          noteEn: "The chapter tree and outline flank the article; mobile uses a collapsible outline before the title.",
          bounds: {
            desktop: {
              topPct: 1.1087,
              heightPct: 3.5237
            },
            mobile: {
              topPct: 1.142,
              heightPct: 4.1912
            }
          }
        },
        {
          index: "03",
          nameZh: "基本命令",
          nameEn: "Basic commands",
          layoutZh: "命令示例",
          layoutEn: "Code examples",
          noteZh: "先给常见命令，再分段给出相关变体。",
          noteEn: "Start with the common command, followed by variations.",
          bounds: {
            desktop: {
              topPct: 4.6324,
              heightPct: 5.9083
            },
            mobile: {
              topPct: 5.3332,
              heightPct: 4.5797
            }
          }
        },
        {
          index: "04",
          nameZh: "文件范围",
          nameEn: "File scoping",
          layoutZh: "规则说明",
          layoutEn: "Scope notes",
          noteZh: "将包含与排除原则放在主要命令之后。",
          noteEn: "Explain inclusion and exclusion after the basic command.",
          bounds: {
            desktop: {
              topPct: 10.5407,
              heightPct: 8.6877
            },
            mobile: {
              topPct: 9.9129,
              heightPct: 8.1705
            }
          }
        },
        {
          index: "05",
          nameZh: "模块检查",
          nameEn: "Module checks",
          layoutZh: "命令示例",
          layoutEn: "Code examples",
          noteZh: "分别解释远程模块与 JavaScript 文件检查行为。",
          noteEn: "Distinguish remote module checks from checking JavaScript files.",
          bounds: {
            desktop: {
              topPct: 19.2284,
              heightPct: 8.5055
            },
            mobile: {
              topPct: 18.0834,
              heightPct: 7.8408
            }
          }
        },
        {
          index: "06",
          nameZh: "集成检查",
          nameEn: "Using in CI",
          layoutZh: "实例说明",
          layoutEn: "Short examples",
          noteZh: "把持续集成参考单列在参数参考前。",
          noteEn: "Keep CI guidance separate from the option reference.",
          bounds: {
            desktop: {
              topPct: 27.7339,
              heightPct: 11.4216
            },
            mobile: {
              topPct: 25.9242,
              heightPct: 10.3249
            }
          }
        },
        {
          index: "07",
          nameZh: "选项参考",
          nameEn: "Option reference",
          layoutZh: "分层参考",
          layoutEn: "Nested reference",
          noteZh: "以分节和等宽参数排好命令行选项。",
          noteEn: "Separate command-line flags with subheadings and monospace settings.",
          bounds: {
            desktop: {
              topPct: 39.1555,
              heightPct: 55.3008
            },
            mobile: {
              topPct: 36.2491,
              heightPct: 51.3657
            }
          }
        },
        {
          index: "08",
          nameZh: "网站页尾",
          nameEn: "Site footer",
          layoutZh: "链接分组",
          layoutEn: "Grouped links",
          noteZh: "页脚将文档、社区和帮助链接分组；手机自然纵向排列。",
          noteEn: "Group docs, community, and help links, stacking the groups on mobile.",
          bounds: {
            desktop: {
              topPct: 94.4563,
              heightPct: 5.5437
            },
            mobile: {
              topPct: 87.6148,
              heightPct: 12.3852
            }
          }
        }
      ]
    },
    {
      id: "stability",
      path: "/runtime/fundamentals/stability_and_releases/",
      url: "https://docs.deno.com/runtime/fundamentals/stability_and_releases/",
      titleZh: "稳定与发布",
      titleEn: "Stability and releases",
      desktopImg: "/catalog/deno/pages/stability-desktop.jpg",
      mobileImg: "/catalog/deno/pages/stability-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "文档顶栏",
          nameEn: "Global navbar",
          layoutZh: "通栏导航",
          layoutEn: "Global toolbar",
          noteZh: "桌面同排显示字标、文档区切换、搜索和主题切换；手机把文档区放到下一排。",
          noteEn: "Desktop shows branding, section tabs, search, and theme in one bar; mobile puts the tabs on a second row.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 2.0523
            },
            mobile: {
              topPct: 0.0,
              heightPct: 1.6782
            }
          }
        },
        {
          index: "02",
          nameZh: "文章导语",
          nameEn: "Article opening",
          layoutZh: "三栏阅读",
          layoutEn: "Reading rails",
          noteZh: "章节树与页内提纲夹住正文，手机在标题前保留折叠页内索引。",
          noteEn: "The chapter tree and outline flank the article; mobile uses a collapsible outline before the title.",
          bounds: {
            desktop: {
              topPct: 2.0523,
              heightPct: 5.8476
            },
            mobile: {
              topPct: 1.6782,
              heightPct: 5.3287
            }
          }
        },
        {
          index: "03",
          nameZh: "发布通道",
          nameEn: "Release channels",
          layoutZh: "说明分组",
          layoutEn: "Grouped notes",
          noteZh: "以说明和命令分节，介绍发布通道与长期支持。",
          noteEn: "Group release-channel explanations, commands, and long-term support notes.",
          bounds: {
            desktop: {
              topPct: 7.8999,
              heightPct: 58.6731
            },
            mobile: {
              topPct: 7.0069,
              heightPct: 55.0692
            }
          }
        },
        {
          index: "04",
          nameZh: "实验功能",
          nameEn: "Unstable APIs",
          layoutZh: "短段说明",
          layoutEn: "Compact prose",
          noteZh: "用段落和内联标识解释不稳定接口的约束。",
          noteEn: "Use compact prose and inline identifiers to explain unstable APIs.",
          bounds: {
            desktop: {
              topPct: 66.573,
              heightPct: 7.197
            },
            mobile: {
              topPct: 62.0761,
              heightPct: 6.9723
            }
          }
        },
        {
          index: "05",
          nameZh: "标准库",
          nameEn: "Standard library",
          layoutZh: "文章收束",
          layoutEn: "Closing section",
          noteZh: "以简短的标准库说明结束正文。",
          noteEn: "Finish the article with a short standard-library note.",
          bounds: {
            desktop: {
              topPct: 73.77,
              heightPct: 15.9685
            },
            mobile: {
              topPct: 69.0484,
              heightPct: 12.7509
            }
          }
        },
        {
          index: "06",
          nameZh: "网站页尾",
          nameEn: "Site footer",
          layoutZh: "链接分组",
          layoutEn: "Grouped links",
          noteZh: "页脚将文档、社区和帮助链接分组；手机自然纵向排列。",
          noteEn: "Group docs, community, and help links, stacking the groups on mobile.",
          bounds: {
            desktop: {
              topPct: 89.7385,
              heightPct: 10.2615
            },
            mobile: {
              topPct: 81.7993,
              heightPct: 18.2007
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
      bbox: "1440 × 73px (y: 0px)",
      img: "/catalog/deno/sections/01-header.jpg",
      noteZh: "品牌和站点工具并排排列，薄荷底标识当前栏目。",
      noteEn: "Branding and controls align in one strip; mint identifies the current section."
    },
    {
      id: "opening",
      index: "02",
      nameZh: "三栏开篇",
      nameEn: "Three-column opening",
      selector: "main h1",
      bbox: "1440 × 550px (y: 73px)",
      img: "/catalog/deno/sections/02-opening.jpg",
      noteZh: "正文标题、面包屑和复制动作与左右索引分工。",
      noteEn: "Breadcrumbs, title, and copying remain with the central text, apart from the rails."
    },
    {
      id: "configuration",
      index: "03",
      nameZh: "格式化配置",
      nameEn: "Formatter configuration",
      selector: "#configuring-the-formatter",
      bbox: "1440 × 580px (y: 1673px)",
      img: "/catalog/deno/sections/03-configuration.jpg",
      noteZh: "窄边线配等宽字体，把配置片段与段落分开。",
      noteEn: "Fine borders and monospaced text distinguish settings from the adjacent prose."
    },
    {
      id: "footer",
      index: "04",
      nameZh: "站点链接",
      nameEn: "Site links",
      selector: "<footer>",
      bbox: "1440 × 365px (y: 7941px)",
      img: "/catalog/deno/sections/04-footer.jpg",
      noteZh: "链接按文档、社区、支持等类别纵向汇列。",
      noteEn: "Link groups keep documentation, community, and support distinct."
    }
  ],
  measuredColors: [
    {
      roleZh: "阅读底色",
      roleEn: "Reading canvas",
      cssVar: "Computed style",
      hex: "#FDFEFF",
      share: "Observed CSS property"
    },
    {
      roleZh: "代码底色",
      roleEn: "Code surface",
      cssVar: "Computed style",
      hex: "#F6F8FB",
      share: "Observed CSS property"
    },
    {
      roleZh: "正文墨色",
      roleEn: "Article ink",
      cssVar: "Computed style",
      hex: "#383A3E",
      share: "Observed CSS property"
    },
    {
      roleZh: "搜索边线",
      roleEn: "Search border",
      cssVar: "Computed style",
      hex: "#C2C4C7",
      share: "Observed CSS property"
    },
    {
      roleZh: "当前栏目",
      roleEn: "Active tab",
      cssVar: "Computed style",
      hex: "#70FFAF",
      share: "Observed CSS property"
    },
    {
      roleZh: "主题按钮",
      roleEn: "Theme icon",
      cssVar: "Computed style",
      hex: "#868789",
      share: "Observed CSS property"
    },
    {
      roleZh: "顶部弱线",
      roleEn: "Toolbar divider",
      cssVar: "Computed style",
      hex: "#D4D6D8",
      share: "Observed CSS property"
    },
    {
      roleZh: "悬停薄荷",
      roleEn: "Hover mint",
      cssVar: "Computed style",
      hex: "#70FFAF",
      share: "Observed CSS property"
    }
  ],
  measuredTypography: [
    {
      level: "Article title",
      detectedFamily: "Inter SemiBold",
      freeAlternative: "Inter",
      size: "36px",
      weight: "700",
      lineHeight: "36px",
      tracking: "-0.45px",
      cssSnippet: "font: 700 36px/36px \"Inter SemiBold\";"
    },
    {
      level: "Section heading",
      detectedFamily: "Inter SemiBold",
      freeAlternative: "Inter",
      size: "24px",
      weight: "700",
      lineHeight: "28.8px",
      tracking: "-0.3px",
      cssSnippet: "font: 700 24px/28.8px \"Inter SemiBold\";"
    },
    {
      level: "Article body",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px",
      tracking: "normal",
      cssSnippet: "font: 400 16px/24px \"Inter\";"
    },
    {
      level: "Command sample",
      detectedFamily: "Liberation Mono",
      freeAlternative: "JetBrains Mono",
      size: "13.6px",
      weight: "400",
      lineHeight: "19.72px",
      tracking: "normal",
      cssSnippet: "font: 400 13.6px/19.72px \"Liberation Mono\";"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "搜索框",
      targetEn: "Search field",
      radius: "8px",
      border: "1px solid rgb(194, 196, 199)",
      shadow: "none",
      extra: "268px wide; padding 4px 4px 4px 32px.",
      cssSnippet: "border-radius: 8px; padding: 4px 4px 4px 32px; border-top: 1px solid rgb(194, 196, 199);"
    },
    {
      targetZh: "代码框",
      targetEn: "Code block",
      radius: "6px",
      border: "1px solid rgb(194, 196, 199)",
      shadow: "none",
      extra: "768px wide; padding 32px.",
      cssSnippet: "border-radius: 6px; padding: 32px; border-top: 1px solid rgb(194, 196, 199);"
    },
    {
      targetZh: "主题切换",
      targetEn: "Theme control",
      radius: "4px",
      border: "1px solid rgba(0, 0, 0, 0)",
      shadow: "none",
      extra: "36px wide; padding 4px.",
      cssSnippet: "border-radius: 4px; padding: 4px; border-top: 1px solid rgba(0, 0, 0, 0);"
    },
    {
      targetZh: "侧栏",
      targetEn: "Chapter rail",
      radius: "0px",
      border: "0px solid rgb(212, 214, 216)",
      shadow: "none",
      extra: "256px wide; padding 16px 0px 64px.",
      cssSnippet: "border-radius: 0px; padding: 16px 0px 64px; border-top: 0px solid rgb(212, 214, 216);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "复制文档",
      targetEn: "Copy page",
      restBg: "transparent",
      restBorder: "0px solid rgb(212, 214, 216)",
      restColor: "#383A3E",
      hoverBg: "#70FFAF",
      hoverBorder: "0px solid rgb(212, 214, 216)",
      hoverColor: "#383A3E",
      transition: "color 0.15s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), outline-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), text-decoration-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), fill 0.15s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-from 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-via 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-to 0.15s cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: "main .copy-page-main-btn:hover { color: rgb(56, 58, 62); background-color: rgb(112, 255, 175); border-top: 0px solid rgb(212, 214, 216); }"
    },
    {
      targetZh: "切换主题",
      targetEn: "Theme switch",
      restBg: "transparent",
      restBorder: "1px solid rgba(0, 0, 0, 0)",
      restColor: "#868789",
      hoverBg: "#E5EAEA",
      hoverBorder: "1px solid rgb(212, 214, 216)",
      hoverColor: "#868789",
      transition: "color 0.2s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.2s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.2s cubic-bezier(0.4, 0, 0.2, 1), outline-color 0.2s cubic-bezier(0.4, 0, 0.2, 1), text-decoration-color 0.2s cubic-bezier(0.4, 0, 0.2, 1), fill 0.2s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.2s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-from 0.2s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-via 0.2s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-to 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: "button[aria-label*='theme' i]:hover { color: rgb(134, 135, 137); background-color: rgb(229, 234, 234); border-top: 1px solid rgb(212, 214, 216); }"
    }
  ]
};
