import type { CatalogScrapedData } from "@/core/design-md";

export const evidenceScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-23",
  containerMaxWidth: "800px (desktop article; 736px inside padding)",
  pages: [
    {
      id: "home",
      titleZh: "漏斗图",
      titleEn: "Funnel Chart",
      path: "/components/charts/funnel-chart",
      url: "https://legacy-docs.evidence.dev/components/charts/funnel-chart",
      desktopImg: "/catalog/evidence/pages/home-desktop.jpg",
      mobileImg: "/catalog/evidence/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "导航栏",
          nameEn: "Navigation",
          layoutZh: "单行顶栏",
          layoutEn: "Top bar",
          noteZh: "带搜索的 48px 顶栏；不包含正文的上边距。",
          noteEn: "The 48px search bar ends before the inset above the article.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 1.23014
            },
            mobile: {
              topPct: 0.0,
              heightPct: 0.97601
            }
          }
        },
        {
          index: "02",
          nameZh: "转化阶段",
          nameEn: "Conversion stages",
          layoutZh: "图例图表",
          layoutEn: "Legend and chart",
          noteZh: "五个阶段从展示到订单；颜色与面积同时区分阶段。",
          noteEn: "Five stages run from Show to Order. Color and band width distinguish the stages.",
          bounds: {
            desktop: {
              topPct: 1.23014,
              heightPct: 12.76268
            },
            mobile: {
              topPct: 0.97601,
              heightPct: 10.12606
            }
          }
        },
        {
          index: "03",
          nameZh: "方向与标注",
          nameEn: "Orientation and labels",
          layoutZh: "逐项试图",
          layoutEn: "Chart variants",
          noteZh: "图例保持顺序，分别展示升序、左对齐、百分比标注。",
          noteEn: "The legend remains consistent as the examples change order, alignment and percentage labels.",
          bounds: {
            desktop: {
              topPct: 13.99282,
              heightPct: 27.08868
            },
            mobile: {
              topPct: 11.10207,
              heightPct: 21.49248
            }
          }
        },
        {
          index: "04",
          nameZh: "数据参数",
          nameEn: "Data parameters",
          layoutZh: "键值条目",
          layoutEn: "Field list",
          noteZh: "属性名和必填标记紧贴查询、列名和空数据行为。",
          noteEn: "Property names and required badges sit beside the query, category, value and empty-data settings.",
          bounds: {
            desktop: {
              topPct: 41.0815,
              heightPct: 14.47975
            },
            mobile: {
              topPct: 32.59455,
              heightPct: 16.77511
            }
          }
        },
        {
          index: "05",
          nameZh: "样式与交互",
          nameEn: "Styling and interaction",
          layoutZh: "分组参数",
          layoutEn: "Grouped options",
          noteZh: "颜色与边框之后是绘图区、扩展选项和交互设置。",
          noteEn: "Presentation settings give way to chart size, ECharts options and interactivity.",
          bounds: {
            desktop: {
              topPct: 55.56125,
              heightPct: 44.43875
            },
            mobile: {
              topPct: 49.36966,
              heightPct: 50.63034
            }
          }
        }
      ]
    },
    {
      id: "formats",
      titleZh: "数值格式",
      titleEn: "Value Formatting",
      path: "/core-concepts/formatting",
      url: "https://legacy-docs.evidence.dev/core-concepts/formatting",
      desktopImg: "/catalog/evidence/pages/formats-desktop.jpg",
      mobileImg: "/catalog/evidence/pages/formats-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "导航栏",
          nameEn: "Navigation",
          layoutZh: "单行顶栏",
          layoutEn: "Top bar",
          noteZh: "带搜索的 48px 顶栏；不包含正文的上边距。",
          noteEn: "The 48px search bar ends before the inset above the article.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 0.84761
            },
            mobile: {
              topPct: 0.0,
              heightPct: 0.68464
            }
          }
        },
        {
          index: "02",
          nameZh: "格式示例",
          nameEn: "Formatting examples",
          layoutZh: "代码正文",
          layoutEn: "Code and prose",
          noteZh: "输入代码、链接和提示框穿插解释 fmt、xFmt、yFmt 的用途。",
          noteEn: "Code examples, links and callouts introduce the format arguments.",
          bounds: {
            desktop: {
              topPct: 0.84761,
              heightPct: 20.21896
            },
            mobile: {
              topPct: 0.68464,
              heightPct: 22.52175
            }
          }
        },
        {
          index: "03",
          nameZh: "格式代码",
          nameEn: "Format codes",
          layoutZh: "规则说明",
          layoutEn: "Format guide",
          noteZh: "Excel 风格格式之后是内置格式入口与自动格式规则。",
          noteEn: "Excel-style codes lead into the built-in groups and automatic formatting.",
          bounds: {
            desktop: {
              topPct: 21.06657,
              heightPct: 11.47802
            },
            mobile: {
              topPct: 23.20639,
              heightPct: 14.06361
            }
          }
        },
        {
          index: "04",
          nameZh: "类型对照",
          nameEn: "Format lookups",
          layoutZh: "参照表格",
          layoutEn: "Lookup tables",
          noteZh: "日期、货币、数字、百分比表用格式名、符号与显示值对照。",
          noteEn: "Date, currency, number and percentage tables pair format names and codes with sample output.",
          bounds: {
            desktop: {
              topPct: 32.54459,
              heightPct: 39.11354
            },
            mobile: {
              topPct: 37.27,
              heightPct: 33.30481
            }
          }
        },
        {
          index: "05",
          nameZh: "自定与调用",
          nameEn: "Custom formats and calls",
          layoutZh: "代码示例",
          layoutEn: "Code examples",
          noteZh: "自定义格式、SQL 列名标记和格式函数以片段收束。",
          noteEn: "Custom definitions lead to SQL column tags and a final formatting-function example.",
          bounds: {
            desktop: {
              topPct: 71.65813,
              heightPct: 28.34187
            },
            mobile: {
              topPct: 70.57481,
              heightPct: 29.42519
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "intro",
      index: "01",
      nameZh: "首个漏斗",
      nameEn: "First funnel",
      selector: "main h1",
      bbox: "1440 × 498px (y: 48px)",
      img: "/catalog/evidence/sections/01-intro.jpg",
      noteZh: "漏斗图：五个阶段从展示到订单；颜色与面积同时区分阶段。",
      noteEn: "Funnel Chart: Five stages run from Show to Order. Color and band width distinguish the stages."
    },
    {
      id: "ascending",
      index: "02",
      nameZh: "升序演示",
      nameEn: "Ascending variant",
      selector: "#ascending",
      bbox: "1440 × 375px (y: 546px)",
      img: "/catalog/evidence/sections/02-ascending.jpg",
      noteZh: "漏斗图：图例保持顺序，分别展示升序、左对齐、百分比标注。",
      noteEn: "Funnel Chart: The legend remains consistent as the examples change order, alignment and percentage labels."
    },
    {
      id: "percent",
      index: "03",
      nameZh: "百分比标注",
      nameEn: "Percentage labels",
      selector: "#show-percent-label",
      bbox: "1440 × 343px (y: 1260px)",
      img: "/catalog/evidence/sections/03-percent.jpg",
      noteZh: "漏斗图：图例保持顺序，分别展示升序、左对齐、百分比标注。",
      noteEn: "Funnel Chart: The legend remains consistent as the examples change order, alignment and percentage labels."
    },
    {
      id: "dates",
      index: "04",
      nameZh: "日期格式表",
      nameEn: "Date formats",
      selector: "#dates",
      bbox: "1440 × 355px (y: 1843px)",
      img: "/catalog/evidence/sections/04-dates.jpg",
      noteZh: "数值格式：日期、货币、数字、百分比表用格式名、符号与显示值对照。",
      noteEn: "Value Formatting: Date, currency, number and percentage tables pair format names and codes with sample output."
    },
    {
      id: "numbers",
      index: "05",
      nameZh: "数字格式表",
      nameEn: "Number formats",
      selector: "#numbers",
      bbox: "1440 × 666px (y: 3177px)",
      img: "/catalog/evidence/sections/05-numbers.jpg",
      noteZh: "数值格式：日期、货币、数字、百分比表用格式名、符号与显示值对照。",
      noteEn: "Value Formatting: Date, currency, number and percentage tables pair format names and codes with sample output."
    }
  ],
  measuredColors: [
    {
      roleZh: "白色画布",
      roleEn: "Page canvas",
      hex: "#FFFFFF",
      cssVar: "background",
      share: "88.1% of sampled backgrounds"
    },
    {
      roleZh: "浅灰控制",
      roleEn: "Control gray",
      hex: "#F7F7F7",
      cssVar: "background",
      share: "11.9% of sampled backgrounds"
    },
    {
      roleZh: "正文墨色",
      roleEn: "Body ink",
      hex: "#2C2C2C",
      cssVar: "color",
      share: "288 sampled text elements"
    },
    {
      roleZh: "次级灰字",
      roleEn: "Muted labels",
      hex: "#717171",
      cssVar: "color",
      share: "114 sampled text elements"
    },
    {
      roleZh: "链接蓝",
      roleEn: "Documentation link",
      hex: "#0284C7",
      cssVar: "color",
      share: "20 sampled text elements"
    },
    {
      roleZh: "边界线",
      roleEn: "Rule gray",
      hex: "#D6D6D6",
      cssVar: "border-color",
      share: "9 sampled borders"
    },
    {
      roleZh: "展示阶段",
      roleEn: "Show stage",
      hex: "#236AA4",
      cssVar: "canvas pixel",
      share: "First funnel, first band; lossless raster sample"
    },
    {
      roleZh: "点击阶段",
      roleEn: "Click stage",
      hex: "#45A1BF",
      cssVar: "canvas pixel",
      share: "First funnel, second band; lossless raster sample"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter",
      size: "24px",
      weight: "700",
      lineHeight: "32px",
      tracking: "0.6px",
      freeAlternative: "Inter",
      cssSnippet: "font: 700 24px/32px Inter;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter",
      size: "20px",
      weight: "600",
      lineHeight: "28px",
      tracking: "normal",
      freeAlternative: "Inter",
      cssSnippet: "font: 600 20px/28px Inter;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Inter",
      size: "16px",
      weight: "600",
      lineHeight: "24px",
      tracking: "normal",
      freeAlternative: "Inter",
      cssSnippet: "font: 600 16px/24px Inter;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px",
      tracking: "normal",
      freeAlternative: "Inter",
      cssSnippet: "font: 400 16px/24px Inter;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "ui-monospace",
      size: "12px",
      weight: "500",
      lineHeight: "16px",
      tracking: "normal",
      freeAlternative: "JetBrains Mono",
      cssSnippet: "font: 500 12px/16px ui-monospace;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "固定顶栏",
      targetEn: "Header",
      radius: "0px",
      border: "1px solid rgba(214, 214, 214, 0.5)",
      shadow: "none",
      extra: "1440 × 48 CSS px in desktop mode; padding 0px.",
      cssSnippet: "padding: 0px; border-radius: 0px; width: 1440px;"
    },
    {
      targetZh: "阅读栏",
      targetEn: "Article column",
      radius: "0px",
      border: "0px solid rgb(214, 214, 214)",
      shadow: "none",
      extra: "800 × 3786 CSS px in desktop mode; padding 0px 32px.",
      cssSnippet: "padding: 0px 32px; border-radius: 0px; width: 800px;"
    },
    {
      targetZh: "原生图表",
      targetEn: "Chart surface",
      radius: "0px",
      border: "0px solid rgb(214, 214, 214)",
      shadow: "none",
      extra: "736 × 245 CSS px in desktop mode; padding 0px.",
      cssSnippet: "padding: 0px; border-radius: 0px; width: 736px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "搜索钮",
      targetEn: "Header search",
      restBg: "rgb(255, 255, 255)",
      restColor: "rgb(44, 44, 44)",
      restBorder: "1px solid rgb(214, 214, 214)",
      hoverBg: "rgba(247, 247, 247, 0.4)",
      hoverColor: "rgb(44, 44, 44)",
      hoverBorder: "1px solid rgb(214, 214, 214)",
      transition: "color 0.2s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.2s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.2s cubic-bezier(0.4, 0, 0.2, 1), text-decoration-color 0.2s cubic-bezier(0.4, 0, 0.2, 1), fill 0.2s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: "header button:hover { color: rgb(44, 44, 44); background-color: rgba(247, 247, 247, 0.4); }"
    },
    {
      targetZh: "侧栏条目",
      targetEn: "Sidebar link",
      restBg: "rgba(0, 0, 0, 0)",
      restColor: "rgb(113, 113, 113)",
      restBorder: "0px solid rgb(214, 214, 214)",
      hoverBg: "rgba(0, 0, 0, 0)",
      hoverColor: "rgb(44, 44, 44)",
      hoverBorder: "0px solid rgb(214, 214, 214)",
      transition: "0.1s cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: "aside a:hover { color: rgb(44, 44, 44); background-color: rgba(0, 0, 0, 0); }"
    },
    {
      targetZh: "代码标签",
      targetEn: "Code tab",
      restBg: "rgba(0, 0, 0, 0)",
      restColor: "rgb(113, 113, 113)",
      restBorder: "0px solid rgb(214, 214, 214)",
      hoverBg: "rgba(0, 0, 0, 0)",
      hoverColor: "rgb(44, 44, 44)",
      hoverBorder: "0px solid rgb(214, 214, 214)",
      transition: "color 0.3s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.3s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.3s cubic-bezier(0.4, 0, 0.2, 1), text-decoration-color 0.3s cubic-bezier(0.4, 0, 0.2, 1), fill 0.3s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: "main button:hover { color: rgb(44, 44, 44); background-color: rgba(0, 0, 0, 0); }"
    }
  ]
};
