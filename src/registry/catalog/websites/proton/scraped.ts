import type { CatalogScrapedData } from "@/core/design-md";

export const protonScrapedData: CatalogScrapedData = {
  "capturedAt": "2026-12-23",
  "containerMaxWidth": "1000px",
  "pages": [
    {
      "id": "home",
      "titleZh": "安全偏好开关",
      "titleEn": "Settings toggle row",
      "path": "/iframe.html?id=components-settings-toggle-row--docs&viewMode=docs",
      "url": "https://design-system.protontech.ch/iframe.html?id=components-settings-toggle-row--docs&viewMode=docs",
      "desktopImg": "/catalog/proton/pages/home-desktop.jpg",
      "mobileImg": "/catalog/proton/pages/home-mobile.jpg",
      "anatomy": [
        {
          "index": "01",
          "nameZh": "首屏组件用法",
          "nameEn": "Component introduction",
          "layoutZh": "标题说明",
          "layoutEn": "Title and prose",
          "noteZh": "标题和说明解释如何把标签与开关关联；此处是独立文档，不是导航栏。",
          "noteEn": "The title and introduction explain the label–switch relationship. The standalone document has no navigation bar.",
          "bounds": {
            "desktop": {
              "topPct": 0.0,
              "heightPct": 5.8807
            },
            "mobile": {
              "topPct": 0.0,
              "heightPct": 8.9104
            }
          }
        },
        {
          "index": "02",
          "nameZh": "示例与属性",
          "nameEn": "Example and props",
          "layoutZh": "样例加表",
          "layoutEn": "Demo and table",
          "noteZh": "先演示真实开关，再列出 id、label、toggle 三项属性。",
          "noteEn": "A working switch precedes a three-row argument table for id, label and toggle.",
          "bounds": {
            "desktop": {
              "topPct": 5.8807,
              "heightPct": 15.2954
            },
            "mobile": {
              "topPct": 8.9104,
              "heightPct": 12.3375
            }
          }
        },
        {
          "index": "03",
          "nameZh": "基础与说明行",
          "nameEn": "Label variants",
          "layoutZh": "单列样例",
          "layoutEn": "Stacked variants",
          "noteZh": "对照基础行、带说明行及带文字链接的行，窄屏让说明自然换行。",
          "noteEn": "Compare a bare label, helper text and an inline link; narrow screens wrap the copy.",
          "bounds": {
            "desktop": {
              "topPct": 21.1761,
              "heightPct": 30.6737
            },
            "mobile": {
              "topPct": 21.2479,
              "heightPct": 29.4729
            }
          }
        },
        {
          "index": "04",
          "nameZh": "等待和禁用",
          "nameEn": "Pending and disabled",
          "layoutZh": "状态对照",
          "layoutEn": "State pair",
          "noteZh": "等待时显示反馈，禁用示例用弱化颜色和文字解释原因。",
          "noteEn": "The pending example describes temporary feedback; a disabled row explains why in muted text.",
          "bounds": {
            "desktop": {
              "topPct": 51.8498,
              "heightPct": 21.2038
            },
            "mobile": {
              "topPct": 50.7209,
              "heightPct": 21.4606
            }
          }
        },
        {
          "index": "05",
          "nameZh": "无图标与组合卡",
          "nameEn": "Bare and grouped rows",
          "layoutZh": "组内分隔",
          "layoutEn": "Grouped rows",
          "noteZh": "去掉前置图标的例子之后，三种安全首选项合入同一张卡。",
          "noteEn": "After a row without the icon column, three security preferences share one card.",
          "bounds": {
            "desktop": {
              "topPct": 73.0536,
              "heightPct": 26.9464
            },
            "mobile": {
              "topPct": 72.1815,
              "heightPct": 27.8185
            }
          }
        }
      ]
    },
    {
      "id": "taxonomy",
      "titleZh": "主题令牌分类",
      "titleEn": "Theme taxonomy",
      "path": "/iframe.html?id=core-concepts-theming-taxonomy--docs&viewMode=docs",
      "url": "https://design-system.protontech.ch/iframe.html?id=core-concepts-theming-taxonomy--docs&viewMode=docs",
      "desktopImg": "/catalog/proton/pages/taxonomy-desktop.jpg",
      "mobileImg": "/catalog/proton/pages/taxonomy-mobile.jpg",
      "anatomy": [
        {
          "index": "01",
          "nameZh": "首屏使用背景",
          "nameEn": "Token usage context",
          "layoutZh": "警示引言",
          "layoutEn": "Caution and intro",
          "noteZh": "标题下的黄色边线说明先看变量用途，再看各主题下的实际值。",
          "noteEn": "An amber-edged callout introduces choosing a token by purpose rather than a particular value.",
          "bounds": {
            "desktop": {
              "topPct": 0.0,
              "heightPct": 5.9497
            },
            "mobile": {
              "topPct": 0.0,
              "heightPct": 7.4531
            }
          }
        },
        {
          "index": "02",
          "nameZh": "必需变量与词尾",
          "nameEn": "Required names and suffixes",
          "layoutZh": "命名示例",
          "layoutEn": "Naming guide",
          "noteZh": "先解释命名结构，再用 hover、active 和 contrast 说明状态与对比。",
          "noteEn": "The naming pattern precedes hover, active and contrast terminology.",
          "bounds": {
            "desktop": {
              "topPct": 5.9497,
              "heightPct": 8.4014
            },
            "mobile": {
              "topPct": 7.4531,
              "heightPct": 12.9491
            }
          }
        },
        {
          "index": "03",
          "nameZh": "语义上下文",
          "nameEn": "Semantic contexts",
          "layoutZh": "代码清单",
          "layoutEn": "Code listing",
          "noteZh": "从 Primary 到 Backdrop，按用途逐组解释并展示对应变量。",
          "noteEn": "Primary through Backdrop each pair a purpose with its own code panel.",
          "bounds": {
            "desktop": {
              "topPct": 14.3511,
              "heightPct": 48.0876
            },
            "mobile": {
              "topPct": 20.4021,
              "heightPct": 46.8499
            }
          }
        },
        {
          "index": "04",
          "nameZh": "可选变量表",
          "nameEn": "Optional variable list",
          "layoutZh": "变量长表",
          "layoutEn": "Token inventory",
          "noteZh": "最后将可选变量放进一份代码清单，窄屏代码区可独立横向阅读。",
          "noteEn": "The document ends with a single optional-token inventory; wide lines stay within the narrow code area.",
          "bounds": {
            "desktop": {
              "topPct": 62.4387,
              "heightPct": 37.5613
            },
            "mobile": {
              "topPct": 67.252,
              "heightPct": 32.748
            }
          }
        }
      ]
    }
  ],
  "sections": [
    {
      "id": "field",
      "index": "01",
      "nameZh": "验证器开关",
      "nameEn": "Authenticator switch",
      "selector": ".sbdocs-preview",
      "bbox": "1440 × 324px (y: 192px)",
      "img": "/catalog/proton/sections/01-field.jpg",
      "noteZh": "图标、标签和开关共用一行，灰色演示区包着白色设置卡。",
      "noteEn": "A white settings card places icon, label and switch on one line inside a warm gray demo surface."
    },
    {
      "id": "description",
      "index": "02",
      "nameZh": "实体密钥设置",
      "nameEn": "Physical key preference",
      "selector": ".settings-icon-row",
      "bbox": "1440 × 361px (y: 1118px)",
      "img": "/catalog/proton/sections/02-description.jpg",
      "noteZh": "说明文字留在标签列，并不挤占右侧开关。",
      "noteEn": "The helper text stays with the label rather than occupying the switch column."
    },
    {
      "id": "stacked",
      "index": "03",
      "nameZh": "同卡三项设置",
      "nameEn": "Three settings in one card",
      "selector": ".DashboardCard",
      "bbox": "1440 × 551px (y: 3020px)",
      "img": "/catalog/proton/sections/03-stacked.jpg",
      "noteZh": "三个开关行共享白色卡片，最后一行没有说明文字。",
      "noteEn": "Three switch rows share one card; the last has no helper text."
    },
    {
      "id": "contract",
      "index": "04",
      "nameZh": "必需变量约定",
      "nameEn": "Mandatory naming contract",
      "selector": ".alert-block",
      "bbox": "1440 × 278px (y: 340px)",
      "img": "/catalog/proton/sections/04-contract.jpg",
      "noteZh": "名称表达式跟在说明句中，再用左边线提示变量所有权。",
      "noteEn": "An inline naming expression precedes a left-striped note about variable ownership."
    },
    {
      "id": "signal",
      "index": "05",
      "nameZh": "语义信号组",
      "nameEn": "Semantic signal group",
      "selector": "h3#signal",
      "bbox": "1440 × 663px (y: 1070px)",
      "img": "/catalog/proton/sections/05-signal.jpg",
      "noteZh": "四种用途先列成短清单，然后给出成组的 CSS 变量名。",
      "noteEn": "Four semantic purposes come first; one code panel groups their CSS variable names."
    }
  ],
  "measuredColors": [
    {
      "roleZh": "纸面白",
      "roleEn": "Canvas",
      "cssVar": "--sample-canvas",
      "hex": "#FFFFFF",
      "share": "124 DOM samples"
    },
    {
      "roleZh": "演示灰底",
      "roleEn": "Demo surface",
      "cssVar": "--sample-demo-surface",
      "hex": "#F5F4F2",
      "share": "20 DOM samples"
    },
    {
      "roleZh": "主标题",
      "roleEn": "Title ink",
      "cssVar": "--sample-title-ink",
      "hex": "#0C0C14",
      "share": "282 DOM samples"
    },
    {
      "roleZh": "说明文字",
      "roleEn": "Documentation copy",
      "cssVar": "--sample-documentation-copy",
      "hex": "#2E3338",
      "share": "214 DOM samples"
    },
    {
      "roleZh": "工具弱字",
      "roleEn": "Toolbar ink",
      "cssVar": "--sample-toolbar-ink",
      "hex": "#5C6570",
      "share": "55 DOM samples"
    },
    {
      "roleZh": "浅色代码底",
      "roleEn": "Inline code",
      "cssVar": "--sample-inline-code",
      "hex": "#F6F9FC",
      "share": "24 DOM samples"
    },
    {
      "roleZh": "代码边线",
      "roleEn": "Code border",
      "cssVar": "--sample-code-border",
      "hex": "#ECF2F9",
      "share": "24 DOM samples"
    },
    {
      "roleZh": "交互紫",
      "roleEn": "Interactive violet",
      "cssVar": "--sample-interactive-violet",
      "hex": "#6D4AFF",
      "share": "14 DOM samples"
    }
  ],
  "measuredTypography": [
    {
      "level": "Documentation title",
      "detectedFamily": "-apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, Oxygen-Sans, Ubuntu, Cantarell, \"Helvetica Neue\", sans-serif",
      "freeAlternative": "Inter",
      "size": "32px",
      "weight": "700",
      "lineHeight": "36px",
      "tracking": "normal",
      "cssSnippet": "font-family: -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, Oxygen-Sans, Ubuntu, Cantarell, \"Helvetica Neue\", sans-serif; font-size: 32px; font-weight: 700; line-height: 36px;"
    },
    {
      "level": "Documentation body",
      "detectedFamily": "-apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, Oxygen-Sans, Ubuntu, Cantarell, \"Helvetica Neue\", sans-serif",
      "freeAlternative": "Inter",
      "size": "14px",
      "weight": "400",
      "lineHeight": "24px",
      "tracking": "normal",
      "cssSnippet": "font-family: -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, Oxygen-Sans, Ubuntu, Cantarell, \"Helvetica Neue\", sans-serif; font-size: 14px; font-weight: 400; line-height: 24px;"
    },
    {
      "level": "Settings label",
      "detectedFamily": "InterVariable, system-ui, sans-serif",
      "freeAlternative": "Inter",
      "size": "14px",
      "weight": "600",
      "lineHeight": "20px",
      "tracking": "normal",
      "cssSnippet": "font-family: InterVariable, system-ui, sans-serif; font-size: 14px; font-weight: 600; line-height: 20px;"
    },
    {
      "level": "Inline variable",
      "detectedFamily": "SFMono-Regular, Consolas, \"Liberation Mono\", Menlo, monospace, monospace",
      "freeAlternative": "JetBrains Mono",
      "size": "13px",
      "weight": "400",
      "lineHeight": "13px",
      "tracking": "normal",
      "cssSnippet": "font-family: SFMono-Regular, Consolas, \"Liberation Mono\", Menlo, monospace, monospace; font-size: 13px; font-weight: 400; line-height: 13px;"
    }
  ],
  "measuredGeometry": [
    {
      "targetZh": "白色设置卡",
      "targetEn": "Settings card",
      "radius": "16px",
      "border": "0px none rgb(12, 12, 20)",
      "shadow": "rgba(0, 0, 0, 0.1) 0px 1px 4px 0px",
      "extra": "874 × 72px; padding 0px",
      "cssSnippet": ".DashboardCard { border-radius: 16px; padding: 0px; box-shadow: rgba(0, 0, 0, 0.1) 0px 1px 4px 0px; }"
    },
    {
      "targetZh": "开关轨道",
      "targetEn": "Toggle track",
      "radius": "20px",
      "border": "0px none rgb(12, 12, 20)",
      "shadow": "none",
      "extra": "40 × 24px; padding 0px",
      "cssSnippet": ".toggle-container { border-radius: 20px; padding: 0px; box-shadow: none; }"
    },
    {
      "targetZh": "代码标签",
      "targetEn": "Inline identifier",
      "radius": "3px",
      "border": "1px solid rgb(236, 242, 249)",
      "shadow": "none",
      "extra": "28 × 21px; padding 3px 5px",
      "cssSnippet": "code { border-radius: 3px; padding: 3px 5px; box-shadow: none; }"
    },
    {
      "targetZh": "演示背景",
      "targetEn": "Demo surface",
      "radius": "0px",
      "border": "0px none rgb(12, 12, 20)",
      "shadow": "none",
      "extra": "938 × 136px; padding 32px",
      "cssSnippet": ".bg-weak { border-radius: 0px; padding: 32px; box-shadow: none; }"
    }
  ],
  "hoverDiffs": [
    {
      "targetZh": "缩放按钮",
      "targetEn": "Zoom control",
      "restBg": "rgba(0, 0, 0, 0)",
      "restBorder": "rgb(92, 101, 112)",
      "restColor": "rgb(92, 101, 112)",
      "hoverBg": "rgba(109, 74, 255, 0.14)",
      "hoverBorder": "rgb(109, 74, 255)",
      "hoverColor": "rgb(109, 74, 255)",
      "transition": "background 0.15s ease-out, box-shadow 0.15s ease-out",
      "cssSnippet": "button[aria-label=\"Zoom in\"]:hover { background: rgba(109, 74, 255, 0.14); color: rgb(109, 74, 255); text-decoration: none; }"
    },
    {
      "targetZh": "正文链接",
      "targetEn": "Inline cross-reference",
      "restBg": "rgb(255, 255, 255)",
      "restBorder": "rgb(12, 12, 20)",
      "restColor": "rgb(12, 12, 20)",
      "hoverBg": "rgb(255, 255, 255)",
      "hoverBorder": "rgb(12, 12, 20)",
      "hoverColor": "rgb(12, 12, 20)",
      "transition": "all",
      "cssSnippet": "p a:hover { background: rgb(255, 255, 255); color: rgb(12, 12, 20); text-decoration: none; }"
    }
  ]
};
