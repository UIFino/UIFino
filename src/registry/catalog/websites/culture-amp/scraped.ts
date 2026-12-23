import type { CatalogScrapedData } from "@/core/design-md";

export const cultureAmpScrapedData: CatalogScrapedData = {
  "capturedAt": "2026-12-23",
  "containerMaxWidth": "1392px (workflow form wrapper; upstream max-width)",
  "pages": [
    {
      "id": "home",
      "titleZh": "五档调查评分",
      "titleEn": "Survey rating states",
      "path": "/iframe.html?viewMode=story&id=components-likertscale--sticker-sheet-default",
      "url": "https://cultureamp.design/iframe.html?viewMode=story&id=components-likertscale--sticker-sheet-default",
      "desktopImg": "/catalog/culture-amp/pages/home-desktop.jpg",
      "mobileImg": "/catalog/culture-amp/pages/home-mobile.jpg",
      "anatomy": [
        {
          "index": "01",
          "nameZh": "量表首屏与未评分",
          "nameEn": "Scale opening and unrated example",
          "layoutZh": "空心五段",
          "layoutEn": "Five empty cells",
          "noteZh": "空白五段和 Not rated 文案独立于最低评分。",
          "noteEn": "Five outlined cells and an explicit Not rated label distinguish no answer from a low score.",
          "bounds": {
            "desktop": {
              "topPct": 0.0,
              "heightPct": 14.3229
            },
            "mobile": {
              "topPct": 0.0,
              "heightPct": 19.5498
            }
          }
        },
        {
          "index": "02",
          "nameZh": "低分两档",
          "nameEn": "Two lower ratings",
          "layoutZh": "逐格填充",
          "layoutEn": "Accumulating fill",
          "noteZh": "前两格从浅黄到金色逐档累加，勾号落在当前选中的格子中。",
          "noteEn": "The first two levels accumulate pale yellow and gold; a check marks the selected cell.",
          "bounds": {
            "desktop": {
              "topPct": 14.3229,
              "heightPct": 17.8385
            },
            "mobile": {
              "topPct": 19.5498,
              "heightPct": 23.5782
            }
          }
        },
        {
          "index": "03",
          "nameZh": "中性到同意",
          "nameEn": "Neutral to agreement",
          "layoutZh": "暖色递进",
          "layoutEn": "Warm sequence",
          "noteZh": "第三至五档从橙色推进到莓红；每行写出对应含义。",
          "noteEn": "The third through fifth levels add coral, orange and berry; each row spells out its meaning.",
          "bounds": {
            "desktop": {
              "topPct": 32.1615,
              "heightPct": 26.6927
            },
            "mobile": {
              "topPct": 43.128,
              "heightPct": 35.3081
            }
          }
        },
        {
          "index": "04",
          "nameZh": "错误示例",
          "nameEn": "Validation example",
          "layoutZh": "行内提示",
          "layoutEn": "Inline message",
          "noteZh": "最终示例没有评分，粉色错误提示直接紧跟在同一列下方。",
          "noteEn": "The final empty scale keeps the pink error message attached immediately beneath its options.",
          "bounds": {
            "desktop": {
              "topPct": 58.8542,
              "heightPct": 41.1458
            },
            "mobile": {
              "topPct": 78.436,
              "heightPct": 21.564
            }
          }
        }
      ]
    },
    {
      "id": "workflow",
      "titleZh": "创建自评周期",
      "titleEn": "Set up a reflection cycle",
      "path": "/iframe.html?viewMode=story&id=pages-workflow--playground",
      "url": "https://cultureamp.design/iframe.html?viewMode=story&id=pages-workflow--playground",
      "desktopImg": "/catalog/culture-amp/pages/workflow-desktop.jpg",
      "mobileImg": "/catalog/culture-amp/pages/workflow-mobile.jpg",
      "anatomy": [
        {
          "index": "01",
          "nameZh": "周期首屏与草稿",
          "nameEn": "Cycle opening and draft state",
          "layoutZh": "居中堆叠",
          "layoutEn": "Centered stack",
          "noteZh": "周期名、Settings 和 Draft 上下排列；手机将保存关闭动作移到标题下方。",
          "noteEn": "The cycle name, Settings and Draft stack; on mobile Save and close moves below the title.",
          "bounds": {
            "desktop": {
              "topPct": 0.0,
              "heightPct": 21.5
            },
            "mobile": {
              "topPct": 0.0,
              "heightPct": 30.9255
            }
          }
        },
        {
          "index": "02",
          "nameZh": "任务说明",
          "nameEn": "Task instruction",
          "layoutZh": "单行引言",
          "layoutEn": "Instruction",
          "noteZh": "灰底说明当前任务为命名和安排自评周期，手机自然折成两行。",
          "noteEn": "A short instruction on gray names the task; it wraps to two lines on mobile.",
          "bounds": {
            "desktop": {
              "topPct": 21.5,
              "heightPct": 10.75
            },
            "mobile": {
              "topPct": 30.9255,
              "heightPct": 13.0926
            }
          }
        },
        {
          "index": "03",
          "nameZh": "周期名称",
          "nameEn": "Cycle name field",
          "layoutZh": "单字段表",
          "layoutEn": "Single field",
          "noteZh": "白色面板只含一个空文本框，解释文字始终留在对应字段下方。",
          "noteEn": "The white panel holds a single empty input with its explanatory text below.",
          "bounds": {
            "desktop": {
              "topPct": 32.25,
              "heightPct": 51.375
            },
            "mobile": {
              "topPct": 44.0181,
              "heightPct": 43.1151
            }
          }
        },
        {
          "index": "04",
          "nameZh": "步骤导航",
          "nameEn": "Workflow progress",
          "layoutZh": "底部步进",
          "layoutEn": "Step navigation",
          "noteZh": "桌面展开五个命名步骤；手机保留 Back 和 Next，只把中间步骤换成 Step 1 of 5。",
          "noteEn": "Desktop names all five steps; mobile keeps Back and Next but replaces the middle stepper with Step 1 of 5.",
          "bounds": {
            "desktop": {
              "topPct": 83.625,
              "heightPct": 16.375
            },
            "mobile": {
              "topPct": 87.1332,
              "heightPct": 12.8668
            }
          }
        }
      ]
    }
  ],
  "sections": [
    {
      "id": "unrated-low",
      "index": "01",
      "nameZh": "未评分与低分",
      "nameEn": "Unrated and lower levels",
      "selector": "LikertScale: heading, first three rows",
      "bbox": "1440 × 245px; x=0, y=0 CSS px @2x",
      "img": "/catalog/culture-amp/sections/01-unrated-low.jpg",
      "noteZh": "未评分不是最低分：描边格保持空白，后两行逐步出现颜色与选中勾。",
      "noteEn": "An empty outline is not the lowest rating. The next two rows begin filling and checking the scale."
    },
    {
      "id": "agreement",
      "index": "02",
      "nameZh": "从中性到同意",
      "nameEn": "Range of agreement",
      "selector": "LikertScale: rows three to five",
      "bbox": "1440 × 205px; x=0, y=245 CSS px @2x",
      "img": "/catalog/culture-amp/sections/02-agreement.jpg",
      "noteZh": "五格线性排列，颜色随第三、四、五档累加，但当前选择只打一个勾。",
      "noteEn": "Five cells stay in a row. Levels three to five accumulate fills but retain just one check."
    },
    {
      "id": "validation",
      "index": "03",
      "nameZh": "评分错误态",
      "nameEn": "Rating validation",
      "selector": "LikertScale: final validation example",
      "bbox": "1440 × 122px; x=0, y=450 CSS px @2x",
      "img": "/catalog/culture-amp/sections/03-validation.jpg",
      "noteZh": "无评分选项下直接显示粉色行内错误，无需弹窗解释。",
      "noteEn": "A compact pink message sits below the unrated scale rather than interrupting with a modal."
    },
    {
      "id": "cycle-name",
      "index": "04",
      "nameZh": "自评周期表单",
      "nameEn": "Reflection cycle form",
      "selector": "Workflow.Main: instruction and form",
      "bbox": "1440 × 496px; x=0, y=172 CSS px @2x",
      "img": "/catalog/culture-amp/sections/04-cycle-name.jpg",
      "noteZh": "灰色说明区包着白色单字段卡片；留白将标题、字段和辅助文字分成三个层级。",
      "noteEn": "A gray task area frames the white single-field form; heading, field and hint form three levels."
    },
    {
      "id": "step-navigation",
      "index": "05",
      "nameZh": "五步流程导航",
      "nameEn": "Five-step navigation",
      "selector": "Workflow.Footer: actions and ordered list",
      "bbox": "1440 × 100px; x=0, y=668 CSS px @2x",
      "img": "/catalog/culture-amp/sections/05-step-navigation.jpg",
      "noteZh": "返回与下一步分列两端，五个带文字的步骤沿水平线展开。",
      "noteEn": "The five labeled steps occupy the center of the footer, between Back and Next."
    }
  ],
  "measuredColors": [
    {
      "roleZh": "评分底色",
      "roleEn": "Rating canvas",
      "cssVar": "UIFino alias; measured rating canvas pixel: --kaizen-ref-rating-canvas",
      "hex": "#FFFFFF",
      "share": "95.95%"
    },
    {
      "roleZh": "选项边框",
      "roleEn": "Cell outline",
      "cssVar": "UIFino alias; measured rating canvas pixel: --kaizen-ref-cell-outline",
      "hex": "#878792",
      "share": "0.88%"
    },
    {
      "roleZh": "错误背景",
      "roleEn": "Validation background",
      "cssVar": "UIFino alias; measured rating canvas pixel: --kaizen-ref-validation-background",
      "hex": "#FDEAEE",
      "share": "0.69%"
    },
    {
      "roleZh": "第一档",
      "roleEn": "First level",
      "cssVar": "UIFino alias; measured rating canvas pixel: --kaizen-ref-first-level",
      "hex": "#FFE36E",
      "share": "0.51%"
    },
    {
      "roleZh": "第二档",
      "roleEn": "Second level",
      "cssVar": "UIFino alias; measured rating canvas pixel: --kaizen-ref-second-level",
      "hex": "#FFCA4D",
      "share": "0.45%"
    },
    {
      "roleZh": "第三档",
      "roleEn": "Third level",
      "cssVar": "UIFino alias; measured rating canvas pixel: --kaizen-ref-third-level",
      "hex": "#FF9461",
      "share": "0.35%"
    },
    {
      "roleZh": "第四档",
      "roleEn": "Fourth level",
      "cssVar": "UIFino alias; measured rating canvas pixel: --kaizen-ref-fourth-level",
      "hex": "#E96C2F",
      "share": "0.23%"
    },
    {
      "roleZh": "第五档",
      "roleEn": "Fifth level",
      "cssVar": "UIFino alias; measured rating canvas pixel: --kaizen-ref-fifth-level",
      "hex": "#C93B55",
      "share": "0.11%"
    },
    {
      "roleZh": "主要文字",
      "roleEn": "Primary text",
      "cssVar": "UIFino alias; measured rating canvas pixel: --kaizen-ref-primary-text",
      "hex": "#2F2438",
      "share": "0.41%"
    }
  ],
  "measuredTypography": [
    {
      "level": "Workflow step title",
      "detectedFamily": "Tiempos Headline",
      "freeAlternative": "Newsreader",
      "size": "34px",
      "weight": "500",
      "lineHeight": "42px",
      "tracking": "normal",
      "cssSnippet": "font-family: \"Tiempos Headline\"; font-size: 34px; line-height: 42px; font-weight: 500;"
    },
    {
      "level": "Sheet heading",
      "detectedFamily": "Inter",
      "freeAlternative": "Inter",
      "size": "22px",
      "weight": "600",
      "lineHeight": "30px",
      "tracking": "normal",
      "cssSnippet": "font-family: \"Inter\"; font-size: 22px; line-height: 30px; font-weight: 600;"
    },
    {
      "level": "Rating description",
      "detectedFamily": "Inter",
      "freeAlternative": "Inter",
      "size": "14px",
      "weight": "400",
      "lineHeight": "18px",
      "tracking": "normal",
      "cssSnippet": "font-family: \"Inter\"; font-size: 14px; line-height: 18px; font-weight: 400;"
    },
    {
      "level": "Form heading",
      "detectedFamily": "Inter",
      "freeAlternative": "Inter",
      "size": "22px",
      "weight": "600",
      "lineHeight": "30px",
      "tracking": "normal",
      "cssSnippet": "font-family: \"Inter\"; font-size: 22px; line-height: 30px; font-weight: 600;"
    }
  ],
  "measuredGeometry": [
    {
      "targetZh": "桌面评分格",
      "targetEn": "Desktop rating cell",
      "radius": "0px",
      "border": "0px solid rgb(225, 226, 234)",
      "shadow": "none",
      "extra": "First radio hit area: about 41 × 39 CSS px at 1440px (rounded bounding rect).",
      "cssSnippet": "width: 41px; height: 39px; border-radius: 0px;"
    },
    {
      "targetZh": "手机评分格",
      "targetEn": "Mobile rating cell",
      "radius": "0px",
      "border": "0px solid rgb(225, 226, 234)",
      "shadow": "none",
      "extra": "At 390px the first hit area grows to about 48 × 52 CSS px.",
      "cssSnippet": "width: 48px; height: 52px; border-radius: 0px;"
    },
    {
      "targetZh": "下一步按钮",
      "targetEn": "Next action",
      "radius": "7px",
      "border": "2px solid rgba(0, 0, 0, 0)",
      "shadow": "none",
      "extra": "The blue action is 88 × 48 CSS px at desktop width.",
      "cssSnippet": "width: 89px; height: 48px; border-radius: 7px;"
    }
  ],
  "hoverDiffs": [
    {
      "targetZh": "保存关闭",
      "targetEn": "Save and close",
      "restBg": "rgba(0, 0, 0, 0)",
      "restBorder": "rgba(0, 0, 0, 0)",
      "restColor": "rgb(1, 104, 179)",
      "hoverBg": "rgb(230, 246, 255)",
      "hoverBorder": "rgba(0, 0, 0, 0)",
      "hoverColor": "rgb(1, 104, 179)",
      "transition": "all",
      "cssSnippet": "/* Save and close:hover */ background: rgb(230, 246, 255); color: rgb(1, 104, 179); border-color: rgba(0, 0, 0, 0);"
    },
    {
      "targetZh": "上一步",
      "targetEn": "Back",
      "restBg": "rgb(255, 255, 255)",
      "restBorder": "rgb(135, 135, 146)",
      "restColor": "rgb(47, 36, 56)",
      "hoverBg": "rgb(244, 244, 245)",
      "hoverBorder": "rgb(82, 78, 86)",
      "hoverColor": "rgb(47, 36, 56)",
      "transition": "all",
      "cssSnippet": "/* Back:hover */ background: rgb(244, 244, 245); color: rgb(47, 36, 56); border-color: rgb(82, 78, 86);"
    },
    {
      "targetZh": "下一步",
      "targetEn": "Next",
      "restBg": "rgb(1, 104, 179)",
      "restBorder": "rgba(0, 0, 0, 0)",
      "restColor": "rgb(255, 255, 255)",
      "hoverBg": "rgb(0, 73, 112)",
      "hoverBorder": "rgba(0, 0, 0, 0)",
      "hoverColor": "rgb(255, 255, 255)",
      "transition": "all",
      "cssSnippet": "/* Next:hover */ background: rgb(0, 73, 112); color: rgb(255, 255, 255); border-color: rgba(0, 0, 0, 0);"
    }
  ]
};
