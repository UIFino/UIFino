import type { CatalogScrapedData } from "@/core/design-md";
export const fontsourceScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-24",
  containerMaxWidth:
    "1312px at 1440px; record and glyphs width 342px at 390px; preview card 366px wide",
  pages: [
    {
      id: "home",
      titleZh: "字体元数据与来源",
      titleEn: "Typeface record",
      path: "/fonts/doto/about",
      url: "https://fontsource.org/fonts/doto/about",
      desktopImg: "/catalog/fontsource/pages/home-desktop.jpg",
      mobileImg: "/catalog/fontsource/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "网站顶栏",
          nameEn: "Site navigation",
          layoutZh: "站点入口",
          layoutEn: "Global bar",
          noteZh: "实测 72px 桌面与手机顶部，搜索和项目入口在小屏收起为菜单。",
          noteEn: "The 72px global bar collapses its search and links into a menu on mobile.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 2.3614
            },
            mobile: {
              topPct: 0.0,
              heightPct: 1.6312
            }
          }
        },
        {
          index: "02",
          nameZh: "字体记录摘要",
          nameEn: "Typeface heading",
          layoutZh: "字族摘要",
          layoutEn: "Family summary",
          noteZh: "回到结果、样式、家族和字重的摘要独立于下面的标签切换。",
          noteEn: "The return link, family name and weight summary precede the mode tabs.",
          bounds: {
            desktop: {
              topPct: 2.3614,
              heightPct: 5.06
            },
            mobile: {
              topPct: 1.6312,
              heightPct: 6.538
            }
          }
        },
        {
          index: "03",
          nameZh: "记录选项页签",
          nameEn: "Family tabs",
          layoutZh: "四个选项",
          layoutEn: "Four tabs",
          noteZh: "Preview、Glyphs、About、Get font 是同一字体记录的四个原生选项。",
          noteEn: "Four real tabs link the modes of the same font record.",
          bounds: {
            desktop: {
              topPct: 7.4214,
              heightPct: 1.7282
            },
            mobile: {
              topPct: 8.1692,
              heightPct: 1.1937
            }
          }
        },
        {
          index: "04",
          nameZh: "字体主介绍",
          nameEn: "Typeface overview",
          layoutZh: "图文双栏",
          layoutEn: "Story and facts",
          noteZh:
            "介绍与实际 Doto 字样在左，右侧对照作者、语言数、版本、用量及许可；手机纵向阅读。",
          noteEn:
            "Description and specimen share the page with author, coverage, revision, usage and license facts; the facts stack below on mobile.",
          bounds: {
            desktop: {
              topPct: 9.1496,
              heightPct: 17.7235
            },
            mobile: {
              topPct: 9.3629,
              heightPct: 22.8152
            }
          }
        },
        {
          index: "05",
          nameZh: "设计标签",
          nameEn: "Style tags",
          layoutZh: "三枚标签",
          layoutEn: "Tag strip",
          noteZh: "Awkward、Playful 与 Pixel 三枚标签来自项目，不是主观生成的推荐。",
          noteEn:
            "The three source tags are Awkward, Playful and Pixel, not invented recommendations.",
          bounds: {
            desktop: {
              topPct: 26.8731,
              heightPct: 3.7061
            },
            mobile: {
              topPct: 32.1781,
              heightPct: 3.942
            }
          }
        },
        {
          index: "06",
          nameZh: "字符与可变轴",
          nameEn: "Coverage and axes",
          layoutZh: "可查清单",
          layoutEn: "Search and axes",
          noteZh: "383 语言清单使用内部滚动，下方另显示 ROND 与 wght 的范围和默认值。",
          noteEn:
            "An internally scrollable 383-language list is followed by the measured ranges and defaults for ROND and wght.",
          bounds: {
            desktop: {
              topPct: 30.5792,
              heightPct: 31.0082
            },
            mobile: {
              topPct: 36.1201,
              heightPct: 24.1307
            }
          }
        },
        {
          index: "07",
          nameZh: "授权与署名",
          nameEn: "License record",
          layoutZh: "滚动正文",
          layoutEn: "License text",
          noteZh: "OFL 原文放在独立滚动框，署名先于法律文本。",
          noteEn: "Attribution precedes the original OFL text in its own scroll area.",
          bounds: {
            desktop: {
              topPct: 61.5874,
              heightPct: 22.5284
            },
            mobile: {
              topPct: 60.2508,
              heightPct: 16.797
            }
          }
        },
        {
          index: "08",
          nameZh: "文件溯源",
          nameEn: "Source provenance",
          layoutZh: "版本表格",
          layoutEn: "Revision table",
          noteZh: "供应方、文件数、格式和提交版本四列之后，保留源文件名与校验入口；手机改纵向。",
          noteEn:
            "Provider, file count, format and revision precede the file record and checksum action, stacking vertically on mobile.",
          bounds: {
            desktop: {
              topPct: 84.1158,
              heightPct: 13.532
            },
            mobile: {
              topPct: 77.0478,
              heightPct: 18.903
            }
          }
        },
        {
          index: "09",
          nameZh: "公共页尾",
          nameEn: "Site footer",
          layoutZh: "深色索引",
          layoutEn: "Footer links",
          noteZh: "页尾使用深蓝色并列导航与社群图标；手机链接分行。",
          noteEn: "The navy footer groups links and community icons, wrapping on a phone.",
          bounds: {
            desktop: {
              topPct: 97.6478,
              heightPct: 2.3522
            },
            mobile: {
              topPct: 95.9508,
              heightPct: 4.0492
            }
          }
        }
      ]
    },
    {
      id: "preview",
      titleZh: "Doto 实时试排",
      titleEn: "Live specimen",
      path: "/fonts/doto",
      url: "https://fontsource.org/fonts/doto",
      desktopImg: "/catalog/fontsource/pages/preview-desktop.jpg",
      mobileImg: "/catalog/fontsource/pages/preview-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "网站顶栏",
          nameEn: "Site navigation",
          layoutZh: "站点入口",
          layoutEn: "Global bar",
          noteZh: "实测 72px 桌面与手机顶部，搜索和项目入口在小屏收起为菜单。",
          noteEn: "The 72px global bar collapses its search and links into a menu on mobile.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 6.8311
            },
            mobile: {
              topPct: 0.0,
              heightPct: 5.3215
            }
          }
        },
        {
          index: "02",
          nameZh: "字体记录摘要",
          nameEn: "Typeface heading",
          layoutZh: "字族摘要",
          layoutEn: "Family summary",
          noteZh: "回到结果、样式、家族和字重的摘要独立于下面的标签切换。",
          noteEn: "The return link, family name and weight summary precede the mode tabs.",
          bounds: {
            desktop: {
              topPct: 6.8311,
              heightPct: 25.1309
            },
            mobile: {
              topPct: 5.3215,
              heightPct: 27.3688
            }
          }
        },
        {
          index: "03",
          nameZh: "记录选项页签",
          nameEn: "Family tabs",
          layoutZh: "四个选项",
          layoutEn: "Four tabs",
          noteZh: "Preview、Glyphs、About、Get font 是同一字体记录的四个原生选项。",
          noteEn: "Four real tabs link the modes of the same font record.",
          bounds: {
            desktop: {
              topPct: 31.962,
              heightPct: 4.9042
            },
            mobile: {
              topPct: 32.6903,
              heightPct: 3.8204
            }
          }
        },
        {
          index: "04",
          nameZh: "试排工作台",
          nameEn: "Preview workbench",
          layoutZh: "双栏工作台",
          layoutEn: "Split workbench",
          noteZh:
            "桌面把四种预览切换、语言及对齐置于样文上方，右侧检查器同屏；手机把检查器折叠到 Settings。",
          noteEn:
            "Four preview modes, language and alignment controls frame the sample. The adjacent desktop inspector becomes a Settings button on mobile.",
          bounds: {
            desktop: {
              topPct: 36.8662,
              heightPct: 56.2609
            },
            mobile: {
              topPct: 36.5107,
              heightPct: 50.258
            }
          }
        },
        {
          index: "05",
          nameZh: "公共页尾",
          nameEn: "Site footer",
          layoutZh: "深色索引",
          layoutEn: "Footer links",
          noteZh: "页尾使用深蓝色并列导航与社群图标；手机链接分行。",
          noteEn: "The navy footer groups links and community icons, wrapping on a phone.",
          bounds: {
            desktop: {
              topPct: 93.1271,
              heightPct: 6.8729
            },
            mobile: {
              topPct: 86.7687,
              heightPct: 13.2313
            }
          }
        }
      ]
    },
    {
      id: "glyphs",
      titleZh: "Doto 字形浏览器",
      titleEn: "Glyph explorer",
      path: "/fonts/doto/glyphs",
      url: "https://fontsource.org/fonts/doto/glyphs",
      desktopImg: "/catalog/fontsource/pages/glyphs-desktop.jpg",
      mobileImg: "/catalog/fontsource/pages/glyphs-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "网站顶栏",
          nameEn: "Site navigation",
          layoutZh: "站点入口",
          layoutEn: "Global bar",
          noteZh: "实测 72px 桌面与手机顶部，搜索和项目入口在小屏收起为菜单。",
          noteEn: "The 72px global bar collapses its search and links into a menu on mobile.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 5.5944
            },
            mobile: {
              topPct: 0.0,
              heightPct: 4.3321
            }
          }
        },
        {
          index: "02",
          nameZh: "字体记录摘要",
          nameEn: "Typeface heading",
          layoutZh: "字族摘要",
          layoutEn: "Family summary",
          noteZh: "回到结果、样式、家族和字重的摘要独立于下面的标签切换。",
          noteEn: "The return link, family name and weight summary precede the mode tabs.",
          bounds: {
            desktop: {
              topPct: 5.5944,
              heightPct: 11.9876
            },
            mobile: {
              topPct: 4.3321,
              heightPct: 17.364
            }
          }
        },
        {
          index: "03",
          nameZh: "记录选项页签",
          nameEn: "Family tabs",
          layoutZh: "四个选项",
          layoutEn: "Four tabs",
          noteZh: "Preview、Glyphs、About、Get font 是同一字体记录的四个原生选项。",
          noteEn: "Four real tabs link the modes of the same font record.",
          bounds: {
            desktop: {
              topPct: 17.582,
              heightPct: 4.094
            },
            mobile: {
              topPct: 21.6961,
              heightPct: 3.1703
            }
          }
        },
        {
          index: "04",
          nameZh: "字形检索面板",
          nameEn: "Glyph explorer",
          layoutZh: "矩阵与详情",
          layoutEn: "Grid and detail",
          noteZh:
            "317 字符由搜索与分类控制，桌面 14 列和详情区并排，手机 5 列且未选字符的详情提示置于网格之前。矩阵和分类栏均保留原生内部滚动。",
          noteEn:
            "Search and categories control the 317 characters. Desktop places fourteen columns beside a detail panel; mobile uses five columns and moves the unselected prompt above the grid. Both retain the source scroll regions.",
          bounds: {
            desktop: {
              topPct: 21.676,
              heightPct: 72.6993
            },
            mobile: {
              topPct: 24.8664,
              heightPct: 64.3923
            }
          }
        },
        {
          index: "05",
          nameZh: "公共页尾",
          nameEn: "Site footer",
          layoutZh: "深色索引",
          layoutEn: "Footer links",
          noteZh: "页尾使用深蓝色并列导航与社群图标；手机链接分行。",
          noteEn: "The navy footer groups links and community icons, wrapping on a phone.",
          bounds: {
            desktop: {
              topPct: 94.3753,
              heightPct: 5.6247
            },
            mobile: {
              topPct: 89.2587,
              heightPct: 10.7413
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "metadata",
      index: "01",
      nameZh: "字体与元数据",
      nameEn: "Specimen and facts",
      selector: "/fonts/doto/about · CSS y=279–819",
      bbox: "1440 × 540px",
      img: "/catalog/fontsource/sections/01-metadata.jpg",
      noteZh: "介绍与实际 Doto 字样在左，右侧对照作者、语言数、版本、用量及许可；手机纵向阅读。",
      noteEn:
        "Description and specimen share the page with author, coverage, revision, usage and license facts; the facts stack below on mobile."
    },
    {
      id: "coverage",
      index: "02",
      nameZh: "语言与可变轴",
      nameEn: "Coverage and axes",
      selector: "/fonts/doto/about · CSS y=932–1878",
      bbox: "1440 × 946px",
      img: "/catalog/fontsource/sections/02-coverage.jpg",
      noteZh: "383 语言清单使用内部滚动，下方另显示 ROND 与 wght 的范围和默认值。",
      noteEn:
        "An internally scrollable 383-language list is followed by the measured ranges and defaults for ROND and wght."
    },
    {
      id: "source",
      index: "03",
      nameZh: "文件溯源",
      nameEn: "Source provenance",
      selector: "/fonts/doto/about · CSS y=2565–2977",
      bbox: "1440 × 412px",
      img: "/catalog/fontsource/sections/03-source.jpg",
      noteZh: "供应方、文件数、格式和提交版本四列之后，保留源文件名与校验入口；手机改纵向。",
      noteEn:
        "Provider, file count, format and revision precede the file record and checksum action, stacking vertically on mobile."
    },
    {
      id: "workbench",
      index: "04",
      nameZh: "字体试排",
      nameEn: "Preview workbench",
      selector: "/fonts/doto · CSS y=389–982",
      bbox: "1440 × 593px",
      img: "/catalog/fontsource/sections/04-workbench.jpg",
      noteZh:
        "桌面把四种预览切换、语言及对齐置于样文上方，右侧检查器同屏；手机把检查器折叠到 Settings。",
      noteEn:
        "Four preview modes, language and alignment controls frame the sample. The adjacent desktop inspector becomes a Settings button on mobile."
    },
    {
      id: "matrix",
      index: "05",
      nameZh: "字形浏览",
      nameEn: "Glyph explorer",
      selector: "/fonts/doto/glyphs · CSS y=279–1215",
      bbox: "1440 × 936px",
      img: "/catalog/fontsource/sections/05-matrix.jpg",
      noteZh:
        "317 字符由搜索与分类控制，桌面 14 列和详情区并排，手机 5 列且未选字符的详情提示置于网格之前。矩阵和分类栏均保留原生内部滚动。",
      noteEn:
        "Search and categories control the 317 characters. Desktop places fourteen columns beside a detail panel; mobile uses five columns and moves the unselected prompt above the grid. Both retain the source scroll regions."
    }
  ],
  measuredColors: [
    {
      roleZh: "画布",
      roleEn: "Canvas",
      cssVar: "UIFino alias (measured): canvas",
      hex: "#FFFFFF",
      share: "93.2850%"
    },
    {
      roleZh: "页首底色",
      roleEn: "Header tint",
      cssVar: "UIFino alias (measured): header-tint",
      hex: "#F5F7F9",
      share: "3.1193%"
    },
    {
      roleZh: "深蓝墨色",
      roleEn: "Navy ink",
      cssVar: "UIFino alias (measured): navy-ink",
      hex: "#01112C",
      share: "0.8010%"
    },
    {
      roleZh: "次级文字",
      roleEn: "Muted text",
      cssVar: "UIFino alias (measured): muted-text",
      hex: "#52617A",
      share: "0.1278%"
    },
    {
      roleZh: "交互紫",
      roleEn: "Action violet",
      cssVar: "UIFino alias (measured): action-violet",
      hex: "#473EF6",
      share: "0.0483%"
    },
    {
      roleZh: "线条",
      roleEn: "Control border",
      cssVar: "UIFino alias (measured): control-border",
      hex: "#E1E3EC",
      share: "1.1327%"
    },
    {
      roleZh: "深灰蓝",
      roleEn: "Body copy",
      cssVar: "UIFino alias (measured): body-copy",
      hex: "#34435C",
      share: "0.1706%"
    }
  ],
  measuredTypography: [
    {
      level: "Record title",
      detectedFamily: "IBM Plex Sans Variable",
      freeAlternative: "IBM Plex Sans",
      size: "57.6px",
      weight: "600",
      lineHeight: "59.904px",
      tracking: "-2.304px",
      cssSnippet: "font-size: 57.6px; font-weight: 600; line-height: 59.904px;"
    },
    {
      level: "Reading copy",
      detectedFamily: "IBM Plex Sans Variable",
      freeAlternative: "IBM Plex Sans",
      size: "16px",
      weight: "400",
      lineHeight: "28px",
      tracking: "normal",
      cssSnippet: "font-size: 16px; font-weight: 400; line-height: 28px;"
    },
    {
      level: "Doto specimen",
      detectedFamily: "Fontsource Registry Preview 6f4fe7d37853 (Doto)",
      freeAlternative: "Silkscreen",
      size: "112px",
      weight: "600",
      lineHeight: "128.8px",
      tracking: "-4.48px",
      cssSnippet: "font-size: 112px; font-weight: 600; line-height: 128.8px;"
    },
    {
      level: "Glyph cell",
      detectedFamily: "Fontsource Registry Preview (Doto)",
      freeAlternative: "Silkscreen",
      size: "25px",
      weight: "400",
      lineHeight: "38.75px",
      tracking: "normal",
      cssSnippet: "font-size: 25px; font-weight: 400; line-height: 38.75px;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "主操作按钮",
      targetEn: "Family action",
      radius: "4px",
      border: "0px none rgb(255, 255, 255)",
      shadow: "none",
      extra: "127 × 44 CSS px; padding 0px 24px; gap 9px",
      cssSnippet: "border-radius: 4px; padding: 0px 24px;"
    },
    {
      targetZh: "字体集按钮",
      targetEn: "Font set button",
      radius: "4px",
      border: "1px solid rgb(225, 227, 236)",
      shadow: "none",
      extra: "145 × 44 CSS px; padding 0px 12px; gap 8px",
      cssSnippet: "border-radius: 4px; padding: 0px 12px;"
    },
    {
      targetZh: "字形单元",
      targetEn: "Glyph cell",
      radius: "0px",
      border: "0px none",
      shadow: "none",
      extra: "59.59 × 58 CSS px; padding 1px 6px; gap normal",
      cssSnippet: "border-radius: 0px; padding: 1px 6px;"
    },
    {
      targetZh: "页首容器",
      targetEn: "Global bar",
      radius: "0px",
      border: "0px none rgb(1, 17, 44)",
      shadow: "rgb(237, 240, 243) 0px -1px 0px 0px inset",
      extra: "1440 × 72 CSS px; padding 0px; gap normal",
      cssSnippet: "border-radius: 0px; padding: 0px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "未选页签",
      targetEn: "Inactive tab",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "rgb(52, 67, 92)",
      restColor: "rgb(52, 67, 92)",
      hoverBg: "rgba(0, 0, 0, 0)",
      hoverBorder: "rgb(71, 62, 246)",
      hoverColor: "rgb(71, 62, 246)",
      transition: "color 0.12s",
      cssSnippet:
        'a[href="/fonts/doto"]:hover { color: rgb(71, 62, 246); background-color: rgba(0, 0, 0, 0); border-color: rgb(71, 62, 246); }'
    },
    {
      targetZh: "风格标签",
      targetEn: "Style tag",
      restBg: "rgb(251, 252, 254)",
      restBorder: "rgb(225, 227, 236)",
      restColor: "rgb(52, 67, 92)",
      hoverBg: "rgb(247, 246, 255)",
      hoverBorder: "rgb(200, 197, 255)",
      hoverColor: "rgb(32, 26, 115)",
      transition: "border-color 0.12s, color 0.12s, background-color 0.12s",
      cssSnippet:
        'a[href="/tags/expressive/awkward"]:hover { color: rgb(32, 26, 115); background-color: rgb(247, 246, 255); border-color: rgb(200, 197, 255); }'
    }
  ]
};
