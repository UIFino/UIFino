import type { CatalogScrapedData } from "@/core/design-md";
export const blockbenchScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-24",
  containerMaxWidth:
    "Native 1440px editor with 366/756/314px panes; mobile 390px full-width viewport",
  pages: [
    {
      id: "home",
      titleZh: "灰面实体视图",
      titleEn: "Solid workspace",
      path: "/",
      url: "https://web.blockbench.net/",
      desktopImg: "/catalog/blockbench/pages/home-desktop.jpg",
      mobileImg: "/catalog/blockbench/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "项目菜单与页签",
          nameEn: "Project menu and tabs",
          layoutZh: "原生菜单",
          layoutEn: "Project chrome",
          noteZh: "桌面顶端是菜单和项目页签，合计 64px；手机菜单高 38px，呈图标入口。",
          noteEn:
            "The desktop menu and project strip occupy the top 64px together; the phone uses a 38px icon menu.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 7.1111
            },
            mobile: {
              topPct: 0.0,
              heightPct: 4.5024
            }
          }
        },
        {
          index: "02",
          nameZh: "编辑工具带",
          nameEn: "Editing tools",
          layoutZh: "紧凑工具",
          layoutEn: "Tool strip",
          noteZh: "40px 工具区保留选择、坐标与模式；宽屏与 UV 面板标题处于同一纵带。",
          noteEn:
            "The 40px strip retains tools and transform controls; on desktop a UV heading shares its vertical band.",
          bounds: {
            desktop: {
              topPct: 7.1111,
              heightPct: 4.4445
            },
            mobile: {
              topPct: 4.5024,
              heightPct: 4.7393
            }
          }
        },
        {
          index: "03",
          nameZh: "三维编辑视窗",
          nameEn: "Model workspace",
          layoutZh: "多面板视窗",
          layoutEn: "Viewport panels",
          noteZh:
            "桌面三栏显示 UV、模型和变换/层级；手机只显示真实整宽模型视窗与纵向工具轨，其他面板可切换。 本状态为灰面 Solid。",
          noteEn:
            "Desktop renders UV, model and inspector panes side by side. Mobile uses its real full-width model viewport and tool rail with panel switching. This state is Solid (gray).",
          bounds: {
            desktop: {
              topPct: 11.5556,
              heightPct: 85.3333
            },
            mobile: {
              topPct: 9.2417,
              heightPct: 82.5829
            }
          }
        },
        {
          index: "04",
          nameZh: "状态与切换栏",
          nameEn: "Status and panels",
          layoutZh: "底部工具",
          layoutEn: "Bottom controls",
          noteZh: "桌面中央底部为状态栏与边栏折叠入口；手机另有独立的面板选择器。",
          noteEn:
            "The desktop center ends with status and sidebar controls. Mobile adds a distinct panel selector below status.",
          bounds: {
            desktop: {
              topPct: 96.8889,
              heightPct: 3.1111
            },
            mobile: {
              topPct: 91.8246,
              heightPct: 8.1754
            }
          }
        }
      ]
    },
    {
      id: "colored-solid",
      titleZh: "着色实体视图",
      titleEn: "Colored Solid workspace",
      path: "/",
      url: "https://web.blockbench.net/",
      desktopImg: "/catalog/blockbench/pages/colored-solid-desktop.jpg",
      mobileImg: "/catalog/blockbench/pages/colored-solid-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "项目菜单与页签",
          nameEn: "Project menu and tabs",
          layoutZh: "原生菜单",
          layoutEn: "Project chrome",
          noteZh: "桌面顶端是菜单和项目页签，合计 64px；手机菜单高 38px，呈图标入口。",
          noteEn:
            "The desktop menu and project strip occupy the top 64px together; the phone uses a 38px icon menu.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 7.1111
            },
            mobile: {
              topPct: 0.0,
              heightPct: 4.5024
            }
          }
        },
        {
          index: "02",
          nameZh: "编辑工具带",
          nameEn: "Editing tools",
          layoutZh: "紧凑工具",
          layoutEn: "Tool strip",
          noteZh: "40px 工具区保留选择、坐标与模式；宽屏与 UV 面板标题处于同一纵带。",
          noteEn:
            "The 40px strip retains tools and transform controls; on desktop a UV heading shares its vertical band.",
          bounds: {
            desktop: {
              topPct: 7.1111,
              heightPct: 4.4445
            },
            mobile: {
              topPct: 4.5024,
              heightPct: 4.7393
            }
          }
        },
        {
          index: "03",
          nameZh: "三维编辑视窗",
          nameEn: "Model workspace",
          layoutZh: "多面板视窗",
          layoutEn: "Viewport panels",
          noteZh:
            "桌面三栏显示 UV、模型和变换/层级；手机只显示真实整宽模型视窗与纵向工具轨，其他面板可切换。 本状态为蓝面 Colored Solid。",
          noteEn:
            "Desktop renders UV, model and inspector panes side by side. Mobile uses its real full-width model viewport and tool rail with panel switching. This state is Colored Solid (blue).",
          bounds: {
            desktop: {
              topPct: 11.5556,
              heightPct: 85.3333
            },
            mobile: {
              topPct: 9.2417,
              heightPct: 82.5829
            }
          }
        },
        {
          index: "04",
          nameZh: "状态与切换栏",
          nameEn: "Status and panels",
          layoutZh: "底部工具",
          layoutEn: "Bottom controls",
          noteZh: "桌面中央底部为状态栏与边栏折叠入口；手机另有独立的面板选择器。",
          noteEn:
            "The desktop center ends with status and sidebar controls. Mobile adds a distinct panel selector below status.",
          bounds: {
            desktop: {
              topPct: 96.8889,
              heightPct: 3.1111
            },
            mobile: {
              topPct: 91.8246,
              heightPct: 8.1754
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "project-tools",
      index: "01",
      nameZh: "项目与工具带",
      nameEn: "Project and tools",
      selector: "Native home mode · CSS y=0–104",
      bbox: "1440 × 104px",
      img: "/catalog/blockbench/sections/01-project-tools.jpg",
      noteZh: "顶部真实菜单、项目页签和模式控制同页展示。",
      noteEn: "The actual menu, project strip and mode controls are shown together."
    },
    {
      id: "inspector",
      index: "02",
      nameZh: "变换面板布局",
      nameEn: "Transform inspector",
      selector: "Native home mode · CSS y=104–347",
      bbox: "1440 × 243px",
      img: "/catalog/blockbench/sections/02-inspector.jpg",
      noteZh: "原生右栏变换字段从位置、尺寸、枢轴到旋转分组，左侧同高展示 UV。",
      noteEn:
        "The real right inspector groups position, size, pivot and rotation alongside the UV area."
    },
    {
      id: "solid-viewport",
      index: "03",
      nameZh: "灰面三维视窗",
      nameEn: "Solid viewport",
      selector: "Native home mode · CSS y=104–872",
      bbox: "1440 × 768px",
      img: "/catalog/blockbench/sections/03-solid-viewport.jpg",
      noteZh: "灰色网格与原生坐标轴展示几何，不插入第三方纹理。",
      noteEn: "The gray mesh and actual transform gizmo show geometry without external textures."
    },
    {
      id: "colored-solid-viewport",
      index: "04",
      nameZh: "着色三维视窗",
      nameEn: "Colored Solid viewport",
      selector: "Native colored-solid mode · CSS y=104–872",
      bbox: "1440 × 768px",
      img: "/catalog/blockbench/sections/04-colored-solid-viewport.jpg",
      noteZh: "同一网格从Solid切到Colored Solid，蓝色面来自原生渲染选项。",
      noteEn:
        "The source view control switches the same mesh from Solid to Colored Solid; blue faces are the native rendering state."
    }
  ],
  measuredColors: [
    {
      roleZh: "菜单深黑",
      roleEn: "Menu canvas",
      cssVar: "UIFino alias (measured): menu-canvas",
      hex: "#121418",
      share: "3.2960%"
    },
    {
      roleZh: "视窗深灰",
      roleEn: "Viewport canvas",
      cssVar: "UIFino alias (measured): viewport-canvas",
      hex: "#14171B",
      share: "17.5310%"
    },
    {
      roleZh: "边栏",
      roleEn: "Panel color",
      cssVar: "UIFino alias (measured): panel-color",
      hex: "#1E2127",
      share: "6.7332%"
    },
    {
      roleZh: "操作按钮",
      roleEn: "Button fill",
      cssVar: "UIFino alias (measured): button-fill",
      hex: "#272A31",
      share: "0.9583%"
    },
    {
      roleZh: "正文",
      roleEn: "Interface ink",
      cssVar: "UIFino alias (measured): interface-ink",
      hex: "#CACAD4",
      share: "0.1985%"
    },
    {
      roleZh: "面板标题",
      roleEn: "Panel muted",
      cssVar: "UIFino alias (measured): panel-muted",
      hex: "#848891",
      share: "0.0610%"
    },
    {
      roleZh: "选中蓝",
      roleEn: "Selected tool",
      cssVar: "UIFino alias (measured): selected-tool",
      hex: "#3E90FF",
      share: "0.1039%"
    },
    {
      roleZh: "灰色模型",
      roleEn: "Solid geometry",
      cssVar: "UIFino alias (measured): solid-geometry",
      hex: "#ADB4C9",
      share: "7.8404%"
    }
  ],
  measuredTypography: [
    {
      level: "Menu label",
      detectedFamily: "Assistant",
      freeAlternative: "IBM Plex Sans",
      size: "17px",
      weight: "400",
      lineHeight: "25.5px",
      tracking: "normal",
      cssSnippet: "font: 400 17px/25.5px Assistant;"
    },
    {
      level: "Panel title",
      detectedFamily: "Assistant",
      freeAlternative: "IBM Plex Sans",
      size: "17.6px",
      weight: "400",
      lineHeight: "26.4px",
      tracking: "-0.5px",
      cssSnippet: "font: 400 17.6px/26.4px Assistant;"
    },
    {
      level: "Status text",
      detectedFamily: "Assistant",
      freeAlternative: "IBM Plex Sans",
      size: "16px",
      weight: "400",
      lineHeight: "24px",
      tracking: "normal",
      cssSnippet: "font: 400 16px/24px Assistant;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "启用编辑工具",
      targetEn: "Active tool",
      radius: "4px",
      border: "0px none rgb(0, 0, 6)",
      shadow: "none",
      extra: "36 × 30 CSS px; padding 0px; background rgb(62, 144, 255)",
      cssSnippet: "border-radius: 4px; padding: 0px;"
    },
    {
      targetZh: "面板标题",
      targetEn: "Panel heading",
      radius: "5px 5px 0px 0px",
      border: "0px none rgb(132, 136, 145)",
      shadow: "none",
      extra: "122.5 × 37 CSS px; padding 0px 10px; background rgb(30, 33, 39)",
      cssSnippet: "border-radius: 5px 5px 0px 0px; padding: 0px 10px;"
    },
    {
      targetZh: "中央编辑视窗",
      targetEn: "Viewport container",
      radius: "6px",
      border: "0px none rgb(202, 202, 212)",
      shadow: "none",
      extra: "756 × 768 CSS px; padding 0px; background rgb(20, 23, 27)",
      cssSnippet: "border-radius: 6px; padding: 0px;"
    },
    {
      targetZh: "手机面板栏",
      targetEn: "Phone panel selector",
      radius: "0px",
      border: "0px none rgb(202, 202, 212)",
      shadow: "none",
      extra: "390 × 38 CSS px; padding 2px; background rgb(18, 20, 24)",
      cssSnippet: "border-radius: 0px; padding: 2px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "文件菜单",
      targetEn: "File menu (unchanged on hover)",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "rgb(202, 202, 212)",
      restColor: "rgb(202, 202, 212)",
      hoverBg: "rgba(0, 0, 0, 0)",
      hoverBorder: "rgb(202, 202, 212)",
      hoverColor: "rgb(202, 202, 212)",
      transition: "all",
      cssSnippet:
        ".menu_bar_point:hover { color: rgb(202, 202, 212); background: rgba(0, 0, 0, 0); }"
    },
    {
      targetZh: "视窗菜单",
      targetEn: "Viewport menu",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "rgb(202, 202, 212)",
      restColor: "rgb(202, 202, 212)",
      hoverBg: "rgba(0, 0, 0, 0)",
      hoverBorder: "rgb(244, 243, 255)",
      hoverColor: "rgb(244, 243, 255)",
      transition: "all",
      cssSnippet:
        ".tool.preview_main_menu:hover { color: rgb(244, 243, 255); background: rgba(0, 0, 0, 0); }"
    }
  ]
};
