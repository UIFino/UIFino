import type { CatalogScrapedData } from "@/core/design-md";
export const itToolsScrapedData: CatalogScrapedData = {
  "capturedAt": "2026-12-24",
  "containerMaxWidth": "Main chrome width 1200 CSS px excluding 240px desktop rail; native card grid 1148px desktop / 338px mobile; converter body cap 600px.",
  "pages": [
    {
      "id": "home",
      "titleZh": "86 项工具总览",
      "titleEn": "86-tool directory",
      "path": "/",
      "url": "https://it-tools.tech/",
      "desktopImg": "/catalog/it-tools/pages/home-desktop.jpg",
      "mobileImg": "/catalog/it-tools/pages/home-mobile.jpg",
      "anatomy": [
        {
          "index": "01",
          "nameZh": "工具导航",
          "nameEn": "Tool navigation",
          "layoutZh": "工作顶栏",
          "layoutEn": "Utility bar",
          "noteZh": "桌面顶部横向放置搜索、菜单、主页、语言与支持按钮，左栏与它并排。手机只保留菜单、主页、搜索及支持入口。顶部实际内容行结束约 63px。",
          "noteEn": "Desktop search, menu, home, language and support occupy the top bar beside the category rail. Phones retain menu, home, search and support. The native top content row ends around 63px.",
          "bounds": {
            "desktop": {
              "topPct": 0.0,
              "heightPct": 1.39257
            },
            "mobile": {
              "topPct": 0.0,
              "heightPct": 0.40335
            }
          }
        },
        {
          "index": "02",
          "nameZh": "社区与导览",
          "nameEn": "Community lead",
          "layoutZh": "标识引导",
          "layoutEn": "Identity lead",
          "noteZh": "原站绿色渐变单格支持提示；桌面余下同一行为空，手机单格占满 338px。标题 All the tools 引出目录，不添加广告。",
          "noteEn": "The original green gradient support card occupies one grid cell; the remaining desktop row is intentionally open. It fills 338px on phones. The all-tools heading introduces the directory.",
          "bounds": {
            "desktop": {
              "topPct": 1.39257,
              "heightPct": 6.38816
            },
            "mobile": {
              "topPct": 0.40335,
              "heightPct": 1.85032
            }
          }
        },
        {
          "index": "03",
          "nameZh": "工具目录上半",
          "nameEn": "Tool directory, first part",
          "layoutZh": "响应卡阵",
          "layoutEn": "Responsive cards",
          "noteZh": "从 Token generator 到 User-agent parser 的前 44 个真实入口；桌面原生四列，手机逐卡顺序。文字描述由原站两行省略，图标与收藏位固定。",
          "noteEn": "The first 44 entries run from Token generator to User-agent parser, four across on desktop and sequential on phones. The source shortens descriptions to two lines and retains icon/favorite positions.",
          "bounds": {
            "desktop": {
              "topPct": 7.78073,
              "heightPct": 46.57382
            },
            "mobile": {
              "topPct": 2.25367,
              "heightPct": 49.54222
            }
          }
        },
        {
          "index": "04",
          "nameZh": "工具目录下半",
          "nameEn": "Tool directory, second part",
          "layoutZh": "连续名录",
          "layoutEn": "Continued catalog",
          "noteZh": "从 HTTP status codes 继续到 IBAN validator and parser，共 42 个后续入口。桌面左栏独立显示真实版本署名；手机主栏收在最后一张卡后，不补造页脚。",
          "noteEn": "The remaining 42 cards run from HTTP status codes to IBAN validator and parser. The desktop sidebar has its own native version credit. The mobile content ends after the final card without a fabricated footer.",
          "bounds": {
            "desktop": {
              "topPct": 54.35455,
              "heightPct": 45.64545
            },
            "mobile": {
              "topPct": 51.79589,
              "heightPct": 48.20411
            }
          }
        }
      ]
    },
    {
      "id": "temperature",
      "titleZh": "温标转换工作台",
      "titleEn": "Temperature converter",
      "path": "/temperature-converter",
      "url": "https://it-tools.tech/temperature-converter",
      "desktopImg": "/catalog/it-tools/pages/temperature-desktop.jpg",
      "mobileImg": "/catalog/it-tools/pages/temperature-mobile.jpg",
      "anatomy": [
        {
          "index": "01",
          "nameZh": "工具导航",
          "nameEn": "Tool navigation",
          "layoutZh": "工作顶栏",
          "layoutEn": "Utility bar",
          "noteZh": "桌面顶部横向放置搜索、菜单、主页、语言与支持按钮，左栏与它并排。手机只保留菜单、主页、搜索及支持入口。顶部实际内容行结束约 63px。",
          "noteEn": "Desktop search, menu, home, language and support occupy the top bar beside the category rail. Phones retain menu, home, search and support. The native top content row ends around 63px.",
          "bounds": {
            "desktop": {
              "topPct": 0.0,
              "heightPct": 7.0
            },
            "mobile": {
              "topPct": 0.0,
              "heightPct": 7.46445
            }
          }
        },
        {
          "index": "02",
          "nameZh": "温标标题",
          "nameEn": "Converter heading",
          "layoutZh": "标题说明",
          "layoutEn": "Title and caption",
          "noteZh": "桌面 600px 宽标题区和 40px 标题，手机标题自然分两行，说明八种温标。原站左栏独立滚动。",
          "noteEn": "The desktop title area is 600px wide with 40px text. It wraps in two lines on phones and describes eight temperature scales. The source has an independently scrolling category rail.",
          "bounds": {
            "desktop": {
              "topPct": 7.0,
              "heightPct": 20.77778
            },
            "mobile": {
              "topPct": 7.46445,
              "heightPct": 29.50237
            }
          }
        },
        {
          "index": "03",
          "nameZh": "温标转换区",
          "nameEn": "Temperature converter fields",
          "layoutZh": "输入行列",
          "layoutEn": "Input rows",
          "noteZh": "八行以标签、数值步进器和单位构成，输入无个人信息的样例 25℃，保留原站实际联动值及选中焦点。值为原站显示，不代表这里做了精度验证。",
          "noteEn": "Eight native rows join label, numeric stepper and suffix. The synthetic 25°C example preserves live values and the selected focus state. The shown values are those of the source, not a claim of conversion precision.",
          "bounds": {
            "desktop": {
              "topPct": 27.77778,
              "heightPct": 40.88889
            },
            "mobile": {
              "topPct": 36.96682,
              "heightPct": 43.6019
            }
          }
        },
        {
          "index": "04",
          "nameZh": "工作区余白",
          "nameEn": "Workspace continuation",
          "layoutZh": "留白画布",
          "layoutEn": "Open workspace",
          "noteZh": "原生单屏工作台在八行输入后保留背景留白；桌面侧栏仍可滚动，手机菜单已折叠；无虚构页脚。",
          "noteEn": "The native single-screen workspace leaves its canvas open below the eight rows. The desktop rail remains independently scrollable and the phone menu is collapsed; no footer is invented.",
          "bounds": {
            "desktop": {
              "topPct": 68.66667,
              "heightPct": 31.33333
            },
            "mobile": {
              "topPct": 80.56872,
              "heightPct": 19.43128
            }
          }
        }
      ]
    }
  ],
  "sections": [
    {
      "id": "directory-lead",
      "index": "01",
      "nameZh": "导航与社区提示",
      "nameEn": "Header and community card",
      "selector": "https://it-tools.tech/: native CSS y=0–348",
      "bbox": "1440 × 348px",
      "img": "/catalog/it-tools/sections/01-directory-lead.jpg",
      "noteZh": "真实顶栏、左栏标识和原站支持卡均保留；留空来自原站布局。",
      "noteEn": "Original top bar, rail identity and support card; the open grid row is native."
    },
    {
      "id": "first-card-grid",
      "index": "02",
      "nameZh": "目录入口卡阵",
      "nameEn": "First directory rows",
      "selector": "https://it-tools.tech/: native CSS y=348–732",
      "bbox": "1440 × 384px",
      "img": "/catalog/it-tools/sections/02-first-card-grid.jpg",
      "noteZh": "完整前两行八张卡的实拍，正文四列，宽 278px、间距 12px；保留原站说明省略。",
      "noteEn": "The complete first eight cards in two desktop rows, 278px columns with 12px gutters and the source’s shortened captions."
    },
    {
      "id": "directory-end",
      "index": "03",
      "nameZh": "工具目录收尾",
      "nameEn": "Directory end",
      "selector": "https://it-tools.tech/: native CSS y=4297–4524",
      "bbox": "1440 × 227px",
      "img": "/catalog/it-tools/sections/03-directory-end.jpg",
      "noteZh": "最后一行 Phone parser 和 IBAN validator 的完整卡片，右侧空位为真实末行。",
      "noteEn": "The complete final row, with Phone parser and IBAN validator cards; remaining grid slots are intentionally empty."
    },
    {
      "id": "temperature-heading",
      "index": "04",
      "nameZh": "温标工具标题",
      "nameEn": "Converter heading",
      "selector": "https://it-tools.tech/temperature-converter: native CSS y=0–232",
      "bbox": "1440 × 232px",
      "img": "/catalog/it-tools/sections/04-temperature-heading.jpg",
      "noteZh": "搜索与工具标题相邻，标题区宽 600px，真实40px规格。",
      "noteEn": "The search and converter heading sit together, with a 600px title region and real 40px title."
    },
    {
      "id": "temperature-rows",
      "index": "05",
      "nameZh": "八行温标输入",
      "nameEn": "Eight conversion rows",
      "selector": "https://it-tools.tech/temperature-converter: native CSS y=232–620",
      "bbox": "1440 × 388px",
      "img": "/catalog/it-tools/sections/05-temperature-rows.jpg",
      "noteZh": "逐行保留标签、数值步进器和单位；原生输入后选中焦点与输出均未修改。",
      "noteEn": "Eight complete native label/stepper/unit rows, with the true focused state and displayed values left untouched."
    }
  ],
  "measuredColors": [
    {
      "roleZh": "白色卡面",
      "roleEn": "White card",
      "cssVar": "UIFino alias (measured): card surface",
      "hex": "#FFFFFF",
      "share": "68.1882%"
    },
    {
      "roleZh": "画布雾灰",
      "roleEn": "Mist canvas",
      "cssVar": "UIFino alias (measured): layout canvas",
      "hex": "#F1F5F9",
      "share": "21.1578%"
    },
    {
      "roleZh": "细卡描边",
      "roleEn": "Card edge",
      "cssVar": "UIFino alias (measured): card inner rule",
      "hex": "#EFEFF5",
      "share": "2.2402%"
    },
    {
      "roleZh": "说明灰",
      "roleEn": "Description text",
      "cssVar": "UIFino alias (measured): card description",
      "hex": "#737373",
      "share": "0.6221%"
    },
    {
      "roleZh": "目录灰",
      "roleEn": "Directory label",
      "cssVar": "UIFino alias (measured): heading",
      "hex": "#A3A3A3",
      "share": "0.3506%"
    },
    {
      "roleZh": "主文字",
      "roleEn": "Primary ink",
      "cssVar": "UIFino alias (measured): computed body",
      "hex": "#333639",
      "share": "0.3184%"
    },
    {
      "roleZh": "渐变中绿",
      "roleEn": "Mid gradient green",
      "cssVar": "UIFino alias (measured): source gradient stop",
      "hex": "#3B956F",
      "share": "0.0432%"
    },
    {
      "roleZh": "搜索浅灰",
      "roleEn": "Search tint",
      "cssVar": "UIFino alias (measured): search fill",
      "hex": "#E6EBEF",
      "share": "0.7672%"
    }
  ],
  "measuredTypography": [
    {
      "level": "Converter desktop title",
      "detectedFamily": "v-sans",
      "freeAlternative": "Inter",
      "size": "40px",
      "weight": "400",
      "lineHeight": "40px",
      "tracking": "normal",
      "cssSnippet": "font: 400 40px/40px v-sans; letter-spacing: normal;"
    },
    {
      "level": "Phone wrapped title",
      "detectedFamily": "v-sans",
      "freeAlternative": "Inter",
      "size": "40px",
      "weight": "400",
      "lineHeight": "40px",
      "tracking": "normal",
      "cssSnippet": "font: 400 40px/40px v-sans; letter-spacing: normal;"
    },
    {
      "level": "Community card title",
      "detectedFamily": "v-sans",
      "freeAlternative": "IBM Plex Sans",
      "size": "18px",
      "weight": "500",
      "lineHeight": "28.8px",
      "tracking": "normal",
      "cssSnippet": "font: 500 18px/28.8px v-sans; letter-spacing: normal;"
    },
    {
      "level": "Directory label",
      "detectedFamily": "v-sans",
      "freeAlternative": "IBM Plex Sans",
      "size": "16.38px",
      "weight": "500",
      "lineHeight": "26.208px",
      "tracking": "normal",
      "cssSnippet": "font: 500 16.38px/26.208px v-sans; letter-spacing: normal;"
    },
    {
      "level": "Numeric value",
      "detectedFamily": "v-sans",
      "freeAlternative": "IBM Plex Sans",
      "size": "14px",
      "weight": "400",
      "lineHeight": "34px",
      "tracking": "normal",
      "cssSnippet": "font: 400 14px/34px v-sans; letter-spacing: normal;"
    }
  ],
  "measuredGeometry": [
    {
      "targetZh": "桌面搜索框",
      "targetEn": "Desktop search",
      "radius": "4px",
      "border": "computed border-color: rgb(51, 54, 57)",
      "shadow": "none",
      "extra": "640.73 × 34.00 CSS px; padding 0px 14px",
      "cssSnippet": "height: 34.00px; padding: 0px 14px; border-radius: 4px;"
    },
    {
      "targetZh": "支持胶囊",
      "targetEn": "Support action",
      "radius": "100px",
      "border": "computed border-color: rgb(255, 255, 255)",
      "shadow": "none",
      "extra": "155.27 × 34.00 CSS px; padding 0px 14px",
      "cssSnippet": "height: 34.00px; padding: 0px 14px; border-radius: 100px;"
    },
    {
      "targetZh": "桌面数值输入",
      "targetEn": "Desktop numeric field",
      "radius": "0px",
      "border": "computed border-color: rgb(51, 54, 57)",
      "shadow": "none",
      "extra": "452.00 × 34.00 CSS px; padding 0px",
      "cssSnippet": "height: 34.00px; padding: 0px; border-radius: 0px;"
    },
    {
      "targetZh": "手机数值输入",
      "targetEn": "Phone numeric field",
      "radius": "0px",
      "border": "computed border-color: rgb(51, 54, 57)",
      "shadow": "none",
      "extra": "190.00 × 34.00 CSS px; padding 0px",
      "cssSnippet": "height: 34.00px; padding: 0px; border-radius: 0px;"
    },
    {
      "targetZh": "目录卡片网格",
      "targetEn": "Directory card grid",
      "radius": "0px",
      "border": "anchor outer border transparent; visual card edge from measured cover",
      "shadow": "none",
      "extra": "278px × 166.78px native first row; 12px gaps; anchor outer radius only",
      "cssSnippet": "grid-template-columns: repeat(4, 278px); gap: 12px;"
    }
  ],
  "hoverDiffs": [
    {
      "targetZh": "支持胶囊",
      "targetEn": "Support action",
      "restBg": "rgba(0, 0, 0, 0)",
      "restBorder": "rgb(255, 255, 255)",
      "restColor": "rgb(255, 255, 255)",
      "hoverBg": "rgba(46, 51, 56, 0.09)",
      "hoverBorder": "rgb(255, 255, 255)",
      "hoverColor": "rgb(255, 255, 255)",
      "transition": "padding 0.2s",
      "cssSnippet": ".support-button:hover { background-color: rgba(46, 51, 56, 0.09); padding: 0px 30px; }"
    },
    {
      "targetZh": "菜单按钮",
      "targetEn": "Menu button",
      "restBg": "rgba(0, 0, 0, 0)",
      "restBorder": "rgb(51, 54, 57)",
      "restColor": "rgb(51, 54, 57)",
      "hoverBg": "rgba(46, 51, 56, 0.09)",
      "hoverBorder": "rgb(51, 54, 57)",
      "hoverColor": "rgb(51, 54, 57)",
      "transition": "background-color 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
      "cssSnippet": "button:hover { background-color: rgba(46, 51, 56, 0.09); padding: 0px; }"
    }
  ]
};
