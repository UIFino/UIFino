import type { CatalogScrapedData } from "@/core/design-md";
export const colorjsScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-24",
  containerMaxWidth:
    "Experiment grid: 1408px at 1440px, 358px at 390px; directory reading measure: 960px / 358px",
  pages: [
    {
      id: "home",
      titleZh: "黑字还是白字",
      titleEn: "Black or white?",
      path: "/blackwhite/",
      url: "https://apps.colorjs.io/blackwhite/",
      desktopImg: "/catalog/colorjs/pages/home-desktop.jpg",
      mobileImg: "/catalog/colorjs/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "对比主视觉",
          nameEn: "Contrast hero",
          layoutZh: "双色标题",
          layoutEn: "Split title",
          noteZh: "同一个标题把 Black 和 white 分别设为黑白，在青色底上直接提出问题。",
          noteEn: "Black and white words share one teal heading and state the question visually.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 6.2876
            },
            mobile: {
              topPct: 0.0,
              heightPct: 2.6531
            }
          }
        },
        {
          index: "02",
          nameZh: "对照设置",
          nameEn: "Contrast settings",
          layoutZh: "实验表单",
          layoutEn: "Control group",
          noteZh: "原生下拉、滑杆、勾选框和排序选项用一个图例包在一起。",
          noteEn:
            "One native fieldset groups an algorithm select, range input, changes checkbox and ordering select.",
          bounds: {
            desktop: {
              topPct: 6.2876,
              heightPct: 4.4655
            },
            mobile: {
              topPct: 2.6531,
              heightPct: 3.681
            }
          }
        },
        {
          index: "03",
          nameZh: "字色矩阵",
          nameEn: "Foreground matrix",
          layoutZh: "色样矩阵",
          layoutEn: "Sample matrix",
          noteZh: "从低明度到高明度排出 1,331 格；宽屏 50 行、窄屏 191 行。末行之后即到页底。",
          noteEn:
            "1,331 backgrounds run from dark to light across 50 desktop rows or 191 phone rows. The last samples end the page.",
          bounds: {
            desktop: {
              topPct: 10.7531,
              heightPct: 89.2469
            },
            mobile: {
              topPct: 6.3341,
              heightPct: 93.6659
            }
          }
        }
      ]
    },
    {
      id: "directory",
      titleZh: "颜色工具目录",
      titleEn: "Color Apps directory",
      path: "/",
      url: "https://apps.colorjs.io/",
      desktopImg: "/catalog/colorjs/pages/directory-desktop.jpg",
      mobileImg: "/catalog/colorjs/pages/directory-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "网站导航栏",
          nameEn: "Site navigation",
          layoutZh: "四项导航",
          layoutEn: "Four links",
          noteZh: "四个入口占同一行，手机仍保留四项。",
          noteEn: "Four links share one row on both screens.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 3.5573
            },
            mobile: {
              topPct: 0.0,
              heightPct: 2.821
            }
          }
        },
        {
          index: "02",
          nameZh: "工具目录开篇",
          nameEn: "Directory hero",
          layoutZh: "图标标题",
          layoutEn: "Brand lockup",
          noteZh: "项目原标与工具目录名并排；下面的简短说明交代工具和研究的用途。",
          noteEn:
            "The original mark sits next to the title. An introduction explains the collection before the first group.",
          bounds: {
            desktop: {
              topPct: 3.5573,
              heightPct: 23.0117
            },
            mobile: {
              topPct: 2.821,
              heightPct: 22.5885
            }
          }
        },
        {
          index: "03",
          nameZh: "常用工具",
          nameEn: "Working tools",
          layoutZh: "链接列表",
          layoutEn: "Tool index",
          noteZh: "八项依次列出，包括当前的对比工具。",
          noteEn: "Eight links include the contrast experiment documented here.",
          bounds: {
            desktop: {
              topPct: 26.569,
              heightPct: 25.2313
            },
            mobile: {
              topPct: 25.4095,
              heightPct: 20.0111
            }
          }
        },
        {
          index: "04",
          nameZh: "研究工具",
          nameEn: "Research apps",
          layoutZh: "嵌套清单",
          layoutEn: "Nested index",
          noteZh: "色域映射小组下有四条实验链接，此外还有三个独立项目。",
          noteEn: "Four experiments sit under gamut mapping alongside three other research tools.",
          bounds: {
            desktop: {
              topPct: 51.8003,
              heightPct: 25.232
            },
            mobile: {
              topPct: 45.4206,
              heightPct: 20.0118
            }
          }
        },
        {
          index: "05",
          nameZh: "外部项目",
          nameEn: "External project",
          layoutZh: "外部索引",
          layoutEn: "External link",
          noteZh: "最后一组只有一个外部猜色游戏入口；不展开第三方页面。",
          noteEn:
            "One external color-guessing game is referenced without displaying the external site.",
          bounds: {
            desktop: {
              topPct: 77.0323,
              heightPct: 11.2965
            },
            mobile: {
              topPct: 65.4324,
              heightPct: 8.9602
            }
          }
        },
        {
          index: "06",
          nameZh: "项目署名",
          nameEn: "Project credits",
          layoutZh: "署名页脚",
          layoutEn: "Credits footer",
          noteZh: "列出两名创始人、三名共同维护者与贡献者社区，链接在手机上垂直排列。",
          noteEn:
            "The creators, three co-maintainers and community are credited; the footer navigation becomes vertical on mobile.",
          bounds: {
            desktop: {
              topPct: 88.3288,
              heightPct: 11.6712
            },
            mobile: {
              topPct: 74.3926,
              heightPct: 25.6074
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "settings",
      index: "01",
      nameZh: "算法设置",
      nameEn: "Algorithm settings",
      selector: "/blackwhite/ · CSS y=0–229",
      bbox: "1440 × 229px",
      img: "/catalog/colorjs/sections/01-settings.jpg",
      noteZh: "原生下拉、滑杆、勾选框和排序选项用一个图例包在一起。",
      noteEn:
        "One native fieldset groups an algorithm select, range input, changes checkbox and ordering select."
    },
    {
      id: "dark-range",
      index: "02",
      nameZh: "暗部色样",
      nameEn: "Low-light samples",
      selector: "/blackwhite/ · CSS y=231–538",
      bbox: "1440 × 307px",
      img: "/catalog/colorjs/sections/02-dark-range.jpg",
      noteZh: "低明度的八行起始色样以白色 Text 展示。",
      noteEn: "The first eight low-light rows use white foreground labels."
    },
    {
      id: "middle-range",
      index: "03",
      nameZh: "字色差异",
      nameEn: "Foreground changes",
      selector: "/blackwhite/ · CSS y=1114–1421",
      bbox: "1440 × 307px",
      img: "/catalog/colorjs/sections/03-middle-range.jpg",
      noteZh: "橙色虚线与灰色外圈标记两种算法不同的选择。",
      noteEn: "A dashed orange outline and a gray outer ring distinguish foreground changes."
    },
    {
      id: "working-tools",
      index: "04",
      nameZh: "常用工具",
      nameEn: "Working tools",
      selector: "/ · CSS y=387–755",
      bbox: "1440 × 368px",
      img: "/catalog/colorjs/sections/04-working-tools.jpg",
      noteZh: "八项依次列出，包括当前的对比工具。",
      noteEn: "Eight links include the contrast experiment documented here."
    },
    {
      id: "research",
      index: "05",
      nameZh: "研究工具层次",
      nameEn: "Research hierarchy",
      selector: "/ · CSS y=755–1122",
      bbox: "1440 × 367px",
      img: "/catalog/colorjs/sections/05-research.jpg",
      noteZh: "色域映射小组下有四条实验链接，此外还有三个独立项目。",
      noteEn: "Four experiments sit under gamut mapping alongside three other research tools."
    }
  ],
  measuredColors: [
    {
      roleZh: "标题青",
      roleEn: "Heading teal",
      cssVar: "UIFino alias (measured): heading-teal",
      hex: "#40BFBF",
      share: "6.8838%"
    },
    {
      roleZh: "白色前景",
      roleEn: "White foreground",
      cssVar: "UIFino alias (measured): white-foreground",
      hex: "#FFFFFF",
      share: "19.2765%"
    },
    {
      roleZh: "黑色前景",
      roleEn: "Black foreground",
      cssVar: "UIFino alias (measured): black-foreground",
      hex: "#000000",
      share: "1.7569%"
    },
    {
      roleZh: "变更橙",
      roleEn: "Change outline",
      cssVar: "UIFino alias (measured): change-outline",
      hex: "#FFA500",
      share: "1.4149%"
    },
    {
      roleZh: "外圈灰",
      roleEn: "Change ring",
      cssVar: "UIFino alias (measured): change-ring",
      hex: "#666666",
      share: "4.2362%"
    },
    {
      roleZh: "设置边框",
      roleEn: "Fieldset line",
      cssVar: "UIFino alias (measured): fieldset-line",
      hex: "#E3E5E8",
      share: "0.1025%"
    },
    {
      roleZh: "目录链接",
      roleEn: "Directory link",
      cssVar: "UIFino alias (measured): directory-link",
      hex: "#308CE8",
      share: "0.0000%"
    }
  ],
  measuredTypography: [
    {
      level: "Experiment title",
      detectedFamily: "system-ui",
      freeAlternative: "Public Sans",
      size: "48px",
      weight: "700",
      lineHeight: "72px",
      tracking: "-1.44px",
      cssSnippet: "font: 700 48px/72px 'system-ui';"
    },
    {
      level: "Experiment controls",
      detectedFamily: "system-ui",
      freeAlternative: "Public Sans",
      size: "16px",
      weight: "400",
      lineHeight: "24px",
      tracking: "normal",
      cssSnippet: "font: 400 16px/24px 'system-ui';"
    },
    {
      level: "Directory title",
      detectedFamily: "Public Sans",
      freeAlternative: "Public Sans",
      size: "76.8px",
      weight: "700",
      lineHeight: "76.8px",
      tracking: "-2.304px",
      cssSnippet: "font: 700 76.8px/76.8px 'Public Sans';"
    },
    {
      level: "Directory group heading",
      detectedFamily: "Playfair Display",
      freeAlternative: "Playfair Display",
      size: "48px",
      weight: "900",
      lineHeight: "57.6px",
      tracking: "normal",
      cssSnippet: "font: 900 48px/57.6px 'Playfair Display';"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "桌面对照表单",
      targetEn: "Desktop fieldset",
      radius: "3.2px",
      border: "1px solid rgb(227, 229, 232)",
      shadow: "none",
      extra: "1404 × 64.59 CSS px; padding 5.6px 12px 10px; gap 32px",
      cssSnippet: "padding: 5.6px 12px 10px; border-radius: 3.2px;"
    },
    {
      targetZh: "手机对照表单",
      targetEn: "Phone fieldset",
      radius: "3.2px",
      border: "1px solid rgb(227, 229, 232)",
      shadow: "none",
      extra: "354 × 256.59 CSS px; padding 5.6px 12px 10px; gap 32px",
      cssSnippet: "padding: 5.6px 12px 10px; border-radius: 3.2px;"
    },
    {
      targetZh: "独立色样",
      targetEn: "Grid sample",
      radius: "1px",
      border: "0px none rgb(255, 255, 255)",
      shadow: "none",
      extra: "47.52 × 33.59 CSS px; padding 4.8px 8px; gap normal",
      cssSnippet: "padding: 4.8px 8px; border-radius: 1px;"
    },
    {
      targetZh: "宽屏导航",
      targetEn: "Desktop navigation",
      radius: "0px",
      border: "0px none rgb(0, 0, 0)",
      shadow: "none",
      extra: "960 × 51.83 CSS px; padding 0px; gap normal",
      cssSnippet: "padding: 0px; border-radius: 0px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "页首入口",
      targetEn: "Masthead link",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "rgba(0, 0, 0, 0)",
      restColor: "rgba(0, 0, 0, 0)",
      hoverBg: "rgba(0, 0, 0, 0)",
      hoverBorder: "rgb(255, 255, 255)",
      hoverColor: "rgb(255, 255, 255)",
      transition: "all",
      cssSnippet: "header nav a:hover { color: rgb(255, 255, 255); text-decoration: none; }"
    },
    {
      targetZh: "目录工具",
      targetEn: "Directory item",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "rgb(48, 140, 232)",
      restColor: "rgb(48, 140, 232)",
      hoverBg: "rgba(0, 0, 0, 0)",
      hoverBorder: "rgb(48, 140, 232)",
      hoverColor: "rgb(48, 140, 232)",
      transition: "all",
      cssSnippet: "main li a:hover { color: rgb(48, 140, 232); text-decoration: underline; }"
    },
    {
      targetZh: "页尾入口",
      targetEn: "Footer link",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "rgba(0, 0, 0, 0)",
      restColor: "rgba(0, 0, 0, 0)",
      hoverBg: "rgba(0, 0, 0, 0)",
      hoverBorder: "rgb(255, 255, 255)",
      hoverColor: "rgb(255, 255, 255)",
      transition: "all",
      cssSnippet: "footer nav a:hover { color: rgb(255, 255, 255); text-decoration: none; }"
    }
  ]
};
