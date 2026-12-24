import type { CatalogScrapedData } from "@/core/design-md";

export const allHandsScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-23",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      path: "/home",
      url: "https://openhands-openhands-index.hf.space/home",
      titleZh: "综合评测榜",
      titleEn: "Overall leaderboard",
      desktopImg: "/catalog/all-hands/pages/home-desktop.jpg",
      mobileImg: "/catalog/all-hands/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01", nameZh: "上缘留白",
          nameEn: "Top inset",
          layoutZh: "页面留白", layoutEn: "Canvas inset",
          noteZh: "原站在分类条前留有 65px 的浅灰间距，两种宽度相同；不是公告条。",
          noteEn: "Both viewport widths retain 65px of pale space above the category bar, not an announcement.",
          bounds: {
            desktop: {topPct: 0.0, heightPct: 1.5287},
            mobile: {topPct: 0.0, heightPct: 1.3209}
          }
        },
        {
          index: "02", nameZh: "项目与分类",
          nameEn: "Project and category nav",
          layoutZh: "横向导航", layoutEn: "Horizontal tabs",
          noteZh: "项目字标链接总榜，右侧链接按任务分类；手机保留横向滚动，而不是把标签全挤进屏幕。",
          noteEn: "The wordmark links to the overview. Task links follow and scroll horizontally on narrow screens.",
          bounds: {
            desktop: {topPct: 1.5287, heightPct: 1.8344},
            mobile: {topPct: 1.3209, heightPct: 1.7476}
          }
        },
        {
          index: "03", nameZh: "评测简介",
          nameEn: "Benchmark introduction",
          layoutZh: "正文导语", layoutEn: "Introductory note",
          noteZh: "先交代数据覆盖的任务类型，再说明按什么方式比较模型，文末链接方法页。",
          noteEn: "The introduction names the task families and comparison framework, then links to the methodological notes.",
          bounds: {
            desktop: {topPct: 3.3631, heightPct: 5.9737},
            mobile: {topPct: 3.0685, heightPct: 13.3509}
          }
        },
        {
          index: "04", nameZh: "成本与速度",
          nameEn: "Cost and runtime",
          layoutZh: "双图对比", layoutEn: "Stacked plots",
          noteZh: "相同准确率纵轴配不同横轴：成本与运行时间。两个图分开给空间。390px 原站把 Plotly 工具挤在图标题右端，长标题与工具可能重叠；不建议照搬。",
          noteEn: "Both charts plot accuracy but use different horizontal axes for cost and runtime. On a 390px screen the original Plotly tools crowd the right of the longer chart titles; this is recorded, not recommended.",
          bounds: {
            desktop: {topPct: 9.3368, heightPct: 33.0197},
            mobile: {topPct: 16.4194, heightPct: 32.4934}
          }
        },
        {
          index: "05", nameZh: "逐行数据",
          nameEn: "Data table",
          layoutZh: "可卷表格", layoutEn: "Scroll table",
          noteZh: "展开的表格以模型为行；窄屏保留横向滚动，避免将每个分项硬压成窄列。",
          noteEn: "The expanded table has one model per row. Narrow screens retain table scrolling instead of squeezing every measure into view.",
          bounds: {
            desktop: {topPct: 42.3565, heightPct: 16.2983},
            mobile: {topPct: 48.9128, heightPct: 14.8954}
          }
        },
        {
          index: "06", nameZh: "分项领先者",
          nameEn: "Category leaders",
          layoutZh: "分项排行", layoutEn: "Category table",
          noteZh: "按任务类别展示对应领先项，和上方逐模型的总表构成两种不同的阅读顺序。",
          noteEn: "The category-first table reverses the model-first ordering of the aggregate results above.",
          bounds: {
            desktop: {topPct: 58.6548, heightPct: 8.396},
            mobile: {topPct: 63.8082, heightPct: 6.8075}
          }
        },
        {
          index: "07", nameZh: "按时间观察",
          nameEn: "Evolution over time",
          layoutZh: "时间走势", layoutEn: "Time series",
          noteZh: "把静态排名换成随时间的观察，横轴改用日期。",
          noteEn: "The historical view exchanges the ranking perspective for a date axis.",
          bounds: {
            desktop: {topPct: 67.0508, heightPct: 16.2512},
            mobile: {topPct: 70.6157, heightPct: 14.489}
          }
        },
        {
          index: "08", nameZh: "规模与分数",
          nameEn: "Open model size",
          layoutZh: "散点对照", layoutEn: "Scatter comparison",
          noteZh: "收尾的图表只聚焦开放模型，把模型规模与准确率放到同一张图。",
          noteEn: "The last chart narrows its population to open models and compares model size with accuracy.",
          bounds: {
            desktop: {topPct: 83.302, heightPct: 16.698},
            mobile: {topPct: 85.1047, heightPct: 14.8953}
          }
        }
      ]
    },
    {
      id: "about",
      path: "/about",
      url: "https://openhands-openhands-index.hf.space/about",
      titleZh: "评测方法与来源",
      titleEn: "Methods and sources",
      desktopImg: "/catalog/all-hands/pages/about-desktop.jpg",
      mobileImg: "/catalog/all-hands/pages/about-mobile.jpg",
      anatomy: [
        {
          index: "01", nameZh: "上缘留白",
          nameEn: "Top inset",
          layoutZh: "页面留白", layoutEn: "Canvas inset",
          noteZh: "原站在分类条前留有 65px 的浅灰间距，两种宽度相同；不是公告条。",
          noteEn: "Both viewport widths retain 65px of pale space above the category bar, not an announcement.",
          bounds: {
            desktop: {topPct: 0.0, heightPct: 3.3784},
            mobile: {topPct: 0.0, heightPct: 2.7861}
          }
        },
        {
          index: "02", nameZh: "项目与分类",
          nameEn: "Project and category nav",
          layoutZh: "横向导航", layoutEn: "Horizontal tabs",
          noteZh: "项目字标链接总榜，右侧链接按任务分类；手机保留横向滚动，而不是把标签全挤进屏幕。",
          noteEn: "The wordmark links to the overview. Task links follow and scroll horizontally on narrow screens.",
          bounds: {
            desktop: {topPct: 3.3784, heightPct: 4.054},
            mobile: {topPct: 2.7861, heightPct: 3.6863}
          }
        },
        {
          index: "03", nameZh: "说明开场",
          nameEn: "About the index",
          layoutZh: "窄栏引言", layoutEn: "Narrow lead",
          noteZh: "从宽图表页切到窄文章列，开头用一句话解释为什么同时比较成绩和成本。",
          noteEn: "The wide data canvas gives way to a narrower article column. One lead explains the pairing of performance and cost.",
          bounds: {
            desktop: {topPct: 7.4324, heightPct: 11.3826},
            mobile: {topPct: 6.4724, heightPct: 11.3587}
          }
        },
        {
          index: "04", nameZh: "基准清单",
          nameEn: "Benchmark details",
          layoutZh: "链接清单", layoutEn: "Benchmark list",
          noteZh: "五类任务使用加粗标签、基准链接和样本量，不绘制额外徽章。",
          noteEn: "Each task family uses a bold label, a named benchmark link and its sample size.",
          bounds: {
            desktop: {topPct: 18.815, heightPct: 14.1372},
            mobile: {topPct: 17.8311, heightPct: 15.8594}
          }
        },
        {
          index: "05", nameZh: "评分口径",
          nameEn: "Methodology",
          layoutZh: "指标释义", layoutEn: "Metric definitions",
          noteZh: "分别说明分数、跨类平均值、每任务成本与时长，避免让图例解释全部方法。",
          noteEn: "Individual scores, the cross-category average, and per-instance cost and runtime are defined separately.",
          bounds: {
            desktop: {topPct: 32.9522, heightPct: 12.9937},
            mobile: {topPct: 33.6905, heightPct: 15.5594}
          }
        },
        {
          index: "06", nameZh: "接口说明",
          nameEn: "API documentation",
          layoutZh: "端点示例", layoutEn: "Endpoint example",
          noteZh: "先给端点及返回数据用途，后用独立等宽代码行演示调用格式；这是阅读示例。",
          noteEn: "The endpoint list describes available data before a monospace request example. This is documentation, not an executed request.",
          bounds: {
            desktop: {topPct: 45.9459, heightPct: 14.2932},
            mobile: {topPct: 49.2499, heightPct: 15.3022}
          }
        },
        {
          index: "07", nameZh: "资源与致谢",
          nameEn: "Resources and credits",
          layoutZh: "来源索引", layoutEn: "Source links",
          noteZh: "链接分组回到项目、评测代码与结果，再注明界面借鉴的 AstaBench。",
          noteEn: "Grouped links identify the project, benchmarks and results; the acknowledgement credits the original AstaBench interface.",
          bounds: {
            desktop: {topPct: 60.2391, heightPct: 25.8836},
            mobile: {topPct: 64.5521, heightPct: 24.0034}
          }
        },
        {
          index: "08", nameZh: "引用格式",
          nameEn: "Citation",
          layoutZh: "引文代码", layoutEn: "Citation block",
          noteZh: "以 BibTeX 文本结束。这里没有统计面板或下一步付费操作。",
          noteEn: "A preformatted BibTeX reference closes the page, rather than a call to upgrade.",
          bounds: {
            desktop: {topPct: 86.1227, heightPct: 13.8773},
            mobile: {topPct: 88.5555, heightPct: 11.4445}
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "navigation", index: "01",
      selector: ".nav-holder", bbox: "1440×78px, x:0 y:65 (home, desktop)",
      nameZh: "分类导航", nameEn: "Category navigation",
      img: "/catalog/all-hands/sections/01-navigation.jpg",
      noteZh: "从项目字标进入总榜，基准任务在同一行横向展开。",
      noteEn: "The project wordmark opens the aggregate view; the benchmark categories sit on the same horizontal bar."
    },
    {
      id: "filters", index: "02",
      selector: "#main-header, #component-6", bbox: "1440×169px, x:0 y:397 (home, desktop)",
      nameZh: "筛选条件", nameEn: "Comparison controls",
      img: "/catalog/all-hands/sections/02-filters.jpg",
      noteZh: "勾选项和点标记下拉框分列；整个控制区先于对照图。",
      noteEn: "Checkboxes and the marker menu share a row before the comparisons."
    },
    {
      id: "cost", index: "03",
      selector: "#component-15", bbox: "1440×590px, x:0 y:575 (home, desktop)",
      nameZh: "成本对照", nameEn: "Cost versus accuracy",
      img: "/catalog/all-hands/sections/03-cost.jpg",
      noteZh: "完整横纵轴及单位留在图内；标记呈现已发表的结果而不是实时推理。",
      noteEn: "Both axes and units stay in the chart. Markers represent published observations, not live inference."
    },
    {
      id: "rows", index: "04",
      selector: "#leaderboard-accordion", bbox: "1440×660px, x:0 y:1801 (home, desktop)",
      nameZh: "表格核对", nameEn: "Tabular comparison",
      img: "/catalog/all-hands/sections/04-rows.jpg",
      noteZh: "密集表头保留分数、成本、速度和分项；正文可局部滚动。",
      noteEn: "The dense table retains score, cost, runtime and category fields in a locally scrollable area."
    },
    {
      id: "method", index: "05",
      selector: "#about-page-content-wrapper", bbox: "1440×468px, x:0 y:345 (about, desktop)",
      nameZh: "评测口径", nameEn: "Benchmarks and method",
      img: "/catalog/all-hands/sections/05-method.jpg",
      noteZh: "先列基准和样本规模，再解释何为平均值、成本和耗时。",
      noteEn: "The benchmark inventory precedes the definitions of average score, cost and runtime."
    }
  ],
  measuredColors: [
    {
      roleZh: "页面纸色", roleEn: "Canvas",
      cssVar: "body:background-color",
      hex: "#F7F8FB",
      share: "40.95% (cover exact RGB)"
    },
    {
      roleZh: "图表底色", roleEn: "Plot surface",
      cssVar: "plot background",
      hex: "#FFFFFF",
      share: "48.02% (cover exact RGB)"
    },
    {
      roleZh: "正文墨色", roleEn: "Body copy",
      cssVar: "p:color",
      hex: "#0D0D0F",
      share: "0.01% (cover exact RGB)"
    },
    {
      roleZh: "图区标题", roleEn: "Section title",
      cssVar: "h2:color",
      hex: "#2F3137",
      share: "0.00% (cover exact RGB)"
    },
    {
      roleZh: "表头底色", roleEn: "Table header",
      cssVar: "th:background-color",
      hex: "#EBEDF3",
      share: "0.45% (cover exact RGB)"
    },
    {
      roleZh: "框线", roleEn: "Panel edge",
      cssVar: "#leaderboard-accordion:border-color",
      hex: "#B1B9D3",
      share: "0.00% (cover exact RGB)"
    },
    {
      roleZh: "双手标志", roleEn: "Project symbol",
      cssVar: "svg path:fill",
      hex: "#FFFF8B",
      share: "0.01% (cover exact RGB)"
    }
  ],
  measuredTypography: [
    {
      level: "H2",
      detectedFamily: "Arial, sans-serif",
      freeAlternative: "Inter",
      size: "22px", weight: "600",
      lineHeight: "28.6px",
      tracking: "normal",
      cssSnippet: "font-size:22px;font-weight:600;line-height:28.6px;"
    },
    {
      level: "P",
      detectedFamily: "Arial, sans-serif",
      freeAlternative: "Inter",
      size: "16px", weight: "400",
      lineHeight: "28.8px",
      tracking: "normal",
      cssSnippet: "font-size:16px;font-weight:400;line-height:28.8px;"
    },
    {
      level: "TH",
      detectedFamily: "monospace",
      freeAlternative: "JetBrains Mono",
      size: "14px", weight: "700",
      lineHeight: "21px",
      tracking: "normal",
      cssSnippet: "font-size:14px;font-weight:700;line-height:21px;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "分类外层", targetEn: "Category wrapper",
      radius: "0px", border: "0px solid rgb(24, 25, 28)",
      shadow: "none",
      extra: "1440 × 78 CSS px; padding: 8px 0px 8px 20px",
      cssSnippet: "border-radius:0px;border:0px solid rgb(24, 25, 28);padding:8px 0px 8px 20px;box-shadow:none;"
    },
    {
      targetZh: "筛选行", targetEn: "Open-model filter",
      radius: "0px", border: "0px solid rgb(177, 185, 211)",
      shadow: "none",
      extra: "878 × 41 CSS px; padding: 10px 12px",
      cssSnippet: "border-radius:0px;border:0px solid rgb(177, 185, 211);padding:10px 12px;box-shadow:none;"
    },
    {
      targetZh: "标记选择", targetEn: "Marker control",
      radius: "0px", border: "0px solid rgb(177, 185, 211)",
      shadow: "none",
      extra: "318 × 84 CSS px; padding: 10px 12px",
      cssSnippet: "border-radius:0px;border:0px solid rgb(177, 185, 211);padding:10px 12px;box-shadow:none;"
    },
    {
      targetZh: "结果表面板", targetEn: "Leaderboard table",
      radius: "4px", border: "1px solid rgb(177, 185, 211)",
      shadow: "none",
      extra: "1216 × 660 CSS px; padding: 10px 12px",
      cssSnippet: "border-radius:4px;border:1px solid rgb(177, 185, 211);padding:10px 12px;box-shadow:none;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "分类标签", targetEn: "Alternative Agents",
      restBg: "rgba(0, 0, 0, 0)", restBorder: "rgba(0, 0, 0, 0)",
      restColor: "rgb(47, 49, 55)",
      hoverBg: "rgb(253, 249, 244)", hoverBorder: "rgba(0, 0, 0, 0)",
      hoverColor: "rgb(47, 49, 55)",
      transition: "all",
      cssSnippet: "color:rgb(47, 49, 55);background-color:rgb(253, 249, 244);border-color:rgba(0, 0, 0, 0);"
    },
    {
      targetZh: "正文来源链接", targetEn: "OpenHands Software Agent SDK",
      restBg: "rgba(0, 0, 0, 0)", restBorder: "rgb(47, 49, 55)",
      restColor: "rgb(47, 49, 55)",
      hoverBg: "rgba(0, 0, 0, 0)", hoverBorder: "rgb(138, 187, 103)",
      hoverColor: "rgb(138, 187, 103)",
      transition: "all",
      cssSnippet: "color:rgb(138, 187, 103);background-color:rgba(0, 0, 0, 0);border-color:rgb(138, 187, 103);"
    }
  ]
};
