import type { CatalogScrapedData } from "@/core/design-md";

export const lottiefilesScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-22",
  containerMaxWidth: "946px",
  pages: [
    {
      id: "home",
      titleZh: "弹跳球示例",
      titleEn: "Bouncy Ball",
      path: "/lottie-docs/breakdown/bouncy_ball/",
      url: "https://lottiefiles.github.io/lottie-docs/breakdown/bouncy_ball/",
      desktopImg: "/catalog/lottiefiles/pages/home-desktop.jpg",
      mobileImg: "/catalog/lottiefiles/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "站点导航栏",
          nameEn: "Site header",
          layoutZh: "全宽顶栏",
          layoutEn: "Site bar",
          noteZh: "页眉保留品牌、站点栏目和搜索；手机沿用原站的菜单。",
          noteEn: "The header retains the wordmark, documentation sections and search; mobile uses the original menu.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 1.0881
            },
            mobile: {
              topPct: 0.0,
              heightPct: 0.5584
            }
          }
        },
        {
          index: "02",
          nameZh: "弹跳球与播放",
          nameEn: "Ball specimen",
          layoutZh: "动画预览",
          layoutEn: "Motion preview",
          noteZh: "一个球的运动先在示例窗口出现，再进入逐层解析。",
          noteEn: "A simple bouncing ball appears in the original player before its structure is explained.",
          bounds: {
            desktop: {
              topPct: 1.0881,
              heightPct: 7.4383
            },
            mobile: {
              topPct: 0.5584,
              heightPct: 6.1349
            }
          }
        },
        {
          index: "03",
          nameZh: "顶层参数",
          nameEn: "Top-level parameters",
          layoutZh: "参数列表",
          layoutEn: "Top-level fields",
          noteZh: "先列版本、时间与图层等外层概念，再读具体参数。",
          noteEn: "Version, timing and layers lead into the individual top-level entries.",
          bounds: {
            desktop: {
              topPct: 8.5264,
              heightPct: 7.1663
            },
            mobile: {
              topPct: 6.6933,
              heightPct: 8.7754
            }
          }
        },
        {
          index: "04",
          nameZh: "图层与变换",
          nameEn: "Layers and transforms",
          layoutZh: "层级讲解",
          layoutEn: "Layer hierarchy",
          noteZh: "图层和变换各自给出字段与示例，不混成一段长文。",
          noteEn: "Layers and transforms get separate explanations and code specimens.",
          bounds: {
            desktop: {
              topPct: 15.6927,
              heightPct: 17.9252
            },
            mobile: {
              topPct: 15.4687,
              heightPct: 20.4148
            }
          }
        },
        {
          index: "05",
          nameZh: "形状、填充和局部变换",
          nameEn: "Shapes, fill and local transforms",
          layoutZh: "形状结构",
          layoutEn: "Shape structure",
          noteZh: "把椭圆、填充和局部变换按对象关系分段。",
          noteEn: "Ellipse, fill and local transforms follow the object hierarchy.",
          bounds: {
            desktop: {
              topPct: 33.6179,
              heightPct: 22.5307
            },
            mobile: {
              topPct: 35.8835,
              heightPct: 22.8002
            }
          }
        },
        {
          index: "06",
          nameZh: "位置关键帧",
          nameEn: "Position keyframes",
          layoutZh: "关键帧例",
          layoutEn: "Keyframe sequence",
          noteZh: "按首帧、中间帧和末帧组织代码片段，显示插值前后的关系。",
          noteEn: "First, intermediate and last keyframes are shown as ordered examples.",
          bounds: {
            desktop: {
              topPct: 56.1486,
              heightPct: 29.4719
            },
            mobile: {
              topPct: 58.6837,
              heightPct: 27.9378
            }
          }
        },
        {
          index: "07",
          nameZh: "缩放关键帧",
          nameEn: "Animated scale",
          layoutZh: "缩放示例",
          layoutEn: "Scale sequence",
          noteZh: "把缩放动画留在位置之后，与移动轨迹分开讲解。",
          noteEn: "The scale animation follows, separate from the position trajectory.",
          bounds: {
            desktop: {
              topPct: 85.6205,
              heightPct: 14.3795
            },
            mobile: {
              topPct: 86.6215,
              heightPct: 13.3785
            }
          }
        }
      ]
    },
    {
      id: "intro",
      titleZh: "格式入门",
      titleEn: "Introduction",
      path: "/lottie-docs/Introduction/",
      url: "https://lottiefiles.github.io/lottie-docs/Introduction/",
      desktopImg: "/catalog/lottiefiles/pages/intro-desktop.jpg",
      mobileImg: "/catalog/lottiefiles/pages/intro-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "站点导航栏",
          nameEn: "Site header",
          layoutZh: "全宽顶栏",
          layoutEn: "Site bar",
          noteZh: "页眉保留品牌、站点栏目和搜索；手机沿用原站的菜单。",
          noteEn: "The header retains the wordmark, documentation sections and search; mobile uses the original menu.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 6.4302
            },
            mobile: {
              topPct: 0.0,
              heightPct: 2.7206
            }
          }
        },
        {
          index: "02",
          nameZh: "格式与读者",
          nameEn: "Format and audience",
          layoutZh: "文章导语",
          layoutEn: "Article opening",
          noteZh: "定义 Lottie 并列出阅读这份指南需要的相关概念。",
          noteEn: "An opening definition and prerequisite links establish the scope.",
          bounds: {
            desktop: {
              topPct: 6.4302,
              heightPct: 19.4567
            },
            mobile: {
              topPct: 2.7206,
              heightPct: 19.1993
            }
          }
        },
        {
          index: "03",
          nameZh: "指南覆盖范围",
          nameEn: "Guide scope",
          layoutZh: "范围界定",
          layoutEn: "Scope notes",
          noteZh: "将教程做什么和不做什么放在相邻但独立的小节。",
          noteEn: "Separate sections make explicit what the guide covers and excludes.",
          bounds: {
            desktop: {
              topPct: 25.8869,
              heightPct: 27.3282
            },
            mobile: {
              topPct: 21.9199,
              heightPct: 35.0175
            }
          }
        },
        {
          index: "04",
          nameZh: "示例和交互入口",
          nameEn: "Example and interactive entry",
          layoutZh: "示例入口",
          layoutEn: "Example links",
          noteZh: "把快速例子和可交互说明放在同一阅读流里。",
          noteEn: "Quick examples and the interactive explanation are consecutive reading steps.",
          bounds: {
            desktop: {
              topPct: 53.2151,
              heightPct: 18.9024
            },
            mobile: {
              topPct: 56.9374,
              heightPct: 19.7824
            }
          }
        },
        {
          index: "05",
          nameZh: "文件结构和数据格式",
          nameEn: "File anatomy and format",
          layoutZh: "格式说明",
          layoutEn: "Format notes",
          noteZh: "介绍文件结构、JSON Schema 和媒体类型，再引向相关资料。",
          noteEn: "File anatomy, JSON Schema and media type have distinct short sections.",
          bounds: {
            desktop: {
              topPct: 72.1175,
              heightPct: 19.7894
            },
            mobile: {
              topPct: 76.7198,
              heightPct: 17.6059
            }
          }
        },
        {
          index: "06",
          nameZh: "更多资料",
          nameEn: "Related resources",
          layoutZh: "参考链接",
          layoutEn: "Resource links",
          noteZh: "外部参考链接集中在文末。",
          noteEn: "Related resources are collected after the article.",
          bounds: {
            desktop: {
              topPct: 91.9069,
              heightPct: 8.0931
            },
            mobile: {
              topPct: 94.3257,
              heightPct: 5.6743
            }
          }
        }
      ]
    },
    {
      id: "assets",
      titleZh: "动画资产",
      titleEn: "Animation assets",
      path: "/lottie-docs/assets/",
      url: "https://lottiefiles.github.io/lottie-docs/assets/",
      desktopImg: "/catalog/lottiefiles/pages/assets-desktop.jpg",
      mobileImg: "/catalog/lottiefiles/pages/assets-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "站点导航栏",
          nameEn: "Site header",
          layoutZh: "全宽顶栏",
          layoutEn: "Site bar",
          noteZh: "页眉保留品牌、站点栏目和搜索；手机沿用原站的菜单。",
          noteEn: "The header retains the wordmark, documentation sections and search; mobile uses the original menu.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 2.4861
            },
            mobile: {
              topPct: 0.0,
              heightPct: 1.198
            }
          }
        },
        {
          index: "02",
          nameZh: "资产引导",
          nameEn: "Asset overview",
          layoutZh: "章节导语",
          layoutEn: "Article opening",
          noteZh: "先介绍动画如何引用资源，让字段说明有上下文。",
          noteEn: "A short opening explains how layers refer to assets before the field tables.",
          bounds: {
            desktop: {
              topPct: 2.4861,
              heightPct: 3.2361
            },
            mobile: {
              topPct: 1.198,
              heightPct: 2.9951
            }
          }
        },
        {
          index: "03",
          nameZh: "资产字段",
          nameEn: "Asset fields",
          layoutZh: "定义表格",
          layoutEn: "Field table",
          noteZh: "名称、类型与作用按表格列出。",
          noteEn: "Names, types and purposes align in a reference table.",
          bounds: {
            desktop: {
              topPct: 5.7222,
              heightPct: 6.3438
            },
            mobile: {
              topPct: 4.1931,
              heightPct: 6.5377
            }
          }
        },
        {
          index: "04",
          nameZh: "文件、图像与声音",
          nameEn: "Files, images and sound",
          layoutZh: "类型对照",
          layoutEn: "Asset types",
          noteZh: "文件源、图像和声音独立分组，便于查找。",
          noteEn: "File sources, images and sounds are separately organized.",
          bounds: {
            desktop: {
              topPct: 12.066,
              heightPct: 49.3356
            },
            mobile: {
              topPct: 10.7308,
              heightPct: 53.2432
            }
          }
        },
        {
          index: "05",
          nameZh: "预合成示例",
          nameEn: "Precomposition specimen",
          layoutZh: "动画示例",
          layoutEn: "Motion specimen",
          noteZh: "用资料自带的动画说明预合成，再对照有关字段。",
          noteEn: "An original animation specimen illustrates precomposition alongside its fields.",
          bounds: {
            desktop: {
              topPct: 61.4016,
              heightPct: 24.2178
            },
            mobile: {
              topPct: 63.974,
              heightPct: 21.4958
            }
          }
        },
        {
          index: "06",
          nameZh: "数据来源",
          nameEn: "Data sources",
          layoutZh: "文末条目",
          layoutEn: "Final reference",
          noteZh: "在完整文章末段单列数据来源。",
          noteEn: "Data sources retain their own section at the end.",
          bounds: {
            desktop: {
              topPct: 85.6194,
              heightPct: 14.3806
            },
            mobile: {
              topPct: 85.4698,
              heightPct: 14.5302
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "navigation",
      index: "01",
      nameZh: "品牌和导航",
      nameEn: "Brand and sections",
      selector: ".navbar",
      bbox: "1440 × 137px @ y=0px",
      img: "/catalog/lottiefiles/sections/01-navigation.jpg",
      noteZh: "顶部同时呈现页面来源、站点栏目和搜索。",
      noteEn: "The top bar combines source identity, sections and search."
    },
    {
      id: "animation",
      index: "02",
      nameZh: "示例播放区",
      nameEn: "Animation specimen",
      selector: "#bouncy-ball",
      bbox: "1440 × 840px @ y=137px",
      img: "/catalog/lottiefiles/sections/02-animation.jpg",
      noteZh: "小球动画与开头说明放在同一阅读栏。",
      noteEn: "The native example player follows the opening explanation."
    },
    {
      id: "layers",
      index: "03",
      nameZh: "图层和变换",
      nameEn: "Layers and transforms",
      selector: "#layers",
      bbox: "1440 × 840px @ y=1673px",
      img: "/catalog/lottiefiles/sections/03-layers.jpg",
      noteZh: "分组呈现图层属性及变换的单独解释。",
      noteEn: "The layer and transform details remain independently readable."
    },
    {
      id: "shapes",
      index: "04",
      nameZh: "形状参数",
      nameEn: "Shape parameters",
      selector: "#shapes",
      bbox: "1440 × 840px @ y=3584px",
      img: "/catalog/lottiefiles/sections/04-shapes.jpg",
      noteZh: "将形状与几何字段配对，可快速对照实体与属性。",
      noteEn: "Shape geometry is presented alongside the relevant field examples."
    },
    {
      id: "position",
      index: "05",
      nameZh: "关键帧位置",
      nameEn: "Position keyframes",
      selector: "#animated-position",
      bbox: "1440 × 840px @ y=5986px",
      img: "/catalog/lottiefiles/sections/05-position.jpg",
      noteZh: "保留关键帧序列与其前面的简短解释。",
      noteEn: "A short lead introduces the keyframe sequence."
    }
  ],
  measuredColors: [
    {
      roleZh: "纸白底色",
      roleEn: "Page canvas",
      cssVar: "body background-color",
      hex: "#FFFFFF",
      share: "Computed styles / matching live stylesheet"
    },
    {
      roleZh: "正文墨色",
      roleEn: "Prose ink",
      cssVar: "body color",
      hex: "#343838",
      share: "Computed styles / matching live stylesheet"
    },
    {
      roleZh: "标题墨色",
      roleEn: "Heading ink",
      cssVar: "h1 color",
      hex: "#222222",
      share: "Computed styles / matching live stylesheet"
    },
    {
      roleZh: "导航灰色",
      roleEn: "Navigation ink",
      cssVar: ".navbar-default color",
      hex: "#4C5863",
      share: "Computed styles / matching live stylesheet"
    },
    {
      roleZh: "代码底色",
      roleEn: "Code surface",
      cssVar: "pre background-color",
      hex: "#FCFDFF",
      share: "Computed styles / matching live stylesheet"
    },
    {
      roleZh: "代码边线",
      roleEn: "Code border",
      cssVar: "pre border-color",
      hex: "#CCCCCC",
      share: "Computed styles / matching live stylesheet"
    },
    {
      roleZh: "活动链接色",
      roleEn: "Mint link",
      cssVar: "a color",
      hex: "#00C1A2",
      share: "Computed styles / matching live stylesheet"
    }
  ],
  measuredTypography: [
    {
      level: "Article title",
      detectedFamily: "Arboria",
      freeAlternative: "Outfit",
      size: "36px",
      weight: "700",
      lineHeight: "47px",
      tracking: "normal",
      cssSnippet: "font: 700 36px/47px \"Arboria\";"
    },
    {
      level: "Section title",
      detectedFamily: "Arboria",
      freeAlternative: "Outfit",
      size: "28px",
      weight: "700",
      lineHeight: "36px",
      tracking: "normal",
      cssSnippet: "font: 700 28px/36px \"Arboria\";"
    },
    {
      level: "Prose",
      detectedFamily: "Karla",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px",
      tracking: "-0.32px",
      cssSnippet: "font: 400 16px/24px \"Karla\";"
    },
    {
      level: "JSON example",
      detectedFamily: "Hack",
      freeAlternative: "JetBrains Mono",
      size: "14px",
      weight: "400",
      lineHeight: "20px",
      tracking: "-0.32px",
      cssSnippet: "font: 400 14px/20px \"Hack\";"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "代码样例",
      targetEn: "JSON specimen",
      radius: "0px",
      border: "1px solid rgb(204, 204, 204)",
      shadow: "none",
      extra: "946 × 258px; padding 10px.",
      cssSnippet: "border-radius: 0px; padding: 10px;"
    },
    {
      targetZh: "品牌链接",
      targetEn: "Brand mark",
      radius: "0px",
      border: "0px none rgb(32, 39, 44)",
      shadow: "none",
      extra: "125 × 16px; padding 0px.",
      cssSnippet: "border-radius: 0px; padding: 0px;"
    },
    {
      targetZh: "正文栏",
      targetEn: "Reading column",
      radius: "0px",
      border: "0px none rgb(52, 56, 56)",
      shadow: "none",
      extra: "1024 × 10351px; padding 0px 24px.",
      cssSnippet: "border-radius: 0px; padding: 0px 24px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "导航条目",
      targetEn: "Global section",
      restBg: "transparent",
      restBorder: "0px none rgb(76, 88, 99)",
      restColor: "#4C5863",
      hoverBg: "#FFFFFF",
      hoverBorder: "0px none rgb(76, 88, 99)",
      hoverColor: "#4C5863",
      transition: "all",
      cssSnippet: ".navbar-nav a:hover { background-color: #FFFFFF; }"
    },
    {
      targetZh: "源码链接",
      targetEn: "Repository link",
      restBg: "transparent",
      restBorder: "0px none rgb(76, 88, 99)",
      restColor: "#4C5863",
      hoverBg: "#FFFFFF",
      hoverBorder: "0px none rgb(76, 88, 99)",
      hoverColor: "#4C5863",
      transition: "all",
      cssSnippet: ".container a[href*=\"github\"]:hover { background-color: #FFFFFF; }"
    }
  ]
};
