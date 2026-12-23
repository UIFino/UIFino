import type { CatalogScrapedData } from "@/core/design-md";

export const razorpayScrapedData: CatalogScrapedData = {
  "capturedAt": "2026-12-23",
  "containerMaxWidth": "1000px",
  "pages": [
    {
      "id": "home",
      "titleZh": "选择控件指南",
      "titleEn": "Choosing controls",
      "path": "/iframe.html?id=guides-right-component-selection--docs&viewMode=docs",
      "url": "https://blade.razorpay.com/iframe.html?id=guides-right-component-selection--docs&viewMode=docs",
      "desktopImg": "/catalog/razorpay/pages/home-desktop.jpg",
      "mobileImg": "/catalog/razorpay/pages/home-mobile.jpg",
      "anatomy": [
        {
          "index": "01",
          "nameZh": "指南首屏",
          "nameEn": "Guide opening",
          "layoutZh": "阅读导语",
          "layoutEn": "Reading lead",
          "noteZh": "正文先列出七类控件，并点出最易混淆的标签页与分段控件。",
          "noteEn": "The lead names seven input patterns and introduces the most easily confused pair.",
          "bounds": {
            "desktop": {
              "topPct": 0.0,
              "heightPct": 13.2682
            },
            "mobile": {
              "topPct": 0.0,
              "heightPct": 16.5286
            }
          }
        },
        {
          "index": "02",
          "nameZh": "选择决策树",
          "nameEn": "Selection decision tree",
          "layoutZh": "分支图",
          "layoutEn": "Branch diagram",
          "noteZh": "从一次选择是否立即生效开始读；灰色菱形记录判断，浅绿色方框给出结果。",
          "noteEn": "Gray diamonds ask the next question; pale green rectangles name the resulting control.",
          "bounds": {
            "desktop": {
              "topPct": 13.2682,
              "heightPct": 45.8566
            },
            "mobile": {
              "topPct": 16.5286,
              "heightPct": 15.0794
            }
          }
        },
        {
          "index": "03",
          "nameZh": "快速对照表",
          "nameEn": "Quick reference",
          "layoutZh": "斑马表格",
          "layoutEn": "Striped table",
          "noteZh": "组件名留在第一列；长条件在第二列折行，窄屏不把表拆成卡片。",
          "noteEn": "Names stay in the first column. Conditions wrap beside them, even on the phone.",
          "bounds": {
            "desktop": {
              "topPct": 59.1248,
              "heightPct": 24.2551
            },
            "mobile": {
              "topPct": 31.608,
              "heightPct": 46.9634
            }
          }
        },
        {
          "index": "04",
          "nameZh": "近似控件辨析",
          "nameEn": "Tabs vs segmented controls",
          "layoutZh": "条目对比",
          "layoutEn": "Bullet contrast",
          "noteZh": "两段对比解释是切换内容还是记录选项；最后以一个判断句收束。",
          "noteEn": "Two bullets distinguish navigation from a stored choice, followed by the final decision rule.",
          "bounds": {
            "desktop": {
              "topPct": 83.3799,
              "heightPct": 16.6201
            },
            "mobile": {
              "topPct": 78.5714,
              "heightPct": 21.4286
            }
          }
        }
      ]
    },
    {
      "id": "spacing",
      "titleZh": "间距标尺",
      "titleEn": "Spacing tokens",
      "path": "/iframe.html?id=tokens-spacing--docs&viewMode=docs",
      "url": "https://blade.razorpay.com/iframe.html?id=tokens-spacing--docs&viewMode=docs",
      "desktopImg": "/catalog/razorpay/pages/spacing-desktop.jpg",
      "mobileImg": "/catalog/razorpay/pages/spacing-mobile.jpg",
      "anatomy": [
        {
          "index": "01",
          "nameZh": "间距首屏",
          "nameEn": "Spacing introduction",
          "layoutZh": "标题引言",
          "layoutEn": "Heading and quote",
          "noteZh": "标题后有一条带浅蓝左边线的提示，指向 makeSpace 方法。",
          "noteEn": "A left-ruled note below the title points to the makeSpace utility.",
          "bounds": {
            "desktop": {
              "topPct": 0.0,
              "heightPct": 17.5556
            },
            "mobile": {
              "topPct": 0.0,
              "heightPct": 21.564
            }
          }
        },
        {
          "index": "02",
          "nameZh": "基础间距",
          "nameEn": "Fine spacing steps",
          "layoutZh": "三列表尺",
          "layoutEn": "Token ruler",
          "noteZh": "前八档列出 0、2、4、8、12、16、20、24px，色块尺寸随数值增大。",
          "noteEn": "The first eight tokens run from 0 to 24px; each sand-colored swatch uses the displayed size.",
          "bounds": {
            "desktop": {
              "topPct": 17.5556,
              "heightPct": 33.0
            },
            "mobile": {
              "topPct": 21.564,
              "heightPct": 35.1896
            }
          }
        },
        {
          "index": "03",
          "nameZh": "大档间距",
          "nameEn": "Large spacing steps",
          "layoutZh": "递增图块",
          "layoutEn": "Growing squares",
          "noteZh": "最后四档为 32、40、48、56px。行高随示例方块增长，下方是画布原有留白。",
          "noteEn": "The final four steps are 32, 40, 48 and 56px. Rows grow around the larger samples; the canvas ends with native whitespace.",
          "bounds": {
            "desktop": {
              "topPct": 50.5556,
              "heightPct": 49.4444
            },
            "mobile": {
              "topPct": 56.7536,
              "heightPct": 43.2464
            }
          }
        }
      ]
    }
  ],
  "sections": [
    {
      "id": "selection-lead",
      "index": "01",
      "nameZh": "控件选择导语",
      "nameEn": "Selection guide opening",
      "selector": "article: h1 through opening paragraphs",
      "bbox": "1440 × 285px; x=0, y=0 CSS px @2x",
      "img": "/catalog/razorpay/sections/01-selection-lead.jpg",
      "noteZh": "七类控件以蓝色行内链接嵌入短段落；没有营销号召按钮。",
      "noteEn": "Seven blue inline links sit inside two short paragraphs, without a sales call to action."
    },
    {
      "id": "decision-tree",
      "index": "02",
      "nameZh": "判断与结果",
      "nameEn": "Decision tree",
      "selector": "h2 + paragraph + svg",
      "bbox": "1440 × 985px; x=0, y=285 CSS px @2x",
      "img": "/catalog/razorpay/sections/02-decision-tree.jpg",
      "noteZh": "每一条连线通向下一道判断或一个可用控件；图外没有额外卡片边框。",
      "noteEn": "Each edge leads to another test or a recommended control; no card frame boxes the diagram in."
    },
    {
      "id": "comparison-table",
      "index": "03",
      "nameZh": "控件查找表",
      "nameEn": "Control lookup table",
      "selector": "h2 + table",
      "bbox": "1440 × 521px; x=0, y=1270 CSS px @2x",
      "img": "/catalog/razorpay/sections/03-comparison-table.jpg",
      "noteZh": "浅色条纹跨越整行，链接、短名称和解释被分到两列。",
      "noteEn": "Alternating tints span whole rows; two columns separate linked control names from explanations."
    },
    {
      "id": "tabs-decision",
      "index": "04",
      "nameZh": "操作与导航",
      "nameEn": "Action versus navigation",
      "selector": "final h2 + explanatory list",
      "bbox": "1440 × 357px; x=0, y=1791 CSS px @2x",
      "img": "/catalog/razorpay/sections/04-tabs-decision.jpg",
      "noteZh": "以可导航页签与原地改变选项的两条可验证行为结束文档。",
      "noteEn": "The guide ends with two testable behaviors: navigating between views versus setting a value in place."
    },
    {
      "id": "spacing-scale",
      "index": "05",
      "nameZh": "十二档间距",
      "nameEn": "Twelve spacing steps",
      "selector": "article h1 + blockquote + table",
      "bbox": "1440 × 652px; x=0, y=48 CSS px @2x",
      "img": "/catalog/razorpay/sections/05-spacing-scale.jpg",
      "noteZh": "微小至 56px 的方块和原始 token 名并排，不用装饰图替代尺寸。",
      "noteEn": "The examples grow to 56px beside the literal token names. Their geometry demonstrates the values directly."
    }
  ],
  "measuredColors": [
    {
      "roleZh": "文档底色",
      "roleEn": "Article canvas",
      "cssVar": "UIFino alias (cover pixel): --blade-ref-canvas",
      "hex": "#FFFFFF",
      "share": "66.82%"
    },
    {
      "roleZh": "目录背景",
      "roleEn": "Navigation rail",
      "cssVar": "UIFino alias (cover pixel): --blade-ref-rail",
      "hex": "#F1F4F8",
      "share": "19.18%"
    },
    {
      "roleZh": "表格偶数行",
      "roleEn": "Even table row",
      "cssVar": "UIFino alias (cover pixel): --blade-ref-stripe",
      "hex": "#F6F9FC",
      "share": "5.67%"
    },
    {
      "roleZh": "判断菱形",
      "roleEn": "Decision diamond",
      "cssVar": "UIFino alias (cover pixel): --blade-ref-decision",
      "hex": "#EEEEEE",
      "share": "2.45%"
    },
    {
      "roleZh": "正文墨色",
      "roleEn": "Paragraph ink",
      "cssVar": "UIFino alias (cover pixel): --blade-ref-ink",
      "hex": "#132644",
      "share": "1.06%"
    },
    {
      "roleZh": "结果节点",
      "roleEn": "Result node",
      "cssVar": "UIFino alias (cover pixel): --blade-ref-result",
      "hex": "#E7F5EE",
      "share": "1.00%"
    },
    {
      "roleZh": "控件链接",
      "roleEn": "Control link",
      "cssVar": "UIFino alias (cover pixel): --blade-ref-accent",
      "hex": "#1364F1",
      "share": "0.39%"
    }
  ],
  "measuredTypography": [
    {
      "level": "Article title",
      "detectedFamily": "TASA Orbiter",
      "freeAlternative": "Inter",
      "size": "32px",
      "weight": "700",
      "lineHeight": "normal",
      "tracking": "normal",
      "cssSnippet": "font-family: 'TASA Orbiter', sans-serif; font-size: 32px; font-weight: 700; line-height: normal; color: rgb(19, 38, 68);"
    },
    {
      "level": "Section heading",
      "detectedFamily": "TASA Orbiter",
      "freeAlternative": "Inter",
      "size": "24px",
      "weight": "700",
      "lineHeight": "normal",
      "tracking": "normal",
      "cssSnippet": "font-family: 'TASA Orbiter', sans-serif; font-size: 24px; font-weight: 700; line-height: normal; color: rgb(19, 38, 68);"
    },
    {
      "level": "Article body",
      "detectedFamily": "Inter",
      "freeAlternative": "Inter",
      "size": "14px",
      "weight": "400",
      "lineHeight": "24px",
      "tracking": "normal",
      "cssSnippet": "font-family: 'Inter', sans-serif; font-size: 14px; font-weight: 400; line-height: 24px; color: rgb(19, 38, 68);"
    },
    {
      "level": "Inline link",
      "detectedFamily": "Inter",
      "freeAlternative": "Inter",
      "size": "14px",
      "weight": "500",
      "lineHeight": "24px",
      "tracking": "normal",
      "cssSnippet": "font-family: 'Inter', sans-serif; font-size: 14px; font-weight: 500; line-height: 24px; color: rgb(19, 100, 241);"
    }
  ],
  "measuredGeometry": [
    {
      "targetZh": "阅读列",
      "targetEn": "Article column",
      "radius": "0px",
      "border": "none",
      "shadow": "none",
      "extra": "1000px max width; 64px top and bottom; 20px mobile side gutters",
      "cssSnippet": "max-width: 1000px; margin-inline: auto; padding-block: 64px;"
    },
    {
      "targetZh": "控件速查单元格",
      "targetEn": "Control reference cell",
      "radius": "0px",
      "border": "collapsed table edges",
      "shadow": "none",
      "extra": "8px block / 12px inline padding; first desktop name cell 180px",
      "cssSnippet": "padding: 8px 12px; border-radius: 0; line-height: 24px;"
    },
    {
      "targetZh": "间距示例方块",
      "targetEn": "Largest spacing swatch",
      "radius": "0px",
      "border": "none",
      "shadow": "none",
      "extra": "56 × 56px; actual CSS fill rgba(223, 135, 0, 0.18)",
      "cssSnippet": "width: 56px; height: 56px; background: rgba(223,135,0,.18);"
    }
  ],
  "hoverDiffs": [
    {
      "targetZh": "目录设置",
      "targetEn": "Settings control",
      "restBg": "rgba(0, 0, 0, 0)",
      "restBorder": "rgb(102, 102, 102)",
      "restColor": "rgb(102, 102, 102)",
      "hoverBg": "rgba(19, 100, 241, 0.14)",
      "hoverBorder": "rgb(19, 100, 241)",
      "hoverColor": "rgb(19, 100, 241)",
      "transition": "background 0.15s ease-out, box-shadow 0.15s ease-out",
      "cssSnippet": "[aria-label=\"Settings\"]:hover { background: rgba(19, 100, 241, 0.14); color: rgb(19, 100, 241); }"
    },
    {
      "targetZh": "目录折叠",
      "targetEn": "Guides section toggle",
      "restBg": "rgba(0, 0, 0, 0)",
      "restBorder": "rgb(102, 102, 102)",
      "restColor": "rgb(102, 102, 102)",
      "hoverBg": "rgba(19, 100, 241, 0.137)",
      "hoverBorder": "rgb(19, 100, 241)",
      "hoverColor": "rgb(19, 100, 241)",
      "transition": "background 0.15s ease-out, box-shadow 0.15s ease-out",
      "cssSnippet": "button[aria-label=\"Collapse\"]:hover { background: rgba(19, 100, 241, 0.137); color: rgb(19, 100, 241); }"
    }
  ]
};
