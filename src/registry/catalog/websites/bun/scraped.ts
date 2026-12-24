import type { CatalogScrapedData } from "@/core/design-md";
export const bunScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-24",
  containerMaxWidth:
    "Reference outer limit 100rem; live article 1000.4px desktop / 350px phone. Press outer limit 76rem.",
  pages: [
    {
      id: "home",
      titleZh: "接口参考索引",
      titleEn: "API reference index",
      path: "/reference",
      url: "https://bun.com/reference",
      desktopImg: "/catalog/bun/pages/home-desktop.jpg",
      mobileImg: "/catalog/bun/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "站点导航",
          nameEn: "Site header",
          layoutZh: "顶栏导航",
          layoutEn: "Header bar",
          noteZh: "65px 高的白色导航收拢产品入口；手机只保留标志、搜索和菜单。",
          noteEn:
            "A 65px white header holds the product navigation; the phone keeps the identity, search and menu.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 2.3611
            },
            mobile: {
              topPct: 0.0,
              heightPct: 0.9766
            }
          }
        },
        {
          index: "02",
          nameZh: "索引导言",
          nameEn: "Reference introduction",
          layoutZh: "标题说明",
          layoutEn: "Type and caption",
          noteZh: "模块名在左，右侧大标题下交代接口来源与搜索快捷键。手机正文从 20px 边距处开始。",
          noteEn:
            "A title and provenance note sit beside the module rail. The phone starts the text at a 20px inset.",
          bounds: {
            desktop: {
              topPct: 2.3611,
              heightPct: 8.3965
            },
            mobile: {
              topPct: 0.9766,
              heightPct: 3.6499
            }
          }
        },
        {
          index: "03",
          nameZh: "核心模块",
          nameEn: "Bun module grid",
          layoutZh: "分组网格",
          layoutEn: "Module grid",
          noteZh:
            "七个模块入口共用细分界线，桌面三列，手机逐项纵排。每个名称下只放一行或几行说明。",
          noteEn:
            "Seven first-party modules share ruled boundaries. Three desktop columns become one phone column, and a short description accompanies each name.",
          bounds: {
            desktop: {
              topPct: 10.7576,
              heightPct: 15.9366
            },
            mobile: {
              topPct: 4.6265,
              heightPct: 13.0753
            }
          }
        },
        {
          index: "04",
          nameZh: "兼容索引",
          nameEn: "Node.js compatibility",
          layoutZh: "兼容清单",
          layoutEn: "Compatibility list",
          noteZh:
            "下一组收纳 Node.js 模块，连续到 node:zlib/iter。页面在清单后收尾，没有补造页脚。",
          noteEn:
            "The second grid carries the Node.js modules through node:zlib/iter. It ends the reference page without a marketing footer.",
          bounds: {
            desktop: {
              topPct: 26.6942,
              heightPct: 73.3058
            },
            mobile: {
              topPct: 17.7018,
              heightPct: 82.2982
            }
          }
        }
      ]
    },
    {
      id: "press",
      titleZh: "品牌媒体包",
      titleEn: "Press kit",
      path: "/press-kit",
      url: "https://bun.com/press-kit",
      desktopImg: "/catalog/bun/pages/press-desktop.jpg",
      mobileImg: "/catalog/bun/pages/press-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "站点导航",
          nameEn: "Site header",
          layoutZh: "顶栏导航",
          layoutEn: "Header bar",
          noteZh: "65px 高的白色导航收拢产品入口；手机只保留标志、搜索和菜单。",
          noteEn:
            "A 65px white header holds the product navigation; the phone keeps the identity, search and menu.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 4.0958
            },
            mobile: {
              topPct: 0.0,
              heightPct: 2.4101
            }
          }
        },
        {
          index: "02",
          nameZh: "媒体包导言",
          nameEn: "Press kit introduction",
          layoutZh: "标题行动",
          layoutEn: "Intro and action",
          noteZh: "标题与说明靠左，下载按钮紧随其后，正文说明标志不应拉伸或改色。",
          noteEn:
            "A left-aligned title and short usage note precede the single kit-download action.",
          bounds: {
            desktop: {
              topPct: 4.0958,
              heightPct: 27.9901
            },
            mobile: {
              topPct: 2.4101,
              heightPct: 14.9385
            }
          }
        },
        {
          index: "03",
          nameZh: "标志样式",
          nameEn: "Identity specimens",
          layoutZh: "三格样张",
          layoutEn: "Three specimens",
          noteZh:
            "三个等高样式位展示彩色标志、字标与小图标；每个底部配对应的 SVG 文件名，在手机按原顺序叠排。",
          noteEn:
            "Three equal-height stages present the logo, wordmark and icon; each filename remains next to its label as the stages stack on phones.",
          bounds: {
            desktop: {
              topPct: 32.0859,
              heightPct: 22.5268
            },
            mobile: {
              topPct: 17.3486,
              heightPct: 35.317
            }
          }
        },
        {
          index: "04",
          nameZh: "品牌色卡",
          nameEn: "Brand colours",
          layoutZh: "并排四色",
          layoutEn: "Swatch grid",
          noteZh: "奶油、粉、墨与浅粉色块各有名称和色值；桌面四列，手机两列，顺序没有变化。",
          noteEn:
            "Cream, Pink, Ink and Blush pair swatches with names and hex values, retaining their order across four or two columns.",
          bounds: {
            desktop: {
              topPct: 54.6127,
              heightPct: 21.1336
            },
            mobile: {
              topPct: 52.6656,
              heightPct: 17.9603
            }
          }
        },
        {
          index: "05",
          nameZh: "站点页尾",
          nameEn: "Site footer",
          layoutZh: "深底索引",
          layoutEn: "Footer index",
          noteZh:
            "黑底将产品、工具、社区和公司四组入口与主体分开；手机将链接分组两列并保留品牌署名。",
          noteEn:
            "A dark footer distinguishes product, toolkit, community and company links. The phone pairs their groups in two columns and retains the source credit.",
          bounds: {
            desktop: {
              topPct: 75.7463,
              heightPct: 24.2537
            },
            mobile: {
              topPct: 70.6259,
              heightPct: 29.3741
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "reference-lead",
      index: "01",
      nameZh: "索引导言",
      nameEn: "Reference introduction",
      selector: "https://bun.com/reference: document CSS y=65–273",
      bbox: "1440 × 208px",
      img: "/catalog/bun/sections/01-reference-lead.jpg",
      noteZh: "模块名在左，右侧大标题下交代接口来源与搜索快捷键。手机正文从 20px 边距处开始。",
      noteEn:
        "A title and provenance note sit beside the module rail. The phone starts the text at a 20px inset."
    },
    {
      id: "bun-modules",
      index: "02",
      nameZh: "核心模块",
      nameEn: "Bun module grid",
      selector: "https://bun.com/reference: document CSS y=273–696",
      bbox: "1440 × 423px",
      img: "/catalog/bun/sections/02-bun-modules.jpg",
      noteZh: "七个模块入口共用细分界线，桌面三列，手机逐项纵排。每个名称下只放一行或几行说明。",
      noteEn:
        "Seven first-party modules share ruled boundaries. Three desktop columns become one phone column, and a short description accompanies each name."
    },
    {
      id: "compatibility-grid",
      index: "03",
      nameZh: "兼容索引",
      nameEn: "Node.js compatibility",
      selector: "https://bun.com/reference: document CSS y=899–1239",
      bbox: "1440 × 340px",
      img: "/catalog/bun/sections/03-compatibility-grid.jpg",
      noteZh: "兼容模块网格节选：三个完整条目行以统一边线连接。",
      noteEn: "Three complete rows from the compatibility grid are linked by continuous rules."
    },
    {
      id: "press-lead",
      index: "04",
      nameZh: "媒体包导言",
      nameEn: "Press kit introduction",
      selector: "https://bun.com/press-kit: document CSS y=65–509",
      bbox: "1440 × 444px",
      img: "/catalog/bun/sections/04-press-lead.jpg",
      noteZh: "标题与说明靠左，下载按钮紧随其后，正文说明标志不应拉伸或改色。",
      noteEn: "A left-aligned title and short usage note precede the single kit-download action."
    },
    {
      id: "brand-colours",
      index: "05",
      nameZh: "品牌色卡",
      nameEn: "Brand colours",
      selector: "https://bun.com/press-kit: document CSS y=909–1124",
      bbox: "1440 × 215px",
      img: "/catalog/bun/sections/05-brand-colours.jpg",
      noteZh: "奶油、粉、墨与浅粉色块各有名称和色值；桌面四列，手机两列，顺序没有变化。",
      noteEn:
        "Cream, Pink, Ink and Blush pair swatches with names and hex values, retaining their order across four or two columns."
    }
  ],
  measuredColors: [
    {
      roleZh: "页面白",
      roleEn: "Canvas",
      cssVar: "--c-canvas",
      hex: "#FFFFFF",
      share: "94.8894%"
    },
    {
      roleZh: "悬停灰",
      roleEn: "Hover surface",
      cssVar: "--c-subtle",
      hex: "#F6F6F6",
      share: "0.1150%"
    },
    {
      roleZh: "标题墨",
      roleEn: "Ink",
      cssVar: "--c-fg",
      hex: "#0A0A0A",
      share: "0.9283%"
    },
    {
      roleZh: "次级灰",
      roleEn: "Secondary text",
      cssVar: "--c-fg-muted",
      hex: "#525252",
      share: "0.9309%"
    },
    {
      roleZh: "网格线",
      roleEn: "Grid rule",
      cssVar: "--c-line",
      hex: "#E2E2E2",
      share: "0.8852%"
    },
    {
      roleZh: "交互粉",
      roleEn: "Interactive pink",
      cssVar: "--c-accent",
      hex: "#FF1F8F",
      share: "0.0000%"
    },
    {
      roleZh: "奶油色",
      roleEn: "Cream",
      cssVar: "--c-cream",
      hex: "#FBF0DF",
      share: "0.0180%"
    }
  ],
  measuredTypography: [
    {
      level: "Reference display",
      detectedFamily: "Archivo",
      freeAlternative: "Archivo",
      size: "48px",
      weight: "800",
      lineHeight: "44.16px",
      tracking: "-0.96px",
      cssSnippet: "font: 800 48px/44.16px Archivo; letter-spacing: -0.96px;"
    },
    {
      level: "Phone display",
      detectedFamily: "Archivo",
      freeAlternative: "Archivo",
      size: "32px",
      weight: "800",
      lineHeight: "29.44px",
      tracking: "-0.64px",
      cssSnippet: "font: 800 32px/29.44px Archivo; letter-spacing: -0.64px;"
    },
    {
      level: "Introduction",
      detectedFamily: "ui-sans-serif",
      freeAlternative: "Inter",
      size: "16.32px",
      weight: "400",
      lineHeight: "26.52px",
      tracking: "normal",
      cssSnippet: "font: 400 16.32px/26.52px ui-sans-serif; letter-spacing: normal;"
    },
    {
      level: "Brand kicker",
      detectedFamily: "Martian Mono",
      freeAlternative: "IBM Plex Mono",
      size: "11px",
      weight: "500",
      lineHeight: "16.5px",
      tracking: "0.44px",
      cssSnippet: "font: 500 11px/16.5px Martian Mono; letter-spacing: 0.44px;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "白色顶栏",
      targetEn: "Site header",
      radius: "0px",
      border: "computed border color: rgb(229, 231, 235) rgb(229, 231, 235) rgb(226, 226, 226)",
      shadow: "none",
      extra: "1425.00 × 65.00 CSS px, padding 0px",
      cssSnippet: "height: 65.00px; padding: 0px; border-radius: 0px;"
    },
    {
      targetZh: "侧栏模块",
      targetEn: "Module rail entry",
      radius: "3px",
      border: "computed border color: rgb(229, 231, 235)",
      shadow: "none",
      extra: "287.64 × 30.25 CSS px, padding 5px 8px",
      cssSnippet: "height: 30.25px; padding: 5px 8px; border-radius: 3px;"
    },
    {
      targetZh: "下载按钮",
      targetEn: "Kit download",
      radius: "0px",
      border: "computed border color: rgb(229, 231, 235)",
      shadow: "none",
      extra: "247.03 × 44.00 CSS px, padding 0px 20px",
      cssSnippet: "height: 44.00px; padding: 0px 20px; border-radius: 0px;"
    },
    {
      targetZh: "标志样式位",
      targetEn: "Mark sample stage",
      radius: "0px",
      border: "computed border color: rgb(229, 231, 235)",
      shadow: "none",
      extra: "363.33 × 224.00 CSS px, padding 0px",
      cssSnippet: "height: 224.00px; padding: 0px; border-radius: 0px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "侧栏条目",
      targetEn: "Module rail entry",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "rgb(229, 231, 235)",
      restColor: "rgb(82, 82, 82)",
      hoverBg: "rgb(246, 246, 246)",
      hoverBorder: "rgb(229, 231, 235)",
      hoverColor: "rgb(10, 10, 10)",
      transition:
        "color 0.15s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.15s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.15s cubic-bezier(0.22, 1, 0.36, 1), text-decoration-color 0.15s cubic-bezier(0.22, 1, 0.36, 1), fill 0.15s cubic-bezier(0.22, 1, 0.36, 1), stroke 0.15s cubic-bezier(0.22, 1, 0.36, 1)",
      cssSnippet: "a:hover { background-color: rgb(246, 246, 246); color: rgb(10, 10, 10); }"
    },
    {
      targetZh: "下载按钮",
      targetEn: "Kit download",
      restBg: "rgb(10, 10, 10)",
      restBorder: "rgb(229, 231, 235)",
      restColor: "rgb(255, 255, 255)",
      hoverBg: "rgb(255, 31, 143)",
      hoverBorder: "rgb(229, 231, 235)",
      hoverColor: "rgb(255, 255, 255)",
      transition: "none",
      cssSnippet: "a:hover { background-color: rgb(255, 31, 143); color: rgb(255, 255, 255); }"
    }
  ]
};
