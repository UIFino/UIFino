import type { CatalogScrapedData } from "@/core/design-md";

export const gitbutlerScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-22",
  containerMaxWidth: "860px",
  pages: [
    {
      id: "home",
      path: "/parallel-branches",
      url: "https://docs.gitbutler.com/parallel-branches",
      titleZh: "并行分支",
      titleEn: "Parallel Branches",
      desktopImg: "/catalog/gitbutler/pages/home-desktop.jpg",
      mobileImg: "/catalog/gitbutler/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "文档首屏",
          nameEn: "Article opening",
          layoutZh: "三栏阅读",
          layoutEn: "Reading rail",
          noteZh: "桌面无通栏顶栏，品牌和搜索在左栏，提纲在右；手机把搜索与提纲叠放在正文上方。",
          noteEn: "Desktop puts search and branding in the chapter rail and the outline on the right, without a full-width bar. Mobile stacks controls above the article.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 9.3541
            },
            mobile: {
              topPct: 0.0,
              heightPct: 12.4851
            }
          }
        },
        {
          index: "02",
          nameZh: "分支总览",
          nameEn: "Branch inventory",
          layoutZh: "终端示例",
          layoutEn: "Terminal example",
          noteZh: "先用小节标题和短句说明概念，再接真实终端输出。",
          noteEn: "A heading and short introduction lead into rendered terminal output.",
          bounds: {
            desktop: {
              topPct: 9.3541,
              heightPct: 23.5524
            },
            mobile: {
              topPct: 12.4851,
              heightPct: 22.7587
            }
          }
        },
        {
          index: "03",
          nameZh: "分支差异",
          nameEn: "Branch diffs",
          layoutZh: "并列示例",
          layoutEn: "Paired examples",
          noteZh: "把每个分支的命令及差异输出分为独立示例。",
          noteEn: "Each branch gets a separate command-and-diff example.",
          bounds: {
            desktop: {
              topPct: 32.9065,
              heightPct: 19.8775
            },
            mobile: {
              topPct: 35.2438,
              heightPct: 18.4304
            }
          }
        },
        {
          index: "04",
          nameZh: "分支可见性",
          nameEn: "Branch visibility",
          layoutZh: "步骤示例",
          layoutEn: "Example sequence",
          noteZh: "交替使用说明段、命令和输出演示状态变化。",
          noteEn: "Explanatory paragraphs alternate with commands and outputs.",
          bounds: {
            desktop: {
              topPct: 52.784,
              heightPct: 34.1314
            },
            mobile: {
              topPct: 53.6742,
              heightPct: 32.4614
            }
          }
        },
        {
          index: "05",
          nameZh: "多代理协作",
          nameEn: "Parallel agents",
          layoutZh: "短节说明",
          layoutEn: "Short section",
          noteZh: "短小节把并行场景与逐步指南连接。",
          noteEn: "A short section connects the parallel workflow to further reading.",
          bounds: {
            desktop: {
              topPct: 86.9154,
              heightPct: 5.2338
            },
            mobile: {
              topPct: 86.1356,
              heightPct: 6.4684
            }
          }
        },
        {
          index: "06",
          nameZh: "后续指引",
          nameEn: "Next steps",
          layoutZh: "行内链接",
          layoutEn: "Inline link",
          noteZh: "把进一步阅读放到最后，避免与前面的代码示例争抢。",
          noteEn: "Further reading follows the sequence of code samples.",
          bounds: {
            desktop: {
              topPct: 92.1492,
              heightPct: 3.3408
            },
            mobile: {
              topPct: 92.604,
              heightPct: 3.5197
            }
          }
        },
        {
          index: "07",
          nameZh: "篇末续读",
          nameEn: "Continue reading",
          layoutZh: "续读卡片",
          layoutEn: "Next article cards",
          noteZh: "最后更新与相邻文章入口共用正文列，不盖住文档。",
          noteEn: "The update date and adjacent article cards follow the article in its own column.",
          bounds: {
            desktop: {
              topPct: 95.49,
              heightPct: 4.51
            },
            mobile: {
              topPct: 96.1237,
              heightPct: 3.8763
            }
          }
        }
      ]
    },
    {
      id: "agents",
      path: "/ai-agents/overview",
      url: "https://docs.gitbutler.com/ai-agents/overview",
      titleZh: "代理协作概览",
      titleEn: "Agent overview",
      desktopImg: "/catalog/gitbutler/pages/agents-desktop.jpg",
      mobileImg: "/catalog/gitbutler/pages/agents-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "文档首屏",
          nameEn: "Article opening",
          layoutZh: "三栏阅读",
          layoutEn: "Reading rail",
          noteZh: "桌面无通栏顶栏，品牌和搜索在左栏，提纲在右；手机把搜索与提纲叠放在正文上方。",
          noteEn: "Desktop puts search and branding in the chapter rail and the outline on the right, without a full-width bar. Mobile stacks controls above the article.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 30.1913
            },
            mobile: {
              topPct: 0.0,
              heightPct: 30.4643
            }
          }
        },
        {
          index: "02",
          nameZh: "快速开始",
          nameEn: "Quick start",
          layoutZh: "命令示例",
          layoutEn: "Command example",
          noteZh: "单行代码块后接操作后果与引导链接。",
          noteEn: "A single-line command is followed by outcomes and onward links.",
          bounds: {
            desktop: {
              topPct: 30.1913,
              heightPct: 17.1255
            },
            mobile: {
              topPct: 30.4643,
              heightPct: 13.5617
            }
          }
        },
        {
          index: "03",
          nameZh: "功能范围",
          nameEn: "Agent capabilities",
          layoutZh: "加粗清单",
          layoutEn: "Labelled list",
          noteZh: "加粗每条能力名称，说明直接接在名称后。",
          noteEn: "Bold labels lead the explanation inside each list item.",
          bounds: {
            desktop: {
              topPct: 47.3168,
              heightPct: 23.4252
            },
            mobile: {
              topPct: 44.026,
              heightPct: 26.2175
            }
          }
        },
        {
          index: "04",
          nameZh: "历史编辑",
          nameEn: "History edits",
          layoutZh: "段落说明",
          layoutEn: "Prose with code",
          noteZh: "自然段内嵌等宽命令名，不把每个词单独做成卡片。",
          noteEn: "Inline monospace command names explain prose without separate cards.",
          bounds: {
            desktop: {
              topPct: 70.742,
              heightPct: 21.6518
            },
            mobile: {
              topPct: 70.2435,
              heightPct: 25.1699
            }
          }
        },
        {
          index: "05",
          nameZh: "篇末续读",
          nameEn: "Continue reading",
          layoutZh: "续读卡片",
          layoutEn: "Next article cards",
          noteZh: "最后更新与相邻文章入口共用正文列，不盖住文档。",
          noteEn: "The update date and adjacent article cards follow the article in its own column.",
          bounds: {
            desktop: {
              topPct: 92.3938,
              heightPct: 7.6062
            },
            mobile: {
              topPct: 95.4134,
              heightPct: 4.5866
            }
          }
        }
      ]
    },
    {
      id: "releases",
      path: "/releases",
      url: "https://docs.gitbutler.com/releases",
      titleZh: "发行与平台",
      titleEn: "Releases",
      desktopImg: "/catalog/gitbutler/pages/releases-desktop.jpg",
      mobileImg: "/catalog/gitbutler/pages/releases-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "文档首屏",
          nameEn: "Article opening",
          layoutZh: "三栏阅读",
          layoutEn: "Reading rail",
          noteZh: "桌面无通栏顶栏，品牌和搜索在左栏，提纲在右；手机把搜索与提纲叠放在正文上方。",
          noteEn: "Desktop puts search and branding in the chapter rail and the outline on the right, without a full-width bar. Mobile stacks controls above the article.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 24.4444
            },
            mobile: {
              topPct: 0.0,
              heightPct: 29.9393
            }
          }
        },
        {
          index: "02",
          nameZh: "平台与格式",
          nameEn: "Platforms and formats",
          layoutZh: "紧凑表格",
          layoutEn: "Compact tables",
          noteZh: "平台小标题加深青色，表格的列名先于架构、包格式与内置更新状态。",
          noteEn: "Teal platform subheads precede small tables of architecture, format and updater status.",
          bounds: {
            desktop: {
              topPct: 24.4444,
              heightPct: 66.9842
            },
            mobile: {
              topPct: 29.9393,
              heightPct: 63.0416
            }
          }
        },
        {
          index: "03",
          nameZh: "篇末续读",
          nameEn: "Continue reading",
          layoutZh: "续读卡片",
          layoutEn: "Next article cards",
          noteZh: "最后更新与相邻文章入口共用正文列，不盖住文档。",
          noteEn: "The update date and adjacent article cards follow the article in its own column.",
          bounds: {
            desktop: {
              topPct: 91.4286,
              heightPct: 8.5714
            },
            mobile: {
              topPct: 92.9809,
              heightPct: 7.0191
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "opening",
      index: "01",
      nameZh: "三栏开篇",
      nameEn: "Three-column opening",
      selector: "#nd-docs-layout",
      bbox: "1440 × 570px (y: 0px)",
      img: "/catalog/gitbutler/sections/01-opening.jpg",
      noteZh: "标题、导语和终端示例与章节栏及页内提纲并排。",
      noteEn: "The title, introduction, and terminal example sit between the chapter and outline rails."
    },
    {
      id: "example",
      index: "02",
      nameZh: "分支差异",
      nameEn: "Branch diff examples",
      selector: "#check-each-branchs-changes",
      bbox: "1440 × 670px (y: 1170px)",
      img: "/catalog/gitbutler/sections/02-example.jpg",
      noteZh: "可扫描的小节按命令和输出对照分支差异。",
      noteEn: "A scannable section pairs commands with their output."
    },
    {
      id: "continuation",
      index: "03",
      nameZh: "链接与续读",
      nameEn: "Links and onward reading",
      selector: "#next-steps",
      bbox: "1440 × 300px (y: 3290px)",
      img: "/catalog/gitbutler/sections/03-continuation.jpg",
      noteZh: "进一步阅读和相邻文档不打断主示例。",
      noteEn: "Further reading and adjacent docs follow the examples."
    }
  ],
  measuredColors: [
    {
      roleZh: "纸色底板",
      roleEn: "Canvas",
      cssVar: "Computed style",
      hex: "#F5F5F3",
      share: "Body background"
    },
    {
      roleZh: "章节底色",
      roleEn: "Chapter rail",
      cssVar: "Computed style",
      hex: "#F1F1F1",
      share: "Sidebar background"
    },
    {
      roleZh: "标题墨色",
      roleEn: "Heading ink",
      cssVar: "Computed style",
      hex: "#0A0A0A",
      share: "Heading color"
    },
    {
      roleZh: "正文墨色",
      roleEn: "Body ink",
      cssVar: "Computed style",
      hex: "#212121",
      share: "CSS alpha over canvas"
    },
    {
      roleZh: "次要文字",
      roleEn: "Muted text",
      cssVar: "Computed style",
      hex: "#737373",
      share: "Search foreground"
    },
    {
      roleZh: "章节选中底",
      roleEn: "Selected chapter",
      cssVar: "Computed style",
      hex: "#DBDBDB",
      share: "CSS alpha over sidebar"
    },
    {
      roleZh: "搜索边线",
      roleEn: "Search border",
      cssVar: "Computed style",
      hex: "#E5E5E5",
      share: "Search border"
    },
    {
      roleZh: "快捷键底色",
      roleEn: "Keyboard hint surface",
      cssVar: "Computed style",
      hex: "#F5F5F5",
      share: "Shortcut badge background"
    }
  ],
  measuredTypography: [
    {
      level: "Wordmark",
      detectedFamily: "But Head",
      freeAlternative: "Newsreader",
      size: "36px",
      weight: "500",
      lineHeight: "40px",
      tracking: "-0.9px",
      cssSnippet: "font: 500 36px/40px \"But Head\", sans-serif;"
    },
    {
      level: "Article title",
      detectedFamily: "ui-sans-serif",
      freeAlternative: "Inter",
      size: "30px",
      weight: "700",
      lineHeight: "36px",
      tracking: "normal",
      cssSnippet: "font: 700 30px/36px ui-sans-serif, system-ui, sans-serif, \"Apple Color Emoji\", \"Segoe UI Emoji\", \"Segoe UI Symbol\", \"Noto Color Emoji\";"
    },
    {
      level: "Article body",
      detectedFamily: "ui-sans-serif",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "28px",
      tracking: "normal",
      cssSnippet: "font: 400 16px/28px ui-sans-serif, system-ui, sans-serif, \"Apple Color Emoji\", \"Segoe UI Emoji\", \"Segoe UI Symbol\", \"Noto Color Emoji\";"
    },
    {
      level: "Terminal output",
      detectedFamily: "JetBrainsMono Nerd Font",
      freeAlternative: "JetBrains Mono",
      size: "16px",
      weight: "400",
      lineHeight: "22px",
      tracking: "normal",
      cssSnippet: "font: 400 16px/22px \"JetBrainsMono Nerd Font\", \"JetBrains Mono\", \"SF Mono\", Monaco, Inconsolata, \"Fira Code\", \"Fira Mono\", \"Roboto Mono\", monospace;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "搜索按钮",
      targetEn: "Search button",
      radius: "8px",
      border: "1px solid rgb(229, 229, 229)",
      shadow: "none",
      extra: "235px wide; 36px high at a 900px reference viewport; padding 6px.",
      cssSnippet: "border-radius: 8px; padding: 6px; border-top: 1px solid rgb(229, 229, 229);"
    },
    {
      targetZh: "选中章节",
      targetEn: "Selected chapter",
      radius: "6px",
      border: "0px solid rgb(229, 229, 229)",
      shadow: "none",
      extra: "235px wide; 32px high at a 900px reference viewport; padding 6px 8px.",
      cssSnippet: "border-radius: 6px; padding: 6px 8px; border-top: 0px solid rgb(229, 229, 229);"
    },
    {
      targetZh: "快捷键标签",
      targetEn: "Keyboard hint",
      radius: "6px",
      border: "1px solid rgb(229, 229, 229)",
      shadow: "none",
      extra: "28px wide; 22px high at a 900px reference viewport; padding 0px 6px.",
      cssSnippet: "border-radius: 6px; padding: 0px 6px; border-top: 1px solid rgb(229, 229, 229);"
    },
    {
      targetZh: "章节栏",
      targetEn: "Chapter rail",
      radius: "0px",
      border: "0px solid rgb(229, 229, 229)",
      shadow: "none",
      extra: "268px wide; 900px high at a 900px reference viewport; padding 0px.",
      cssSnippet: "border-radius: 0px; padding: 0px; border-top: 0px solid rgb(229, 229, 229);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "搜索按钮",
      targetEn: "Search button",
      restBg: "#EFEFEF",
      restBorder: "1px solid rgb(229, 229, 229)",
      restColor: "#737373",
      hoverBg: "#E6E6E6",
      hoverBorder: "1px solid rgb(229, 229, 229)",
      hoverColor: "#171717",
      transition: "color 0.15s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), text-decoration-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), fill 0.15s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.15s cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: "#nd-sidebar button[aria-label=Search],#nd-sidebar button[data-search-full]:hover { color: rgb(23, 23, 23); background-color: rgb(230, 230, 230); box-shadow: none; }"
    },
    {
      targetZh: "未选章节",
      targetEn: "Inactive chapter",
      restBg: "transparent",
      restBorder: "0px solid rgb(229, 229, 229)",
      restColor: "#737373",
      hoverBg: "#ECECEC",
      hoverBorder: "0px solid rgb(229, 229, 229)",
      hoverColor: "#434343",
      transition: "none 0.15s cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: "#nd-sidebar a[href='/getting-started']:hover { color: rgba(23, 23, 23, 0.8); background-color: rgba(230, 230, 230, 0.5); box-shadow: none; }"
    }
  ]
};
