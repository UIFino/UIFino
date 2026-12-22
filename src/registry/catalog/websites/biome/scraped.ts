import type { CatalogScrapedData } from "@/core/design-md";

export const biomeScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-22",
  containerMaxWidth: "720px",
  pages: [
    {
      id: "home",
      titleZh: "快速入门",
      titleEn: "Quick start",
      path: "/installation/quick-start/",
      url: "https://biomejs.dev/installation/quick-start/",
      desktopImg: "/catalog/biome/pages/home-desktop.jpg",
      mobileImg: "/catalog/biome/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "文档导航",
          nameEn: "Documentation navigation",
          layoutZh: "全宽顶栏",
          layoutEn: "Site nav",
          noteZh: "顶栏串联字标、站点导航与检索；手机保留简化导航，页内提纲另起一行。",
          noteEn:
            "Brand, navigation and search share the top bar; mobile puts the outline on a separate row.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 2.2168
            },
            mobile: {
              topPct: 0.0,
              heightPct: 1.503
            }
          }
        },
        {
          index: "02",
          nameZh: "入门步骤",
          nameEn: "Quick start steps",
          layoutZh: "编号步骤",
          layoutEn: "Numbered steps",
          noteZh:
            "三步依次安装、建立配置和执行检查；包管理器是代码块的标签，版本提醒紧跟首条命令。",
          noteEn:
            "Install, set up and check in three steps; package managers are code tabs and the version tip follows the first command.",
          bounds: {
            desktop: {
              topPct: 2.2168,
              heightPct: 75.788
            },
            mobile: {
              topPct: 1.503,
              heightPct: 71.8196
            }
          }
        },
        {
          index: "03",
          nameZh: "下一步入口",
          nameEn: "Next steps",
          layoutZh: "文字索引",
          layoutEn: "Link list",
          noteZh: "把编辑器、配置、版本控制与持续集成组织为简短的延伸入口。",
          noteEn:
            "Short links lead to editor setup, configuration, VCS and continuous integration.",
          bounds: {
            desktop: {
              topPct: 78.0048,
              heightPct: 8.6942
            },
            mobile: {
              topPct: 73.3226,
              heightPct: 9.7155
            }
          }
        },
        {
          index: "04",
          nameZh: "文档尾部",
          nameEn: "Article footer",
          layoutZh: "前后翻页",
          layoutEn: "Page links",
          noteZh: "编辑入口、前后篇和版权信息归到底部；窄屏堆叠翻页卡。",
          noteEn:
            "Edit, previous and next links, and credits appear at the bottom; narrow screens stack the pager.",
          bounds: {
            desktop: {
              topPct: 86.699,
              heightPct: 13.301
            },
            mobile: {
              topPct: 83.0381,
              heightPct: 16.9619
            }
          }
        }
      ]
    },
    {
      id: "formatter",
      titleZh: "格式化指南",
      titleEn: "Formatter",
      path: "/guides/formatter/",
      url: "https://biomejs.dev/guides/formatter/",
      desktopImg: "/catalog/biome/pages/formatter-desktop.jpg",
      mobileImg: "/catalog/biome/pages/formatter-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "文档导航",
          nameEn: "Documentation navigation",
          layoutZh: "全宽顶栏",
          layoutEn: "Site nav",
          noteZh: "顶栏串联字标、站点导航与检索；手机保留简化导航，页内提纲另起一行。",
          noteEn:
            "Brand, navigation and search share the top bar; mobile puts the outline on a separate row.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 1.1972
            },
            mobile: {
              topPct: 0.0,
              heightPct: 0.8131
            }
          }
        },
        {
          index: "02",
          nameZh: "格式化导语",
          nameEn: "Formatter introduction",
          layoutZh: "标题导语",
          layoutEn: "Intro header",
          noteZh: "给出格式化工具的定位，再进入命令示例；移动端提纲与导语分层。",
          noteEn:
            "State the formatter’s purpose before the commands; the mobile outline stays separate.",
          bounds: {
            desktop: {
              topPct: 1.1972,
              heightPct: 4.7512
            },
            mobile: {
              topPct: 0.8131,
              heightPct: 5.0821
            }
          }
        },
        {
          index: "03",
          nameZh: "格式化命令",
          nameEn: "Formatting commands",
          layoutZh: "标签代码",
          layoutEn: "Tabbed commands",
          noteZh: "以重复的包管理器标签和终端代码组织单项命令。",
          noteEn:
            "Repeated package-manager tabs and terminal blocks explain one command at a time.",
          bounds: {
            desktop: {
              topPct: 5.9484,
              heightPct: 15.0018
            },
            mobile: {
              topPct: 5.8952,
              heightPct: 15.3042
            }
          }
        },
        {
          index: "04",
          nameZh: "配置与作用范围",
          nameEn: "Configuration and scope",
          layoutZh: "分级示例",
          layoutEn: "Example stack",
          noteZh: "以配置片段说明默认选项、项目规则和作用范围，不把选项摊成卡片。",
          noteEn:
            "Configuration snippets explain defaults, project rules and file scope without a grid of option cards.",
          bounds: {
            desktop: {
              topPct: 20.9502,
              heightPct: 52.9368
            },
            mobile: {
              topPct: 21.1994,
              heightPct: 48.8166
            }
          }
        },
        {
          index: "05",
          nameZh: "局部例外与迁移",
          nameEn: "Exceptions and migration",
          layoutZh: "分节问答",
          layoutEn: "Section notes",
          noteZh: "局部保留格式、选项原则和迁移建议分节展开。",
          noteEn: "Local exceptions, design rationale and migration are separate sections.",
          bounds: {
            desktop: {
              topPct: 73.887,
              heightPct: 18.9301
            },
            mobile: {
              topPct: 70.016,
              heightPct: 20.8218
            }
          }
        },
        {
          index: "06",
          nameZh: "文档尾部",
          nameEn: "Article footer",
          layoutZh: "前后翻页",
          layoutEn: "Page links",
          noteZh: "编辑入口、前后篇和版权信息归到底部；窄屏堆叠翻页卡。",
          noteEn:
            "Edit, previous and next links, and credits appear at the bottom; narrow screens stack the pager.",
          bounds: {
            desktop: {
              topPct: 92.8171,
              heightPct: 7.1829
            },
            mobile: {
              topPct: 90.8378,
              heightPct: 9.1622
            }
          }
        }
      ]
    },
    {
      id: "linter",
      titleZh: "检查指南",
      titleEn: "Linter",
      path: "/guides/linter/",
      url: "https://biomejs.dev/guides/linter/",
      desktopImg: "/catalog/biome/pages/linter-desktop.jpg",
      mobileImg: "/catalog/biome/pages/linter-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "文档导航",
          nameEn: "Documentation navigation",
          layoutZh: "全宽顶栏",
          layoutEn: "Site nav",
          noteZh: "顶栏串联字标、站点导航与检索；手机保留简化导航，页内提纲另起一行。",
          noteEn:
            "Brand, navigation and search share the top bar; mobile puts the outline on a separate row.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 0.6563
            },
            mobile: {
              topPct: 0.0,
              heightPct: 0.4584
            }
          }
        },
        {
          index: "02",
          nameZh: "检查导语",
          nameEn: "Linter introduction",
          layoutZh: "标题导语",
          layoutEn: "Intro header",
          noteZh: "先给出检查工具定位，再用页内层级引导命令与规则。",
          noteEn: "Explain the linter’s role first; the outline points to commands and rules.",
          bounds: {
            desktop: {
              topPct: 0.6563,
              heightPct: 2.8921
            },
            mobile: {
              topPct: 0.4584,
              heightPct: 3.3235
            }
          }
        },
        {
          index: "03",
          nameZh: "执行检查与修复",
          nameEn: "Run checks and fixes",
          layoutZh: "双态代码",
          layoutEn: "Code examples",
          noteZh: "把检查与修复分开，并以独立的安全和不安全修复示例说明差异。",
          noteEn:
            "Separate checking from fixing, with independent examples for safe and unsafe fixes.",
          bounds: {
            desktop: {
              topPct: 3.5484,
              heightPct: 15.5573
            },
            mobile: {
              topPct: 3.7819,
              heightPct: 16.0773
            }
          }
        },
        {
          index: "04",
          nameZh: "规则分组",
          nameEn: "Rule groups",
          layoutZh: "规则索引",
          layoutEn: "Rule index",
          noteZh: "把分组与实验规则作为阅读锚点，保持正文单栏。",
          noteEn: "Use groups and nursery rules as reading landmarks without widening the article.",
          bounds: {
            desktop: {
              topPct: 19.1057,
              heightPct: 9.476
            },
            mobile: {
              topPct: 19.8592,
              heightPct: 11.002
            }
          }
        },
        {
          index: "05",
          nameZh: "规则配置",
          nameEn: "Rule configuration",
          layoutZh: "配置片段",
          layoutEn: "Config blocks",
          noteZh: "用连续小标题拆分启用、禁用、严重度、选项与修复设置。",
          noteEn:
            "Small repeated headings separate enablement, disablement, severity, options and fixes.",
          bounds: {
            desktop: {
              topPct: 28.5817,
              heightPct: 36.9295
            },
            mobile: {
              topPct: 30.8612,
              heightPct: 33.3742
            }
          }
        },
        {
          index: "06",
          nameZh: "范围与迁移",
          nameEn: "Scope and migration",
          layoutZh: "分节指引",
          layoutEn: "Scoped guides",
          noteZh: "按文件、项目栈及局部忽略拆分场景，末尾另给迁移入口。",
          noteEn:
            "Separate file scope, stack-specific rules and inline ignores, then end with migration.",
          bounds: {
            desktop: {
              topPct: 65.5112,
              heightPct: 30.5405
            },
            mobile: {
              topPct: 64.2354,
              heightPct: 30.5911
            }
          }
        },
        {
          index: "07",
          nameZh: "文档尾部",
          nameEn: "Article footer",
          layoutZh: "前后翻页",
          layoutEn: "Page links",
          noteZh: "编辑入口、前后篇和版权信息归到底部；窄屏堆叠翻页卡。",
          noteEn:
            "Edit, previous and next links, and credits appear at the bottom; narrow screens stack the pager.",
          bounds: {
            desktop: {
              topPct: 96.0517,
              heightPct: 3.9483
            },
            mobile: {
              topPct: 94.8265,
              heightPct: 5.1735
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "site-nav",
      index: "01",
      nameZh: "顶栏与检索",
      nameEn: "Global header and search",
      selector: "header",
      bbox: "1440 × 64px (y: 0px)",
      img: "/catalog/biome/sections/01-header.jpg",
      noteZh: "在 64px 顶栏内组织品牌、产品导航、搜索和偏好切换。",
      noteEn: "A 64px bar groups brand, product navigation, search and preferences."
    },
    {
      id: "article-heading",
      index: "02",
      nameZh: "标题与栏边界",
      nameEn: "Title and column boundaries",
      selector: "main .content-panel:first-child",
      bbox: "1440 × 114px (y: 64px)",
      img: "/catalog/biome/sections/02-div.jpg",
      noteZh: "标题与正文共用左对齐基线，分隔线区分导航和阅读层。",
      noteEn: "Title and article share a left edge; hairlines separate navigation from reading."
    },
    {
      id: "install-example",
      index: "03",
      nameZh: "安装标签与提示",
      nameEn: "Installation tabs and tip",
      selector: "main .sl-markdown-content",
      bbox: "1440 × 840px (y: 178px)",
      img: "/catalog/biome/sections/03-div.jpg",
      noteZh: "单个代码容器承载不同包管理器；蓝色提示块接在命令下方。",
      noteEn: "One code container houses the package managers; the blue tip follows the command."
    },
    {
      id: "article-footer",
      index: "04",
      nameZh: "文档翻页与署名",
      nameEn: "Pagination and credits",
      selector: "main footer",
      bbox: "1440 × 384px (y: 2503px)",
      img: "/catalog/biome/sections/04-footer.jpg",
      noteZh: "编辑入口、左右翻页与版权形成短尾部，不重复长导航。",
      noteEn:
        "Edit, adjacent-page links and credits end the article without repeating chapter navigation."
    }
  ],
  measuredColors: [
    {
      roleZh: "阅读底色",
      roleEn: "Article canvas",
      cssVar: "--biome-doc-canvas",
      hex: "#FFFFFF",
      share: "94.3%"
    },
    {
      roleZh: "顶栏与代码底",
      roleEn: "Header and code",
      cssVar: "--biome-doc-surface",
      hex: "#F5F6F8",
      share: "2.7%"
    },
    {
      roleZh: "代码标签底",
      roleEn: "Code chrome",
      cssVar: "--biome-doc-tab",
      hex: "#ECEEF2",
      share: "2.8%"
    },
    {
      roleZh: "标题字色",
      roleEn: "Heading ink",
      cssVar: "--biome-doc-title",
      hex: "#17181C",
      share: "15 samples"
    },
    {
      roleZh: "正文字色",
      roleEn: "Body ink",
      cssVar: "--biome-doc-ink",
      hex: "#353841",
      share: "106 samples"
    },
    {
      roleZh: "提纲弱字",
      roleEn: "Outline ink",
      cssVar: "--biome-doc-muted",
      hex: "#545861",
      share: "6 samples"
    },
    {
      roleZh: "链接及当前项",
      roleEn: "Links and current item",
      cssVar: "--biome-doc-link",
      hex: "#0065DA",
      share: "16 samples"
    },
    {
      roleZh: "输入框描边",
      roleEn: "Input border",
      cssVar: "--biome-doc-border",
      hex: "#C0C2C7",
      share: "8 samples"
    }
  ],
  measuredTypography: [
    {
      level: "H1 · Article",
      detectedFamily: "Geist",
      freeAlternative: "Geist",
      size: "42px",
      weight: "600",
      lineHeight: "50.4px",
      tracking: "normal",
      cssSnippet:
        'font-family: "Geist", sans-serif; font-size: 42px; font-weight: 600; line-height: 50.4px; letter-spacing: normal;'
    },
    {
      level: "H2 · Section",
      detectedFamily: "Geist",
      freeAlternative: "Geist",
      size: "25px",
      weight: "600",
      lineHeight: "30px",
      tracking: "normal",
      cssSnippet:
        'font-family: "Geist", sans-serif; font-size: 25px; font-weight: 600; line-height: 30px; letter-spacing: normal;'
    },
    {
      level: "Body · Prose",
      detectedFamily: "Geist",
      freeAlternative: "Geist",
      size: "16px",
      weight: "400",
      lineHeight: "28px",
      tracking: "normal",
      cssSnippet:
        'font-family: "Geist", sans-serif; font-size: 16px; font-weight: 400; line-height: 28px; letter-spacing: normal;'
    },
    {
      level: "Code · Snippet",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "14px",
      weight: "400",
      lineHeight: "24.5px",
      tracking: "normal",
      cssSnippet:
        'font-family: "JetBrains Mono", monospace; font-size: 14px; font-weight: 400; line-height: 24.5px; letter-spacing: normal;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "站内检索",
      targetEn: "Search control",
      radius: "4px",
      border: "1px solid rgb(192, 194, 199)",
      shadow: "none",
      extra: "40px tall",
      cssSnippet:
        "background: #FFFFFF; border-radius: 4px; border: 1px solid rgb(192, 194, 199); box-shadow: none;"
    },
    {
      targetZh: "终端代码",
      targetEn: "Terminal frame",
      radius: "0px 0px 2px 2px",
      border: "0px none #353841 (top)",
      shadow: "none",
      extra: "Bottom corners: 2px",
      cssSnippet:
        "background: #F5F6F8; border-radius: 0px 0px 2px 2px; border-top: 0px none #353841; box-shadow: none;"
    },
    {
      targetZh: "版本提示",
      targetEn: "Version callout",
      radius: "4px",
      border: "1px solid #78ABE0 (top)",
      shadow: "none",
      extra: "676px wide within the Quick start step",
      cssSnippet:
        "background: #F1F8FE; border-radius: 4px; border-top: 1px solid #78ABE0; box-shadow: none;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "检索按钮",
      targetEn: "Search button",
      restBg: "#FFFFFF",
      restBorder: "1px solid rgb(192, 194, 199)",
      restColor: "#353841",
      hoverBg: "#FFFFFF",
      hoverBorder: "1px solid rgb(53, 56, 65)",
      hoverColor: "#17181C",
      transition: "none",
      cssSnippet:
        "site-search button { color: #353841; background: #FFFFFF; border-color: #C0C2C7; }\nsite-search button:hover { color: #17181C; background: #FFFFFF; border-color: #353841; text-decoration: none; }"
    },
    {
      targetZh: "正文链接",
      targetEn: "Inline link",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "0px none rgb(0, 101, 218)",
      restColor: "#0065DA",
      hoverBg: "rgba(0, 0, 0, 0)",
      hoverBorder: "0px none rgb(23, 24, 28)",
      hoverColor: "#17181C",
      transition: "none",
      cssSnippet:
        "main .sl-markdown-content a { color: #0065DA; background: rgba(0, 0, 0, 0); border-color: #0065DA; }\nmain .sl-markdown-content a:hover { color: #17181C; background: rgba(0, 0, 0, 0); border-color: #17181C; text-decoration: underline; }"
    },
    {
      targetZh: "提纲链接",
      targetEn: "Outline link",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "0px none rgb(84, 88, 97)",
      restColor: "#545861",
      hoverBg: "color(srgb 0.752941 0.760784 0.780392 / 0.28)",
      hoverBorder: "0px none rgb(23, 24, 28)",
      hoverColor: "#17181C",
      transition: "background-color 0.12s, color 0.12s",
      cssSnippet:
        ".right-sidebar-panel a:not([aria-current]) { color: #545861; background: rgba(0, 0, 0, 0); border-color: #545861; }\n.right-sidebar-panel a:not([aria-current]):hover { color: #17181C; background: color(srgb 0.752941 0.760784 0.780392 / 0.28); border-color: #17181C; text-decoration: none; }"
    }
  ]
};
