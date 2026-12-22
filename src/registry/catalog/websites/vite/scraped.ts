import type { CatalogScrapedData } from "@/core/design-md";

export const viteScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-22",
  containerMaxWidth: "688px",
  pages: [
    {
      id: "home",
      titleZh: "环境变量与模式",
      titleEn: "Env Variables and Modes",
      path: "/guide/env-and-mode",
      url: "https://v6.vite.dev/guide/env-and-mode",
      desktopImg: "/catalog/vite/pages/home-desktop.jpg",
      mobileImg: "/catalog/vite/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "旧版首屏提示",
          nameEn: "Archive strip",
          layoutZh: "版本提示",
          layoutEn: "Version strip",
          noteZh: "固定说明这是旧版 Vite 6，不把归档伪装成当前默认版。",
          noteEn: "The visible version strip identifies the archived Vite 6 documentation.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 0.4627
            },
            mobile: {
              topPct: 0.0,
              heightPct: 1.06007
            }
          }
        },
        {
          index: "02",
          nameZh: "文档导航栏",
          nameEn: "Site navigation",
          layoutZh: "通栏顶栏",
          layoutEn: "Global nav",
          noteZh: "旧版提示和顶栏分别标定；原站顶栏本身为 64 像素高。",
          noteEn: "The archive notice and the 64px site bar are measured as separate bands.",
          bounds: {
            desktop: {
              topPct: 0.4627,
              heightPct: 0.92539
            },
            mobile: {
              topPct: 1.06007,
              heightPct: 0.70671
            }
          }
        },
        {
          index: "03",
          nameZh: "章节开篇",
          nameEn: "Article opening",
          layoutZh: "标题过渡",
          layoutEn: "Article opening",
          noteZh: "标题进入正文，手机本节包含原生章节入口与留白。",
          noteEn: "Lead with the article heading; mobile transitions through its native section control.",
          bounds: {
            desktop: {
              topPct: 1.38809,
              heightPct: 3.45575
            },
            mobile: {
              topPct: 1.76678,
              heightPct: 3.61087
            }
          }
        },
        {
          index: "04",
          nameZh: "内置常量",
          nameEn: "Built-in constants",
          layoutZh: "短例列表",
          layoutEn: "Short samples",
          noteZh: "开篇将常量和访问方式放在简短项目中。",
          noteEn: "The opening gives constants and access syntax as short examples.",
          bounds: {
            desktop: {
              topPct: 4.84384,
              heightPct: 7.34529
            },
            mobile: {
              topPct: 5.37765,
              heightPct: 8.08304
            }
          }
        },
        {
          index: "05",
          nameZh: "变量和文件",
          nameEn: "Variables and files",
          layoutZh: "代码分段",
          layoutEn: "Code sections",
          noteZh: "正文将变量规则、文件优先级与代码示例逐块展开。",
          noteEn: "Rules, file precedence and examples sit in one reading column.",
          bounds: {
            desktop: {
              topPct: 12.18913,
              heightPct: 29.12088
            },
            mobile: {
              topPct: 13.46069,
              heightPct: 29.428
            }
          }
        },
        {
          index: "06",
          nameZh: "类型提示",
          nameEn: "Type hints",
          layoutZh: "类型示例",
          layoutEn: "Typed examples",
          noteZh: "独立标题和代码高亮区分类型声明。",
          noteEn: "A distinct heading and highlighted code separate the type declaration.",
          bounds: {
            desktop: {
              topPct: 41.31001,
              heightPct: 16.78716
            },
            mobile: {
              topPct: 42.88869,
              heightPct: 15.83481
            }
          }
        },
        {
          index: "07",
          nameZh: "静态替换",
          nameEn: "HTML replacement",
          layoutZh: "说明示例",
          layoutEn: "Text + code",
          noteZh: "先声明替换规则，再给短行内和块示例。",
          noteEn: "Explain the substitutions before inline and block examples.",
          bounds: {
            desktop: {
              topPct: 58.09717,
              heightPct: 7.20069
            },
            mobile: {
              topPct: 58.7235,
              heightPct: 7.69655
            }
          }
        },
        {
          index: "08",
          nameZh: "运行模式",
          nameEn: "Modes",
          layoutZh: "命令对照",
          layoutEn: "Command blocks",
          noteZh: "模式差异由命令块和说明小段配对。",
          noteEn: "Mode differences pair short prose with explicit command examples.",
          bounds: {
            desktop: {
              topPct: 65.29786,
              heightPct: 30.87045
            },
            mobile: {
              topPct: 66.42005,
              heightPct: 30.14576
            }
          }
        },
        {
          index: "09",
          nameZh: "文档页脚",
          nameEn: "Article footer",
          layoutZh: "相邻导航",
          layoutEn: "Prev / next",
          noteZh: "编辑来源链接与上一篇、下一篇位于文章尾部。",
          noteEn: "Source editing and previous/next links appear after the article.",
          bounds: {
            desktop: {
              topPct: 96.16831,
              heightPct: 3.83169
            },
            mobile: {
              topPct: 96.56581,
              heightPct: 3.43419
            }
          }
        }
      ]
    },
    {
      id: "why",
      titleZh: "为何选择 Vite",
      titleEn: "Why Vite",
      path: "/guide/why",
      url: "https://v6.vite.dev/guide/why",
      desktopImg: "/catalog/vite/pages/why-desktop.jpg",
      mobileImg: "/catalog/vite/pages/why-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "旧版首屏提示",
          nameEn: "Archive strip",
          layoutZh: "版本提示",
          layoutEn: "Version strip",
          noteZh: "固定说明这是旧版 Vite 6，不把归档伪装成当前默认版。",
          noteEn: "The visible version strip identifies the archived Vite 6 documentation.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 0.69717
            },
            mobile: {
              topPct: 0.0,
              heightPct: 1.44426
            }
          }
        },
        {
          index: "02",
          nameZh: "文档导航栏",
          nameEn: "Site navigation",
          layoutZh: "通栏顶栏",
          layoutEn: "Global nav",
          noteZh: "旧版提示和顶栏分别标定；原站顶栏本身为 64 像素高。",
          noteEn: "The archive notice and the 64px site bar are measured as separate bands.",
          bounds: {
            desktop: {
              topPct: 0.69717,
              heightPct: 1.39434
            },
            mobile: {
              topPct: 1.44426,
              heightPct: 0.96284
            }
          }
        },
        {
          index: "03",
          nameZh: "章节开篇",
          nameEn: "Article opening",
          layoutZh: "标题过渡",
          layoutEn: "Article opening",
          noteZh: "标题进入正文，手机本节包含原生章节入口与留白。",
          noteEn: "Lead with the article heading; mobile transitions through its native section control.",
          bounds: {
            desktop: {
              topPct: 2.0915,
              heightPct: 2.96296
            },
            mobile: {
              topPct: 2.4071,
              heightPct: 2.52746
            }
          }
        },
        {
          index: "04",
          nameZh: "构建问题",
          nameEn: "Tooling problems",
          layoutZh: "图文串行",
          layoutEn: "Text + diagrams",
          noteZh: "原始模块与打包示意图紧随相应论述。",
          noteEn: "Native module and bundle diagrams appear next to their explanations.",
          bounds: {
            desktop: {
              topPct: 5.05447,
              heightPct: 61.15468
            },
            mobile: {
              topPct: 4.93456,
              heightPct: 58.29698
            }
          }
        },
        {
          index: "05",
          nameZh: "生产打包",
          nameEn: "Production bundling",
          layoutZh: "说明分段",
          layoutEn: "Prose sections",
          noteZh: "正文以短节解释生产构建取舍。",
          noteEn: "Short prose sections explain production bundling tradeoffs.",
          bounds: {
            desktop: {
              topPct: 66.20915,
              heightPct: 7.86492
            },
            mobile: {
              topPct: 63.23153,
              heightPct: 8.37972
            }
          }
        },
        {
          index: "06",
          nameZh: "工具取舍",
          nameEn: "Tool choices",
          layoutZh: "问答式说明",
          layoutEn: "Question block",
          noteZh: "问句标题之后是原因，不另加营销卡片。",
          noteEn: "A question heading leads to the reasons without promotional cards.",
          bounds: {
            desktop: {
              topPct: 74.07407,
              heightPct: 10.17429
            },
            mobile: {
              topPct: 71.61125,
              heightPct: 12.08064
            }
          }
        },
        {
          index: "07",
          nameZh: "生态比较",
          nameEn: "Ecosystem comparison",
          layoutZh: "链接列表",
          layoutEn: "Text link rail",
          noteZh: "沿文档正文依次比较相关开发工具。",
          noteEn: "Comparison stays in the reading column with contextual text links.",
          bounds: {
            desktop: {
              topPct: 84.24837,
              heightPct: 9.97821
            },
            mobile: {
              topPct: 83.69189,
              heightPct: 11.62931
            }
          }
        },
        {
          index: "08",
          nameZh: "文档页脚",
          nameEn: "Article footer",
          layoutZh: "相邻导航",
          layoutEn: "Prev / next",
          noteZh: "编辑来源链接与上一篇、下一篇位于文章尾部。",
          noteEn: "Source editing and previous/next links appear after the article.",
          bounds: {
            desktop: {
              topPct: 94.22658,
              heightPct: 5.77342
            },
            mobile: {
              topPct: 95.3212,
              heightPct: 4.6788
            }
          }
        }
      ]
    },
    {
      id: "philosophy",
      titleZh: "设计哲学",
      titleEn: "Project Philosophy",
      path: "/guide/philosophy",
      url: "https://v6.vite.dev/guide/philosophy",
      desktopImg: "/catalog/vite/pages/philosophy-desktop.jpg",
      mobileImg: "/catalog/vite/pages/philosophy-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "旧版首屏提示",
          nameEn: "Archive strip",
          layoutZh: "版本提示",
          layoutEn: "Version strip",
          noteZh: "固定说明这是旧版 Vite 6，不把归档伪装成当前默认版。",
          noteEn: "The visible version strip identifies the archived Vite 6 documentation.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 1.42793
            },
            mobile: {
              topPct: 0.0,
              heightPct: 2.70346
            }
          }
        },
        {
          index: "02",
          nameZh: "文档导航栏",
          nameEn: "Site navigation",
          layoutZh: "通栏顶栏",
          layoutEn: "Global nav",
          noteZh: "旧版提示和顶栏分别标定；原站顶栏本身为 64 像素高。",
          noteEn: "The archive notice and the 64px site bar are measured as separate bands.",
          bounds: {
            desktop: {
              topPct: 1.42793,
              heightPct: 2.85587
            },
            mobile: {
              topPct: 2.70346,
              heightPct: 1.80231
            }
          }
        },
        {
          index: "03",
          nameZh: "章节开篇",
          nameEn: "Article opening",
          layoutZh: "标题过渡",
          layoutEn: "Article opening",
          noteZh: "标题进入正文，手机本节包含原生章节入口与留白。",
          noteEn: "Lead with the article heading; mobile transitions through its native section control.",
          bounds: {
            desktop: {
              topPct: 4.2838,
              heightPct: 6.06872
            },
            mobile: {
              topPct: 4.50577,
              heightPct: 4.73106
            }
          }
        },
        {
          index: "04",
          nameZh: "精简核心",
          nameEn: "Lean core",
          layoutZh: "主题小节",
          layoutEn: "Topic sections",
          noteZh: "连续小节支撑单一阅读路径。",
          noteEn: "Successive sections maintain one reading flow.",
          bounds: {
            desktop: {
              topPct: 10.35252,
              heightPct: 16.64436
            },
            mobile: {
              topPct: 9.23683,
              heightPct: 17.60068
            }
          }
        },
        {
          index: "05",
          nameZh: "现代网络",
          nameEn: "Modern web",
          layoutZh: "链接段落",
          layoutEn: "Linked prose",
          noteZh: "关键词嵌入正文段落并配可辨的链接。",
          noteEn: "Meaningful inline links support short reading paragraphs.",
          bounds: {
            desktop: {
              topPct: 26.99688,
              heightPct: 16.77822
            },
            mobile: {
              topPct: 26.83751,
              heightPct: 15.65756
            }
          }
        },
        {
          index: "06",
          nameZh: "务实性能",
          nameEn: "Pragmatic performance",
          layoutZh: "原理分段",
          layoutEn: "Prose sections",
          noteZh: "解释适用限制时仍保持一致阅读线宽。",
          noteEn: "Hold a steady measure while explaining performance considerations.",
          bounds: {
            desktop: {
              topPct: 43.7751,
              heightPct: 14.14547
            },
            mobile: {
              topPct: 42.49507,
              heightPct: 16.1363
            }
          }
        },
        {
          index: "07",
          nameZh: "框架基础",
          nameEn: "Framework foundations",
          layoutZh: "主题展开",
          layoutEn: "Topic flow",
          noteZh: "标题引入构建框架的技术背景。",
          noteEn: "The heading introduces how frameworks build on the tool.",
          bounds: {
            desktop: {
              topPct: 57.92057,
              heightPct: 14.14547
            },
            mobile: {
              topPct: 58.63137,
              heightPct: 15.34779
            }
          }
        },
        {
          index: "08",
          nameZh: "活跃生态",
          nameEn: "Active ecosystem",
          layoutZh: "文档收束",
          layoutEn: "Closing prose",
          noteZh: "以生态文案收束，再露出文章翻页。",
          noteEn: "End with ecosystem notes before the page controls.",
          bounds: {
            desktop: {
              topPct: 72.06604,
              heightPct: 16.10888
            },
            mobile: {
              topPct: 73.97916,
              heightPct: 17.26274
            }
          }
        },
        {
          index: "09",
          nameZh: "文档页脚",
          nameEn: "Article footer",
          layoutZh: "相邻导航",
          layoutEn: "Prev / next",
          noteZh: "编辑来源链接与上一篇、下一篇位于文章尾部。",
          noteEn: "Source editing and previous/next links appear after the article.",
          bounds: {
            desktop: {
              topPct: 88.17492,
              heightPct: 11.82508
            },
            mobile: {
              topPct: 91.2419,
              heightPct: 8.7581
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
      nameZh: "文档导航栏",
      nameEn: "Site navigation",
      selector: ".VPNav",
      bbox: "0, 32, 1440 × 64",
      img: "/catalog/vite/sections/01-header.jpg",
      noteZh: "64px原站顶栏，不含公告和正文留白。",
      noteEn: "The native site bar excludes the archive notice and heading gap."
    },
    {
      id: "opening",
      index: "02",
      nameZh: "章节开篇",
      nameEn: "Article opening",
      selector: ".vp-doc h1",
      bbox: "0, 96, 1440 × 239",
      img: "/catalog/vite/sections/02-opening.jpg",
      noteZh: "原生标题、开篇说明与双轨目录。",
      noteEn: "Article heading and introduction sit between the reading rails."
    },
    {
      id: "variables",
      index: "03",
      nameZh: "变量示例",
      nameEn: "Variable examples",
      selector: "#env-variables",
      bbox: "0, 843, 1440 × 490",
      img: "/catalog/vite/sections/03-variables.jpg",
      noteZh: "在文档原处保留环境变量的代码块。",
      noteEn: "The variables heading and code blocks keep their native position."
    },
    {
      id: "modes",
      index: "04",
      nameZh: "运行模式",
      nameEn: "Mode examples",
      selector: "#modes",
      bbox: "0, 4516, 1440 × 450",
      img: "/catalog/vite/sections/04-modes.jpg",
      noteZh: "原生模式标题紧邻第一段示例。",
      noteEn: "The original mode heading leads directly into its first example."
    },
    {
      id: "footer",
      index: "05",
      nameZh: "文档页脚",
      nameEn: "Article footer",
      selector: ".VPDocFooter",
      bbox: "0, 6651, 1440 × 265",
      img: "/catalog/vite/sections/05-footer.jpg",
      noteZh: "来源编辑和下一章链接，保留页尾距离。",
      noteEn: "Edit and next/previous links retain their native bottom spacing."
    }
  ],
  measuredColors: [
    {
      roleZh: "正文底面",
      roleEn: "Canvas",
      cssVar: "--vp-c-bg",
      hex: "#FFFFFF",
      share: "Observed"
    },
    {
      roleZh: "侧栏平面",
      roleEn: "Sidebar surface",
      cssVar: "--vp-c-bg-alt",
      hex: "#F6F6F7",
      share: "Observed"
    },
    {
      roleZh: "浮层面",
      roleEn: "Elevated",
      cssVar: "--vp-c-bg-elv",
      hex: "#FFFFFF",
      share: "Observed"
    },
    {
      roleZh: "分界细线",
      roleEn: "Hairline",
      cssVar: "--vp-c-divider",
      hex: "#E2E2E3",
      share: "Observed"
    },
    {
      roleZh: "正文主色",
      roleEn: "Primary ink",
      cssVar: "--vp-c-text-1",
      hex: "#3C3C43",
      share: "Observed"
    },
    {
      roleZh: "次要文本",
      roleEn: "Secondary ink",
      cssVar: "--vp-c-text-2",
      hex: "#67676C",
      share: "Observed"
    },
    {
      roleZh: "重点链接",
      roleEn: "Primary link",
      cssVar: "--vp-c-brand-1",
      hex: "#3451B2",
      share: "Observed"
    },
    {
      roleZh: "悬停链接",
      roleEn: "Link hover",
      cssVar: "--vp-c-brand-2",
      hex: "#3A5CCC",
      share: "Observed"
    }
  ],
  measuredTypography: [
    {
      level: "H1",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "32px",
      weight: "600",
      lineHeight: "40px",
      tracking: "-0.64px",
      cssSnippet: "font-size: 32px; line-height: 40px; font-weight: 600;"
    },
    {
      level: "H2",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "24px",
      weight: "600",
      lineHeight: "32px",
      tracking: "-0.48px",
      cssSnippet: "font-size: 24px; line-height: 32px; font-weight: 600;"
    },
    {
      level: "Body",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "28px",
      tracking: "normal",
      cssSnippet: "font-size: 16px; line-height: 28px; font-weight: 400;"
    },
    {
      level: "Code",
      detectedFamily: "ui-monospace (declared stack)",
      freeAlternative: "JetBrains Mono",
      size: "14px",
      weight: "400",
      lineHeight: "23.8px",
      tracking: "normal",
      cssSnippet: "font-size: 14px; line-height: 23.8px; font-weight: 400;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "全局顶栏",
      targetEn: "Global nav",
      radius: "0px",
      border: "0px none rgb(60, 60, 67)",
      shadow: "none",
      extra: "1440 × 64 CSS px",
      cssSnippet: "border-radius: 0px; border-top: 0px none rgb(60, 60, 67); box-shadow: none; padding: 0px;"
    },
    {
      targetZh: "顶栏检索",
      targetEn: "Header search",
      radius: "8px",
      border: "1px solid rgba(0, 0, 0, 0)",
      shadow: "none",
      extra: "151 × 40 CSS px",
      cssSnippet: "border-radius: 8px; border-top: 1px solid rgba(0, 0, 0, 0); box-shadow: none; padding: 0px 10px 0px 12px;"
    },
    {
      targetZh: "代码底板",
      targetEn: "Code panel",
      radius: "0px 0px 8px 8px",
      border: "0px none rgb(60, 60, 67)",
      shadow: "none",
      extra: "688 × 87.5938 CSS px",
      cssSnippet: "border-radius: 0px 0px 8px 8px; border-top: 0px none rgb(60, 60, 67); box-shadow: none; padding: 0px;"
    },
    {
      targetZh: "左侧目录",
      targetEn: "Chapter rail",
      radius: "0px",
      border: "0px none rgb(60, 60, 67)",
      shadow: "none",
      extra: "272 × 868 CSS px",
      cssSnippet: "border-radius: 0px; border-top: 0px none rgb(60, 60, 67); box-shadow: none; padding: 64px 32px 96px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "配置导航",
      targetEn: "Config navigation",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "#3C3C43",
      restColor: "#3C3C43",
      hoverBg: "rgba(0, 0, 0, 0)",
      hoverBorder: "#3451B2",
      hoverColor: "#3451B2",
      transition: "Native CSS; observed after 300ms",
      cssSnippet: "color: rgb(52, 81, 178); background-color: rgba(0, 0, 0, 0); border-color: rgb(52, 81, 178);"
    },
    {
      targetZh: "文档检索",
      targetEn: "Docs search",
      restBg: "#F6F6F7",
      restBorder: "rgba(0, 0, 0, 0)",
      restColor: "#67676C",
      hoverBg: "#F6F6F7",
      hoverBorder: "#3451B2",
      hoverColor: "#3C3C43",
      transition: "Native CSS; observed after 300ms",
      cssSnippet: "color: rgb(60, 60, 67); background-color: rgb(246, 246, 247); border-color: rgb(52, 81, 178);"
    }
  ]
};
