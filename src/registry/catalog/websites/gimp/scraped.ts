import type { CatalogScrapedData } from "@/core/design-md";

export const gimpScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-24",
  containerMaxWidth:
    "672px desktop prose; 979.22px citation block; 351px phone prose and citation block",
  pages: [
    {
      id: "home",
      titleZh: "用选区画心形",
      titleEn: "Heart Shape tutorial",
      path: "/tutorials/community/Heart_Shape/",
      url: "https://www.gimp.org/tutorials/community/Heart_Shape/",
      desktopImg: "/catalog/gimp/pages/home-desktop.jpg",
      mobileImg: "/catalog/gimp/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "网站导航",
          nameEn: "Site navigation",
          layoutZh: "横向导航",
          layoutEn: "Nav strip",
          noteZh: "深青色桌面导航在小屏切换成五个图标入口，下面才开始标题。",
          noteEn:
            "The deep teal desktop menu gives way to five compact phone links; the title begins below it.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 0.5078
            },
            mobile: {
              topPct: 0.0,
              heightPct: 0.5723
            }
          }
        },
        {
          index: "02",
          nameZh: "教程开篇",
          nameEn: "Tutorial opening",
          layoutZh: "标题导读",
          layoutEn: "Title and intent",
          noteZh: "教程标题之后用一句话说明目标：通过选区画心，不先展示商业软件宣传。",
          noteEn:
            "A short statement after the title identifies the exercise: construct a heart with selections.",
          bounds: {
            desktop: {
              topPct: 0.5078,
              heightPct: 2.9383
            },
            mobile: {
              topPct: 0.5723,
              heightPct: 2.4623
            }
          }
        },
        {
          index: "03",
          nameZh: "准备画布",
          nameEn: "Prepare the canvas",
          layoutZh: "步骤图解",
          layoutEn: "Setup sequence",
          noteZh: "两步各配一张对话框截图，先建 400×400 画布，再建透明层。",
          noteEn:
            "Two dialog images document the initial 400×400 canvas and the transparent layer.",
          bounds: {
            desktop: {
              topPct: 3.4461,
              heightPct: 17.0386
            },
            mobile: {
              topPct: 3.0346,
              heightPct: 14.0469
            }
          }
        },
        {
          index: "04",
          nameZh: "建立轮廓",
          nameEn: "Build the silhouette",
          layoutZh: "图文步骤",
          layoutEn: "Shape sequence",
          noteZh: "红圆、矩形与合并图层按操作顺序排列；没有截图的步骤保持短段落。",
          noteEn:
            "A red circle, a rectangle and the merged layer appear in sequence. Steps without figures remain short text.",
          bounds: {
            desktop: {
              topPct: 20.4847,
              heightPct: 26.6935
            },
            mobile: {
              topPct: 17.0815,
              heightPct: 25.131
            }
          }
        },
        {
          index: "05",
          nameZh: "旋转与翻转",
          nameEn: "Rotate and flip",
          layoutZh: "纵向图列",
          layoutEn: "Image sequence",
          noteZh: "旋转对话框、复制图层面板和翻转后的画布分开呈现，保持控件与结果的对照。",
          noteEn:
            "Separate figures show the rotation dialog, duplicated layers and the flipped canvas, distinguishing controls from results.",
          bounds: {
            desktop: {
              topPct: 47.1782,
              heightPct: 22.9777
            },
            mobile: {
              topPct: 42.2125,
              heightPct: 21.6116
            }
          }
        },
        {
          index: "06",
          nameZh: "对齐与收尾",
          nameEn: "Align and finish",
          layoutZh: "前后对照",
          layoutEn: "Result sequence",
          noteZh: "底端对齐后合并图层，最后一幅红心画布下面保留原教程许可。",
          noteEn:
            "Align the bottom points, merge the layers and read the license below the final heart.",
          bounds: {
            desktop: {
              topPct: 70.1559,
              heightPct: 23.7122
            },
            mobile: {
              topPct: 63.8241,
              heightPct: 20.7582
            }
          }
        },
        {
          index: "07",
          nameZh: "公共页尾",
          nameEn: "Site footer",
          layoutZh: "分组索引",
          layoutEn: "Link groups",
          noteZh:
            "页尾与导航使用相同深青背景。宽屏横排项目与帮助入口，小屏按组上下排列；许可留到最底。",
          noteEn:
            "The footer repeats the deep teal masthead color. Project and help links group across desktop and stack on a phone, before the license line.",
          bounds: {
            desktop: {
              topPct: 93.8681,
              heightPct: 6.1319
            },
            mobile: {
              topPct: 84.5823,
              heightPct: 15.4177
            }
          }
        }
      ]
    },
    {
      id: "identity",
      titleZh: "GIMP 图像与项目引用",
      titleEn: "Citing GIMP and linking",
      path: "/about/linking.html",
      url: "https://www.gimp.org/about/linking.html",
      desktopImg: "/catalog/gimp/pages/identity-desktop.jpg",
      mobileImg: "/catalog/gimp/pages/identity-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "网站导航",
          nameEn: "Site navigation",
          layoutZh: "横向导航",
          layoutEn: "Nav strip",
          noteZh: "深青色桌面导航在小屏切换成五个图标入口，下面才开始标题。",
          noteEn:
            "The deep teal desktop menu gives way to five compact phone links; the title begins below it.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 1.2546
            },
            mobile: {
              topPct: 0.0,
              heightPct: 1.084
            }
          }
        },
        {
          index: "02",
          nameZh: "引用目录",
          nameEn: "Citation contents",
          layoutZh: "锚点清单",
          layoutEn: "Anchored contents",
          noteZh: "导读下有四个短链接，分别跳转到页面、图像、吉祥物与研究引用。",
          noteEn:
            "Four short links jump to page links, image reuse, the mascot and research citation.",
          bounds: {
            desktop: {
              topPct: 1.2546,
              heightPct: 9.736
            },
            mobile: {
              topPct: 1.084,
              heightPct: 7.7736
            }
          }
        },
        {
          index: "03",
          nameZh: "官网链接",
          nameEn: "Linking to pages",
          layoutZh: "短段正文",
          layoutEn: "Short prose",
          noteZh: "两段说明把官方网站稳定入口放在深链接之前。",
          noteEn: "Two paragraphs distinguish a durable homepage link from deeper references.",
          bounds: {
            desktop: {
              topPct: 10.9906,
              heightPct: 10.1105
            },
            mobile: {
              topPct: 8.8576,
              heightPct: 8.547
            }
          }
        },
        {
          index: "04",
          nameZh: "图像授权",
          nameEn: "Image reuse",
          layoutZh: "说明列表",
          layoutEn: "Guidance list",
          noteZh: "项目说明哪些材料可以转载、怎样署名，以及旧教程可能有不同许可。",
          noteEn:
            "The project distinguishes reusable images, attribution expectations and exceptions in older tutorials.",
          bounds: {
            desktop: {
              topPct: 21.1011,
              heightPct: 20.5368
            },
            mobile: {
              topPct: 17.4046,
              heightPct: 19.0477
            }
          }
        },
        {
          index: "05",
          nameZh: "吉祥物说明",
          nameEn: "Wilber identity",
          layoutZh: "图文对照",
          layoutEn: "Image and credit",
          noteZh: "当前版本的 Wilber 独立列出作者、矢量来源和许可，画面保留在指南上下文内。",
          noteEn:
            "The current Wilber has its own author, vector source and license. Its illustration remains inside the guide.",
          bounds: {
            desktop: {
              topPct: 41.6379,
              heightPct: 15.1976
            },
            mobile: {
              topPct: 36.4523,
              heightPct: 12.7519
            }
          }
        },
        {
          index: "06",
          nameZh: "研究引用",
          nameEn: "Research citation",
          layoutZh: "正文与代码",
          layoutEn: "Prose and code",
          noteZh: "软件名称和版本的要点之后，宽于正文的等宽块给出 BibTeX 示例；手机收回正文列宽。",
          noteEn:
            "After a brief list, a monospaced BibTeX example is wider than the desktop prose and fits the phone column.",
          bounds: {
            desktop: {
              topPct: 56.8355,
              heightPct: 28.0079
            },
            mobile: {
              topPct: 49.2042,
              heightPct: 21.6024
            }
          }
        },
        {
          index: "07",
          nameZh: "公共页尾",
          nameEn: "Site footer",
          layoutZh: "分组索引",
          layoutEn: "Link groups",
          noteZh:
            "页尾与导航使用相同深青背景。宽屏横排项目与帮助入口，小屏按组上下排列；许可留到最底。",
          noteEn:
            "The footer repeats the deep teal masthead color. Project and help links group across desktop and stack on a phone, before the license line.",
          bounds: {
            desktop: {
              topPct: 84.8434,
              heightPct: 15.1566
            },
            mobile: {
              topPct: 70.8066,
              heightPct: 29.1934
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "circle",
      index: "01",
      nameZh: "圆形选区",
      nameEn: "Circle selection",
      selector: "/tutorials/community/Heart_Shape/, CSS y=1668–2281",
      bbox: "1440 × 613px",
      img: "/catalog/gimp/sections/01-circle.jpg",
      noteZh: "编号说明、椭圆工具提示与第一块红色画布完整连在一起。",
      noteEn: "The numbered instructions, ellipse tool and first red canvas remain in context."
    },
    {
      id: "rotate",
      index: "02",
      nameZh: "旋转角度",
      nameEn: "Rotation control",
      selector: "/tutorials/community/Heart_Shape/, CSS y=3841–4365",
      bbox: "1440 × 524px",
      img: "/catalog/gimp/sections/02-rotate.jpg",
      noteZh: "45° 对话框与步骤文字连续，避免将面板裁成纯素材。",
      noteEn: "The 45-degree dialog remains with the heading and explanation."
    },
    {
      id: "contents",
      index: "03",
      nameZh: "引用目录",
      nameEn: "Citation contents",
      selector: "/about/linking.html, CSS y=41–362",
      bbox: "1440 × 321px",
      img: "/catalog/gimp/sections/03-contents.jpg",
      noteZh: "导读下有四个短链接，分别跳转到页面、图像、吉祥物与研究引用。",
      noteEn: "Four short links jump to page links, image reuse, the mascot and research citation."
    },
    {
      id: "wilber",
      index: "04",
      nameZh: "标志署名",
      nameEn: "Mascot attribution",
      selector: "/about/linking.html, CSS y=1372–1873",
      bbox: "1440 × 501px",
      img: "/catalog/gimp/sections/04-wilber.jpg",
      noteZh: "当前版本的 Wilber 独立列出作者、矢量来源和许可，画面保留在指南上下文内。",
      noteEn:
        "The current Wilber has its own author, vector source and license. Its illustration remains inside the guide."
    },
    {
      id: "citation-code",
      index: "05",
      nameZh: "引用代码",
      nameEn: "Citation code",
      selector: "/about/linking.html, CSS y=2406–2700",
      bbox: "1440 × 294px",
      img: "/catalog/gimp/sections/05-citation-code.jpg",
      noteZh: "源页面的 BibTeX 范例是固定宽度字形的独立区域。",
      noteEn: "The original BibTeX example occupies its own monospaced block."
    }
  ],
  measuredColors: [
    {
      roleZh: "画布白",
      roleEn: "Canvas",
      cssVar: "UIFino alias (measured): canvas",
      hex: "#FFFFFF",
      share: "77.0197%"
    },
    {
      roleZh: "导航深青",
      roleEn: "Masthead teal",
      cssVar: "UIFino alias (measured): masthead-teal",
      hex: "#0E2426",
      share: "1.9321%"
    },
    {
      roleZh: "正文灰",
      roleEn: "Body ink",
      cssVar: "UIFino alias (measured): body-ink",
      hex: "#555555",
      share: "0.4871%"
    },
    {
      roleZh: "链接蓝",
      roleEn: "Article link",
      cssVar: "UIFino alias (measured): article-link",
      hex: "#497BAD",
      share: "0.0000%"
    },
    {
      roleZh: "菜单浅灰",
      roleEn: "Menu text",
      cssVar: "UIFino alias (measured): menu-text",
      hex: "#ECF0F1",
      share: "0.0329%"
    },
    {
      roleZh: "页尾橙",
      roleEn: "Footer link",
      cssVar: "UIFino alias (measured): footer-link",
      hex: "#F57900",
      share: "0.0049%"
    },
    {
      roleZh: "版权浅灰",
      roleEn: "Footer ink",
      cssVar: "UIFino alias (measured): footer-ink",
      hex: "#C0C0C0",
      share: "0.0017%"
    }
  ],
  measuredTypography: [
    {
      level: "Desktop title",
      detectedFamily: "Questrial",
      freeAlternative: "Inter",
      size: "32.64px",
      weight: "400",
      lineHeight: "42.432px",
      tracking: "normal",
      cssSnippet: "font: 400 32.64px/42.432px 'Questrial';"
    },
    {
      level: "Phone title",
      detectedFamily: "Questrial",
      freeAlternative: "Inter",
      size: "27.2px",
      weight: "400",
      lineHeight: "35.36px",
      tracking: "normal",
      cssSnippet: "font: 400 27.2px/35.36px 'Questrial';"
    },
    {
      level: "Reading copy",
      detectedFamily: "Open Sans",
      freeAlternative: "Inter",
      size: "19.2px",
      weight: "400",
      lineHeight: "28.8px",
      tracking: "normal",
      cssSnippet: "font: 400 19.2px/28.8px 'Open Sans';"
    },
    {
      level: "BibTeX block",
      detectedFamily: "monospace",
      freeAlternative: "IBM Plex Mono",
      size: "19.2px",
      weight: "400",
      lineHeight: "28.8px",
      tracking: "normal",
      cssSnippet: "font: 400 19.2px/28.8px 'monospace';"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "桌面菜单",
      targetEn: "Desktop menu",
      radius: "0px",
      border: "0px none rgb(85, 85, 85)",
      shadow: "none",
      extra: "1440 × 41.34 CSS px; padding 9.6px",
      cssSnippet: "width: 1440px; padding: 9.6px; border-radius: 0px;"
    },
    {
      targetZh: "手机入口",
      targetEn: "Phone strip",
      radius: "0px",
      border: "0px none rgb(85, 85, 85)",
      shadow: "rgba(0, 0, 0, 0.85) 0px -10px 10px 10px",
      extra: "390 × 44.39 CSS px; padding 0px",
      cssSnippet: "width: 390px; padding: 0px; border-radius: 0px;"
    },
    {
      targetZh: "引用块",
      targetEn: "Citation block",
      radius: "0px",
      border: "0px none rgb(85, 85, 85)",
      shadow: "none",
      extra: "979.22 × 293.72 CSS px; padding 0px",
      cssSnippet: "width: 979.22px; padding: 0px; border-radius: 0px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "菜单新闻",
      targetEn: "Menu news",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "rgb(236, 240, 241)",
      restColor: "rgb(236, 240, 241)",
      hoverBg: "rgba(0, 0, 0, 0)",
      hoverBorder: "rgb(236, 240, 241)",
      hoverColor: "rgb(236, 240, 241)",
      transition: "all",
      cssSnippet:
        'a[href="/news/"]:hover { text-decoration-line: underline; color: rgb(236, 240, 241); }'
    },
    {
      targetZh: "页尾入口",
      targetEn: "Footer link",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "rgb(245, 245, 245)",
      restColor: "rgb(245, 245, 245)",
      hoverBg: "rgba(0, 0, 0, 0)",
      hoverBorder: "rgb(245, 245, 245)",
      hoverColor: "rgb(245, 245, 245)",
      transition: "all",
      cssSnippet: "footer a:hover { text-decoration-line: underline; color: rgb(245, 245, 245); }"
    }
  ]
};
