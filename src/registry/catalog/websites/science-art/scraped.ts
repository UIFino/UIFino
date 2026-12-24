import type { CatalogScrapedData } from "@/core/design-md";
export const scienceArtScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-24",
  containerMaxWidth: "Directory max 1400 CSS px (four 320px desktop cards; 350px mobile card); Bézier canvas 1440px/390px; Life square 660px/300px.",
  pages: [
    {
      id: "home",
      titleZh: "科学互动模块目录",
      titleEn: "Science module directory",
      path: "/science-art/",
      url: "https://hyfaust.xyz/science-art/",
      desktopImg: "/catalog/science-art/pages/home-desktop.jpg",
      mobileImg: "/catalog/science-art/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "主视觉首屏",
          nameEn: "Gradient title hero",
          layoutZh: "居中标题",
          layoutEn: "Centered title",
          noteZh: "不是站点导航栏：主视觉由居中文字与副标题组成。原生深蓝渐变，桌面190px、手机172px，字距8px。",
          noteEn: "This is not global navigation: a centered title and subtitle form the blue-gradient hero, 190px desktop and 172px mobile, with 8px title tracking.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 8.57788
            },
            mobile: {
              topPct: 0.0,
              heightPct: 2.46066
            }
          }
        },
        {
          index: "02",
          nameZh: "学科筛选区",
          nameEn: "Discipline filters",
          layoutZh: "胶囊换行",
          layoutEn: "Filter pills",
          noteZh: "七项分类胶囊，桌面一行，手机真实三行，10px 间距，未隐藏任何分类。",
          noteEn: "Seven native filter pills; one desktop row becomes three actual mobile rows with 10px gaps. No category is hidden.",
          bounds: {
            desktop: {
              topPct: 8.57788,
              heightPct: 3.79232
            },
            mobile: {
              topPct: 2.46066,
              heightPct: 2.7181699999999998
            }
          }
        },
        {
          index: "03",
          nameZh: "目录前十二项",
          nameEn: "Directory first 12",
          layoutZh: "响应卡阵",
          layoutEn: "Responsive cards",
          noteZh: "前十二个入口从分形到路径查找，桌面三行四列，手机12张单列；分界取第13卡真实顶部。",
          noteEn: "The first twelve entries run from fractals to pathfinding. Three desktop rows become twelve mobile cards; the boundary precedes card 13.",
          bounds: {
            desktop: {
              topPct: 12.3702,
              heightPct: 29.71431
            },
            mobile: {
              topPct: 5.17883,
              heightPct: 35.37464
            }
          }
        },
        {
          index: "04",
          nameZh: "目录后十九项",
          nameEn: "Directory final 19",
          layoutZh: "连续名录",
          layoutEn: "Continued catalog",
          noteZh: "从生命游戏到光子晶体带隙，保留后19卡和原生末行留白；原站目录仅列声波工具，未打开或执行它。",
          noteEn: "The final 19 entries run from Game of Life to photonic crystal bands, including native grid-end whitespace. The sound tool is only listed, never opened or run.",
          bounds: {
            desktop: {
              topPct: 42.08451,
              heightPct: 53.188489999999994
            },
            mobile: {
              topPct: 40.55347,
              heightPct: 57.945280000000004
            }
          }
        },
        {
          index: "05",
          nameZh: "真实页脚",
          nameEn: "Native footer",
          layoutZh: "居中署名",
          layoutEn: "Centered credit",
          noteZh: "原站底部一行Science Art署名，保留40px上下内距和细边。",
          noteEn: "One native Science Art footer credit, with 40px vertical padding and a thin rule.",
          bounds: {
            desktop: {
              topPct: 95.273,
              heightPct: 4.727000000000004
            },
            mobile: {
              topPct: 98.49875,
              heightPct: 1.5012499999999989
            }
          }
        }
      ]
    },
    {
      id: "bezier",
      titleZh: "贝塞尔曲线编辑器",
      titleEn: "Bézier curve editor",
      path: "/science-art/modules/math/bezier/index.html",
      url: "https://hyfaust.xyz/science-art/modules/math/bezier/index.html",
      desktopImg: "/catalog/science-art/pages/bezier-desktop.jpg",
      mobileImg: "/catalog/science-art/pages/bezier-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "工作区首屏",
          nameEn: "Editor controls",
          layoutZh: "混合工具条",
          layoutEn: "Control group",
          noteZh: "返回、标题、阶数、t滑块与三枚按键共用弹性布局；桌面一行55px、手机三行147px，非独立全局导航。",
          noteEn: "Back, title, degree, slider and three buttons share a flexible control group: 55px desktop, 147px phone in three rows, not global navigation.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 6.11111
            },
            mobile: {
              topPct: 0.0,
              heightPct: 17.41706
            }
          }
        },
        {
          index: "02",
          nameZh: "真实曲线画布",
          nameEn: "Native Bézier canvas",
          layoutZh: "全宽画布",
          layoutEn: "Full-width canvas",
          noteZh: "原页三阶曲线、四个控制点和构造线；t=0.50 默认状态。两端画布原宽分别1440px、390px；角落提示属于画布叠层。",
          noteEn: "The native cubic curve, four control points and construction lines at default t=0.50. The actual canvas spans 1440px/390px; corner captions are part of its overlay.",
          bounds: {
            desktop: {
              topPct: 6.11111,
              heightPct: 93.88889
            },
            mobile: {
              topPct: 17.41706,
              heightPct: 82.58294000000001
            }
          }
        }
      ]
    },
    {
      id: "life",
      titleZh: "生命游戏网格",
      titleEn: "Game of Life grid",
      path: "/science-art/modules/algorithm/game-of-life/index.html",
      url: "https://hyfaust.xyz/science-art/modules/algorithm/game-of-life/index.html",
      desktopImg: "/catalog/science-art/pages/life-desktop.jpg",
      mobileImg: "/catalog/science-art/pages/life-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "游戏首屏",
          nameEn: "Simulation hero",
          layoutZh: "标题返回",
          layoutEn: "Title and back",
          noteZh: "左上固定返回、居中30px标题和13px介绍，手机说明自然两行；画面无账号或外部服务。",
          noteEn: "A fixed back link, centered 30px title and 13px caption; the description wraps to two lines on the phone. No account or external service.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 13.4133
            },
            mobile: {
              topPct: 0.0,
              heightPct: 16.82464
            }
          }
        },
        {
          index: "02",
          nameZh: "参数与控制",
          nameEn: "Simulation controls",
          layoutZh: "操作换行",
          layoutEn: "Wrapping controls",
          noteZh: "四个操作、两条100px滑块及数值标签，桌面单行，手机自然折行。橙色为模块自己的强调色，不混同目录蓝色。",
          noteEn: "Four actions and two 100px sliders with values; one desktop line wraps on phones. Orange is this module’s own accent, not the directory blue.",
          bounds: {
            desktop: {
              topPct: 13.4133,
              heightPct: 5.997820000000001
            },
            mobile: {
              topPct: 16.82464,
              heightPct: 13.388630000000003
            }
          }
        },
        {
          index: "03",
          nameZh: "预设与统计",
          nameEn: "Presets and counts",
          layoutZh: "胶囊计数",
          layoutEn: "Presets and counts",
          noteZh: "六枚原生预设与世代/存活两项统计，点击内建滑翔机后两端一致0代5细胞；未运行外部计算。",
          noteEn: "Six native presets and generation/live-cell counts. Selecting the built-in glider yields generation 0 and 5 cells on both screens; no external compute.",
          bounds: {
            desktop: {
              topPct: 19.41112,
              heightPct: 7.524539999999998
            },
            mobile: {
              topPct: 30.21327,
              heightPct: 11.966819999999998
            }
          }
        },
        {
          index: "04",
          nameZh: "格点画布",
          nameEn: "Native square canvas",
          layoutZh: "居中方格",
          layoutEn: "Centered grid",
          noteZh: "原生方格桌面660px、手机300px，真实居中排列。手机下方空白是原站min-height:100vh保留的工作区，不是加载失败。",
          noteEn: "The native centered grid is 660px square on desktop and 300px on phones. The dark space below it on mobile comes from the source minimum viewport height, not a failed load.",
          bounds: {
            desktop: {
              topPct: 26.93566,
              heightPct: 73.06434
            },
            mobile: {
              topPct: 42.18009,
              heightPct: 57.81991
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "title-filters",
      index: "01",
      nameZh: "标题与分类入口",
      nameEn: "Title and filters",
      selector: "https://hyfaust.xyz/science-art/: native CSS y=0–274",
      bbox: "1440 × 274px",
      img: "/catalog/science-art/sections/01-title-filters.jpg",
      noteZh: "真实渐变主视觉与七个完整筛选按钮，非通用导航栏。",
      noteEn: "The original gradient hero and seven complete filter pills, not a generic site navbar."
    },
    {
      id: "directory-first-12",
      index: "02",
      nameZh: "前十二张目录卡",
      nameEn: "First 12 directory cards",
      selector: "https://hyfaust.xyz/science-art/: native CSS y=274–932",
      bbox: "1440 × 658px",
      img: "/catalog/science-art/sections/02-directory-first-12.jpg",
      noteZh: "完整前三行12张科学入口卡，320px等列、20px间距，截在下一行之前。",
      noteEn: "The complete first three rows of twelve tool cards; 320px columns and 20px gaps, cut before the next row."
    },
    {
      id: "bezier-controls",
      index: "03",
      nameZh: "贝塞尔参数工具条",
      nameEn: "Bézier control group",
      selector: "https://hyfaust.xyz/science-art/modules/math/bezier/index.html: native CSS y=0–55",
      bbox: "1440 × 55px",
      img: "/catalog/science-art/sections/03-bezier-controls.jpg",
      noteZh: "源站返回、标题、阶数下拉、100px t滑块与三枚动作。",
      noteEn: "The native back action, title, degree selector, 100px t slider and three actions."
    },
    {
      id: "curve-canvas",
      index: "04",
      nameZh: "曲线交互画布",
      nameEn: "Interactive curve canvas",
      selector: "https://hyfaust.xyz/science-art/modules/math/bezier/index.html: native CSS y=55–900",
      bbox: "1440 × 845px",
      img: "/catalog/science-art/sections/04-curve-canvas.jpg",
      noteZh: "实际三阶贝塞尔曲线、四个控制点、构造线和角落提示，t=0.50。",
      noteEn: "The live cubic Bézier curve, four handles, construction lines and corner captions at t=0.50."
    },
    {
      id: "life-controls",
      index: "05",
      nameZh: "模块控制与预设",
      nameEn: "Life controls and presets",
      selector: "https://hyfaust.xyz/science-art/modules/algorithm/game-of-life/index.html: native CSS y=0–247",
      bbox: "1440 × 247px",
      img: "/catalog/science-art/sections/05-life-controls.jpg",
      noteZh: "真实六枚预设、两条滑块、四个动作及世代/存活指标。",
      noteEn: "Six native preset buttons, two sliders, four actions, and generation/live-cell counts."
    },
    {
      id: "life-grid",
      index: "06",
      nameZh: "原生方格画布",
      nameEn: "Native square grid",
      selector: "https://hyfaust.xyz/science-art/modules/algorithm/game-of-life/index.html: native CSS y=247–917",
      bbox: "1440 × 670px",
      img: "/catalog/science-art/sections/06-life-grid.jpg",
      noteZh: "660px画布居中，原站选择滑翔机后0代5个活细胞，保留其余真实空格。",
      noteEn: "A centered 660px canvas with five live cells at generation zero after selecting the native glider preset. Empty cells are genuine."
    }
  ],
  measuredColors: [
    {
      roleZh: "主画布",
      roleEn: "Main canvas",
      cssVar: "--bg-primary",
      hex: "#0A0A0F",
      share: "21.8883%"
    },
    {
      roleZh: "筛选底",
      roleEn: "Filter pill surface",
      cssVar: "--bg-secondary",
      hex: "#12121A",
      share: "0.9207%"
    },
    {
      roleZh: "目录卡面",
      roleEn: "Directory card surface",
      cssVar: "--bg-card",
      hex: "#1A1A2E",
      share: "62.0671%"
    },
    {
      roleZh: "主文字",
      roleEn: "Primary text",
      cssVar: "--text-primary",
      hex: "#E0E0E0",
      share: "0.4601%"
    },
    {
      roleZh: "副文字",
      roleEn: "Secondary text",
      cssVar: "--text-secondary",
      hex: "#A0A0A0",
      share: "0.5012%"
    },
    {
      roleZh: "分隔描边",
      roleEn: "Divider and outline",
      cssVar: "--border-color",
      hex: "#2A2A3E",
      share: "1.1379%"
    },
    {
      roleZh: "蓝色强调",
      roleEn: "Blue accent",
      cssVar: "--accent-blue",
      hex: "#4A9EFF",
      share: "0.0856%"
    },
    {
      roleZh: "紫色分类",
      roleEn: "Purple discipline accent",
      cssVar: "--accent-purple",
      hex: "#9B59B6",
      share: "0.0000%"
    }
  ],
  measuredTypography: [
    {
      level: "Directory H1 desktop",
      detectedFamily: "\"Segoe UI\", \"Microsoft YaHei\", sans-serif (Liberation Sans)",
      freeAlternative: "Inter",
      size: "48px",
      weight: "300",
      lineHeight: "normal",
      tracking: "8px",
      cssSnippet: "font: 300 48px/normal \"Segoe UI\", \"Microsoft YaHei\", sans-serif; letter-spacing: 8px;"
    },
    {
      level: "Directory H1 mobile",
      detectedFamily: "\"Segoe UI\", \"Microsoft YaHei\", sans-serif (Liberation Sans)",
      freeAlternative: "Inter",
      size: "32px",
      weight: "300",
      lineHeight: "normal",
      tracking: "8px",
      cssSnippet: "font: 300 32px/normal \"Segoe UI\", \"Microsoft YaHei\", sans-serif; letter-spacing: 8px;"
    },
    {
      level: "Directory subtitle",
      detectedFamily: "\"Segoe UI\", \"Microsoft YaHei\", sans-serif (Noto Sans CJK SC)",
      freeAlternative: "IBM Plex Sans",
      size: "17.6px",
      weight: "400",
      lineHeight: "normal",
      tracking: "2px",
      cssSnippet: "font: 400 17.6px/normal \"Segoe UI\", \"Microsoft YaHei\", sans-serif; letter-spacing: 2px;"
    },
    {
      level: "Module title (CJK)",
      detectedFamily: "\"Segoe UI\", \"Microsoft YaHei\", sans-serif (computed CJK stack)",
      freeAlternative: "IBM Plex Sans",
      size: "17.6px",
      weight: "500",
      lineHeight: "normal",
      tracking: "normal",
      cssSnippet: "font: 500 17.6px/normal \"Segoe UI\", \"Microsoft YaHei\", sans-serif; letter-spacing: normal;"
    },
    {
      level: "Module description",
      detectedFamily: "\"Segoe UI\", \"Microsoft YaHei\", sans-serif (computed CJK stack)",
      freeAlternative: "IBM Plex Sans",
      size: "13.6px",
      weight: "400",
      lineHeight: "20.4px",
      tracking: "normal",
      cssSnippet: "font: 400 13.6px/20.4px \"Segoe UI\", \"Microsoft YaHei\", sans-serif; letter-spacing: normal;"
    },
    {
      level: "Bézier title",
      detectedFamily: "\"Segoe UI\", \"Microsoft YaHei\", sans-serif (Noto Sans CJK SC)",
      freeAlternative: "IBM Plex Sans",
      size: "18px",
      weight: "600",
      lineHeight: "normal",
      tracking: "normal",
      cssSnippet: "font: 600 18px/normal \"Segoe UI\", \"Microsoft YaHei\", sans-serif; letter-spacing: normal;"
    },
    {
      level: "Life title",
      detectedFamily: "\"Segoe UI\", \"Microsoft YaHei\", sans-serif (Noto Sans CJK SC)",
      freeAlternative: "IBM Plex Sans",
      size: "30px",
      weight: "700",
      lineHeight: "normal",
      tracking: "normal",
      cssSnippet: "font: 700 30px/normal \"Segoe UI\", \"Microsoft YaHei\", sans-serif; letter-spacing: normal;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "目录卡片",
      targetEn: "Directory card",
      radius: "12px",
      border: "rgb(42, 42, 62); width 1px",
      shadow: "none",
      extra: "320.00 × 189.39 CSS px; padding 30px 20px",
      cssSnippet: "padding: 30px 20px; border-radius: 12px;"
    },
    {
      targetZh: "手机卡片",
      targetEn: "Mobile card",
      radius: "12px",
      border: "rgb(42, 42, 62); width 1px",
      shadow: "none",
      extra: "350.00 × 189.39 CSS px; padding 30px 20px",
      cssSnippet: "padding: 30px 20px; border-radius: 12px;"
    },
    {
      targetZh: "分类胶囊",
      targetEn: "Filter pill",
      radius: "25px",
      border: "rgb(74, 158, 255); width 1px",
      shadow: "none",
      extra: "70.00 × 43.00 CSS px; padding 10px 20px",
      cssSnippet: "padding: 10px 20px; border-radius: 25px;"
    },
    {
      targetZh: "贝塞尔返回",
      targetEn: "Bézier back action",
      radius: "6px",
      border: "rgba(74, 158, 255, 0.4); width 1px",
      shadow: "none",
      extra: "75.89 × 34.00 CSS px; padding 6px 14px",
      cssSnippet: "padding: 6px 14px; border-radius: 6px;"
    },
    {
      targetZh: "阶数选择器",
      targetEn: "Degree selector",
      radius: "4px",
      border: "rgba(74, 158, 255, 0.3); width 1px",
      shadow: "none",
      extra: "64.00 × 27.00 CSS px; padding 4px 8px",
      cssSnippet: "padding: 4px 8px; border-radius: 4px;"
    },
    {
      targetZh: "生命游戏外框",
      targetEn: "Life canvas frame",
      radius: "8px",
      border: "rgb(30, 30, 46); width 1px",
      shadow: "none",
      extra: "662.00 × 662.00 CSS px; padding 0px",
      cssSnippet: "padding: 0px; border-radius: 8px;"
    },
    {
      targetZh: "手机生命网格",
      targetEn: "Mobile Life frame",
      radius: "8px",
      border: "rgb(30, 30, 46); width 1px",
      shadow: "none",
      extra: "302.00 × 302.00 CSS px; padding 0px",
      cssSnippet: "padding: 0px; border-radius: 8px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "分类筛选",
      targetEn: "Category filter",
      restBg: "rgb(18, 18, 26)",
      restBorder: "rgb(42, 42, 62)",
      restColor: "rgb(160, 160, 160)",
      hoverBg: "rgb(18, 18, 26)",
      hoverBorder: "rgb(74, 158, 255)",
      hoverColor: "rgb(224, 224, 224)",
      transition: "0.3s",
      cssSnippet: ".nav-btn:hover { border-color: #4A9EFF; color: #E0E0E0; }"
    },
    {
      targetZh: "数学目录卡",
      targetEn: "Math module card",
      restBg: "rgb(26, 26, 46)",
      restBorder: "rgb(42, 42, 62)",
      restColor: "rgb(224, 224, 224)",
      hoverBg: "rgb(26, 26, 46)",
      hoverBorder: "rgb(155, 89, 182)",
      hoverColor: "rgb(224, 224, 224)",
      transition: "0.3s",
      cssSnippet: ".module-card[data-category=\"math\"]:hover { transform: translateY(-5px); border-color: #9B59B6; box-shadow: 0 8px 30px rgba(155,89,182,.2); }"
    },
    {
      targetZh: "贝塞尔返回",
      targetEn: "Bézier back action",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "rgba(74, 158, 255, 0.4)",
      restColor: "rgb(74, 158, 255)",
      hoverBg: "rgba(74, 158, 255, 0.15)",
      hoverBorder: "rgb(74, 158, 255)",
      hoverColor: "rgb(74, 158, 255)",
      transition: "0.2s",
      cssSnippet: ".back-btn:hover { background: rgba(74,158,255,.15); border-color: #4A9EFF; }"
    },
    {
      targetZh: "生命游戏返回",
      targetEn: "Life back action",
      restBg: "rgba(230, 126, 34, 0.15)",
      restBorder: "rgb(230, 126, 34)",
      restColor: "rgb(230, 126, 34)",
      hoverBg: "rgba(230, 126, 34, 0.35)",
      hoverBorder: "rgb(230, 126, 34)",
      hoverColor: "rgb(230, 126, 34)",
      transition: "background 0.2s",
      cssSnippet: ".back-btn:hover { background: rgba(230,126,34,.35); }"
    }
  ]
};
