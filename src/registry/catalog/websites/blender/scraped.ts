import type { CatalogScrapedData } from "@/core/design-md";

export const blenderScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-22",
  containerMaxWidth: "736px",
  pages: [
    {
      id: "home",
      titleZh: "网格结构",
      titleEn: "Mesh Structure",
      path: "/manual/en/4.5/modeling/meshes/structure.html",
      url: "https://docs.blender.org/manual/en/4.5/modeling/meshes/structure.html",
      desktopImg: "/catalog/blender/pages/home-desktop.jpg",
      mobileImg: "/catalog/blender/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "网格结构首屏",
          nameEn: "Mesh structure hero",
          layoutZh: "结构图解",
          layoutEn: "Labeled figure",
          noteZh: "先用同一张图指出网格的构成；桌面章节树和本文目录分居两侧，手机收进原站菜单。",
          noteEn: "An annotated diagram introduces mesh elements. Desktop keeps the chapter tree and outline apart; mobile folds both into the site drawers.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 8.8043
            },
            mobile: {
              topPct: 0.0,
              heightPct: 5.9244
            }
          }
        },
        {
          index: "02",
          nameZh: "顶点与边",
          nameEn: "Vertices and edges",
          layoutZh: "概念图示",
          layoutEn: "Definitions",
          noteZh: "用带字母的立方体标出顶点与原点，再给出边的定义。",
          noteEn: "A lettered cube distinguishes a vertex from the origin before the definition of an edge.",
          bounds: {
            desktop: {
              topPct: 8.8043,
              heightPct: 12.612
            },
            mobile: {
              topPct: 5.9244,
              heightPct: 10.6665
            }
          }
        },
        {
          index: "03",
          nameZh: "面与多边形",
          nameEn: "Faces and polygons",
          layoutZh: "术语解释",
          layoutEn: "Terminology",
          noteZh: "连续介绍三角形、四边形和多边形对结构的影响。",
          noteEn: "A short run of prose distinguishes triangles, quads and larger polygons.",
          bounds: {
            desktop: {
              topPct: 21.4163,
              heightPct: 6.685
            },
            mobile: {
              topPct: 16.5909,
              heightPct: 7.5354
            }
          }
        },
        {
          index: "04",
          nameZh: "法线与明暗",
          nameEn: "Normals and shading",
          layoutZh: "示例长节",
          layoutEn: "Long example",
          noteZh: "模型上标出法线方向，各子标题随后细分明暗、定制与编辑。",
          noteEn: "A model illustrates normal directions; subheadings then separate shading, customization and editing.",
          bounds: {
            desktop: {
              topPct: 28.1013,
              heightPct: 44.366
            },
            mobile: {
              topPct: 24.1263,
              heightPct: 49.0451
            }
          }
        },
        {
          index: "05",
          nameZh: "拓扑与循环线",
          nameEn: "Topology and loops",
          layoutZh: "并列对照",
          layoutEn: "Visual comparison",
          noteZh: "一幅并列模型图帮助对照边环、面环与极点概念。",
          noteEn: "A side-by-side mesh illustration makes it easier to compare edge loops, face loops and poles.",
          bounds: {
            desktop: {
              topPct: 72.4673,
              heightPct: 24.9483
            },
            mobile: {
              topPct: 73.1714,
              heightPct: 24.594
            }
          }
        },
        {
          index: "06",
          nameZh: "相邻篇目与署名",
          nameEn: "Paging and credits",
          layoutZh: "页末入口",
          layoutEn: "Doc footer",
          noteZh: "前后章节并列，版本、来源与文档许可集中留在页尾。",
          noteEn: "Previous and next reading links sit before the documentation credit and license links.",
          bounds: {
            desktop: {
              topPct: 97.4156,
              heightPct: 2.5844
            },
            mobile: {
              topPct: 97.7654,
              heightPct: 2.2346
            }
          }
        }
      ]
    },
    {
      id: "primitives",
      titleZh: "网格基本体",
      titleEn: "Mesh Primitives",
      path: "/manual/en/4.5/modeling/meshes/primitives.html",
      url: "https://docs.blender.org/manual/en/4.5/modeling/meshes/primitives.html",
      desktopImg: "/catalog/blender/pages/primitives-desktop.jpg",
      mobileImg: "/catalog/blender/pages/primitives-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "基本体速览首屏",
          nameEn: "Mesh primitives hero",
          layoutZh: "图例导读",
          layoutEn: "Visual overview",
          noteZh: "把基本体集中展示在同一图例，再引出如何添加和编辑。",
          noteEn: "A shared overview shows the primitives before individual properties and actions.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 20.6595
            },
            mobile: {
              topPct: 0.0,
              heightPct: 15.9656
            }
          }
        },
        {
          index: "02",
          nameZh: "共通参数",
          nameEn: "Common options",
          layoutZh: "选项列表",
          layoutEn: "Shared parameters",
          noteZh: "将所有基本体共有的参数独立说明，减少后文重复。",
          noteEn: "Shared settings appear once, before the per-primitive entries.",
          bounds: {
            desktop: {
              topPct: 20.6595,
              heightPct: 5.577
            },
            mobile: {
              topPct: 15.9656,
              heightPct: 5.513
            }
          }
        },
        {
          index: "03",
          nameZh: "平面、立方体和圆",
          nameEn: "Plane, cube and circle",
          layoutZh: "基础条目",
          layoutEn: "Basic entries",
          noteZh: "短条目分开描述平面、立方体和圆形适用的操作。",
          noteEn: "Short entries keep the plane, cube and circle distinct.",
          bounds: {
            desktop: {
              topPct: 26.2365,
              heightPct: 13.332
            },
            mobile: {
              topPct: 21.4786,
              heightPct: 15.886
            }
          }
        },
        {
          index: "04",
          nameZh: "球体、圆柱和圆锥",
          nameEn: "Spheres, cylinder and cone",
          layoutZh: "参数对照",
          layoutEn: "Parameter groups",
          noteZh: "把两种球体和圆柱、圆锥的几何参数各自分组。",
          noteEn: "Both spheres, the cylinder and the cone each get their own geometry options.",
          bounds: {
            desktop: {
              topPct: 39.5685,
              heightPct: 30.2259
            },
            mobile: {
              topPct: 37.3646,
              heightPct: 32.4729
            }
          }
        },
        {
          index: "05",
          nameZh: "圆环、网格与猴头",
          nameEn: "Torus, grid and monkey",
          layoutZh: "补充条目",
          layoutEn: "Final entries",
          noteZh: "环面参数、网格细分和 Suzanne 测试模型是最后三个独立入口。",
          noteEn: "Torus dimensions, grid subdivisions and the Suzanne test object close the list.",
          bounds: {
            desktop: {
              topPct: 69.7944,
              heightPct: 27.1525
            },
            mobile: {
              topPct: 69.8375,
              heightPct: 27.4219
            }
          }
        },
        {
          index: "06",
          nameZh: "相邻篇目与署名",
          nameEn: "Paging and credits",
          layoutZh: "页末入口",
          layoutEn: "Doc footer",
          noteZh: "前后章节并列，版本、来源与文档许可集中留在页尾。",
          noteEn: "Previous and next reading links sit before the documentation credit and license links.",
          bounds: {
            desktop: {
              topPct: 96.9469,
              heightPct: 3.0531
            },
            mobile: {
              topPct: 97.2594,
              heightPct: 2.7406
            }
          }
        }
      ]
    },
    {
      id: "surfaces",
      titleZh: "曲面入门",
      titleEn: "NURBS Surfaces",
      path: "/manual/en/4.5/modeling/surfaces/introduction.html",
      url: "https://docs.blender.org/manual/en/4.5/modeling/surfaces/introduction.html",
      desktopImg: "/catalog/blender/pages/surfaces-desktop.jpg",
      mobileImg: "/catalog/blender/pages/surfaces-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "曲面入门首屏",
          nameEn: "Surface introduction hero",
          layoutZh: "曲面示意",
          layoutEn: "Surface specimen",
          noteZh: "把 NURBS 曲面和控制网格放在概念说明中，先给整体关系。",
          noteEn: "The NURBS specimen shows its control grid in the context of the introduction.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 66.7712
            },
            mobile: {
              topPct: 0.0,
              heightPct: 63.9191
            }
          }
        },
        {
          index: "02",
          nameZh: "视图中的控制网格",
          nameEn: "Visualization",
          layoutZh: "显示说明",
          layoutEn: "Display notes",
          noteZh: "单列说明控制点在不同显示状态下的表现。",
          noteEn: "A separate section explains how control points are presented in the viewport.",
          bounds: {
            desktop: {
              topPct: 66.7712,
              heightPct: 11.4106
            },
            mobile: {
              topPct: 63.9191,
              heightPct: 13.1675
            }
          }
        },
        {
          index: "03",
          nameZh: "格式转换",
          nameEn: "Conversion",
          layoutZh: "转换说明",
          layoutEn: "Conversion notes",
          noteZh: "转换篇幅较短，独立成节避免混入概念定义。",
          noteEn: "A short standalone section separates conversion from the introductory definition.",
          bounds: {
            desktop: {
              topPct: 78.1818,
              heightPct: 12.4138
            },
            mobile: {
              topPct: 77.0866,
              heightPct: 13.9969
            }
          }
        },
        {
          index: "04",
          nameZh: "相邻篇目与署名",
          nameEn: "Paging and credits",
          layoutZh: "页末入口",
          layoutEn: "Doc footer",
          noteZh: "前后章节并列，版本、来源与文档许可集中留在页尾。",
          noteEn: "Previous and next reading links sit before the documentation credit and license links.",
          bounds: {
            desktop: {
              topPct: 90.5956,
              heightPct: 9.4044
            },
            mobile: {
              topPct: 91.0835,
              heightPct: 8.9165
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "structure",
      index: "01",
      nameZh: "结构导入",
      nameEn: "Mesh overview",
      selector: "section#mesh-structure",
      bbox: "1440 × 511px @ y=0px",
      img: "/catalog/blender/sections/01-structure.jpg",
      noteZh: "在读者进入参数前先给带文字标记的结构图。",
      noteEn: "A labeled structural diagram anchors the introduction."
    },
    {
      id: "vertices",
      index: "02",
      nameZh: "顶点与立方体",
      nameEn: "Vertices and cube",
      selector: "section#vertices",
      bbox: "1440 × 732px @ y=511px",
      img: "/catalog/blender/sections/02-vertices.jpg",
      noteZh: "用字母标注区分顶点和对象原点。",
      noteEn: "Lettered callouts distinguish a vertex from the object origin."
    },
    {
      id: "faces",
      index: "03",
      nameZh: "面结构",
      nameEn: "Face structure",
      selector: "section#faces",
      bbox: "1440 × 388px @ y=1243px",
      img: "/catalog/blender/sections/03-faces.jpg",
      noteZh: "用短段落逐项解释面和常见多边形。",
      noteEn: "Short paragraphs explain faces and common polygon types."
    },
    {
      id: "normals",
      index: "04",
      nameZh: "法线示例",
      nameEn: "Illustrated normals",
      selector: "section#normals",
      bbox: "1440 × 850px @ y=1631px",
      img: "/catalog/blender/sections/04-normals.jpg",
      noteZh: "保留环面模型的法线示例和配套图注。",
      noteEn: "A torus specimen and caption illustrate normal directions."
    },
    {
      id: "topology",
      index: "05",
      nameZh: "循环线拓扑",
      nameEn: "Loop topology",
      selector: "section#topology",
      bbox: "1440 × 850px @ y=4206px",
      img: "/catalog/blender/sections/05-topology.jpg",
      noteZh: "并置多个网格视图说明循环线。",
      noteEn: "Adjacent mesh views make the different loops comparable."
    }
  ],
  measuredColors: [
    {
      roleZh: "主画布",
      roleEn: "Page canvas",
      cssVar: "--color-background-primary",
      hex: "#131416",
      share: "Computed dark-theme variable"
    },
    {
      roleZh: "章节侧栏",
      roleEn: "Sidebar surface",
      cssVar: "--color-sidebar-background",
      hex: "#1A1C1E",
      share: "Computed dark-theme variable"
    },
    {
      roleZh: "主要文字",
      roleEn: "Primary text",
      cssVar: "--color-foreground-primary",
      hex: "#CFD0D0",
      share: "Computed dark-theme variable"
    },
    {
      roleZh: "次级文字",
      roleEn: "Secondary text",
      cssVar: "--color-foreground-secondary",
      hex: "#9CA0A5",
      share: "Computed dark-theme variable"
    },
    {
      roleZh: "分隔细线",
      roleEn: "Hairline border",
      cssVar: "--color-background-border",
      hex: "#303335",
      share: "Computed dark-theme variable"
    },
    {
      roleZh: "链接蓝色",
      roleEn: "Link blue",
      cssVar: "--color-brand-content",
      hex: "#5CA5FF",
      share: "Computed dark-theme variable"
    },
    {
      roleZh: "悬停底色",
      roleEn: "Hover surface",
      cssVar: "--color-background-hover",
      hex: "#1E2124",
      share: "Computed dark-theme variable"
    }
  ],
  measuredTypography: [
    {
      level: "Page title",
      detectedFamily: "System sans-serif",
      freeAlternative: "Inter",
      size: "32px",
      weight: "700",
      lineHeight: "40px",
      tracking: "normal",
      cssSnippet: "font: 700 32px/40px system-ui, sans-serif;"
    },
    {
      level: "Section title",
      detectedFamily: "System sans-serif",
      freeAlternative: "Inter",
      size: "24px",
      weight: "700",
      lineHeight: "30px",
      tracking: "normal",
      cssSnippet: "font: 700 24px/30px system-ui, sans-serif;"
    },
    {
      level: "Article body",
      detectedFamily: "System sans-serif",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px",
      tracking: "normal",
      cssSnippet: "font: 400 16px/24px system-ui, sans-serif;"
    },
    {
      level: "Sidebar search",
      detectedFamily: "System sans-serif",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "18.4px",
      tracking: "normal",
      cssSnippet: "font: 400 16px/18.4px system-ui, sans-serif;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "侧栏检索",
      targetEn: "Sidebar search",
      radius: "0px",
      border: "mixed borders",
      shadow: "none",
      extra: "240 × 36px; padding 8px 8px 8px 40px.",
      cssSnippet: "border-radius: 0px; padding: 8px 8px 8px 40px;"
    },
    {
      targetZh: "环面图示",
      targetEn: "Torus figure",
      radius: "3.2px",
      border: "0px none rgb(207, 208, 208)",
      shadow: "none",
      extra: "736 × 269px; padding 0px 0px 8px.",
      cssSnippet: "border-radius: 3.2px; padding: 0px 0px 8px;"
    },
    {
      targetZh: "上下篇入口",
      targetEn: "Article pager",
      radius: "0px",
      border: "0px none rgb(207, 208, 208)",
      shadow: "none",
      extra: "736 × 32px; padding 0px.",
      cssSnippet: "border-radius: 0px; padding: 0px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "侧栏手册标题",
      targetEn: "Sidebar brand link",
      restBg: "transparent",
      restBorder: "0px none rgb(92, 165, 255)",
      restColor: "#5CA5FF",
      hoverBg: "transparent",
      hoverBorder: "0px none rgb(92, 165, 255)",
      hoverColor: "#5CA5FF",
      transition: "all",
      cssSnippet: ".sidebar-brand:hover { text-decoration-color: #666666; }"
    },
    {
      targetZh: "正文交叉引用",
      targetEn: "Inline reference",
      restBg: "transparent",
      restBorder: "0px none rgb(92, 165, 255)",
      restColor: "#5CA5FF",
      hoverBg: "transparent",
      hoverBorder: "0px none rgb(92, 165, 255)",
      hoverColor: "#5CA5FF",
      transition: "all",
      cssSnippet: "article a.reference.internal:hover { text-decoration-color: #666666; }"
    }
  ]
};
