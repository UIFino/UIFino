import type { CatalogScrapedData } from "@/core/design-md";
export const miniPaintScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth:
    "1440px desktop workspace: 40px tool rail, 1185px canvas viewport, 200px right panel; 390px phone viewport with genuine 375px artboard",
  pages: [
    {
      id: "home",
      titleZh: "合成几何画笔",
      titleEn: "Synthetic brush geometry",
      path: "/miniPaint/",
      url: "https://viliusle.github.io/miniPaint/",
      desktopImg: "/catalog/minipaint/pages/drawing-desktop.jpg",
      mobileImg: "/catalog/minipaint/pages/drawing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "命令与工具条",
          nameEn: "Menu and attributes",
          layoutZh: "双层命令",
          layoutEn: "Two tool rows",
          noteZh:
            "桌面30px菜单/40px属性；手机50px菜单/50px Logo及More。顶行末字有原生截断，9/9真实点击完整展开子菜单，无重叠。",
          noteEn:
            "Desktop 30px menu and 40px attributes; mobile 50px menu and 50px brand/More row. Source top labels clip their last glyphs; all nine independently tap to full unobscured submenus.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 7.777778
            },
            mobile: {
              topPct: 0.0,
              heightPct: 11.848341
            }
          }
        },
        {
          index: "02",
          nameZh: "绘制工作区",
          nameEn: "Drawing workspace",
          layoutZh: "三栏画板",
          layoutEn: "Canvas workspace",
          noteZh:
            "左40px工具、中央1024×768画布、右200px颜色/图层等；手机通过原生边栏按钮收放，画布375×702px。画笔两色几何均由真实手势绘制。",
          noteEn:
            "40px tool rail, 1024×768 canvas, 200px color/layer rail on desktop; phone has real toggleable side panels and 375×702 canvas. Both colored shapes are native brush strokes.",
          bounds: {
            desktop: {
              topPct: 7.777778,
              heightPct: 89.222222
            },
            mobile: {
              topPct: 11.848341,
              heightPct: 84.952607
            }
          }
        },
        {
          index: "03",
          nameZh: "底部状态",
          nameEn: "Canvas status",
          layoutZh: "缩放状态",
          layoutEn: "Status strip",
          noteZh: "画布当前100%及原生尺寸，FPS仅运行指示，非设计目标。",
          noteEn:
            "Actual 100% zoom and canvas dimensions; FPS is runtime feedback, not a design token.",
          bounds: {
            desktop: {
              topPct: 97.0,
              heightPct: 3.0
            },
            mobile: {
              topPct: 96.800948,
              heightPct: 3.199052
            }
          }
        }
      ]
    },
    {
      id: "selection",
      titleZh: "矩形选择工具",
      titleEn: "Rectangular selection",
      path: "/miniPaint/",
      url: "https://viliusle.github.io/miniPaint/",
      desktopImg: "/catalog/minipaint/pages/selection-desktop.jpg",
      mobileImg: "/catalog/minipaint/pages/selection-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "命令与工具条",
          nameEn: "Menu and attributes",
          layoutZh: "双层命令",
          layoutEn: "Two tool rows",
          noteZh:
            "桌面30px菜单/40px属性；手机50px菜单/50px Logo及More。顶行末字有原生截断，9/9真实点击完整展开子菜单，无重叠。",
          noteEn:
            "Desktop 30px menu and 40px attributes; mobile 50px menu and 50px brand/More row. Source top labels clip their last glyphs; all nine independently tap to full unobscured submenus.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 7.777778
            },
            mobile: {
              topPct: 0.0,
              heightPct: 11.848341
            }
          }
        },
        {
          index: "02",
          nameZh: "原生选择工作区",
          nameEn: "Native selection workspace",
          layoutZh: "三栏画板",
          layoutEn: "Canvas workspace",
          noteZh:
            "左40px工具、中央1024×768画布、右200px颜色/图层等；手机通过原生边栏按钮收放，画布375×702px。矩形选择工具真实出现虚线选区。",
          noteEn:
            "40px tool rail, 1024×768 canvas, 200px color/layer rail on desktop; phone has real toggleable side panels and 375×702 canvas. Native selection draws a real marquee around the shapes.",
          bounds: {
            desktop: {
              topPct: 7.777778,
              heightPct: 89.222222
            },
            mobile: {
              topPct: 11.848341,
              heightPct: 84.952607
            }
          }
        },
        {
          index: "03",
          nameZh: "底部状态",
          nameEn: "Canvas status",
          layoutZh: "缩放状态",
          layoutEn: "Status strip",
          noteZh: "画布当前100%及原生尺寸，FPS仅运行指示，非设计目标。",
          noteEn:
            "Actual 100% zoom and canvas dimensions; FPS is runtime feedback, not a design token.",
          bounds: {
            desktop: {
              topPct: 97.0,
              heightPct: 3.0
            },
            mobile: {
              topPct: 96.800948,
              heightPct: 3.199052
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "brush-toolbar",
      index: "01",
      nameZh: "画笔与命令栏",
      nameEn: "Brush and commands",
      selector: "drawing native desktop CSS y=0–75",
      bbox: "1440 × 75px",
      img: "/catalog/minipaint/sections/01-brush-toolbar.jpg",
      noteZh: "30px菜单加40px属性条，画笔20px设置，所有横向参数为原站运行态。",
      noteEn: "The 30px desktop menu and 40px attribute bar display actual 20px brush controls."
    },
    {
      id: "preview-colors",
      index: "02",
      nameZh: "预览与颜色",
      nameEn: "Preview and color",
      selector: "drawing native desktop CSS y=75–537",
      bbox: "1440 × 462px",
      img: "/catalog/minipaint/sections/02-preview-colors.jpg",
      noteZh: "实时缩略预览与颜色栏，画布上部展示真实绘制结果。",
      noteEn: "The live preview and palette sit beside the upper portion of the drawn canvas."
    },
    {
      id: "canvas-art",
      index: "03",
      nameZh: "交叠几何练习",
      nameEn: "Overlapping geometry",
      selector: "drawing native desktop CSS y=270–706",
      bbox: "1440 × 436px",
      img: "/catalog/minipaint/sections/03-canvas-art.jpg",
      noteZh: "合成蓝矩形和橙三角由原生画笔拖动完成，右侧实时显示颜色与图层。",
      noteEn:
        "A blue rectangle and orange triangle were drawn with the native brush; palette and layers remain visible."
    },
    {
      id: "marquee",
      index: "04",
      nameZh: "选择框状态",
      nameEn: "Marquee selection",
      selector: "selection native desktop CSS y=244–728",
      bbox: "1440 × 484px",
      img: "/catalog/minipaint/sections/04-marquee.jpg",
      noteZh: "用真实矩形选择工具圈住完整几何主体，虚线不是后期加上。",
      noteEn:
        "The actual rectangular selection tool encloses both shapes; the dashed marquee is native."
    },
    {
      id: "history-status",
      index: "05",
      nameZh: "历史与状态",
      nameEn: "History and status",
      selector: "selection native desktop CSS y=728–900",
      bbox: "1440 × 172px",
      img: "/catalog/minipaint/sections/05-history-status.jpg",
      noteZh: "实际编辑历史和底部画布大小、缩放显示，保留工作区原始横排。",
      noteEn: "Actual edit history and the zoom/dimensions status line remain in context."
    }
  ],
  measuredColors: [
    {
      roleZh: "深灰工作台",
      roleEn: "Dark workspace",
      cssVar: "--background",
      hex: "#1A1A1A",
      share: "53.6085%"
    },
    {
      roleZh: "工具栏",
      roleEn: "Tool rail",
      cssVar: "--section-background-color",
      hex: "#2B2B2B",
      share: "12.0426%"
    },
    {
      roleZh: "参数区域",
      roleEn: "Attribute panel",
      cssVar: "--area-background-color",
      hex: "#383838",
      share: "1.2781%"
    },
    {
      roleZh: "输入边线",
      roleEn: "Field border",
      cssVar: "--border-color",
      hex: "#4A4A4A",
      share: "0.4544%"
    },
    {
      roleZh: "主文字",
      roleEn: "Text ink",
      cssVar: "--text-color",
      hex: "#DEDEDE",
      share: "0.1516%"
    },
    {
      roleZh: "选中蓝",
      roleEn: "Active selection",
      cssVar: "--background-color-active",
      hex: "#2667AD",
      share: "0.3121%"
    },
    {
      roleZh: "白色画纸",
      roleEn: "White artboard",
      cssVar: "Actual canvas white background",
      hex: "#FFFFFF",
      share: "27.6760%"
    },
    {
      roleZh: "蓝画笔",
      roleEn: "Blue brush",
      cssVar: "Synthetic hex input",
      hex: "#2463A6",
      share: "0.7136%"
    },
    {
      roleZh: "橙画笔",
      roleEn: "Orange brush",
      cssVar: "Synthetic hex input",
      hex: "#D98236",
      share: "0.5913%"
    }
  ],
  measuredTypography: [
    {
      level: "Toolbar text",
      detectedFamily: "Arial, Helvetica, sans-serif",
      freeAlternative: "Inter",
      size: "13px",
      weight: "400",
      lineHeight: "18.2px",
      tracking: "normal",
      cssSnippet: "font-size:13px;font-weight:400;"
    },
    {
      level: "Canvas state text",
      detectedFamily: "Arial, Helvetica, sans-serif",
      freeAlternative: "Inter",
      size: "12px",
      weight: "400",
      lineHeight: "16.8px",
      tracking: "normal",
      cssSnippet: "font-size:12px;font-weight:400;"
    },
    {
      level: "Color input",
      detectedFamily: "Arial",
      freeAlternative: "Inter",
      size: "13px",
      weight: "400",
      lineHeight: "normal",
      tracking: "normal",
      cssSnippet: "font-size:13px;font-weight:400;"
    },
    {
      level: "Panel button",
      detectedFamily: "Arial",
      freeAlternative: "Inter",
      size: "12px",
      weight: "400",
      lineHeight: "normal",
      tracking: "normal",
      cssSnippet: "font-size:12px;font-weight:400;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "参数栏",
      targetEn: "Attribute bar",
      radius: "4px",
      border: "0px none rgb(222, 222, 222)",
      shadow: "none",
      extra: "1315 × 30 CSS px, padding 3px 10px",
      cssSnippet: "border-radius:4px;padding:3px 10px;"
    },
    {
      targetZh: "原生画布",
      targetEn: "Canvas",
      radius: "0px",
      border: "1px solid rgb(74, 74, 74)",
      shadow: "none",
      extra: "1026 × 770 CSS px, padding 0px",
      cssSnippet: "border-radius:0px;padding:0px;"
    },
    {
      targetZh: "颜色输入",
      targetEn: "Color input",
      radius: "4px",
      border: "1px solid rgb(74, 74, 74)",
      shadow: "none",
      extra: "74 × 28 CSS px, padding 3px 5px",
      cssSnippet: "border-radius:4px;padding:3px 5px;"
    },
    {
      targetZh: "适配按钮",
      targetEn: "Fit button",
      radius: "4px",
      border: "1px solid rgb(74, 74, 74)",
      shadow: "rgba(0, 0, 0, 0.4) 0px 1px 2px 0px, rgba(255, 255, 255, 0.1) 0px 1px 0px 0px inset",
      extra: "90 × 22 CSS px, padding 0px 4px",
      cssSnippet: "border-radius:4px;padding:0px 4px;"
    },
    {
      targetZh: "工具轨",
      targetEn: "Tool rail",
      radius: "0px",
      border: "0px none rgb(222, 222, 222)",
      shadow: "none",
      extra: "40 × 785 CSS px, padding 0px 5px 5px 0px",
      cssSnippet: "border-radius:0px;padding:0px 5px 5px 0px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "矩形选择",
      targetEn: "Rectangle selection",
      restBg: "rgb(56, 56, 56)",
      restBorder: "rgb(222, 222, 222)",
      restColor: "rgb(222, 222, 222)",
      hoverBg: "rgb(79, 79, 79)",
      hoverBorder: "rgb(222, 222, 222)",
      hoverColor: "rgb(222, 222, 222)",
      transition: "all",
      cssSnippet:
        "#tools_container #selection:hover { background-color:rgb(79, 79, 79);color:rgb(222, 222, 222); }"
    },
    {
      targetZh: "预览适配",
      targetEn: "Preview fit",
      restBg: "rgb(61, 61, 61)",
      restBorder: "rgb(74, 74, 74)",
      restColor: "rgb(222, 222, 222)",
      hoverBg: "rgb(79, 79, 79)",
      hoverBorder: "rgb(74, 74, 74)",
      hoverColor: "rgb(222, 222, 222)",
      transition: "all",
      cssSnippet: "#zoom_fit:hover { background-color:rgb(79, 79, 79);color:rgb(222, 222, 222); }"
    },
    {
      targetZh: "颜色面板",
      targetEn: "Color picker",
      restBg: "rgb(36, 36, 36)",
      restBorder: "rgb(74, 74, 74)",
      restColor: "rgb(121, 184, 255)",
      hoverBg: "rgb(79, 79, 79)",
      hoverBorder: "rgb(74, 74, 74)",
      hoverColor: "rgb(121, 184, 255)",
      transition: "all",
      cssSnippet:
        "#toggle_color_picker_section_button:hover { background-color:rgb(79, 79, 79);color:rgb(121, 184, 255); }"
    }
  ]
};
