import type { CatalogScrapedData } from "@/core/design-md";
export const svgPathEditorScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-24",
  containerMaxWidth:
    "Native 1440px workspace: 310px inspector + 1129.98px canvas; 390px phone toggles full-width panels",
  pages: [
    {
      id: "home",
      titleZh: "路径网格编辑",
      titleEn: "Grid editing",
      path: "/svg-path-editor/",
      url: "https://yqnn.github.io/svg-path-editor/",
      desktopImg: "/catalog/svg-path-editor/pages/home-desktop.jpg",
      mobileImg: "/catalog/svg-path-editor/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "开始编辑与顶部工具",
          nameEn: "Editor opening controls",
          layoutZh: "紧凑顶区",
          layoutEn: "Opening controls",
          noteZh:
            "首段包含 PATH 折叠组标题与输入起始区；桌面右侧同时是顶部原生浮动工具与侧栏箭头。",
          noteEn:
            "This opening band includes the Path heading and start of the field; desktop also shows its native canvas floating tools and panel arrow.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 6.6667
            },
            mobile: {
              topPct: 0.0,
              heightPct: 7.109
            }
          }
        },
        {
          index: "02",
          nameZh: "路径输入与操作",
          nameEn: "Path input and actions",
          layoutZh: "代码输入",
          layoutEn: "Path entry",
          noteZh: "保留完整路径字段余部和打开、保存、清除、添加的原生圆形入口。",
          noteEn: "Remainder of the real field and native open, save, clear and add controls.",
          bounds: {
            desktop: {
              topPct: 6.6667,
              heightPct: 14.0
            },
            mobile: {
              topPct: 7.109,
              heightPct: 14.9289
            }
          }
        },
        {
          index: "03",
          nameZh: "配置参数与模式",
          nameEn: "Configuration and mode",
          layoutZh: "双列参数",
          layoutEn: "Parameter grid",
          noteZh: "视窗坐标、尺寸与原生双列复选框，Preview 在编辑态未勾选。",
          noteEn:
            "Viewport coordinates, dimensions and native two-column switches; Preview is unchecked in edit state.",
          bounds: {
            desktop: {
              topPct: 20.6667,
              heightPct: 17.5555
            },
            mobile: {
              topPct: 22.0379,
              heightPct: 18.7204
            }
          }
        },
        {
          index: "04",
          nameZh: "路径操作分区",
          nameEn: "Path operations",
          layoutZh: "操作面板",
          layoutEn: "Operation panel",
          noteZh: "根据真实展开组，缩放、平移、旋转、取整和路径命令转换分组对齐。",
          noteEn:
            "Native grouped inputs align Scale, Translate, Rotate, Round and path command conversions.",
          bounds: {
            desktop: {
              topPct: 38.2222,
              heightPct: 28.2222
            },
            mobile: {
              topPct: 40.7583,
              heightPct: 30.0948
            }
          }
        },
        {
          index: "05",
          nameZh: "命令与工作区余量",
          nameEn: "Commands and workspace",
          layoutZh: "命令列表",
          layoutEn: "Commands list",
          noteZh: "真实 M、Q、Q、Z 条目和随视窗伸展的区域；桌面右侧绘图工作区保留原生缩放控件。",
          noteEn:
            "Actual M, Q, Q, Z rows, followed by remaining flexible workspace; desktop adds zoom tools at the right.",
          bounds: {
            desktop: {
              topPct: 66.4444,
              heightPct: 30.4445
            },
            mobile: {
              topPct: 70.8531,
              heightPct: 25.8294
            }
          }
        },
        {
          index: "06",
          nameZh: "出处及面板切换",
          nameEn: "Credits and panel control",
          layoutZh: "底部链接",
          layoutEn: "Source links",
          noteZh: "原生 28px 底部出处链接，手机侧栏箭头在右下角真实浮置。",
          noteEn:
            "Original 28px source-link footer; the phone’s panel arrow floats at the lower-right corner.",
          bounds: {
            desktop: {
              topPct: 96.8889,
              heightPct: 3.1111
            },
            mobile: {
              topPct: 96.6825,
              heightPct: 3.3175
            }
          }
        }
      ]
    },
    {
      id: "preview",
      titleZh: "填充轮廓预览",
      titleEn: "Filled contour preview",
      path: "/svg-path-editor/",
      url: "https://yqnn.github.io/svg-path-editor/",
      desktopImg: "/catalog/svg-path-editor/pages/preview-desktop.jpg",
      mobileImg: "/catalog/svg-path-editor/pages/preview-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "预览画布顶部工具",
          nameEn: "Preview opening tools",
          layoutZh: "顶端工具",
          layoutEn: "Opening tools",
          noteZh:
            "同一原生地址开启 Preview。桌面保留左栏开头，手机原生画布为整宽且顶部为浮动动作和面板按钮。",
          noteEn:
            "Preview on the same route. Desktop retains the inspector start; phone uses a full-width canvas with floating actions and panel control.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 6.6667
            },
            mobile: {
              topPct: 0.0,
              heightPct: 7.109
            }
          }
        },
        {
          index: "02",
          nameZh: "预览形状与路径",
          nameEn: "Curve preview and path",
          layoutZh: "图形预览",
          layoutEn: "Curve preview",
          noteZh:
            "桌面左栏路径输入保留，右侧白底黑色曲线；手机该纵带包含原生视框定位后完整可见的黑色曲线，与顶部浮动工具分离。",
          noteEn:
            "Desktop retains path input beside a black curve on white; the phone band contains the complete black contour, framed through the native viewport field and clear of the floating tools.",
          bounds: {
            desktop: {
              topPct: 6.6667,
              heightPct: 14.0
            },
            mobile: {
              topPct: 7.109,
              heightPct: 43.7204
            }
          }
        },
        {
          index: "03",
          nameZh: "配置、操作与画布",
          nameEn: "Configuration and canvas",
          layoutZh: "参数画布",
          layoutEn: "Settings + canvas",
          noteZh:
            "桌面仍是已勾选 Preview 的配置和操作旁栏，手机此处为原生可平移的白色画布余量，不添加虚构内容。",
          noteEn:
            "Desktop maintains checked Preview and operation groups. Phone has the original remaining white canvas; no invented filler.",
          bounds: {
            desktop: {
              topPct: 20.6667,
              heightPct: 45.7777
            },
            mobile: {
              topPct: 50.8294,
              heightPct: 23.1042
            }
          }
        },
        {
          index: "04",
          nameZh: "预览底部控制",
          nameEn: "Preview bottom controls",
          layoutZh: "缩放控件",
          layoutEn: "Zoom controls",
          noteZh: "桌面左栏命令与出处链接并存；手机直接呈现原生网格、缩放工具和底部坐标。",
          noteEn:
            "Desktop shows commands and source links; phone shows the real grid, zoom and coordinate controls at the bottom.",
          bounds: {
            desktop: {
              topPct: 66.4444,
              heightPct: 33.5556
            },
            mobile: {
              topPct: 73.9336,
              heightPct: 26.0664
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "path-entry",
      index: "01",
      nameZh: "路径输入与原生工具",
      nameEn: "Path entry and tools",
      selector: "Native home UI · CSS y=0–186",
      bbox: "1440 × 186px",
      img: "/catalog/svg-path-editor/sections/01-path-entry.jpg",
      noteZh: "真实 PATH 组完整输入控件，右侧同纵带是原工作区。",
      noteEn:
        "Complete original Path group; right side preserves the source workspace in this same band."
    },
    {
      id: "configuration",
      index: "02",
      nameZh: "视窗配置",
      nameEn: "Viewport configuration",
      selector: "Native home UI · CSS y=186–344",
      bbox: "1440 × 158px",
      img: "/catalog/svg-path-editor/sections/02-configuration.jpg",
      noteZh: "视窗尺寸与双列模式复选框；保持原生画布的上下文区段。",
      noteEn:
        "Viewport dimensions and two-column mode settings with the same-band native canvas context."
    },
    {
      id: "operations",
      index: "03",
      nameZh: "向量操作面板",
      nameEn: "Vector operation controls",
      selector: "Native home UI · CSS y=344–598",
      bbox: "1440 × 254px",
      img: "/catalog/svg-path-editor/sections/03-operations.jpg",
      noteZh: "缩放、平移、旋转、取整、转换功能的完整原生区段；未执行改变几何的操作。",
      noteEn:
        "Whole native operation control group; none of the geometry-changing actions were executed."
    },
    {
      id: "commands-zoom",
      index: "04",
      nameZh: "命令及缩放控件",
      nameEn: "Commands and zoom controls",
      selector: "Native home UI · CSS y=598–900",
      bbox: "1440 × 302px",
      img: "/catalog/svg-path-editor/sections/04-commands-zoom.jpg",
      noteZh: "实际四条命令和底部出处，画布底部保留原生缩放控件。",
      noteEn: "Actual four command rows and source links, with native lower canvas zoom controls."
    },
    {
      id: "filled-contour",
      index: "05",
      nameZh: "真实填充轮廓预览",
      nameEn: "Native filled contour",
      selector: "Native preview UI · CSS y=0–598",
      bbox: "1440 × 598px",
      img: "/catalog/svg-path-editor/sections/05-filled-contour.jpg",
      noteZh: "预览开关已勾选，白底黑色完整曲线和原生工具；与编辑态是同一条路径。",
      noteEn:
        "Preview is checked; the filled black contour appears on white with the native tools. It is the same path as edit mode."
    }
  ],
  measuredColors: [
    {
      roleZh: "绘图网格",
      roleEn: "Canvas",
      cssVar: "UIFino alias (measured): canvas",
      hex: "#1E1E1E",
      share: "50.0150%"
    },
    {
      roleZh: "参数侧栏",
      roleEn: "Inspector",
      cssVar: "UIFino alias (measured): inspector",
      hex: "#252526",
      share: "15.6750%"
    },
    {
      roleZh: "折叠组标题",
      roleEn: "Accordion title",
      cssVar: "UIFino alias (measured): accordion-title",
      hex: "#353536",
      share: "4.4049%"
    },
    {
      roleZh: "填充图形",
      roleEn: "Filled geometry",
      cssVar: "UIFino alias (measured): filled-geometry",
      hex: "#565656",
      share: "11.6718%"
    },
    {
      roleZh: "操作按钮",
      roleEn: "Action background",
      cssVar: "UIFino alias (measured): action-background",
      hex: "#424242",
      share: "1.5146%"
    },
    {
      roleZh: "底部出处",
      roleEn: "Source bar",
      cssVar: "UIFino alias (measured): source-bar",
      hex: "#111111",
      share: "0.2866%"
    },
    {
      roleZh: "原生蓝色",
      roleEn: "Action blue",
      cssVar: "UIFino alias (measured): action-blue",
      hex: "#2196F3",
      share: "0.0617%"
    },
    {
      roleZh: "主要文字",
      roleEn: "Interface ink",
      cssVar: "UIFino alias (measured): interface-ink",
      hex: "#FFFFFF",
      share: "0.1794%"
    },
    {
      roleZh: "次要文字",
      roleEn: "Muted ink",
      cssVar: "UIFino alias (measured): muted-ink",
      hex: "#AAAAAA",
      share: "0.0120%"
    }
  ],
  measuredTypography: [
    {
      level: "Path field",
      detectedFamily: "monospace",
      freeAlternative: "IBM Plex Mono",
      size: "13.3333px",
      weight: "400",
      lineHeight: "normal",
      tracking: "normal",
      cssSnippet: "font: 400 13.3333px/normal monospace;"
    },
    {
      level: "Field label",
      detectedFamily: "Roboto",
      freeAlternative: "Inter",
      size: "8px",
      weight: "400",
      lineHeight: "normal",
      tracking: "normal",
      cssSnippet: "font: 400 8px/normal Roboto;"
    },
    {
      level: "Checkbox label",
      detectedFamily: "Roboto",
      freeAlternative: "Inter",
      size: "12px",
      weight: "400",
      lineHeight: "12px",
      tracking: "normal",
      cssSnippet: "font: 400 12px/12px Roboto;"
    },
    {
      level: "Operation action",
      detectedFamily: "Roboto",
      freeAlternative: "Inter",
      size: "14px",
      weight: "500",
      lineHeight: "32px",
      tracking: "normal",
      cssSnippet: "font: 500 14px/32px Roboto;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "路径输入",
      targetEn: "Path field",
      radius: "2px 2px 0px 0px",
      border: "Computed shorthand empty; native bottom edge",
      shadow: "none",
      extra: "302 × 100 CSS px; padding 17px 4px 1px; background rgba(255, 255, 255, 0.145)",
      cssSnippet: "border-radius: 2px 2px 0px 0px; padding: 17px 4px 1px;"
    },
    {
      targetZh: "缩放操作",
      targetEn: "Scale action",
      radius: "4px",
      border: "0px none rgb(255, 255, 255)",
      shadow: "none",
      extra: "98 × 32 CSS px; padding 0px 8px; background rgb(66, 66, 66)",
      cssSnippet: "border-radius: 4px; padding: 0px 8px;"
    },
    {
      targetZh: "添加按钮",
      targetEn: "Add action",
      radius: "50%",
      border: "0px none rgb(255, 255, 255)",
      shadow:
        "rgba(0, 0, 0, 0.2) 0px 3px 5px -1px, rgba(0, 0, 0, 0.14) 0px 6px 10px 0px, rgba(0, 0, 0, 0.12) 0px 1px 18px 0px",
      extra: "40 × 40 CSS px; padding 0px; background rgb(33, 150, 243)",
      cssSnippet: "border-radius: 50%; padding: 0px;"
    },
    {
      targetZh: "手机面板箭头",
      targetEn: "Phone panel arrow",
      radius: "0px",
      border: "0px none rgb(255, 255, 255)",
      shadow:
        "rgba(0, 0, 0, 0.2) 0px 3px 1px -2px, rgba(0, 0, 0, 0.14) 0px 2px 2px 0px, rgba(0, 0, 0, 0.12) 0px 1px 5px 0px",
      extra: "40 × 52 CSS px; padding 2px 6px; background rgb(66, 66, 66)",
      cssSnippet: "border-radius: 0px; padding: 2px 6px;"
    },
    {
      targetZh: "桌面参数栏",
      targetEn: "Desktop inspector",
      radius: "0px",
      border: "0px none rgb(255, 255, 255)",
      shadow: "none",
      extra: "310 × 872 CSS px; padding 0px; background rgb(37, 37, 38)",
      cssSnippet: "border-radius: 0px; padding: 0px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "源码链接",
      targetEn: "Source link",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "rgb(170, 170, 170)",
      restColor: "rgb(170, 170, 170)",
      hoverBg: "rgba(0, 0, 0, 0)",
      hoverBorder: "rgb(255, 255, 255)",
      hoverColor: "rgb(255, 255, 255)",
      transition: "all",
      cssSnippet:
        ".footer a:first-child:hover { color: rgb(255, 255, 255); background: rgba(0, 0, 0, 0); box-shadow: none; }"
    },
    {
      targetZh: "赞助入口",
      targetEn: "Sponsor link",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "rgb(170, 170, 170)",
      restColor: "rgb(170, 170, 170)",
      hoverBg: "rgba(0, 0, 0, 0)",
      hoverBorder: "rgb(255, 255, 255)",
      hoverColor: "rgb(255, 255, 255)",
      transition: "all",
      cssSnippet:
        ".footer a:last-child:hover { color: rgb(255, 255, 255); background: rgba(0, 0, 0, 0); box-shadow: none; }"
    },
    {
      targetZh: "侧栏切换",
      targetEn: "Panel switch",
      restBg: "rgb(66, 66, 66)",
      restBorder: "rgb(255, 255, 255)",
      restColor: "rgb(255, 255, 255)",
      hoverBg: "rgb(66, 66, 66)",
      hoverBorder: "rgb(255, 255, 255)",
      hoverColor: "rgb(255, 255, 255)",
      transition: "box-shadow 0.28s cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet:
        ".left-column-close:hover { color: rgb(255, 255, 255); background: rgb(66, 66, 66); box-shadow: rgba(0, 0, 0, 0.2) 0px 2px 4px -1px, rgba(0, 0, 0, 0.14) 0px 4px 5px 0px, rgba(0, 0, 0, 0.12) 0px 1px 10px 0px; }"
    },
    {
      targetZh: "网格控制",
      targetEn: "Grid control",
      restBg: "rgb(66, 66, 66)",
      restBorder: "rgb(255, 255, 255)",
      restColor: "rgb(255, 255, 255)",
      hoverBg: "rgb(66, 66, 66)",
      hoverBorder: "rgb(255, 255, 255)",
      hoverColor: "rgb(255, 255, 255)",
      transition:
        "box-shadow 0.28s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.015s linear 0.03s, transform 0.27s cubic-bezier(0, 0, 0.2, 1)",
      cssSnippet:
        ".scene-bottom-actions button:first-child:hover { color: rgb(255, 255, 255); background: rgb(66, 66, 66); box-shadow: rgba(0, 0, 0, 0.2) 0px 5px 5px -3px, rgba(0, 0, 0, 0.14) 0px 8px 10px 1px, rgba(0, 0, 0, 0.12) 0px 3px 14px 2px; }"
    }
  ]
};
