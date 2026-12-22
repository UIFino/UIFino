import type { CatalogScrapedData } from "@/core/design-md";

export const lucideScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-22",
  containerMaxWidth: "688px",
  pages: [
    {
      id: "compass",
      titleZh: "指南针图标",
      titleEn: "Compass icon",
      path: "/icons/compass",
      url: "https://lucide.dev/icons/compass",
      desktopImg: "/catalog/lucide/pages/compass-desktop.jpg",
      mobileImg: "/catalog/lucide/pages/compass-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "站点导航栏",
          nameEn: "Site header",
          layoutZh: "全宽顶栏",
          layoutEn: "Site bar",
          noteZh: "标志和站点入口并排；手机将站点菜单收起。",
          noteEn: "The wordmark and site links share the header; mobile condenses navigation.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 7.1111
            },
            mobile: {
              topPct: 0.0,
              heightPct: 6.0549
            }
          }
        },
        {
          index: "02",
          nameZh: "预览与复制",
          nameEn: "Preview and export",
          layoutZh: "图标预览",
          layoutEn: "Icon specimen",
          noteZh: "细网格上只展示一个图标；调参集中在桌面左栏，SVG 和 JSX 操作并排。",
          noteEn: "A fine grid frames one icon. Desktop controls occupy a side rail, with adjacent SVG and JSX actions.",
          bounds: {
            desktop: {
              topPct: 7.1111,
              heightPct: 34.4445
            },
            mobile: {
              topPct: 6.0549,
              heightPct: 67.7389
            }
          }
        },
        {
          index: "03",
          nameZh: "用途与同类图标",
          nameEn: "Related icon uses",
          layoutZh: "用途标签",
          layoutEn: "Context tabs",
          noteZh: "用下划线标出当前标签；同类图标、代码与用法各自成区。",
          noteEn: "An underline marks selection; related icons, code and uses have their own tabs.",
          bounds: {
            desktop: {
              topPct: 41.5556,
              heightPct: 58.4444
            },
            mobile: {
              topPct: 73.7938,
              heightPct: 26.2062
            }
          }
        }
      ]
    },
    {
      id: "specification",
      titleZh: "图标设计规范",
      titleEn: "Icon design specification",
      path: "/contribute/icons/specification",
      url: "https://lucide.dev/contribute/icons/specification",
      desktopImg: "/catalog/lucide/pages/specification-desktop.jpg",
      mobileImg: "/catalog/lucide/pages/specification-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "站点导航栏",
          nameEn: "Site header",
          layoutZh: "全宽顶栏",
          layoutEn: "Site bar",
          noteZh: "标志和站点入口并排；手机将站点菜单收起。",
          noteEn: "The wordmark and site links share the header; mobile condenses navigation.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 1.6767
            },
            mobile: {
              topPct: 0.0,
              heightPct: 1.2797
            }
          }
        },
        {
          index: "02",
          nameZh: "规范与要求等级",
          nameEn: "Specification overview",
          layoutZh: "条文导语",
          layoutEn: "Requirements",
          noteZh: "开篇区分必须与建议，侧栏和本页提纲为阅读定位。",
          noteEn: "The opening distinguishes requirements and recommendations; a chapter list and outline position readers.",
          bounds: {
            desktop: {
              topPct: 1.6767,
              heightPct: 12.8111
            },
            mobile: {
              topPct: 1.2797,
              heightPct: 13.1374
            }
          }
        },
        {
          index: "03",
          nameZh: "画布、描边和转角",
          nameEn: "Canvas, strokes and corners",
          layoutZh: "图形尺寸",
          layoutEn: "Shape metrics",
          noteZh: "各项绘制约束分别成节，便于按条核查。",
          noteEn: "Each construction metric gets a separate section.",
          bounds: {
            desktop: {
              topPct: 14.4878,
              heightPct: 21.0375
            },
            mobile: {
              topPct: 14.4171,
              heightPct: 20.8558
            }
          }
        },
        {
          index: "04",
          nameZh: "间距与视觉平衡",
          nameEn: "Spacing and visual balance",
          layoutZh: "布局约束",
          layoutEn: "Visual spacing",
          noteZh: "视觉重量、对齐、密度沿一列组织。",
          noteEn: "Optical weight, alignment and density follow in one reading column.",
          bounds: {
            desktop: {
              topPct: 35.5253,
              heightPct: 24.7052
            },
            mobile: {
              topPct: 35.2729,
              heightPct: 24.6151
            }
          }
        },
        {
          index: "05",
          nameZh: "曲线与共享形状",
          nameEn: "Curves and reusable shapes",
          layoutZh: "制作规则",
          layoutEn: "Drawing rules",
          noteZh: "最后说明曲线、像素、共享几何和例外的优先级。",
          noteEn: "The closing rules cover curves, pixel alignment and reusable shapes.",
          bounds: {
            desktop: {
              topPct: 60.2305,
              heightPct: 32.8007
            },
            mobile: {
              topPct: 59.888,
              heightPct: 33.8333
            }
          }
        },
        {
          index: "06",
          nameZh: "编辑和相邻文档",
          nameEn: "Edit and adjoining articles",
          layoutZh: "文末入口",
          layoutEn: "Article end",
          noteZh: "编辑入口和相邻文档保留在正文之后。",
          noteEn: "Editing and adjacent references close the article.",
          bounds: {
            desktop: {
              topPct: 93.0312,
              heightPct: 6.9688
            },
            mobile: {
              topPct: 93.7213,
              heightPct: 6.2787
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "navbar",
      index: "01",
      nameZh: "导航顶栏",
      nameEn: "Site header",
      selector: "header.VPNav",
      bbox: "1440 × 64px @ y=0px",
      img: "/catalog/lucide/sections/01-navbar.jpg",
      noteZh: "字标与全站入口在同一行。",
      noteEn: "The wordmark and global links share one row."
    },
    {
      id: "guide",
      index: "02",
      nameZh: "设计语言导语",
      nameEn: "Design language introduction",
      selector: ".vp-doc h1",
      bbox: "1440 × 324px @ y=64px",
      img: "/catalog/lucide/sections/02-guide.jpg",
      noteZh: "导读先说明统一绘制规则的目的。",
      noteEn: "A brief lead explains why the library shares drawing rules."
    },
    {
      id: "canvas",
      index: "03",
      nameZh: "画布示意",
      nameEn: "Canvas illustration",
      selector: ".vp-doc h2",
      bbox: "1440 × 441px @ y=388px",
      img: "/catalog/lucide/sections/03-canvas.jpg",
      noteZh: "用并列示意表示画布尺寸。",
      noteEn: "Paired diagrams make the canvas size tangible."
    },
    {
      id: "safe-zone",
      index: "04",
      nameZh: "安全区示意",
      nameEn: "Safe-zone illustration",
      selector: ".vp-doc h2",
      bbox: "1440 × 571px @ y=829px",
      img: "/catalog/lucide/sections/04-safe-zone.jpg",
      noteZh: "边缘安全区与错误示意并排。",
      noteEn: "The safe inset and edge violation appear side by side."
    },
    {
      id: "stroke",
      index: "05",
      nameZh: "描边宽度",
      nameEn: "Stroke width illustration",
      selector: ".vp-doc h2",
      bbox: "1440 × 653px @ y=1400px",
      img: "/catalog/lucide/sections/05-stroke.jpg",
      noteZh: "用正反示意说明统一描边。",
      noteEn: "A visual comparison explains uniform stroke weight."
    }
  ],
  measuredColors: [
    {
      roleZh: "画布白",
      roleEn: "Canvas",
      cssVar: "--vp-c-bg",
      hex: "#FFFFFF",
      share: "Measured light theme"
    },
    {
      roleZh: "侧栏底色",
      roleEn: "Sidebar surface",
      cssVar: "--vp-c-bg-alt",
      hex: "#F6F6F7",
      share: "Measured light theme"
    },
    {
      roleZh: "主要文字",
      roleEn: "Primary ink",
      cssVar: "--vp-c-text-1",
      hex: "#3C3C43",
      share: "Measured light theme"
    },
    {
      roleZh: "次要文字",
      roleEn: "Secondary type",
      cssVar: "--vp-c-text-2",
      hex: "#67676C",
      share: "Measured light theme"
    },
    {
      roleZh: "珊瑚强调",
      roleEn: "Coral accent",
      cssVar: "--vp-c-brand-1",
      hex: "#F67373",
      share: "Measured light theme"
    },
    {
      roleZh: "区块分线",
      roleEn: "Hairline divider",
      cssVar: "--vp-c-divider",
      hex: "#E2E2E3",
      share: "Measured light theme"
    },
    {
      roleZh: "控件边线",
      roleEn: "Control border",
      cssVar: "--vp-c-border",
      hex: "#C2C2C4",
      share: "Measured light theme"
    }
  ],
  measuredTypography: [
    {
      level: "Article title",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "32px",
      weight: "600",
      lineHeight: "40px",
      tracking: "-0.64px",
      cssSnippet: "font: 600 32px/40px \"Inter\";"
    },
    {
      level: "Section title",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "24px",
      weight: "600",
      lineHeight: "31.9999px",
      tracking: "-0.48px",
      cssSnippet: "font: 600 24px/31.9999px \"Inter\";"
    },
    {
      level: "Article body",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "28px",
      tracking: "normal",
      cssSnippet: "font: 400 16px/28px \"Inter\";"
    },
    {
      level: "Color input",
      detectedFamily: "ui-monospace",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "400",
      lineHeight: "24px",
      tracking: "1px",
      cssSnippet: "font: 400 13px/24px \"ui-monospace\";"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "复制按钮",
      targetEn: "Copy control",
      radius: "20px 0px 0px 20px",
      border: "1px solid rgba(0, 0, 0, 0)",
      shadow: "none",
      extra: "105 × 40px; padding 0px 12px 0px 20px.",
      cssSnippet: "border-radius: 20px 0px 0px 20px;"
    },
    {
      targetZh: "分类标签",
      targetEn: "Category badge",
      radius: "6px",
      border: "1px solid rgba(0, 0, 0, 0)",
      shadow: "none",
      extra: "109 × 30px; padding 2px 12px.",
      cssSnippet: "border-radius: 6px;"
    },
    {
      targetZh: "工作室入口",
      targetEn: "Studio link",
      radius: "6px",
      border: "1px solid rgba(0, 0, 0, 0)",
      shadow: "none",
      extra: "149 × 38px; padding 6px.",
      cssSnippet: "border-radius: 6px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "复制按钮",
      targetEn: "Copy control",
      restBg: "#EBEBEF",
      restBorder: "1px solid rgba(0, 0, 0, 0)",
      restColor: "#3C3C43",
      hoverBg: "#E4E4E9",
      hoverBorder: "1px solid rgba(0, 0, 0, 0)",
      hoverColor: "#3C3C43",
      transition: "color 0.25s, border-color 0.25s, background-color 0.25s",
      cssSnippet: "button.main-button:hover { background-color: #E4E4E9; }"
    },
    {
      targetZh: "分类标签",
      targetEn: "Category badge",
      restBg: "#F6F6F7",
      restBorder: "1px solid rgba(0, 0, 0, 0)",
      restColor: "#3C3C43",
      hoverBg: "#E4E4E9",
      hoverBorder: "1px solid rgba(0, 0, 0, 0)",
      hoverColor: "#3C3C43",
      transition: "color 0.25s, border-color 0.25s, background-color 0.25s",
      cssSnippet: "a.badge.category:hover { background-color: #E4E4E9; }"
    },
    {
      targetZh: "工作室入口",
      targetEn: "Studio link",
      restBg: "#F6F6F7",
      restBorder: "1px solid rgba(0, 0, 0, 0)",
      restColor: "#3C3C43",
      hoverBg: "#E4E4E9",
      hoverBorder: "1px solid rgba(0, 0, 0, 0)",
      hoverColor: "#3C3C43",
      transition: "color 0.1s, border-color 0.1s, background-color 0.1s",
      cssSnippet: "a.icon-button:hover { background-color: #E4E4E9; }"
    }
  ]
};
