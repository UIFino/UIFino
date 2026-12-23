import type { CatalogScrapedData } from "@/core/design-md";

export const phosphorIconsScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-22",
  containerMaxWidth: "666px",
  pages: [
    {
      id: "home",
      path: "/?q=weather",
      url: "https://phosphoricons.com/?q=weather",
      titleZh: "天气筛选",
      titleEn: "Weather-filtered catalog",
      desktopImg: "/catalog/phosphor-icons/pages/home-desktop.jpg",
      mobileImg: "/catalog/phosphor-icons/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纸感主视觉",
          nameEn: "Paper hero",
          layoutZh: "左文右图",
          layoutEn: "Paper editorial",
          noteZh: "暖灰纸色配左侧导语、原标和两颗描边按钮。手机收为纵向，保留链接。",
          noteEn: "Warm paper supports the opening copy, original mark, and two outlined actions; the phone stacks the same links.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 25.40453
            },
            mobile: {
              topPct: 0.0,
              heightPct: 24.95345
            }
          }
        },
        {
          index: "02",
          nameZh: "线描实验区",
          nameEn: "Specimen art",
          layoutZh: "插图拼贴",
          layoutEn: "Artwork collage",
          noteZh: "第一方设备草稿与纸片叠压，暗色琴键和黄绿点缀形成对比。",
          noteEn: "Original device illustrations overlap like a paper collage, with dark keys and a yellow-green accent.",
          bounds: {
            desktop: {
              topPct: 25.40453,
              heightPct: 14.83279
            },
            mobile: {
              topPct: 24.95345,
              heightPct: 8.37989
            }
          }
        },
        {
          index: "03",
          nameZh: "图标筛选条",
          nameEn: "Icon filter bar",
          layoutZh: "工具控件",
          layoutEn: "Filter controls",
          noteZh: "原生深底调节条展示天气关键词、常规字重、32px 和黑色。手机两行。",
          noteEn: "A native charcoal bar retains the Weather query, Regular weight, 32px size, and black swatch; it wraps into two rows on phones.",
          bounds: {
            desktop: {
              topPct: 40.23732,
              heightPct: 1.726
            },
            mobile: {
              topPct: 33.33333,
              heightPct: 2.7933
            }
          }
        },
        {
          index: "04",
          nameZh: "天气图标网",
          nameEn: "Weather icon grid",
          layoutZh: "自适应网",
          layoutEn: "Responsive grid",
          noteZh: "全部36个天气匹配项，桌面七列、手机三列，保留原始图标名。",
          noteEn: "All 36 native Weather matches, seven across on desktop and three on mobile, with the original labels.",
          bounds: {
            desktop: {
              topPct: 41.96332,
              heightPct: 28.91046
            },
            mobile: {
              topPct: 36.12663,
              heightPct: 25.88454
            }
          }
        },
        {
          index: "05",
          nameZh: "来源与联系",
          nameEn: "Credits and links",
          layoutZh: "说明页脚",
          layoutEn: "Credits and links",
          noteZh: "保留原作者、许可证与联系。第三方项目名称只出现在原站的普通文字链接中。",
          noteEn: "The original creators, license, and contact remain visible. Third-party names appear only in the source site’s plain text links.",
          bounds: {
            desktop: {
              topPct: 70.87379,
              heightPct: 29.12621
            },
            mobile: {
              topPct: 62.01117,
              heightPct: 37.98883
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "paper-intro",
      index: "01",
      nameZh: "纸面导语",
      nameEn: "Paper introduction",
      selector: ".header-contents",
      bbox: "1440 × 878px (y: 0px)",
      img: "/catalog/phosphor-icons/sections/01-paper-intro.jpg",
      noteZh: "保留原标、左对齐文案、描边动作与少量图纸标记。",
      noteEn: "Original mark, left-aligned copy, outlined actions, and light sketch accents."
    },
    {
      id: "specimen-art",
      index: "02",
      nameZh: "原创插图",
      nameEn: "Original specimen art",
      selector: ".illustrations-bottom",
      bbox: "1440 × 550px (y: 942px)",
      img: "/catalog/phosphor-icons/sections/02-specimen-art.jpg",
      noteZh: "电子琴、线描地图与黄绿色表带是项目的原创图稿。",
      noteEn: "A keyboard, drawn map, and acid-green watch band are in-house artwork."
    },
    {
      id: "weather-grid",
      index: "03",
      nameZh: "天气筛选与图标",
      nameEn: "Weather controls and glyphs",
      selector: ".toolbar + .grid-container",
      bbox: "1440 × 670px (y: 1492px)",
      img: "/catalog/phosphor-icons/sections/03-weather-grid.jpg",
      noteZh: "深色调节条与下方图标矩阵保持对齐。",
      noteEn: "The charcoal controls align with the specimen grid below."
    },
    {
      id: "source-footer",
      index: "04",
      nameZh: "来源页脚",
      nameEn: "Credits footer",
      selector: "footer",
      bbox: "1440 × 1080px (y: 2628px)",
      img: "/catalog/phosphor-icons/sections/04-source-footer.jpg",
      noteZh: "淡紫纸色块、作者与许可证的原文链接完整保留。",
      noteEn: "The muted-purple band preserves the creators and original licensing links."
    }
  ],
  measuredColors: [
    {
      roleZh: "纸面底色",
      roleEn: "Vellum canvas",
      cssVar: "--vellum",
      hex: "#EEEAE3",
      share: "Measured native CSS"
    },
    {
      roleZh: "苔色墨水",
      roleEn: "Moss ink",
      cssVar: "--moss",
      hex: "#3C402B",
      share: "Measured native CSS"
    },
    {
      roleZh: "工具条底",
      roleEn: "Stone toolbar",
      cssVar: "--stone",
      hex: "#343330",
      share: "Measured native CSS"
    },
    {
      roleZh: "页脚色面",
      roleEn: "Muted footer paper",
      cssVar: "--sand",
      hex: "#BCADAF",
      share: "Measured native CSS"
    },
    {
      roleZh: "动作底色",
      roleEn: "Outlined action fill",
      cssVar: "button.main-button background",
      hex: "#FFFFFF",
      share: "Measured native CSS"
    },
    {
      roleZh: "图标标签",
      roleEn: "Muted glyph captions",
      cssVar: "--foreground-secondary",
      hex: "#656461",
      share: "Measured native CSS"
    },
    {
      roleZh: "通告点色",
      roleEn: "Acid announcement",
      cssVar: "--acid",
      hex: "#C4E456",
      share: "Measured native CSS"
    }
  ],
  measuredTypography: [
    {
      level: "Hero message",
      detectedFamily: "Manrope ExtraLight",
      freeAlternative: "Manrope",
      size: "40px",
      weight: "400",
      lineHeight: "52px",
      tracking: "normal",
      cssSnippet: "font: 400 40px/52px \"Manrope\";"
    },
    {
      level: "Action label",
      detectedFamily: "Manrope ExtraLight",
      freeAlternative: "Manrope",
      size: "16px",
      weight: "600",
      lineHeight: "30px",
      tracking: "normal",
      cssSnippet: "font: 600 16px/30px \"Manrope\";"
    },
    {
      level: "Credits prose",
      detectedFamily: "Manrope ExtraLight",
      freeAlternative: "Manrope",
      size: "28px",
      weight: "400",
      lineHeight: "40px",
      tracking: "normal",
      cssSnippet: "font: 400 28px/40px \"Manrope\";"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "描边按钮",
      targetEn: "Outlined button",
      radius: "8px",
      border: "1px solid rgb(60, 64, 43)",
      shadow: "rgba(60, 64, 43, 0.2) 2px 2px 0px 0px",
      extra: "184px wide; height 56px; padding 0px 32px 0px 28px.",
      cssSnippet: ".button-container button { border-radius: 8px; padding: 0px 32px 0px 28px; }"
    },
    {
      targetZh: "筛选容器",
      targetEn: "Filter bar",
      radius: "0px",
      border: "0px none rgb(255, 255, 255)",
      shadow: "rgba(60, 64, 43, 0.2) 0px 2px 0px 0px",
      extra: "1440px wide; height 64px; padding 0px.",
      cssSnippet: "#toolbar { border-radius: 0px; padding: 0px; }"
    },
    {
      targetZh: "图标单格",
      targetEn: "Icon specimen",
      radius: "16px",
      border: "0px none rgb(0, 0, 0)",
      shadow: "none",
      extra: "160px wide; height 160px; padding 1px 6px.",
      cssSnippet: ".grid-item { border-radius: 16px; padding: 1px 6px; }"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "品牌标",
      targetEn: "Original mark",
      restBg: "transparent",
      restBorder: "0px none rgb(60, 64, 43)",
      restColor: "#3C402B",
      hoverBg: "transparent",
      hoverBorder: "0px none rgb(188, 173, 175)",
      hoverColor: "#BCADAF",
      transition: "color 0.15s",
      cssSnippet: "#logo:hover { color: rgb(188, 173, 175); background-color: rgba(0, 0, 0, 0); }"
    },
    {
      targetZh: "资源链接",
      targetEn: "Resource link",
      restBg: "transparent",
      restBorder: "0px none rgb(60, 64, 43)",
      restColor: "#3C402B",
      hoverBg: "transparent",
      hoverBorder: "0px none rgb(60, 64, 43)",
      hoverColor: "#3C402B",
      transition: "all",
      cssSnippet: ".intro .links a:hover::after { width: 151px; }"
    },
    {
      targetZh: "图标卡格",
      targetEn: "Icon specimen",
      restBg: "transparent",
      restBorder: "0px none rgb(0, 0, 0)",
      restColor: "#000000",
      hoverBg: "rgba(255, 255, 255, 0.5)",
      hoverBorder: "0px none rgb(0, 0, 0)",
      hoverColor: "#000000",
      transition: "all",
      cssSnippet: ".grid-item:hover { color: rgb(0, 0, 0); background-color: rgba(255, 255, 255, 0.5); }"
    }
  ]
};
