import type { CatalogScrapedData } from "@/core/design-md";
export const arkUiScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth:
    "720px desktop article at x=368; 272px site rail and 224px section rail. 358px article in 390px viewport.",
  pages: [
    {
      id: "home",
      titleZh: "角度旋钮",
      titleEn: "Angle Slider",
      path: "/docs/components/angle-slider",
      url: "https://ark-ui.com/docs/components/angle-slider",
      desktopImg: "/catalog/ark-ui/pages/angle-slider-desktop.jpg",
      mobileImg: "/catalog/ark-ui/pages/angle-slider-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "顶层导航",
          nameEn: "Site navigation",
          layoutZh: "品牌导航",
          layoutEn: "Brand bar",
          noteZh: "保留真实置顶字标与导航；手机折叠菜单，不把标题留白误算进顶栏。",
          noteEn:
            "Keep the real wordmark bar; its phone menu collapses. The title whitespace is not part of the header.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 0.77252
            },
            mobile: {
              topPct: 0.0,
              heightPct: 0.60816
            }
          }
        },
        {
          index: "02",
          nameZh: "标题与预览",
          nameEn: "Title and live preview",
          layoutZh: "标题演示",
          layoutEn: "Title & preview",
          noteZh: "标题、简述、复制入口及原生组件预览开场；手机独立折行，未打开复制菜单。",
          noteEn:
            "Title, description, copy control and initial live demo. The mobile title block wraps naturally; its menu stays closed.",
          bounds: {
            desktop: {
              topPct: 0.77252,
              heightPct: 5.8474
            },
            mobile: {
              topPct: 0.60816,
              heightPct: 5.70734
            }
          }
        },
        {
          index: "03",
          nameZh: "部件解剖",
          nameEn: "Component anatomy",
          layoutZh: "图解源码",
          layoutEn: "Diagram & markup",
          noteZh: "原版解剖图指出可组合部件，随后以实际等宽代码说明层级；不抽出图中元素。",
          noteEn:
            "The official anatomy drawing names component parts; the monospaced JSX below explains hierarchy. No isolated art is distributed.",
          bounds: {
            desktop: {
              topPct: 6.61992,
              heightPct: 9.44854
            },
            mobile: {
              topPct: 6.31549,
              heightPct: 5.54828
            }
          }
        },
        {
          index: "04",
          nameZh: "基础旋钮",
          nameEn: "Basic rotation dial",
          layoutZh: "原生圆盘",
          layoutEn: "Dial demo",
          noteZh: "基础示例以环形指针显示当前角度，保留默认演示与原生源码折叠按钮。",
          noteEn:
            "The basic example shows the current angle on a dial with the native collapsed code control.",
          bounds: {
            desktop: {
              topPct: 16.06846,
              heightPct: 5.19372
            },
            mobile: {
              topPct: 11.86377,
              heightPct: 4.20097
            }
          }
        },
        {
          index: "05",
          nameZh: "受控与步长",
          nameEn: "Controlled value and step",
          layoutZh: "双例纵排",
          layoutEn: "Stacked examples",
          noteZh: "受控示例和15度步长依次陈列，可与最上方原生45度圆环对照。",
          noteEn:
            "The controlled and discrete 15-degree examples follow in order, contrasting the initial 45-degree ring.",
          bounds: {
            desktop: {
              topPct: 21.26218,
              heightPct: 9.23461
            },
            mobile: {
              topPct: 16.06475,
              heightPct: 7.50374
            }
          }
        },
        {
          index: "06",
          nameZh: "组件属性",
          nameEn: "Part properties",
          layoutZh: "分组表格",
          layoutEn: "Property tables",
          noteZh: "按 Root、Control 等逐部件列属性、默认值与类型，手机在溢出容器内滚动。",
          noteEn:
            "Properties, defaults and types are grouped by Root, Control and other parts. Wide phone tables scroll within their own wrapper.",
          bounds: {
            desktop: {
              topPct: 30.49679,
              heightPct: 62.14642
            },
            mobile: {
              topPct: 23.56849,
              heightPct: 68.99326
            }
          }
        },
        {
          index: "07",
          nameZh: "上下文与页尾",
          nameEn: "Context and navigation",
          layoutZh: "接口页尾",
          layoutEn: "Context & footer",
          noteZh: "末尾列上下文接口并接相邻组件导航，不把整个 API 算成均匀的单屏块。",
          noteEn:
            "Context interfaces precede adjacent component navigation; the API is not compressed into one viewport.",
          bounds: {
            desktop: {
              topPct: 92.64321,
              heightPct: 7.35679
            },
            mobile: {
              topPct: 92.56175,
              heightPct: 7.43825
            }
          }
        }
      ]
    },
    {
      id: "splitter",
      titleZh: "面板分割器",
      titleEn: "Splitter",
      path: "/docs/components/splitter",
      url: "https://ark-ui.com/docs/components/splitter",
      desktopImg: "/catalog/ark-ui/pages/splitter-desktop.jpg",
      mobileImg: "/catalog/ark-ui/pages/splitter-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "顶层导航",
          nameEn: "Site navigation",
          layoutZh: "品牌导航",
          layoutEn: "Brand bar",
          noteZh: "保留真实置顶字标与导航；手机折叠菜单，不把标题留白误算进顶栏。",
          noteEn:
            "Keep the real wordmark bar; its phone menu collapses. The title whitespace is not part of the header.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 0.55957
            },
            mobile: {
              topPct: 0.0,
              heightPct: 0.4925
            }
          }
        },
        {
          index: "02",
          nameZh: "标题与预览",
          nameEn: "Title and live preview",
          layoutZh: "标题演示",
          layoutEn: "Title & preview",
          noteZh: "标题、简述、复制入口及原生组件预览开场；手机独立折行，未打开复制菜单。",
          noteEn:
            "Title, description, copy control and initial live demo. The mobile title block wraps naturally; its menu stays closed.",
          bounds: {
            desktop: {
              topPct: 0.55957,
              heightPct: 3.46074
            },
            mobile: {
              topPct: 0.4925,
              heightPct: 4.06122
            }
          }
        },
        {
          index: "03",
          nameZh: "部件解剖",
          nameEn: "Component anatomy",
          layoutZh: "图解源码",
          layoutEn: "Diagram & markup",
          noteZh: "原版解剖图指出可组合部件，随后以实际等宽代码说明层级；不抽出图中元素。",
          noteEn:
            "The official anatomy drawing names component parts; the monospaced JSX below explains hierarchy. No isolated art is distributed.",
          bounds: {
            desktop: {
              topPct: 4.02032,
              heightPct: 6.13809
            },
            mobile: {
              topPct: 4.55372,
              heightPct: 3.8718
            }
          }
        },
        {
          index: "04",
          nameZh: "基础与布局",
          nameEn: "Basic and vertical layouts",
          layoutZh: "分区演示",
          layoutEn: "Panel layouts",
          noteZh: "横向、程序化调节与纵向分区演示保留真实可拖控件，标题间距由页面决定。",
          noteEn:
            "Horizontal panels, programmatic resizing and vertical examples retain their actual handles and headings.",
          bounds: {
            desktop: {
              topPct: 10.1584,
              heightPct: 13.75689
            },
            mobile: {
              topPct: 8.42552,
              heightPct: 12.38066
            }
          }
        },
        {
          index: "05",
          nameZh: "多面板组合",
          nameEn: "Multi-panel configurations",
          layoutZh: "面板纵排",
          layoutEn: "Panel examples",
          noteZh: "可折叠面板、多分区与控制器示例以可操作画布接续，未发送外部动作。",
          noteEn:
            "Collapsible panels, multiple panes and the root provider use distinct, working local demos.",
          bounds: {
            desktop: {
              topPct: 23.91529,
              heightPct: 25.37879
            },
            mobile: {
              topPct: 20.80618,
              heightPct: 23.63995
            }
          }
        },
        {
          index: "06",
          nameZh: "交叉嵌套",
          nameEn: "Nested splitters",
          layoutZh: "嵌套分栏",
          layoutEn: "Nested panes",
          noteZh: "嵌套示例在左右之间再划出上下区域，保留原站的横纵方向与交叉分隔。",
          noteEn:
            "The nested example divides a middle pane vertically, keeping the source horizontal and vertical handles.",
          bounds: {
            desktop: {
              topPct: 49.29408,
              heightPct: 5.14807
            },
            mobile: {
              topPct: 44.44613,
              heightPct: 4.83407
            }
          }
        },
        {
          index: "07",
          nameZh: "接口参考",
          nameEn: "API reference",
          layoutZh: "属性列表",
          layoutEn: "Grouped API",
          noteZh: "依次展示 Root、Panel、Registry 与句柄属性；手机宽表使用原站局部滚动。",
          noteEn:
            "Root, Panel, Registry and resize-handle properties use separate tables with the original phone scrolling.",
          bounds: {
            desktop: {
              topPct: 54.44215,
              heightPct: 42.97521
            },
            mobile: {
              topPct: 49.28019,
              heightPct: 47.5072
            }
          }
        },
        {
          index: "08",
          nameZh: "无障碍与页尾",
          nameEn: "Accessibility and footer",
          layoutZh: "说明页尾",
          layoutEn: "Reference footer",
          noteZh: "末尾提供窗口分割器无障碍模式链接与页间导航；没有打开外站。",
          noteEn:
            "A window-splitter accessibility reference and adjacent-page links finish the page. No external navigation was activated.",
          bounds: {
            desktop: {
              topPct: 97.41736,
              heightPct: 2.58264
            },
            mobile: {
              topPct: 96.78739,
              heightPct: 3.21261
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "angle-opening",
      index: "01",
      nameZh: "开篇角度环",
      nameEn: "Opening degree ring",
      selector: "/docs/components/angle-slider · document CSS y=0–557",
      bbox: "1440 × 557px",
      img: "/catalog/ark-ui/sections/01-angle-opening.jpg",
      noteZh: "首屏以45度面盘直接回答控件用途，保留两侧导航与真实宽度。",
      noteEn:
        "The 45-degree ring demonstrates the purpose immediately, between the real navigation rails."
    },
    {
      id: "angle-anatomy",
      index: "02",
      nameZh: "旋钮结构图",
      nameEn: "Dial anatomy",
      selector: "/docs/components/angle-slider · document CSS y=557–1352",
      bbox: "1440 × 795px",
      img: "/catalog/ark-ui/sections/02-angle-anatomy.jpg",
      noteZh: "暗珊瑚色图板与下面的源码骨架解释各部件；未单独分发图板素材。",
      noteEn:
        "The dark coral diagram and source outline identify the parts within the actual documentation."
    },
    {
      id: "angle-controlled",
      index: "03",
      nameZh: "受控角度",
      nameEn: "Controlled angle",
      selector: "/docs/components/angle-slider · document CSS y=1789–2170",
      bbox: "1440 × 381px",
      img: "/catalog/ark-ui/sections/03-angle-controlled.jpg",
      noteZh: "控制参数、示例小面盘与原站源码折叠区在同一段。",
      noteEn: "Control props, a compact dial and the genuine collapsed code row share the section."
    },
    {
      id: "vertical-panels",
      index: "04",
      nameZh: "上下分区",
      nameEn: "Vertical panels",
      selector: "/docs/components/splitter · document CSS y=2224–2778",
      bbox: "1440 × 554px",
      img: "/catalog/ark-ui/sections/04-vertical-panels.jpg",
      noteZh: "纵向手柄把A、B上下分开，与开篇左右分割器形成对照。",
      noteEn:
        "A horizontal handle divides A and B vertically, contrasting the opening side-by-side panes."
    },
    {
      id: "nested-panels",
      index: "05",
      nameZh: "嵌套交叉分割",
      nameEn: "Nested intersecting panes",
      selector: "/docs/components/splitter · document CSS y=5726–6324",
      bbox: "1440 × 598px",
      img: "/catalog/ark-ui/sections/05-nested-panels.jpg",
      noteZh: "横纵手柄交叉，原生嵌套区域不是静态绘制的拼图。",
      noteEn: "Intersecting handles belong to actual nested controls, not a redrawn diagram."
    }
  ],
  measuredColors: [
    {
      roleZh: "纸白画布",
      roleEn: "Paper canvas",
      cssVar: "--colors-gray-light-1",
      hex: "#FDFDFC",
      share: "48.7701%"
    },
    {
      roleZh: "柔灰演示",
      roleEn: "Pale ring",
      cssVar: "--colors-gray-light-3",
      hex: "#F1F0EF",
      share: "0.3407%"
    },
    {
      roleZh: "细线分隔",
      roleEn: "Hairline",
      cssVar: "--colors-gray-light-4",
      hex: "#E9E8E6",
      share: "0.3476%"
    },
    {
      roleZh: "正文墨色",
      roleEn: "Primary ink",
      cssVar: "--colors-gray-light-12",
      hex: "#21201C",
      share: "0.2235%"
    },
    {
      roleZh: "二级文字",
      roleEn: "Secondary ink",
      cssVar: "--colors-gray-light-11",
      hex: "#63635E",
      share: "0.4098%"
    },
    {
      roleZh: "珊瑚品牌",
      roleEn: "Coral brand",
      cssVar: "--colors-coral-light-9",
      hex: "#EB5E41",
      share: "0.0901%"
    },
    {
      roleZh: "深红指针",
      roleEn: "Dial thumb",
      cssVar: "--colors-coral-light-11",
      hex: "#C9453B",
      share: "0.0289%"
    },
    {
      roleZh: "浅红轨道",
      roleEn: "Filled ring",
      cssVar: "--colors-coral-light-6",
      hex: "#FFC9C8",
      share: "0.0535%"
    }
  ],
  measuredTypography: [
    {
      level: "Page title",
      detectedFamily:
        '"Wix Madefor Text", "Wix Madefor Text Fallback", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"',
      freeAlternative: "Inter",
      size: "36px",
      weight: "700",
      lineHeight: "44px",
      tracking: "-0.72px",
      cssSnippet: "font-size:36px;font-weight:700;line-height:44px;"
    },
    {
      level: "Section title",
      detectedFamily:
        '"Wix Madefor Text", "Wix Madefor Text Fallback", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"',
      freeAlternative: "Inter",
      size: "24px",
      weight: "700",
      lineHeight: "32px",
      tracking: "normal",
      cssSnippet: "font-size:24px;font-weight:700;line-height:32px;"
    },
    {
      level: "Opening description",
      detectedFamily:
        '"Wix Madefor Text", "Wix Madefor Text Fallback", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"',
      freeAlternative: "Inter",
      size: "20px",
      weight: "400",
      lineHeight: "30px",
      tracking: "normal",
      cssSnippet: "font-size:20px;font-weight:400;line-height:30px;"
    },
    {
      level: "JSX code",
      detectedFamily:
        '"Roboto Mono", "Roboto Mono Fallback", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
      freeAlternative: "IBM Plex Mono",
      size: "13px",
      weight: "400",
      lineHeight: "19.5px",
      tracking: "normal",
      cssSnippet: "font-size:13px;font-weight:400;line-height:19.5px;"
    },
    {
      level: "API table",
      detectedFamily:
        '"Wix Madefor Text", "Wix Madefor Text Fallback", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"',
      freeAlternative: "Inter",
      size: "14px",
      weight: "400",
      lineHeight: "20px",
      tracking: "normal",
      cssSnippet: "font-size:14px;font-weight:400;line-height:20px;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "顶部导航",
      targetEn: "Top navigation",
      radius: "0px",
      border: "",
      shadow: "none",
      extra: "1440 × 65 CSS px; padding 0px",
      cssSnippet: "border-radius:0px;padding:0px;"
    },
    {
      targetZh: "旋转预览",
      targetEn: "Rotation preview",
      radius: "0px",
      border: "0px solid rgb(233, 232, 230)",
      shadow: "none",
      extra: "200 × 200 CSS px; padding 0px",
      cssSnippet: "border-radius:0px;padding:0px;"
    },
    {
      targetZh: "复制入口",
      targetEn: "Copy page button",
      radius: "4px 0px 0px 4px",
      border: "1px solid rgba(25, 20, 0, 0.208)",
      shadow: "none",
      extra: "122.516 × 32 CSS px; padding 0px 12px",
      cssSnippet: "border-radius:4px 0px 0px 4px;padding:0px 12px;"
    },
    {
      targetZh: "搜索按钮",
      targetEn: "Search control",
      radius: "4px",
      border: "0px solid rgb(233, 232, 230)",
      shadow: "none",
      extra: "36 × 36 CSS px; padding 0px",
      cssSnippet: "border-radius:4px;padding:0px;"
    },
    {
      targetZh: "文档正文",
      targetEn: "Article column",
      radius: "0px",
      border: "0px solid rgb(233, 232, 230)",
      shadow: "none",
      extra: "720 × 8105.47 CSS px; padding 0px",
      cssSnippet: "border-radius:0px;padding:0px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "顶栏搜索",
      targetEn: "Search",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "rgb(233, 232, 230)",
      restColor: "rgb(99, 99, 94)",
      hoverBg: "rgba(32, 16, 0, 0.063)",
      hoverBorder: "rgb(233, 232, 230)",
      hoverColor: "rgb(33, 32, 28)",
      transition:
        "background 0.2s cubic-bezier(0.2, 0, 0, 1), border-color 0.2s cubic-bezier(0.2, 0, 0, 1), color 0.2s cubic-bezier(0.2, 0, 0, 1), box-shadow 0.2s cubic-bezier(0.2, 0, 0, 1)",
      cssSnippet:
        "header button[aria-label=Search]:hover { background-color:rgba(32, 16, 0, 0.063); color:rgb(33, 32, 28); }"
    },
    {
      targetZh: "复制按钮",
      targetEn: "Copy",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "rgba(25, 20, 0, 0.208)",
      restColor: "rgb(33, 32, 28)",
      hoverBg: "rgba(37, 37, 0, 0.027)",
      hoverBorder: "rgba(25, 20, 0, 0.208)",
      hoverColor: "rgb(33, 32, 28)",
      transition:
        "background 0.2s cubic-bezier(0.2, 0, 0, 1), border-color 0.2s cubic-bezier(0.2, 0, 0, 1), color 0.2s cubic-bezier(0.2, 0, 0, 1), box-shadow 0.2s cubic-bezier(0.2, 0, 0, 1)",
      cssSnippet:
        "article button:hover { background-color:rgba(37, 37, 0, 0.027); color:rgb(33, 32, 28); }"
    },
    {
      targetZh: "侧栏链接",
      targetEn: "Sidebar",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "rgb(233, 232, 230)",
      restColor: "rgb(99, 99, 94)",
      hoverBg: "rgba(0, 0, 0, 0)",
      hoverBorder: "rgb(233, 232, 230)",
      hoverColor: "rgb(33, 32, 28)",
      transition: "color 0.2s cubic-bezier(0.2, 0, 0, 1)",
      cssSnippet:
        'a[href="/docs/components/accordion"]:hover { background-color:rgba(0, 0, 0, 0); color:rgb(33, 32, 28); }'
    }
  ]
};
