import type { CatalogScrapedData } from "@/core/design-md";

export const turborepoScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-22",
  containerMaxWidth: "716px",
  pages: [
    {
      id: "home",
      path: "/docs/crafting-your-repository/developing-applications",
      url: "https://turborepo.dev/docs/crafting-your-repository/developing-applications",
      titleZh: "应用开发",
      titleEn: "Developing applications",
      desktopImg: "/catalog/turborepo/pages/home-desktop.jpg",
      mobileImg: "/catalog/turborepo/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "站点顶栏",
          nameEn: "Global bar",
          layoutZh: "通栏导航",
          layoutEn: "Global toolbar",
          noteZh: "原站 64px 顶栏保留字标和工具，手机章节菜单另起一行。",
          noteEn: "The native 64px toolbar holds the mark and controls; the phone chapter disclosure sits below it.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 1.1492
            },
            mobile: {
              topPct: 0.0,
              heightPct: 0.7847
            }
          }
        },
        {
          index: "02",
          nameZh: "文章开篇",
          nameEn: "Article opening",
          layoutZh: "三栏阅读",
          layoutEn: "Reading rails",
          noteZh: "章节目录、文章导语和页内提纲分工。",
          noteEn: "The chapter rail, opening prose, and in-page outline have separate roles.",
          bounds: {
            desktop: {
              topPct: 1.1492,
              heightPct: 9.7145
            },
            mobile: {
              topPct: 0.7847,
              heightPct: 10.0049
            }
          }
        },
        {
          index: "03",
          nameZh: "任务配置",
          nameEn: "Task configuration",
          layoutZh: "代码说明",
          layoutEn: "Code and prose",
          noteZh: "用短段落和代码块说明常驻开发任务。",
          noteEn: "Short prose and code blocks explain durable development tasks.",
          bounds: {
            desktop: {
              topPct: 10.8637,
              heightPct: 29.1974
            },
            mobile: {
              topPct: 10.7896,
              heightPct: 25.846
            }
          }
        },
        {
          index: "04",
          nameZh: "终端界面",
          nameEn: "Terminal UI",
          layoutZh: "表格对照",
          layoutEn: "Shortcut tables",
          noteZh: "把终端快捷键和行为放在原生表格中。",
          noteEn: "Native tables match terminal shortcuts to actions.",
          bounds: {
            desktop: {
              topPct: 40.0611,
              heightPct: 19.1057
            },
            mobile: {
              topPct: 36.6356,
              heightPct: 15.7308
            }
          }
        },
        {
          index: "05",
          nameZh: "监听模式",
          nameEn: "Watch mode",
          layoutZh: "分层说明",
          layoutEn: "Nested guide",
          noteZh: "代码和注意事项介绍监听及其限制。",
          noteEn: "Code and notes explain watching and its limits.",
          bounds: {
            desktop: {
              topPct: 59.1668,
              heightPct: 21.7813
            },
            mobile: {
              topPct: 52.3664,
              heightPct: 20.4021
            }
          }
        },
        {
          index: "06",
          nameZh: "下一步",
          nameEn: "Next steps",
          layoutZh: "相邻跳转",
          layoutEn: "Article links",
          noteZh: "以相邻主题导航收束长文。",
          noteEn: "Adjacent-article navigation closes the long guide.",
          bounds: {
            desktop: {
              topPct: 80.9481,
              heightPct: 4.6148
            },
            mobile: {
              topPct: 72.7685,
              heightPct: 4.1319
            }
          }
        },
        {
          index: "07",
          nameZh: "全站链接",
          nameEn: "Site footer",
          layoutZh: "分组链接",
          layoutEn: "Grouped links",
          noteZh: "宽屏把分组链接横排，手机保留原站的两列。",
          noteEn: "The shared footer arranges link groups across desktop and in two columns on phones.",
          bounds: {
            desktop: {
              topPct: 85.5629,
              heightPct: 14.4371
            },
            mobile: {
              topPct: 76.9004,
              heightPct: 23.0996
            }
          }
        }
      ]
    },
    {
      id: "start",
      path: "/docs/getting-started",
      url: "https://turborepo.dev/docs/getting-started",
      titleZh: "快速上手",
      titleEn: "Getting started",
      desktopImg: "/catalog/turborepo/pages/start-desktop.jpg",
      mobileImg: "/catalog/turborepo/pages/start-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "站点顶栏",
          nameEn: "Global bar",
          layoutZh: "通栏导航",
          layoutEn: "Global toolbar",
          noteZh: "原站 64px 顶栏保留字标和工具，手机章节菜单另起一行。",
          noteEn: "The native 64px toolbar holds the mark and controls; the phone chapter disclosure sits below it.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 3.6199
            },
            mobile: {
              topPct: 0.0,
              heightPct: 2.1129
            }
          }
        },
        {
          index: "02",
          nameZh: "文章开篇",
          nameEn: "Article opening",
          layoutZh: "短文导语",
          layoutEn: "Short preface",
          noteZh: "标题和简短导语先说明推荐入门顺序。",
          noteEn: "A title and short opening explain the suggested starting sequence.",
          bounds: {
            desktop: {
              topPct: 3.6199,
              heightPct: 10.4072
            },
            mobile: {
              topPct: 2.1129,
              heightPct: 10.1354
            }
          }
        },
        {
          index: "03",
          nameZh: "安装步骤",
          nameEn: "Install step",
          layoutZh: "编号步骤",
          layoutEn: "Numbered step",
          noteZh: "编号步骤配一段文字，链接再指向安装细节。",
          noteEn: "A numbered step gives a concise overview and links out for installation.",
          bounds: {
            desktop: {
              topPct: 14.0271,
              heightPct: 8.2014
            },
            mobile: {
              topPct: 12.2483,
              heightPct: 6.6358
            }
          }
        },
        {
          index: "04",
          nameZh: "学习路径",
          nameEn: "Learning paths",
          layoutZh: "卡片选择",
          layoutEn: "Card choices",
          noteZh: "桌面双列卡片，手机四张按原顺序逐项排列。",
          noteEn: "Cards use two columns on desktop and retain their sequence in a single mobile column.",
          bounds: {
            desktop: {
              topPct: 22.2285,
              heightPct: 32.2964
            },
            mobile: {
              topPct: 18.8841,
              heightPct: 18.9172
            }
          }
        },
        {
          index: "05",
          nameZh: "全站链接",
          nameEn: "Site footer",
          layoutZh: "分组链接",
          layoutEn: "Grouped links",
          noteZh: "宽屏把分组链接横排，手机保留原站的两列。",
          noteEn: "The shared footer arranges link groups across desktop and in two columns on phones.",
          bounds: {
            desktop: {
              topPct: 54.5249,
              heightPct: 45.4751
            },
            mobile: {
              topPct: 37.8013,
              heightPct: 62.1987
            }
          }
        }
      ]
    },
    {
      id: "packages",
      path: "/docs/core-concepts/package-types",
      url: "https://turborepo.dev/docs/core-concepts/package-types",
      titleZh: "包的类型",
      titleEn: "Package types",
      desktopImg: "/catalog/turborepo/pages/packages-desktop.jpg",
      mobileImg: "/catalog/turborepo/pages/packages-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "站点顶栏",
          nameEn: "Global bar",
          layoutZh: "通栏导航",
          layoutEn: "Global toolbar",
          noteZh: "原站 64px 顶栏保留字标和工具，手机章节菜单另起一行。",
          noteEn: "The native 64px toolbar holds the mark and controls; the phone chapter disclosure sits below it.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 3.1068
            },
            mobile: {
              topPct: 0.0,
              heightPct: 1.7424
            }
          }
        },
        {
          index: "02",
          nameZh: "文章开篇",
          nameEn: "Article opening",
          layoutZh: "章节导语",
          layoutEn: "Article preface",
          noteZh: "导语先列出应用包与库包。",
          noteEn: "The preface lists the two package types before explaining them.",
          bounds: {
            desktop: {
              topPct: 3.1068,
              heightPct: 15.9223
            },
            mobile: {
              topPct: 1.7424,
              heightPct: 11.2987
            }
          }
        },
        {
          index: "03",
          nameZh: "应用包",
          nameEn: "Application packages",
          layoutZh: "分段说明",
          layoutEn: "Prose sections",
          noteZh: "分层标题区分应用包定义和特殊用法。",
          noteEn: "Nested headings distinguish the definition of an application package from an exceptional use.",
          bounds: {
            desktop: {
              topPct: 19.0291,
              heightPct: 26.7476
            },
            mobile: {
              topPct: 13.0411,
              heightPct: 24.8571
            }
          }
        },
        {
          index: "04",
          nameZh: "库包",
          nameEn: "Library packages",
          layoutZh: "说明链接",
          layoutEn: "Prose and links",
          noteZh: "短段落说明共享库包，并给后续阅读入口。",
          noteEn: "Short prose explains shared library packages and links to related reading.",
          bounds: {
            desktop: {
              topPct: 45.7767,
              heightPct: 15.1942
            },
            mobile: {
              topPct: 37.8982,
              heightPct: 10.8086
            }
          }
        },
        {
          index: "05",
          nameZh: "全站链接",
          nameEn: "Site footer",
          layoutZh: "分组链接",
          layoutEn: "Grouped links",
          noteZh: "宽屏把分组链接横排，手机保留原站的两列。",
          noteEn: "The shared footer arranges link groups across desktop and in two columns on phones.",
          bounds: {
            desktop: {
              topPct: 60.9709,
              heightPct: 39.0291
            },
            mobile: {
              topPct: 48.7068,
              heightPct: 51.2932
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
      nameEn: "Documentation bar",
      selector: "<header>",
      bbox: "1440 × 64px (y: 0px)",
      img: "/catalog/turborepo/sections/01-header.jpg",
      noteZh: "64px 通栏放置品牌、栏目与搜索动作。",
      noteEn: "The 64px global bar groups branding, site links and search."
    },
    {
      id: "opening",
      index: "02",
      nameZh: "三栏开篇",
      nameEn: "Three-column opening",
      selector: "article h1",
      bbox: "1440 × 541px (y: 64px)",
      img: "/catalog/turborepo/sections/02-opening.jpg",
      noteZh: "正文标题居中列，两侧分别是章节与提纲。",
      noteEn: "The title stays inside the reading column, flanked by chapter and outline rails."
    },
    {
      id: "task-config",
      index: "03",
      nameZh: "任务配置",
      nameEn: "Task configuration",
      selector: "#configuring-development-tasks",
      bbox: "1440 × 800px (y: 605px)",
      img: "/catalog/turborepo/sections/03-task-config.jpg",
      noteZh: "在同一阅读宽度中展示正文与代码块。",
      noteEn: "Prose and its configuration sample share the same reading measure."
    },
    {
      id: "terminal",
      index: "04",
      nameZh: "终端用法",
      nameEn: "Terminal interface",
      selector: "#using-the-terminal-ui",
      bbox: "1440 × 720px (y: 2231px)",
      img: "/catalog/turborepo/sections/04-terminal.jpg",
      noteZh: "为快捷键保留原生的边框表格与分段标题。",
      noteEn: "Keep the native table and subheading hierarchy for terminal shortcuts."
    },
    {
      id: "footer",
      index: "05",
      nameZh: "站点分组",
      nameEn: "Footer directory",
      selector: "<footer>",
      bbox: "1440 × 804px (y: 4765px)",
      img: "/catalog/turborepo/sections/05-footer.jpg",
      noteZh: "文档、产品、法律与社区链接各自成组。",
      noteEn: "Documentation, product, legal and social links remain in distinct groups."
    }
  ],
  measuredColors: [
    {
      roleZh: "页面底色",
      roleEn: "Page canvas",
      hex: "#FAFAFA",
      cssVar: "Computed CSS / source PNG",
      share: "body background, matched PNG"
    },
    {
      roleZh: "标题墨色",
      roleEn: "Title ink",
      hex: "#0A0A0A",
      cssVar: "Computed CSS / source PNG",
      share: "heading fill, matched PNG"
    },
    {
      roleZh: "工具墨色",
      roleEn: "Toolbar ink",
      hex: "#171717",
      cssVar: "Computed CSS / source PNG",
      share: "computed search ink → sRGB"
    },
    {
      roleZh: "导航次色",
      roleEn: "Muted navigation",
      hex: "#4D4D4D",
      cssVar: "Computed CSS / source PNG",
      share: "computed nav ink → sRGB"
    },
    {
      roleZh: "卡片白底",
      roleEn: "Card surface",
      hex: "#FFFFFF",
      cssVar: "Computed CSS / source PNG",
      share: "computed search/card background → sRGB"
    },
    {
      roleZh: "弱描边",
      roleEn: "Quiet hairline",
      hex: "#E6E6E6",
      cssVar: "Computed CSS / source PNG",
      share: "8%-black composite on canvas"
    },
    {
      roleZh: "当前章节",
      roleEn: "Active chapter",
      hex: "#EBEBEB",
      cssVar: "Computed CSS / source PNG",
      share: "active sidebar item solid pixels"
    }
  ],
  measuredTypography: [
    {
      level: "Article title",
      detectedFamily: "GeistSans",
      freeAlternative: "Geist",
      size: "40px",
      weight: "450",
      lineHeight: "48px",
      tracking: "-2px",
      cssSnippet: "font: 450 40px/48px \"GeistSans\"; letter-spacing: -2px;"
    },
    {
      level: "Section title",
      detectedFamily: "GeistSans",
      freeAlternative: "Geist",
      size: "24px",
      weight: "450",
      lineHeight: "32px",
      tracking: "-0.96px",
      cssSnippet: "font: 450 24px/32px \"GeistSans\"; letter-spacing: -0.96px;"
    },
    {
      level: "Reading prose",
      detectedFamily: "GeistSans",
      freeAlternative: "Geist",
      size: "16px",
      weight: "400",
      lineHeight: "28px",
      tracking: "normal",
      cssSnippet: "font: 400 16px/28px \"GeistSans\"; letter-spacing: normal;"
    },
    {
      level: "Inline code",
      detectedFamily: "GeistMono",
      freeAlternative: "Geist Mono",
      size: "13px",
      weight: "400",
      lineHeight: "28px",
      tracking: "normal",
      cssSnippet: "font: 400 13px/28px \"GeistMono\"; letter-spacing: normal;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "搜索控件",
      targetEn: "Search control",
      radius: "6px",
      border: "0px solid lab(0 0 0 / 0.08)",
      shadow: "inset-style one-pixel ring (#EBEBEB)",
      extra: "144 × 32px; padding 0px 6px 0px 14px.",
      cssSnippet: "border-radius: 6px; padding: 0px 6px 0px 14px;"
    },
    {
      targetZh: "学习路径",
      targetEn: "Learning path card",
      radius: "12px",
      border: "0px solid lab(0 0 0 / 0.08)",
      shadow: "Original screenshot: low-contrast frame",
      extra: "332 × 84px on desktop.",
      cssSnippet: "border-radius: 12px;"
    },
    {
      targetZh: "行内代码",
      targetEn: "Inline code",
      radius: "5px",
      border: "0px solid lab(0 0 0 / 0.08)",
      shadow: "none",
      extra: "Padding 3px; size 13px.",
      cssSnippet: "border-radius: 5px; padding: 3px;"
    },
    {
      targetZh: "正文栏宽",
      targetEn: "Article measure",
      radius: "0px",
      border: "0px solid lab(0 0 0 / 0.08)",
      shadow: "none",
      extra: "780px outer; 32px each side; 716px visible measure.",
      cssSnippet: "padding: 36px 32px 24px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "安装指南链接",
      targetEn: "installation guide",
      restBg: "transparent",
      restBorder: "0px solid lab(0 0 0 / 0.08)",
      restColor: "#171717",
      hoverBg: "transparent",
      hoverBorder: "0px solid lab(0 0 0 / 0.08)",
      hoverColor: "#171717",
      transition: "opacity 0.2s",
      cssSnippet: "article a[href=\"/docs/getting-started/installation#global-installation\"]:hover { opacity: 0.8; }"
    },
    {
      targetZh: "正文参考链接",
      targetEn: "Application Packages",
      restBg: "transparent",
      restBorder: "0px solid lab(0 0 0 / 0.08)",
      restColor: "#171717",
      hoverBg: "transparent",
      hoverBorder: "0px solid lab(0 0 0 / 0.08)",
      hoverColor: "#171717",
      transition: "opacity 0.2s",
      cssSnippet: "article a[href=\"#application-packages\"]:hover { opacity: 0.8; }"
    }
  ]
};
