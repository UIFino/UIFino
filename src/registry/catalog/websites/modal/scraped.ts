import type { CatalogScrapedData } from "@/core/design-md";

export const modalScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-24",
  containerMaxWidth: "936px",
  pages: [
    {
      id: "home",
      titleZh: "草稿解码估算器",
      titleEn: "Spec Dec Roofline",
      path: "/llm-almanac/spec-dec-roofline",
      url: "https://modal.com/llm-almanac/spec-dec-roofline",
      desktopImg: "/catalog/modal/pages/home-desktop.jpg",
      mobileImg: "/catalog/modal/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "年鉴刊头",
          nameEn: "Almanac masthead",
          layoutZh: "刊头",
          layoutEn: "Masthead",
          noteZh: "居中的年鉴标识独占一行。手机把来源链接和折叠菜单收到标识两侧。",
          noteEn:
            "The nameplate occupies its own row. On phones the source link and menu flank it.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 6.3728
            },
            mobile: {
              topPct: 0.0,
              heightPct: 3.5005
            }
          }
        },
        {
          index: "02",
          nameZh: "篇目与工具名",
          nameEn: "Chapter and tool title",
          layoutZh: "标题导入",
          layoutEn: "Title block",
          noteZh: "桌面的章节横栏引出估算器标题；手机折叠章节，工具名自然折为两行。",
          noteEn:
            "A chapter rail leads to the estimator title on desktop. Phones fold the rail and wrap the title.",
          bounds: {
            desktop: {
              topPct: 6.3728,
              heightPct: 6.7977
            },
            mobile: {
              topPct: 3.5005,
              heightPct: 6.8966
            }
          }
        },
        {
          index: "03",
          nameZh: "曲线与最优点",
          nameEn: "Curves and optima",
          layoutZh: "阶梯曲线",
          layoutEn: "Stepped plot",
          noteZh: "结果行与三条曲线复用色标，图下的两个按钮切换按草稿长度或最优长度查看。",
          noteEn:
            "The result keys match the three plot series. A two-button switch below the axes changes the independent variable.",
          bounds: {
            desktop: {
              topPct: 13.1705,
              heightPct: 24.2167
            },
            mobile: {
              topPct: 10.3971,
              heightPct: 26.1755
            }
          }
        },
        {
          index: "04",
          nameZh: "硬件与负载",
          nameEn: "Hardware and load",
          layoutZh: "选择滑杆",
          layoutEn: "Select and range",
          noteZh: "先选模型与硬件，再给上下文长度和批量大小。手机将两个选择器堆叠。",
          noteEn:
            "Model and hardware precede context length and batch size. The two selects stack on phones.",
          bounds: {
            desktop: {
              topPct: 37.3871,
              heightPct: 8.1253
            },
            mobile: {
              topPct: 36.5726,
              heightPct: 11.9122
            }
          }
        },
        {
          index: "05",
          nameZh: "三组草稿方案",
          nameEn: "Three draft scenarios",
          layoutZh: "纵向表单",
          layoutEn: "Stacked forms",
          noteZh:
            "保留两组原站默认方案，并用页面加号添加第三组成本对照。原站手机输入框只露出长名称的一部分。",
          noteEn:
            "Two source defaults are joined by one local cost comparison through the plus button. Long drafter names remain partially visible in the original narrow inputs.",
          bounds: {
            desktop: {
              topPct: 45.5125,
              heightPct: 33.9352
            },
            mobile: {
              topPct: 48.4848,
              heightPct: 36.7294
            }
          }
        },
        {
          index: "06",
          nameZh: "估算边界与署名",
          nameEn: "Interpretation and credits",
          layoutZh: "页尾说明",
          layoutEn: "Endnotes",
          noteZh: "链接、适用边界和原模型参考在控件之后；仅桌面有年号收尾图。",
          noteEn:
            "View links, caveats and the model reference follow the controls; the year mark is desktop-only.",
          bounds: {
            desktop: {
              topPct: 79.4477,
              heightPct: 20.5523
            },
            mobile: {
              topPct: 85.2142,
              heightPct: 14.7858
            }
          }
        }
      ]
    },
    {
      id: "quant",
      titleZh: "浮点格式编辑器",
      titleEn: "Quant Formats",
      path: "/llm-almanac/quant-formats/e4::0x38",
      url: "https://modal.com/llm-almanac/quant-formats/e4::0x38",
      desktopImg: "/catalog/modal/pages/quant-desktop.jpg",
      mobileImg: "/catalog/modal/pages/quant-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "年鉴刊头",
          nameEn: "Almanac masthead",
          layoutZh: "刊头",
          layoutEn: "Masthead",
          noteZh: "居中的年鉴标识独占一行。手机把来源链接和折叠菜单收到标识两侧。",
          noteEn:
            "The nameplate occupies its own row. On phones the source link and menu flank it.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 9.2664
            },
            mobile: {
              topPct: 0.0,
              heightPct: 5.678
            }
          }
        },
        {
          index: "02",
          nameZh: "格式与数值",
          nameEn: "Format and value",
          layoutZh: "选型读数",
          layoutEn: "Format and value",
          noteZh: "八个格式共用一个分段选择器；窄屏可以在组件内横向滚动，页面本身不横向滚动。",
          noteEn:
            "Eight formats share a segmented rail that scrolls locally on phones, above the central numeric value.",
          bounds: {
            desktop: {
              topPct: 9.2664,
              heightPct: 20.0772
            },
            mobile: {
              topPct: 5.678,
              heightPct: 16.4407
            }
          }
        },
        {
          index: "03",
          nameZh: "八位拆解",
          nameEn: "Eight-bit pattern",
          layoutZh: "分组位键",
          layoutEn: "Grouped bit keys",
          noteZh: "用 1、4、3 个位键分别表示符号、指数及有效位；当前 1 位以深底反白。",
          noteEn:
            "One sign, four exponent and three significand keys form the byte; set bits reverse to light ink on green.",
          bounds: {
            desktop: {
              topPct: 29.3436,
              heightPct: 12.5869
            },
            mobile: {
              topPct: 22.1186,
              heightPct: 11.1017
            }
          }
        },
        {
          index: "04",
          nameZh: "六种数值表示",
          nameEn: "Six representations",
          layoutZh: "响应网格",
          layoutEn: "Responsive grid",
          noteZh: "六个输入成三列两行，各自带增减控件；手机单列保留字段顺序。",
          noteEn:
            "Six representations form a three-column grid with local steppers. Mobile keeps their order in one column.",
          bounds: {
            desktop: {
              topPct: 41.9305,
              heightPct: 16.2934
            },
            mobile: {
              topPct: 33.2203,
              heightPct: 40.5932
            }
          }
        },
        {
          index: "05",
          nameZh: "公式与来源",
          nameEn: "Evaluation and credits",
          layoutZh: "公式叠层",
          layoutEn: "Formula stack",
          noteZh:
            "按二进制求值、十进制求值、精确值逐项输出，并保留 float.exposed 和 OCP 规范链接。",
          noteEn:
            "The binary evaluation, decimal evaluation and exact value end with the float.exposed and OCP references.",
          bounds: {
            desktop: {
              topPct: 58.2239,
              heightPct: 41.7761
            },
            mobile: {
              topPct: 73.8136,
              heightPct: 26.1864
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
      nameZh: "年鉴刊头",
      nameEn: "Almanac nameplate",
      selector: "main > div > div:first-child > div:first-child",
      bbox: "1440 × 120px (y: 0px)",
      img: "/catalog/modal/sections/01-header.jpg",
      noteZh: "年鉴名牌居中，不和工具标题混排。",
      noteEn: "The nameplate is centered above the tool title."
    },
    {
      id: "curves",
      index: "02",
      nameZh: "草稿长度曲线",
      nameEn: "Draft-length curves",
      selector: ".chart-box",
      bbox: "1440 × 438px (y: 242px)",
      img: "/catalog/modal/sections/02-curves.jpg",
      noteZh: "三组真实计算曲线以色键和坐标单位区分；输出是估算，不是实测跑分。",
      noteEn:
        "Three calculated series retain keys and units; these are estimates, not benchmark measurements."
    },
    {
      id: "load",
      index: "03",
      nameZh: "负载参数",
      nameEn: "Load parameters",
      selector: ".specdec-root .section:has(.hw-select)",
      bbox: "1440 × 143px (y: 696px)",
      img: "/catalog/modal/sections/03-load.jpg",
      noteZh: "选择器与滑杆在同一列宽对齐，刻度给出量纲。",
      noteEn: "Selectors and ranges share a measure; the ticks establish their units."
    },
    {
      id: "draft",
      index: "04",
      nameZh: "草稿对照",
      nameEn: "Drafter comparison",
      selector: ".drafter-list, .add-drafter",
      bbox: "1440 × 654px (y: 849px)",
      img: "/catalog/modal/sections/04-draft.jpg",
      noteZh: "保留两组默认方案，并让第三组以 12% 相对成本参与同图比较。",
      noteEn: "A local third scenario with 12% relative cost is plotted beside the two defaults."
    },
    {
      id: "bits",
      index: "05",
      nameZh: "位型键列",
      nameEn: "Bit-pattern keys",
      selector: "main section:nth-of-type(3)",
      bbox: "1440 × 161px (y: 382px)",
      img: "/catalog/modal/sections/05-bits.jpg",
      noteZh: "三组按符号、指数、有效位分开，每个开关直接显示 0 或 1。",
      noteEn: "Sign, exponent and significand remain distinct; each control displays its bit."
    },
    {
      id: "forms",
      index: "06",
      nameZh: "数制输入网格",
      nameEn: "Representation grid",
      selector: "main section.grid",
      bbox: "1440 × 210px (y: 544px)",
      img: "/catalog/modal/sections/06-forms.jpg",
      noteZh: "六组数在桌面成三列，每个输入独立搭配上下步进按钮。",
      noteEn:
        "Six fields form three desktop columns and retain independent increment and decrement controls."
    },
    {
      id: "formulas",
      index: "07",
      nameZh: "数值推导",
      nameEn: "Numeric evaluation",
      selector: "main section:nth-of-type(5)",
      bbox: "1440 × 275px (y: 755px)",
      img: "/catalog/modal/sections/07-formulas.jpg",
      noteZh: "从二进制表达式到十进制表达式，最后落到精确值 1。",
      noteEn: "A base-two expression leads to its base-ten counterpart and an exact result of one."
    }
  ],
  measuredColors: [
    {
      roleZh: "纸色背景",
      roleEn: "Paper ground",
      cssVar: "UIFino alias (measured): --almanac-paper",
      hex: "#FCFCFC",
      share: "Desktop edge pixel, x10 y10"
    },
    {
      roleZh: "编辑墨绿",
      roleEn: "Editorial ink",
      cssVar: "UIFino alias (measured): --almanac-ink",
      hex: "#3E5B3C",
      share: "322 desktop DOM samples"
    },
    {
      roleZh: "硬件选择字",
      roleEn: "Hardware select text",
      cssVar: "UIFino alias (measured): --almanac-select",
      hex: "#17450C",
      share: "5 desktop DOM samples"
    },
    {
      roleZh: "点亮位键",
      roleEn: "Active bit text",
      cssVar: "UIFino alias (measured): --almanac-bit",
      hex: "#FFFFFF",
      share: "5 desktop DOM samples"
    },
    {
      roleZh: "第一组色键",
      roleEn: "First scenario key",
      cssVar: "UIFino alias (measured): --almanac-ar",
      hex: "#393B79",
      share: "2 desktop DOM samples"
    },
    {
      roleZh: "第二组色键",
      roleEn: "Second scenario key",
      cssVar: "UIFino alias (measured): --almanac-block",
      hex: "#637939",
      share: "2 desktop DOM samples"
    },
    {
      roleZh: "成本对照色键",
      roleEn: "Cost scenario key",
      cssVar: "UIFino alias (measured): --almanac-cost",
      hex: "#8C6D31",
      share: "2 desktop DOM samples"
    }
  ],
  measuredTypography: [
    {
      level: "Roofline title",
      detectedFamily: "guyot-text",
      freeAlternative: "Newsreader",
      size: "32px",
      weight: "700",
      lineHeight: "49.7778px",
      tracking: "normal",
      cssSnippet: 'font: 700 32px/49.7778px "guyot-text"; letter-spacing: normal;'
    },
    {
      level: "Exact value input",
      detectedFamily: "guyot-text",
      freeAlternative: "Newsreader",
      size: "60px",
      weight: "600",
      lineHeight: "60px",
      tracking: "-1.5px",
      cssSnippet: 'font: 600 60px/60px "guyot-text"; letter-spacing: -1.5px;'
    },
    {
      level: "Bit control",
      detectedFamily: "Fira Mono",
      freeAlternative: "IBM Plex Mono",
      size: "20px",
      weight: "600",
      lineHeight: "24px",
      tracking: "normal",
      cssSnippet: 'font: 600 20px/24px "Fira Mono"; letter-spacing: normal;'
    },
    {
      level: "Format selector",
      detectedFamily: "guyot-text",
      freeAlternative: "Newsreader",
      size: "18px",
      weight: "500",
      lineHeight: "28px",
      tracking: "normal",
      cssSnippet: 'font: 500 18px/28px "guyot-text"; letter-spacing: normal;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "位键",
      targetEn: "Bit control",
      radius: "6px",
      border: "1px solid oklab(0.439089 -0.048387 0.0365731 / 0.3)",
      shadow: "none",
      extra: "40 × 26px; padding 0px.",
      cssSnippet:
        "border-radius: 6px; border-top: 1px solid oklab(0.439089 -0.048387 0.0365731 / 0.3); padding: 0px;"
    },
    {
      targetZh: "硬件选择器",
      targetEn: "Hardware selector",
      radius: "3px",
      border: "1px solid rgba(23, 69, 12, 0.5)",
      shadow: "none",
      extra: "387 × 30px; padding 2px 16px.",
      cssSnippet:
        "border-radius: 3px; border-top: 1px solid rgba(23, 69, 12, 0.5); padding: 2px 16px;"
    },
    {
      targetZh: "草稿参数面板",
      targetEn: "Draft scenario panel",
      radius: "3px",
      border: "1px solid rgba(23, 69, 12, 0.3)",
      shadow: "rgba(23, 69, 12, 0.2) 0px 2px 6px 0px",
      extra: "936 × 193.56px; padding 12px.",
      cssSnippet: "border-radius: 3px; border-top: 1px solid rgba(23, 69, 12, 0.3); padding: 12px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "数值输入",
      targetEn: "Value field",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "1px solid rgb(70, 70, 70)",
      restColor: "rgb(62, 91, 60)",
      hoverBg: "rgba(0, 0, 0, 0)",
      hoverBorder: "1px solid rgb(116, 116, 116)",
      hoverColor: "rgb(62, 91, 60)",
      transition: "all",
      cssSnippet:
        "main section input:hover { color: rgb(62, 91, 60); border-top: 1px solid rgb(116, 116, 116); }"
    },
    {
      targetZh: "篇目链接",
      targetEn: "Chapter link",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "0px solid oklab(0.439089 -0.048387 0.0365731 / 0.8)",
      restColor: "oklab(0.439089 -0.048387 0.0365731 / 0.8)",
      hoverBg: "rgba(0, 0, 0, 0)",
      hoverBorder: "0px solid rgb(62, 91, 60)",
      hoverColor: "rgb(62, 91, 60)",
      transition: "all",
      cssSnippet:
        'main a[href="/llm-almanac/workloads"]:hover { color: rgb(62, 91, 60); border-top: 0px solid rgb(62, 91, 60); }'
    }
  ]
};
