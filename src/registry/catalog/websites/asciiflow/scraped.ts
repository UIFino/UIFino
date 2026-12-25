import type { CatalogScrapedData } from "@/core/design-md";
export const asciiFlowScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth:
    "Full viewport canvas (1440 or 390px), actual 9×21 CSS pixel cells; floating tool band x=0 wrapper, fit-content centered on desktop and wrapped on phone.",
  pages: [
    {
      id: "home",
      titleZh: "原生字符流程图",
      titleEn: "Native ASCII flow",
      path: "/",
      url: "https://asciiflow.com/",
      desktopImg: "/catalog/asciiflow/pages/flow-desktop.jpg",
      mobileImg: "/catalog/asciiflow/pages/flow-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "浮动工具带",
          nameEn: "Floating command region",
          layoutZh: "浮动命令",
          layoutEn: "Floating tools",
          noteZh:
            "桌面浮动条顶部间距24px、实高38px；手机4px、71px，原生三行换行。起始段包含工具周围真实网格，不将其称作栏高。",
          noteEn:
            "The toolbar sits at y=24 and is 38px tall on desktop; y=4 and 71px tall with native three rows on phone. This band includes its surrounding grid, not an inflated toolbar height.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 6.888889
            },
            mobile: {
              topPct: 0.0,
              heightPct: 8.886256
            }
          }
        },
        {
          index: "02",
          nameZh: "上方工作网格",
          nameEn: "Upper working grid",
          layoutZh: "字符网格",
          layoutEn: "Character grid",
          noteZh: "等宽画布从视口原点铺满；9×21 CSS像素字符单元，工具条浮于其上。",
          noteEn:
            "A full-viewport monospaced canvas uses 9×21 CSS pixel character cells beneath the floating toolbar.",
          bounds: {
            desktop: {
              topPct: 6.888889,
              heightPct: 18.555556
            },
            mobile: {
              topPct: 8.886256,
              heightPct: 17.417062
            }
          }
        },
        {
          index: "03",
          nameZh: "输入节点",
          nameEn: "Input node",
          layoutZh: "字符边框",
          layoutEn: "Text box",
          noteZh: "原生框工具和文本工具画出 INPUT，完整边框不裁。",
          noteEn: "Actual box and text tools produce the complete INPUT character box.",
          bounds: {
            desktop: {
              topPct: 25.444444,
              heightPct: 14.0
            },
            mobile: {
              topPct: 26.303318,
              heightPct: 12.440758
            }
          }
        },
        {
          index: "04",
          nameZh: "向下箭头",
          nameEn: "Down arrow",
          layoutZh: "连接字符",
          layoutEn: "Arrow link",
          noteZh: "真实箭头工具连接节点；只合成局部几何。",
          noteEn: "The original arrow tool connects the boxes with a downward arrow.",
          bounds: {
            desktop: {
              topPct: 39.444444,
              heightPct: 11.666667
            },
            mobile: {
              topPct: 38.744076,
              heightPct: 9.952607
            }
          }
        },
        {
          index: "05",
          nameZh: "输出节点",
          nameEn: "Output node",
          layoutZh: "字符边框",
          layoutEn: "Text box",
          noteZh: "原生 OUTPUT 置于完整第二框内。",
          noteEn: "Native OUTPUT is centered within the second complete box.",
          bounds: {
            desktop: {
              topPct: 51.111111,
              heightPct: 11.777778
            },
            mobile: {
              topPct: 48.696682,
              heightPct: 15.047393
            }
          }
        },
        {
          index: "06",
          nameZh: "下方工作网格",
          nameEn: "Lower working grid",
          layoutZh: "画布延伸",
          layoutEn: "Open grid",
          noteZh: "视口下段原始无限字符网格留白，是工具的自然工作空间。",
          noteEn:
            "The visible lower area is original infinite-grid workspace, not loading whitespace.",
          bounds: {
            desktop: {
              topPct: 62.888889,
              heightPct: 37.111111
            },
            mobile: {
              topPct: 63.744076,
              heightPct: 36.255924
            }
          }
        }
      ]
    },
    {
      id: "selection",
      titleZh: "字符格选择",
      titleEn: "Character-cell selection",
      path: "/",
      url: "https://asciiflow.com/",
      desktopImg: "/catalog/asciiflow/pages/select-desktop.jpg",
      mobileImg: "/catalog/asciiflow/pages/select-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "浮动工具带",
          nameEn: "Floating command region",
          layoutZh: "浮动命令",
          layoutEn: "Floating tools",
          noteZh:
            "桌面浮动条顶部间距24px、实高38px；手机4px、71px，原生三行换行。起始段包含工具周围真实网格，不将其称作栏高。",
          noteEn:
            "The toolbar sits at y=24 and is 38px tall on desktop; y=4 and 71px tall with native three rows on phone. This band includes its surrounding grid, not an inflated toolbar height.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 6.888889
            },
            mobile: {
              topPct: 0.0,
              heightPct: 8.886256
            }
          }
        },
        {
          index: "02",
          nameZh: "上方工作网格",
          nameEn: "Upper working grid",
          layoutZh: "字符网格",
          layoutEn: "Character grid",
          noteZh: "等宽画布从视口原点铺满；9×21 CSS像素字符单元，工具条浮于其上。",
          noteEn:
            "A full-viewport monospaced canvas uses 9×21 CSS pixel character cells beneath the floating toolbar.",
          bounds: {
            desktop: {
              topPct: 6.888889,
              heightPct: 15.0
            },
            mobile: {
              topPct: 8.886256,
              heightPct: 13.625592
            }
          }
        },
        {
          index: "03",
          nameZh: "输入选区",
          nameEn: "Input selection",
          layoutZh: "网格高亮",
          layoutEn: "Selected cells",
          noteZh: "真实 select 工具框住第一节点，蓝色格与尺寸提示均来自源站。",
          noteEn:
            "Native select highlights cells around INPUT and reports the genuine selection size.",
          bounds: {
            desktop: {
              topPct: 21.888889,
              heightPct: 21.888889
            },
            mobile: {
              topPct: 22.511848,
              heightPct: 20.853081
            }
          }
        },
        {
          index: "04",
          nameZh: "向下箭头",
          nameEn: "Down arrow",
          layoutZh: "连接字符",
          layoutEn: "Arrow link",
          noteZh: "原始向下连接仍完整，第一节点选区没有替换图像。",
          noteEn:
            "The original downward connection remains intact; selecting the upper box does not substitute the image.",
          bounds: {
            desktop: {
              topPct: 43.777778,
              heightPct: 7.333333
            },
            mobile: {
              topPct: 43.364929,
              heightPct: 5.331754
            }
          }
        },
        {
          index: "05",
          nameZh: "输出节点",
          nameEn: "Output node",
          layoutZh: "字符边框",
          layoutEn: "Text box",
          noteZh: "原生 OUTPUT 置于完整第二框内。",
          noteEn: "Native OUTPUT is centered within the second complete box.",
          bounds: {
            desktop: {
              topPct: 51.111111,
              heightPct: 11.777778
            },
            mobile: {
              topPct: 48.696682,
              heightPct: 15.047393
            }
          }
        },
        {
          index: "06",
          nameZh: "下方工作网格",
          nameEn: "Lower working grid",
          layoutZh: "画布延伸",
          layoutEn: "Open grid",
          noteZh: "视口下段原始无限字符网格留白，是工具的自然工作空间。",
          noteEn:
            "The visible lower area is original infinite-grid workspace, not loading whitespace.",
          bounds: {
            desktop: {
              topPct: 62.888889,
              heightPct: 37.111111
            },
            mobile: {
              topPct: 63.744076,
              heightPct: 36.255924
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "command-strip",
      index: "01",
      nameZh: "浮动命令条",
      nameEn: "Floating commands",
      selector: "flow native desktop CSS y=0–75",
      bbox: "1440 × 75px",
      img: "/catalog/asciiflow/sections/01-command-strip.jpg",
      noteZh: "真实桌面工具条距顶24px；文件、工具、导出等只是原生入口，未点击外部或保存。",
      noteEn:
        "The desktop floating toolbar is 24px from the top. File and export entries are visible in context, never activated."
    },
    {
      id: "input-node",
      index: "02",
      nameZh: "输入字符节点",
      nameEn: "Input text node",
      selector: "flow native desktop CSS y=213–371",
      bbox: "1440 × 158px",
      img: "/catalog/asciiflow/sections/02-input-node.jpg",
      noteZh: "本地用真框工具、文本工具完成 INPUT，原字符框边完整。",
      noteEn: "The genuine box and native text tool create INPUT; the character border is intact."
    },
    {
      id: "arrow-link",
      index: "03",
      nameZh: "字符连接箭头",
      nameEn: "Character arrow",
      selector: "flow native desktop CSS y=352–464",
      bbox: "1440 × 112px",
      img: "/catalog/asciiflow/sections/03-arrow-link.jpg",
      noteZh: "连接真实字符边线，箭头朝下，来自原生箭头工具。",
      noteEn:
        "A downward arrow produced by the original arrow tool connects the actual character outlines."
    },
    {
      id: "output-node",
      index: "04",
      nameZh: "输出字符节点",
      nameEn: "Output text node",
      selector: "flow native desktop CSS y=443–583",
      bbox: "1440 × 140px",
      img: "/catalog/asciiflow/sections/04-output-node.jpg",
      noteZh: "输出框及 OUTPUT 通过真实输入形成，非替换截图文字。",
      noteEn: "Actual OUTPUT text and lower box from native input, not a screenshot overlay."
    },
    {
      id: "native-select",
      index: "05",
      nameZh: "原生网格选区",
      nameEn: "Native grid selection",
      selector: "select native desktop CSS y=184–411",
      bbox: "1440 × 227px",
      img: "/catalog/asciiflow/sections/05-native-select.jpg",
      noteZh: "真实选择工具在第一框外形成蓝色字符格高亮及尺寸提示；不导出。",
      noteEn:
        "The native select tool highlights blue character cells around the first box and reports size; no export."
    }
  ],
  measuredColors: [
    {
      roleZh: "纸色画布",
      roleEn: "Canvas",
      cssVar: "--color-canvas-bg",
      hex: "#ECEFF4",
      share: "84.4883%"
    },
    {
      roleZh: "浅格线",
      roleEn: "Grid",
      cssVar: "--color-canvas-grid",
      hex: "#D8DEE9",
      share: "15.1328%"
    },
    {
      roleZh: "字符墨线",
      roleEn: "Canvas text",
      cssVar: "--color-canvas-text",
      hex: "#2E3440",
      share: "0.1385%"
    },
    {
      roleZh: "工具边线",
      roleEn: "Toolbar border",
      cssVar: "--color-border",
      hex: "#B0B8C8",
      share: "0.0641%"
    },
    {
      roleZh: "普通工具",
      roleEn: "Muted tools",
      cssVar: "--color-text-muted",
      hex: "#4C566A",
      share: "0.0180%"
    },
    {
      roleZh: "框选青",
      roleEn: "Box tool",
      cssVar: "--color-cyan",
      hex: "#2E8B8B",
      share: "0.0041%"
    },
    {
      roleZh: "选区蓝",
      roleEn: "Selection cells",
      cssVar: "--color-canvas-selection",
      hex: "#81A1C1",
      share: "0.0079%"
    },
    {
      roleZh: "历史绿",
      roleEn: "Undo green",
      cssVar: "--color-success",
      hex: "#6A8E3F",
      share: "0.0027%"
    },
    {
      roleZh: "品牌紫",
      roleEn: "Brand purple",
      cssVar: "--color-purple",
      hex: "#9C6992",
      share: "0.0009%"
    }
  ],
  measuredTypography: [
    {
      level: "Brand text",
      detectedFamily: '"Source Code Pro", monospace',
      freeAlternative: "IBM Plex Mono",
      size: "15px",
      weight: "700",
      lineHeight: "15px",
      tracking: "normal",
      cssSnippet: "font-size:15px;font-weight:700;line-height:15px;"
    },
    {
      level: "Primary selected tool",
      detectedFamily: '"Source Code Pro", monospace',
      freeAlternative: "IBM Plex Mono",
      size: "15px",
      weight: "700",
      lineHeight: "15px",
      tracking: "normal",
      cssSnippet: "font-size:15px;font-weight:700;line-height:15px;"
    },
    {
      level: "Inactive tool labels",
      detectedFamily: '"Source Code Pro", monospace',
      freeAlternative: "IBM Plex Mono",
      size: "15px",
      weight: "400",
      lineHeight: "15px",
      tracking: "normal",
      cssSnippet: "font-size:15px;font-weight:400;line-height:15px;"
    },
    {
      level: "Panel button",
      detectedFamily: '"Source Code Pro", monospace',
      freeAlternative: "IBM Plex Mono",
      size: "15px",
      weight: "400",
      lineHeight: "15px",
      tracking: "normal",
      cssSnippet: "font-size:15px;font-weight:400;line-height:15px;"
    },
    {
      level: "History control",
      detectedFamily: '"Source Code Pro", monospace',
      freeAlternative: "IBM Plex Mono",
      size: "15px",
      weight: "400",
      lineHeight: "15px",
      tracking: "normal",
      cssSnippet: "font-size:15px;font-weight:400;line-height:15px;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "浮动工具带",
      targetEn: "Floating toolbar",
      radius: "0px",
      border: "0px none rgb(0, 0, 0)",
      shadow: "none",
      extra: "1440 × 38 CSS px; x=0 y=24, padding 0px 24px",
      cssSnippet: "border-radius:0px;padding:0px 24px;"
    },
    {
      targetZh: "框工具",
      targetEn: "Box tool",
      radius: "0px",
      border: "0px none rgb(46, 139, 139)",
      shadow: "none",
      extra: "35 × 23 CSS px; x=464.5 y=31.5, padding 4px",
      cssSnippet: "border-radius:0px;padding:4px;"
    },
    {
      targetZh: "面板按钮",
      targetEn: "View button",
      radius: "0px",
      border: "0px none rgb(76, 86, 106)",
      shadow: "none",
      extra: "52 × 23 CSS px; x=983.5 y=31.5, padding 4px 8px",
      cssSnippet: "border-radius:0px;padding:4px 8px;"
    },
    {
      targetZh: "实际画布",
      targetEn: "Native canvas",
      radius: "0px",
      border: "0px none rgb(0, 0, 0)",
      shadow: "none",
      extra: "1440 × 900 CSS px; x=0 y=0, padding 0px",
      cssSnippet: "border-radius:0px;padding:0px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "框工具",
      targetEn: "Box tool",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "rgb(76, 86, 106)",
      restColor: "rgb(76, 86, 106)",
      hoverBg: "rgba(0, 0, 0, 0)",
      hoverBorder: "rgb(46, 52, 64)",
      hoverColor: "rgb(46, 52, 64)",
      transition: "all",
      cssSnippet: '[data-testid="tool-boxes"]:hover { color:rgb(46, 52, 64); }'
    },
    {
      targetZh: "箭头工具",
      targetEn: "Arrow tool",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "rgb(76, 86, 106)",
      restColor: "rgb(76, 86, 106)",
      hoverBg: "rgba(0, 0, 0, 0)",
      hoverBorder: "rgb(46, 52, 64)",
      hoverColor: "rgb(46, 52, 64)",
      transition: "all",
      cssSnippet: '[data-testid="tool-arrow"]:hover { color:rgb(46, 52, 64); }'
    },
    {
      targetZh: "查看工具",
      targetEn: "View toggle",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "rgb(76, 86, 106)",
      restColor: "rgb(76, 86, 106)",
      hoverBg: "rgba(0, 0, 0, 0)",
      hoverBorder: "rgb(46, 52, 64)",
      hoverColor: "rgb(46, 52, 64)",
      transition: "all",
      cssSnippet: '[data-testid="view-button"]:hover { color:rgb(46, 52, 64); }'
    }
  ]
};
