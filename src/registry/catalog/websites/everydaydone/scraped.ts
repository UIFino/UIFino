import type { CatalogScrapedData } from "@/core/design-md";

export const everydayDoneScrapedData: CatalogScrapedData = {
  "capturedAt": "2026-12-24",
  "containerMaxWidth": "1440px tool viewport with 390px context rail and 1050px main; 934.81px tool box; phone 390px viewport with true 346px tool box",
  "pages": [
    {
      "id": "recipe",
      "path": "/tools/recipe-scaler",
      "url": "https://everydaydone.app/tools/recipe-scaler",
      "titleZh": "配方比例换算",
      "titleEn": "Recipe Scaler",
      "desktopImg": "/catalog/everydaydone/pages/recipe-desktop.jpg",
      "mobileImg": "/catalog/everydaydone/pages/recipe-mobile.jpg",
      "anatomy": [
        {
          "index": "01",
          "nameZh": "现场导航栏",
          "nameEn": "Site navigation",
          "layoutZh": "横向导航",
          "layoutEn": "Header row",
          "noteZh": "原站76px炭黑顶栏含实际绿色原标和搜索入口；手机自然隐藏Ready状态，不含用户账户。",
          "noteEn": "The original 76px charcoal header has the real green mark and search link. The phone naturally hides Ready to use; there is no user account.",
          "bounds": {
            "desktop": {
              "topPct": 0.0,
              "heightPct": 6.0032
            },
            "mobile": {
              "topPct": 0.0,
              "heightPct": 2.6398
            }
          }
        },
        {
          "index": "02",
          "nameZh": "配方比例工作区",
          "nameEn": "Recipe scaling workspace",
          "layoutZh": "配方双区",
          "layoutEn": "Recipe editor",
          "noteZh": "桌面390px说明侧栏与白色编辑区、淡蓝结果同屏；手机说明、输入及结果顺序堆叠。默认4→6份，三条原站普通食材得×1.5，无营养判断。",
          "noteEn": "Desktop pairs a 390px context rail with a white editor and pale-blue result; phones stack context, inputs and result. The source default 4→6 servings gives ×1.5 for three ordinary sample ingredients; this is not nutrition advice.",
          "bounds": {
            "desktop": {
              "topPct": 6.0032,
              "heightPct": 42.97
            },
            "mobile": {
              "topPct": 2.6398,
              "heightPct": 64.3626
            }
          }
        },
        {
          "index": "03",
          "nameZh": "操作指南和提示",
          "nameEn": "Instructions and note",
          "layoutZh": "三步说明",
          "layoutEn": "Three-step guide",
          "noteZh": "右区三步指引搭配暖灰提示块，移动端逐项排列；左侧背景及信息栏仍是该原始页面，不另造卡片。",
          "noteEn": "Three guide steps sit beside a warm-gray note; on phones they stack. The desktop left rail remains part of the genuine page, not another card.",
          "bounds": {
            "desktop": {
              "topPct": 48.9731,
              "heightPct": 24.3286
            },
            "mobile": {
              "topPct": 67.0024,
              "heightPct": 20.4585
            }
          }
        },
        {
          "index": "04",
          "nameZh": "相关工具入口",
          "nameEn": "Related tools",
          "layoutZh": "两行链接",
          "layoutEn": "Related links",
          "noteZh": "两条真实相关工具链接及分隔线，手机保持单列；均未点击或触发其他工具。",
          "noteEn": "Two genuine related-tool links with separators remain single-column on phones; no other tool was opened.",
          "bounds": {
            "desktop": {
              "topPct": 73.3017,
              "heightPct": 17.2196
            },
            "mobile": {
              "topPct": 87.4609,
              "heightPct": 7.5721
            }
          }
        },
        {
          "index": "05",
          "nameZh": "原网站页脚",
          "nameEn": "Site footer",
          "layoutZh": "底栏品牌",
          "layoutEn": "Brand footer",
          "noteZh": "炭黑底、原始绿色小标和免账号说明；桌面120px、手机143px。",
          "noteEn": "The charcoal footer retains the real green mark and no-account copy: 120px desktop, 143px phone.",
          "bounds": {
            "desktop": {
              "topPct": 90.5213,
              "heightPct": 9.4787
            },
            "mobile": {
              "topPct": 95.033,
              "heightPct": 4.967
            }
          }
        }
      ]
    },
    {
      "id": "comparator",
      "path": "/tools/best-value-comparator",
      "url": "https://everydaydone.app/tools/best-value-comparator",
      "titleZh": "包装单位价格比较",
      "titleEn": "Best Value Comparator",
      "desktopImg": "/catalog/everydaydone/pages/comparator-desktop.jpg",
      "mobileImg": "/catalog/everydaydone/pages/comparator-mobile.jpg",
      "anatomy": [
        {
          "index": "01",
          "nameZh": "现场导航栏",
          "nameEn": "Site navigation",
          "layoutZh": "横向导航",
          "layoutEn": "Header row",
          "noteZh": "原站76px炭黑顶栏含实际绿色原标和搜索入口；手机自然隐藏Ready状态，不含用户账户。",
          "noteEn": "The original 76px charcoal header has the real green mark and search link. The phone naturally hides Ready to use; there is no user account.",
          "bounds": {
            "desktop": {
              "topPct": 0.0,
              "heightPct": 6.0032
            },
            "mobile": {
              "topPct": 0.0,
              "heightPct": 2.6216
            }
          }
        },
        {
          "index": "02",
          "nameZh": "单价比较工作区",
          "nameEn": "Unit-price workspace",
          "layoutZh": "双栏比价",
          "layoutEn": "Price comparison",
          "noteZh": "桌面两条内置无品牌包装样例与淡蓝结果区，手机每个商品拆成多行。原示例$8.50/750g与$12.90/1.2kg，输出仅算术对比，非真实售价或购买建议。",
          "noteEn": "Desktop shows two source-default unbranded pack rows and the pale-blue result; phones wrap each product into rows. $8.50/750g and $12.90/1.2kg are illustrative arithmetic, not live prices or purchase advice.",
          "bounds": {
            "desktop": {
              "topPct": 6.0032,
              "heightPct": 42.97
            },
            "mobile": {
              "topPct": 2.6216,
              "heightPct": 64.574
            }
          }
        },
        {
          "index": "03",
          "nameZh": "操作指南和提示",
          "nameEn": "Instructions and note",
          "layoutZh": "三步说明",
          "layoutEn": "Three-step guide",
          "noteZh": "右区三步指引搭配暖灰提示块，移动端逐项排列；左侧背景及信息栏仍是该原始页面，不另造卡片。",
          "noteEn": "Three guide steps sit beside a warm-gray note; on phones they stack. The desktop left rail remains part of the genuine page, not another card.",
          "bounds": {
            "desktop": {
              "topPct": 48.9731,
              "heightPct": 24.3286
            },
            "mobile": {
              "topPct": 67.1956,
              "heightPct": 20.3518
            }
          }
        },
        {
          "index": "04",
          "nameZh": "相关工具入口",
          "nameEn": "Related tools",
          "layoutZh": "两行链接",
          "layoutEn": "Related links",
          "noteZh": "两条真实相关工具链接及分隔线，手机保持单列；均未点击或触发其他工具。",
          "noteEn": "Two genuine related-tool links with separators remain single-column on phones; no other tool was opened.",
          "bounds": {
            "desktop": {
              "topPct": 73.3017,
              "heightPct": 17.2196
            },
            "mobile": {
              "topPct": 87.5474,
              "heightPct": 7.5198
            }
          }
        },
        {
          "index": "05",
          "nameZh": "原网站页脚",
          "nameEn": "Site footer",
          "layoutZh": "底栏品牌",
          "layoutEn": "Brand footer",
          "noteZh": "炭黑底、原始绿色小标和免账号说明；桌面120px、手机143px。",
          "noteEn": "The charcoal footer retains the real green mark and no-account copy: 120px desktop, 143px phone.",
          "bounds": {
            "desktop": {
              "topPct": 90.5213,
              "heightPct": 9.4787
            },
            "mobile": {
              "topPct": 95.0673,
              "heightPct": 4.9327
            }
          }
        }
      ]
    }
  ],
  "sections": [
    {
      "id": "header",
      "index": "01",
      "nameZh": "现场导航栏",
      "nameEn": "Site navigation",
      "selector": ".tool-nav",
      "bbox": "1440 × 76px",
      "img": "/catalog/everydaydone/sections/01-header.jpg",
      "noteZh": "原站76px炭黑顶栏含实际绿色原标和搜索入口；手机自然隐藏Ready状态，不含用户账户。",
      "noteEn": "The original 76px charcoal header has the real green mark and search link. The phone naturally hides Ready to use; there is no user account."
    },
    {
      "id": "recipe-workspace",
      "index": "02",
      "nameZh": "配方比例工作区",
      "nameEn": "Recipe scaling workspace",
      "selector": ".tool-identity + .tool-body .workspace",
      "bbox": "1440 × 544px",
      "img": "/catalog/everydaydone/sections/02-recipe-workspace.jpg",
      "noteZh": "桌面390px说明侧栏与白色编辑区、淡蓝结果同屏；手机说明、输入及结果顺序堆叠。默认4→6份，三条原站普通食材得×1.5，无营养判断。",
      "noteEn": "Desktop pairs a 390px context rail with a white editor and pale-blue result; phones stack context, inputs and result. The source default 4→6 servings gives ×1.5 for three ordinary sample ingredients; this is not nutrition advice."
    },
    {
      "id": "recipe-guide",
      "index": "03",
      "nameZh": "操作指南和提示",
      "nameEn": "Instructions and note",
      "selector": ".tool-explainer",
      "bbox": "1440 × 308px",
      "img": "/catalog/everydaydone/sections/03-recipe-guide.jpg",
      "noteZh": "右区三步指引搭配暖灰提示块，移动端逐项排列；左侧背景及信息栏仍是该原始页面，不另造卡片。",
      "noteEn": "Three guide steps sit beside a warm-gray note; on phones they stack. The desktop left rail remains part of the genuine page, not another card."
    },
    {
      "id": "comparator-workspace",
      "index": "04",
      "nameZh": "单价比较工作区",
      "nameEn": "Unit-price workspace",
      "selector": ".tool-identity + .tool-body .workspace",
      "bbox": "1440 × 544px",
      "img": "/catalog/everydaydone/sections/04-comparator-workspace.jpg",
      "noteZh": "桌面两条内置无品牌包装样例与淡蓝结果区，手机每个商品拆成多行。原示例$8.50/750g与$12.90/1.2kg，输出仅算术对比，非真实售价或购买建议。",
      "noteEn": "Desktop shows two source-default unbranded pack rows and the pale-blue result; phones wrap each product into rows. $8.50/750g and $12.90/1.2kg are illustrative arithmetic, not live prices or purchase advice."
    },
    {
      "id": "comparator-guide",
      "index": "05",
      "nameZh": "操作指南和提示",
      "nameEn": "Instructions and note",
      "selector": ".tool-explainer (cut in native rail whitespace)",
      "bbox": "1440 × 308px",
      "img": "/catalog/everydaydone/sections/05-comparator-guide.jpg",
      "noteZh": "右区三步指引搭配暖灰提示块，移动端逐项排列；左侧背景及信息栏仍是该原始页面，不另造卡片。",
      "noteEn": "Three guide steps sit beside a warm-gray note; on phones they stack. The desktop left rail remains part of the genuine page, not another card."
    },
    {
      "id": "related-footer",
      "index": "06",
      "nameZh": "相关工具及页脚",
      "nameEn": "Related tools and footer",
      "selector": ".related-tools and .tool-footer",
      "bbox": "1440 × 338px",
      "img": "/catalog/everydaydone/sections/06-related-footer.jpg",
      "noteZh": "两条相关工具链接顺接炭黑原站页脚。链接未打开；没有下载或账号动作。",
      "noteEn": "Two related-tool links continue into the charcoal original footer. No link, download or account action was opened."
    }
  ],
  "measuredColors": [
    {
      "roleZh": "目录画布",
      "roleEn": "Directory canvas",
      "cssVar": "UIFino measured .shelf-page background",
      "hex": "#FBFCFE",
      "share": "14.3138%"
    },
    {
      "roleZh": "目录墨蓝",
      "roleEn": "Directory ink",
      "cssVar": "--shelf-ink",
      "hex": "#0D1B3A",
      "share": "0.6245%"
    },
    {
      "roleZh": "目录主蓝",
      "roleEn": "Directory primary",
      "cssVar": "--shelf-blue",
      "hex": "#2863DF",
      "share": "0.2388%"
    },
    {
      "roleZh": "目录卡框",
      "roleEn": "Directory card border",
      "cssVar": ".shelf-tool border-color",
      "hex": "#D7DFEA",
      "share": "0.4971%"
    },
    {
      "roleZh": "原站暖灰",
      "roleEn": "Identity canvas",
      "cssVar": "UIFino measured .tool-page-v2 background",
      "hex": "#EFEEE9",
      "share": "8.6347%"
    },
    {
      "roleZh": "工作区底色",
      "roleEn": "Workspace canvas",
      "cssVar": "UIFino measured .tool-body background",
      "hex": "#F8F7F3",
      "share": "12.2690%"
    },
    {
      "roleZh": "编辑白色",
      "roleEn": "Editor white",
      "cssVar": "UIFino measured .wide-tool background",
      "hex": "#FFFFFF",
      "share": "5.9916%"
    },
    {
      "roleZh": "结果淡蓝",
      "roleEn": "Result surface",
      "cssVar": "UIFino measured .comparison-results background",
      "hex": "#E9EDFF",
      "share": "3.3721%"
    },
    {
      "roleZh": "工具墨色",
      "roleEn": "Tool ink and header",
      "cssVar": "--ink",
      "hex": "#171717",
      "share": "6.2289%"
    },
    {
      "roleZh": "次级说明",
      "roleEn": "Muted description",
      "cssVar": ".tool-description color",
      "hex": "#5F5C55",
      "share": "0.0289%"
    },
    {
      "roleZh": "工具强调蓝",
      "roleEn": "Tool accent",
      "cssVar": "--blue",
      "hex": "#2855E7",
      "share": "0.0292%"
    },
    {
      "roleZh": "标志原色",
      "roleEn": "Header glyph green",
      "cssVar": ".brand-lockup-dark .brand-glyph color",
      "hex": "#86D29C",
      "share": "0.0237%"
    }
  ],
  "measuredTypography": [
    {
      "level": "Directory title",
      "detectedFamily": "Geist, \"Geist Fallback\", Arial, sans-serif",
      "freeAlternative": "Geist",
      "size": "50.4px",
      "weight": "690",
      "lineHeight": "48.384px",
      "tracking": "-2.772px",
      "cssSnippet": "font-family: Geist, \"Geist Fallback\", Arial, sans-serif; font-size: 50.4px; font-weight: 690; line-height: 48.384px; letter-spacing: -2.772px;"
    },
    {
      "level": "Desktop tool title",
      "detectedFamily": "Geist, \"Geist Fallback\", Arial, sans-serif",
      "freeAlternative": "Geist",
      "size": "51.84px",
      "weight": "670",
      "lineHeight": "49.7664px",
      "tracking": "-3.52512px",
      "cssSnippet": "font-family: Geist, \"Geist Fallback\", Arial, sans-serif; font-size: 51.84px; font-weight: 670; line-height: 49.7664px; letter-spacing: -3.52512px;"
    },
    {
      "level": "Phone tool title",
      "detectedFamily": "Geist, \"Geist Fallback\", Arial, sans-serif",
      "freeAlternative": "Geist",
      "size": "38px",
      "weight": "670",
      "lineHeight": "36.48px",
      "tracking": "-2.584px",
      "cssSnippet": "font-family: Geist, \"Geist Fallback\", Arial, sans-serif; font-size: 38px; font-weight: 670; line-height: 36.48px; letter-spacing: -2.584px;"
    },
    {
      "level": "Tool description",
      "detectedFamily": "Geist, \"Geist Fallback\", Arial, sans-serif",
      "freeAlternative": "Geist",
      "size": "14px",
      "weight": "400",
      "lineHeight": "23.1px",
      "tracking": "normal",
      "cssSnippet": "font-family: Geist, \"Geist Fallback\", Arial, sans-serif; font-size: 14px; font-weight: 400; line-height: 23.1px; letter-spacing: normal;"
    },
    {
      "level": "Tool category",
      "detectedFamily": "\"Geist Mono\", \"Geist Mono Fallback\", monospace",
      "freeAlternative": "Geist Mono",
      "size": "10px",
      "weight": "700",
      "lineHeight": "15px",
      "tracking": "1px",
      "cssSnippet": "font-family: \"Geist Mono\", \"Geist Mono Fallback\", monospace; font-size: 10px; font-weight: 700; line-height: 15px; letter-spacing: 1px;"
    },
    {
      "level": "Recipe result",
      "detectedFamily": "Geist, \"Geist Fallback\", Arial, sans-serif",
      "freeAlternative": "Geist",
      "size": "42px",
      "weight": "680",
      "lineHeight": "63px",
      "tracking": "-2.52px",
      "cssSnippet": "font-family: Geist, \"Geist Fallback\", Arial, sans-serif; font-size: 42px; font-weight: 680; line-height: 63px; letter-spacing: -2.52px;"
    }
  ],
  "measuredGeometry": [
    {
      "targetZh": "目录卡片",
      "targetEn": "Directory card",
      "radius": "7px",
      "border": "1px solid rgb(215, 223, 234)",
      "shadow": "none",
      "extra": "324.53 × 116 CSS px; padding 16px 54px 14px 18px; grid none",
      "cssSnippet": "border-radius: 7px; border: 1px solid rgb(215, 223, 234); box-shadow: none; padding: 16px 54px 14px 18px;"
    },
    {
      "targetZh": "桌面配方工具",
      "targetEn": "Desktop recipe tool",
      "radius": "0px",
      "border": "1px solid rgba(23, 23, 23, 0.18)",
      "shadow": "rgba(31, 37, 52, 0.07) 0px 10px 34px 0px",
      "extra": "934.81 × 460.31 CSS px; padding 0px; grid 583px 349.812px",
      "cssSnippet": "border-radius: 0px; border: 1px solid rgba(23, 23, 23, 0.18); box-shadow: rgba(31, 37, 52, 0.07) 0px 10px 34px 0px; padding: 0px;"
    },
    {
      "targetZh": "手机配方工具",
      "targetEn": "Phone recipe tool",
      "radius": "0px",
      "border": "1px solid rgba(23, 23, 23, 0.18)",
      "shadow": "rgba(31, 37, 52, 0.07) 0px 10px 34px 0px",
      "extra": "346 × 947.16 CSS px; padding 0px; grid 344px",
      "cssSnippet": "border-radius: 0px; border: 1px solid rgba(23, 23, 23, 0.18); box-shadow: rgba(31, 37, 52, 0.07) 0px 10px 34px 0px; padding: 0px;"
    },
    {
      "targetZh": "桌面添加按钮",
      "targetEn": "Desktop add button",
      "radius": "8px",
      "border": "1px solid rgba(40, 85, 231, 0.35)",
      "shadow": "none",
      "extra": "130 × 44 CSS px; padding 0px 16px; grid none",
      "cssSnippet": "border-radius: 8px; border: 1px solid rgba(40, 85, 231, 0.35); box-shadow: none; padding: 0px 16px;"
    },
    {
      "targetZh": "手机添加按钮",
      "targetEn": "Phone add button",
      "radius": "8px",
      "border": "1px solid rgba(40, 85, 231, 0.35)",
      "shadow": "none",
      "extra": "304 × 44 CSS px; padding 0px 16px; grid none",
      "cssSnippet": "border-radius: 8px; border: 1px solid rgba(40, 85, 231, 0.35); box-shadow: none; padding: 0px 16px;"
    }
  ],
  "hoverDiffs": [
    {
      "targetZh": "顶部搜索入口",
      "targetEn": "Header search link",
      "restBg": "rgba(0, 0, 0, 0)",
      "restBorder": "rgb(255, 255, 255)",
      "restColor": "rgb(255, 255, 255)",
      "hoverBg": "rgba(0, 0, 0, 0)",
      "hoverBorder": "rgb(255, 255, 255)",
      "hoverColor": "rgb(255, 255, 255)",
      "transition": "all",
      "cssSnippet": ".back-link:hover { opacity: 0.55; color: rgb(255, 255, 255); } /* measured rest opacity 1 */"
    },
    {
      "targetZh": "食材移除按钮",
      "targetEn": "Ingredient remove button",
      "restBg": "rgba(0, 0, 0, 0)",
      "restBorder": "rgb(104, 101, 94)",
      "restColor": "rgb(104, 101, 94)",
      "hoverBg": "rgba(0, 0, 0, 0)",
      "hoverBorder": "rgb(179, 58, 45)",
      "hoverColor": "rgb(179, 58, 45)",
      "transition": "all",
      "cssSnippet": ".ingredient-row .icon-button:not(:disabled):hover { opacity: 1; color: rgb(179, 58, 45); } /* measured rest opacity 1 */"
    }
  ]
};
