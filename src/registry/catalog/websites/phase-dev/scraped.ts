import type { CatalogScrapedData } from "@/core/design-md";

export const phaseDevScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-23",
  containerMaxWidth: "1056px",
  pages: [
    {
      id: "home",
      titleZh: "控制台总览",
      titleEn: "Console overview",
      path: "/console",
      url: "https://docs.phase.dev/console",
      desktopImg: "/catalog/phase-dev/pages/home-desktop.jpg",
      mobileImg: "/catalog/phase-dev/pages/home-mobile.jpg",
      anatomy: [
        {
          nameZh: "文档顶栏",
          nameEn: "Documentation bar",
          layoutZh: "全宽顶栏",
          layoutEn: "Top bar",
          noteZh: "桌面保留搜索、站点链接和浅深切换；手机将目录折叠。",
          noteEn:
            "Desktop retains search, site links and theme controls. The mobile header collapses chapter navigation.",
          index: "01",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 2.8383
            },
            mobile: {
              topPct: 0.0,
              heightPct: 2.0927
            }
          }
        },
        {
          nameZh: "控制台导语",
          nameEn: "Console introduction",
          layoutZh: "标题导语",
          layoutEn: "Article lead",
          noteZh: "先解释控制台的管理边界，再展示一张控制台全貌。",
          noteEn: "Scope the console before showing its interface.",
          index: "02",
          bounds: {
            desktop: {
              topPct: 2.8383,
              heightPct: 9.3259
            },
            mobile: {
              topPct: 2.0927,
              heightPct: 7.9223
            }
          }
        },
        {
          nameZh: "控制台全貌",
          nameEn: "Console overview image",
          layoutZh: "实图说明",
          layoutEn: "Product figure",
          noteZh: "控制台全貌下还有一段导读，引向权限与应用等主题。",
          noteEn:
            "A real console image and short explanation orient the reader before topic links.",
          index: "03",
          bounds: {
            desktop: {
              topPct: 12.1642,
              heightPct: 37.1009
            },
            mobile: {
              topPct: 10.0149,
              heightPct: 19.3946
            }
          }
        },
        {
          nameZh: "六个管理入口",
          nameEn: "Six management topics",
          layoutZh: "响应网格",
          layoutEn: "Topic grid",
          noteZh: "桌面三列两行；窄屏不压缩文案，改为单列六项。",
          noteEn: "A three-column directory becomes six stacked topics on narrow screens.",
          index: "04",
          bounds: {
            desktop: {
              topPct: 49.2651,
              heightPct: 25.5449
            },
            mobile: {
              topPct: 29.4096,
              heightPct: 50.5232
            }
          }
        },
        {
          nameZh: "反馈与翻页",
          nameEn: "Feedback and pagination",
          layoutZh: "反馈翻页",
          layoutEn: "Feedback and pager",
          noteZh: "先询问文档是否有用，再给前后章节、编辑入口与署名。",
          noteEn:
            "A usefulness prompt comes before adjacent chapters, an edit link and the publisher credit.",
          index: "05",
          bounds: {
            desktop: {
              topPct: 74.8099,
              heightPct: 25.1901
            },
            mobile: {
              topPct: 79.9327,
              heightPct: 20.0673
            }
          }
        }
      ]
    },
    {
      id: "environments",
      titleZh: "环境管理",
      titleEn: "Environments",
      path: "/console/environments",
      url: "https://docs.phase.dev/console/environments",
      desktopImg: "/catalog/phase-dev/pages/environments-desktop.jpg",
      mobileImg: "/catalog/phase-dev/pages/environments-mobile.jpg",
      anatomy: [
        {
          nameZh: "文档顶栏",
          nameEn: "Documentation bar",
          layoutZh: "全宽顶栏",
          layoutEn: "Top bar",
          noteZh: "桌面保留搜索、站点链接和浅深切换；手机将目录折叠。",
          noteEn:
            "Desktop retains search, site links and theme controls. The mobile header collapses chapter navigation.",
          index: "01",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 0.4751
            },
            mobile: {
              topPct: 0.0,
              heightPct: 0.5254
            }
          }
        },
        {
          nameZh: "环境使用条件",
          nameEn: "Environment constraints",
          layoutZh: "导语提示",
          layoutEn: "Intro and notice",
          noteZh: "先列默认环境和命名规则，再讲新增；提示块说明计划限制。",
          noteEn:
            "Default environments, plan limits and naming constraints precede the first action.",
          index: "02",
          bounds: {
            desktop: {
              topPct: 0.4751,
              heightPct: 8.1368
            },
            mobile: {
              topPct: 0.5254,
              heightPct: 11.794
            }
          }
        },
        {
          nameZh: "创建环境",
          nameEn: "Create an environment",
          layoutZh: "图文步骤",
          layoutEn: "Illustrated steps",
          noteZh: "说明入口和创建对话框，图跟在对应的步骤后。",
          noteEn: "Place the entry point and creation dialog beside their respective steps.",
          index: "03",
          bounds: {
            desktop: {
              topPct: 8.6119,
              heightPct: 14.4833
            },
            mobile: {
              topPct: 12.3194,
              heightPct: 13.3046
            }
          }
        },
        {
          nameZh: "克隆环境",
          nameEn: "Clone an environment",
          layoutZh: "菜单流程",
          layoutEn: "Menu to dialog",
          noteZh: "先看列菜单，再读克隆对话框与配置，避免跳步。",
          noteEn: "Show the column menu before the clone dialog and its settings.",
          index: "04",
          bounds: {
            desktop: {
              topPct: 23.0952,
              heightPct: 14.8312
            },
            mobile: {
              topPct: 25.6239,
              heightPct: 13.4078
            }
          }
        },
        {
          nameZh: "管理环境",
          nameEn: "Manage environments",
          layoutZh: "设置说明",
          layoutEn: "Settings guide",
          noteZh: "设置齿轮和管理页面说明在哪里重命名或调整顺序。",
          noteEn:
            "The settings control and overview show where to rename or reorder an environment.",
          index: "05",
          bounds: {
            desktop: {
              topPct: 37.9264,
              heightPct: 15.6117
            },
            mobile: {
              topPct: 39.0317,
              heightPct: 14.271
            }
          }
        },
        {
          nameZh: "管理访问",
          nameEn: "Manage access",
          layoutZh: "权限配置",
          layoutEn: "Access settings",
          noteZh: "将成员访问单列说明，不与改名混在一起。",
          noteEn: "Member access has its own illustrated section separate from renaming.",
          index: "06",
          bounds: {
            desktop: {
              topPct: 53.5381,
              heightPct: 6.355
            },
            mobile: {
              topPct: 53.3027,
              heightPct: 5.0385
            }
          }
        },
        {
          nameZh: "删除与恢复",
          nameEn: "Remove and restore",
          layoutZh: "警告流程",
          layoutEn: "Warning sequence",
          noteZh: "区分计划删除、撤销恢复与立即删除，危险选择另有警告。",
          noteEn:
            "Separate scheduled removal, restoration and immediate removal with explicit warning states.",
          index: "07",
          bounds: {
            desktop: {
              topPct: 59.8931,
              heightPct: 35.89
            },
            mobile: {
              topPct: 58.3412,
              heightPct: 36.6204
            }
          }
        },
        {
          nameZh: "反馈与翻页",
          nameEn: "Feedback and pagination",
          layoutZh: "反馈翻页",
          layoutEn: "Feedback and pager",
          noteZh: "先询问文档是否有用，再给前后章节、编辑入口与署名。",
          noteEn:
            "A usefulness prompt comes before adjacent chapters, an edit link and the publisher credit.",
          index: "08",
          bounds: {
            desktop: {
              topPct: 95.7831,
              heightPct: 4.2169
            },
            mobile: {
              topPct: 94.9615,
              heightPct: 5.0385
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      nameZh: "检索与顶栏",
      nameEn: "Search and masthead",
      selector: "header div.fixed",
      noteZh: "搜索和站点链接共用 56px 高的横栏，侧边单独保留品牌位置。",
      noteEn: "Search and site links occupy a 56px bar; the wordmark remains in the chapter rail.",
      id: "header",
      index: "01",
      bbox: "1440 × 56px (y: 0px)",
      img: "/catalog/phase-dev/sections/01-header.jpg"
    },
    {
      nameZh: "控制台导语与实图",
      nameEn: "Console introduction and figure",
      selector: "main article h1, main article img",
      noteZh: "先讲控制台用途，随后用真实界面建立工作范围。",
      noteEn: "A short introduction sets up a real console screenshot.",
      id: "console-figure",
      index: "02",
      bbox: "1440 × 796px (y: 56px)",
      img: "/catalog/phase-dev/sections/02-console-figure.jpg"
    },
    {
      nameZh: "六项功能入口",
      nameEn: "Six topic links",
      selector: "article .my-16",
      noteZh: "首行是组织、用户、应用；第二行进入环境、密钥和认证。",
      noteEn: "Organisations, users and apps precede environments, secrets and authentication.",
      id: "topics",
      index: "03",
      bbox: "1440 × 440px (y: 972px)",
      img: "/catalog/phase-dev/sections/03-topics.jpg"
    },
    {
      nameZh: "创建对话框",
      nameEn: "Creation dialog",
      selector: 'article img[alt="Create a new environment"]',
      noteZh: "截图属于环境创建流程；保留上下文和真实控制台比例。",
      noteEn:
        "The figure keeps the creation dialog in the environment guide rather than isolating its artwork.",
      id: "create",
      index: "04",
      bbox: "1440 × 539px (y: 1958px)",
      img: "/catalog/phase-dev/sections/04-create.jpg"
    },
    {
      nameZh: "环境访问说明",
      nameEn: "Environment access",
      selector: "#managing-access",
      noteZh: "标题与步骤紧贴对应设置界面。",
      noteEn: "Keep the access instructions next to their settings view.",
      id: "access",
      index: "05",
      bbox: "1440 × 764px (y: 6280px)",
      img: "/catalog/phase-dev/sections/05-access.jpg"
    },
    {
      nameZh: "反馈与下一篇",
      nameEn: "Page feedback and next topics",
      selector: "footer",
      noteZh: "底部除了翻页，还提供页面反馈、贡献入口和原站署名。",
      noteEn: "Feedback, adjacent chapters, editing and the original publisher share the footer.",
      id: "footer",
      index: "06",
      bbox: "1440 × 497px (y: 1476px)",
      img: "/catalog/phase-dev/sections/06-footer.jpg"
    }
  ],
  measuredColors: [
    {
      roleZh: "阅读画布",
      roleEn: "Reading canvas",
      cssVar: "UIFino alias (measured): --phase-doc-reading-canvas",
      hex: "#FFFFFF",
      share: "92.2%"
    },
    {
      roleZh: "绿色提示底",
      roleEn: "Informational callout",
      cssVar: "UIFino alias (measured): --phase-doc-informational-callout",
      hex: "#ECFDF5",
      share: "5.2%"
    },
    {
      roleZh: "警告底",
      roleEn: "Warning surface",
      cssVar: "UIFino alias (measured): --phase-doc-warning-surface",
      hex: "#FEF1F1",
      share: "2.4%"
    },
    {
      roleZh: "次要导航",
      roleEn: "Secondary navigation",
      cssVar: "UIFino alias (measured): --phase-doc-secondary-navigation",
      hex: "#52525B",
      share: "111 DOM samples"
    },
    {
      roleZh: "正文字色",
      roleEn: "Body text",
      cssVar: "UIFino alias (measured): --phase-doc-body-text",
      hex: "#3F3F46",
      share: "37 DOM samples"
    },
    {
      roleZh: "标题墨色",
      roleEn: "Heading ink",
      cssVar: "UIFino alias (measured): --phase-doc-heading-ink",
      hex: "#18181B",
      share: "30 DOM samples"
    },
    {
      roleZh: "正文链接",
      roleEn: "Inline link",
      cssVar: "UIFino alias (measured): --phase-doc-inline-link",
      hex: "#10B981",
      share: "9 DOM samples"
    }
  ],
  measuredTypography: [
    {
      level: "Article title",
      detectedFamily: "ui-sans-serif",
      freeAlternative: "Inter",
      size: "24px",
      weight: "700",
      lineHeight: "32px",
      tracking: "normal",
      cssSnippet: "font: 700 24px/32px ui-sans-serif; letter-spacing: normal;"
    },
    {
      level: "Section heading",
      detectedFamily: "ui-sans-serif",
      freeAlternative: "Inter",
      size: "18px",
      weight: "600",
      lineHeight: "28px",
      tracking: "normal",
      cssSnippet: "font: 600 18px/28px ui-sans-serif; letter-spacing: normal;"
    },
    {
      level: "Article prose",
      detectedFamily: "ui-sans-serif",
      freeAlternative: "Inter",
      size: "14px",
      weight: "400",
      lineHeight: "28px",
      tracking: "normal",
      cssSnippet: "font: 400 14px/28px ui-sans-serif; letter-spacing: normal;"
    },
    {
      level: "Inline code",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "400",
      lineHeight: "24px",
      tracking: "normal",
      cssSnippet: "font: 400 13px/24px JetBrains Mono; letter-spacing: normal;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "站内检索",
      targetEn: "Search control",
      radius: "9999px",
      border: "0px solid rgb(229, 231, 235)",
      shadow:
        "rgb(255, 255, 255) 0px 0px 0px 0px, rgba(24, 24, 27, 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px",
      extra: "448 × 32px at 1440px; padding 0px 12px 0px 8px.",
      cssSnippet:
        "border-radius: 9999px; padding: 0px 12px 0px 8px; border-top: 0px solid rgb(229, 231, 235);"
    },
    {
      targetZh: "嵌入截图",
      targetEn: "Embedded screenshot",
      radius: "8px",
      border: "0px solid rgb(229, 231, 235)",
      shadow: "none",
      extra: "748 × 481px at 1440px; padding 0px.",
      cssSnippet: "border-radius: 8px; padding: 0px; border-top: 0px solid rgb(229, 231, 235);"
    },
    {
      targetZh: "页脚翻页",
      targetEn: "Footer navigation",
      radius: "9999px",
      border: "0px solid rgb(229, 231, 235)",
      shadow: "none",
      extra: "98 × 32px at 1440px; padding 4px 12px.",
      cssSnippet:
        "border-radius: 9999px; padding: 4px 12px; border-top: 0px solid rgb(229, 231, 235);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "章节链接",
      targetEn: "Chapter link",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "0px solid rgb(229, 231, 235)",
      restColor: "rgb(82, 82, 91)",
      hoverBg: "rgba(0, 0, 0, 0)",
      hoverBorder: "0px solid rgb(229, 231, 235)",
      hoverColor: "rgb(24, 24, 27)",
      transition: "color 0.15s cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet:
        'header nav a[href="/cli"] { color: rgb(82, 82, 91); }\nheader nav a[href="/cli"]:hover { color: rgb(24, 24, 27); background-color: rgba(0, 0, 0, 0); }'
    },
    {
      targetZh: "反馈按钮",
      targetEn: "Feedback button",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "0px solid rgb(229, 231, 235)",
      restColor: "rgb(82, 82, 91)",
      hoverBg: "rgba(24, 24, 27, 0.024)",
      hoverBorder: "0px solid rgb(229, 231, 235)",
      hoverColor: "rgb(24, 24, 27)",
      transition: "color 0.15s cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet:
        "footer button { color: rgb(82, 82, 91); }\nfooter button:hover { color: rgb(24, 24, 27); background-color: rgba(24, 24, 27, 0.024); }"
    },
    {
      targetZh: "翻页按钮",
      targetEn: "Pagination link",
      restBg: "rgb(244, 244, 245)",
      restBorder: "0px solid rgb(229, 231, 235)",
      restColor: "rgb(24, 24, 27)",
      hoverBg: "rgb(228, 228, 231)",
      hoverBorder: "0px solid rgb(229, 231, 235)",
      hoverColor: "rgb(24, 24, 27)",
      transition: "color 0.15s cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet:
        "footer a { color: rgb(24, 24, 27); }\nfooter a:hover { color: rgb(24, 24, 27); background-color: rgb(228, 228, 231); }"
    },
    {
      targetZh: "正文链接",
      targetEn: "Inline link",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "0px solid rgb(229, 231, 235)",
      restColor: "rgb(16, 185, 129)",
      hoverBg: "rgba(0, 0, 0, 0)",
      hoverBorder: "0px solid rgb(229, 231, 235)",
      hoverColor: "rgb(5, 150, 105)",
      transition:
        "color 0.15s cubic-bezier(0.4, 0, 0.2, 1), text-decoration-color 0.15s cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet:
        "article p a { color: rgb(16, 185, 129); }\narticle p a:hover { color: rgb(5, 150, 105); background-color: rgba(0, 0, 0, 0); }"
    }
  ]
};
