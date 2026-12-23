import type { CatalogScrapedData } from "@/core/design-md";

export const aaveScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-23",
  containerMaxWidth: "672px",
  pages: [
    {
      id: "governance",
      path: "/aave-address-book/?q=GovernanceV3Eth",
      url: "https://aave-dao.github.io/aave-address-book/?q=GovernanceV3Eth",
      titleZh: "查询结果态",
      titleEn: "Matching records",
      desktopImg: "/catalog/aave/pages/governance-desktop.jpg",
      mobileImg: "/catalog/aave/pages/governance-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "首屏书册标识",
          nameEn: "Identity hero",
          layoutZh: "居中引导",
          layoutEn: "Centered intro",
          noteZh: "书册与幽灵的真实组合标位于搜索框上方；这是工具入口，不是导航栏。",
          noteEn: "The illustrated address-book lockup sits over the query field; this is a tool opening, not navigation.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 13.0457
            },
            mobile: {
              topPct: 0.0,
              heightPct: 6.8591
            }
          }
        },
        {
          index: "02",
          nameZh: "检索与命中数",
          nameEn: "Query and count",
          layoutZh: "单行输入",
          layoutEn: "Query row",
          noteZh: "搜索框右侧显示 19 条命中；放大镜不挤占正文。",
          noteEn: "The query and its 19-hit counter occupy the same framed row.",
          bounds: {
            desktop: {
              topPct: 13.0457,
              heightPct: 3.3618
            },
            mobile: {
              topPct: 6.8591,
              heightPct: 2.8022
            }
          }
        },
        {
          index: "03",
          nameZh: "治理地址结果",
          nameEn: "Governance records",
          layoutZh: "逐行堆叠",
          layoutEn: "Stacked records",
          noteZh: "短标签标明模块与用途，地址另起一行。窄屏标签换行，长地址按照原站规则省略。",
          noteEn: "Module and role tags precede the address. Phone tags wrap while long addresses use native ellipsis.",
          bounds: {
            desktop: {
              topPct: 16.4074,
              heightPct: 77.3708
            },
            mobile: {
              topPct: 9.6612,
              heightPct: 85.1527
            }
          }
        },
        {
          index: "04",
          nameZh: "下载与出处",
          nameEn: "Export and source",
          layoutZh: "居中收尾",
          layoutEn: "Stacked footer",
          noteZh: "下载入口单独成行；DAO 署名与外链紧接其下。",
          noteEn: "The export has its own line, followed by the DAO credit and three source links.",
          bounds: {
            desktop: {
              topPct: 93.7782,
              heightPct: 6.2218
            },
            mobile: {
              topPct: 94.8139,
              heightPct: 5.1861
            }
          }
        }
      ]
    },
    {
      id: "home",
      path: "/aave-address-book/",
      url: "https://aave-dao.github.io/aave-address-book/",
      titleZh: "空查询入口",
      titleEn: "Empty search",
      desktopImg: "/catalog/aave/pages/home-desktop.jpg",
      mobileImg: "/catalog/aave/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "首屏书册标识",
          nameEn: "Identity hero",
          layoutZh: "居中引导",
          layoutEn: "Centered intro",
          noteZh: "书册与幽灵的真实组合标位于搜索框上方；这是工具入口，不是导航栏。",
          noteEn: "The illustrated address-book lockup sits over the query field; this is a tool opening, not navigation.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 28.8889
            },
            mobile: {
              topPct: 0.0,
              heightPct: 19.4313
            }
          }
        },
        {
          index: "02",
          nameZh: "空查询与留白",
          nameEn: "Empty query and space",
          layoutZh: "单栏留白",
          layoutEn: "Open field",
          noteZh: "无查询时只有输入框；弹性留白将下载入口推向屏幕底部。",
          noteEn: "The empty field stands alone; flexible space pushes the export toward the bottom of the viewport.",
          bounds: {
            desktop: {
              topPct: 28.8889,
              heightPct: 57.3333
            },
            mobile: {
              topPct: 19.4313,
              heightPct: 65.8768
            }
          }
        },
        {
          index: "03",
          nameZh: "下载与出处",
          nameEn: "Export and source",
          layoutZh: "居中收尾",
          layoutEn: "Stacked footer",
          noteZh: "下载入口单独成行；DAO 署名与外链紧接其下。",
          noteEn: "The export has its own line, followed by the DAO credit and three source links.",
          bounds: {
            desktop: {
              topPct: 86.2222,
              heightPct: 13.7778
            },
            mobile: {
              topPct: 85.3081,
              heightPct: 14.6919
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "query",
      index: "01",
      nameZh: "查询输入与计数",
      nameEn: "Query and count",
      selector: "main input",
      bbox: "1440 × 84px (y: 244px)",
      img: "/catalog/aave/sections/01-query.jpg",
      noteZh: "在同一行放置 20px 查询文字和 14px 命中数，用深描边标记焦点。",
      noteEn: "The focused field aligns 20px query text with a quiet 14px result count."
    },
    {
      id: "rows",
      index: "02",
      nameZh: "连续结果行",
      nameEn: "Contiguous records",
      selector: "a[href*=\"etherscan.io/address\"]",
      bbox: "1440 × 237px (y: 327px)",
      img: "/catalog/aave/sections/02-rows.jpg",
      noteZh: "前三条记录用相接的边框共用一个面板。图标、标签与原始地址各占一层。",
      noteEn: "The first three rows share a panel, separating chain context, labels and monospaced addresses."
    },
    {
      id: "tail",
      index: "03",
      nameZh: "检索结果末端",
      nameEn: "Final record",
      selector: "main .group\\/box:last-child",
      bbox: "1440 × 91px (y: 1749px)",
      img: "/catalog/aave/sections/03-tail.jpg",
      noteZh: "末条记录用实线闭合，侧面与底面在同一个角汇合。",
      noteEn: "The final record closes the list; the beveled side and bottom meet at one corner."
    },
    {
      id: "download",
      index: "04",
      nameZh: "工具页脚",
      nameEn: "Directory footer",
      selector: "a[href*=\"safe.csv\"]",
      bbox: "1440 × 133px (y: 1860px)",
      img: "/catalog/aave/sections/04-download.jpg",
      noteZh: "真实下载胶囊、DAO 署名和三个小链接位于结果之后。",
      noteEn: "An export pill, DAO credit and three compact source links follow the actual results."
    }
  ],
  measuredColors: [
    {
      roleZh: "记录底色",
      roleEn: "Record face",
      cssVar: "row background",
      hex: "#FFFFFF",
      share: "Computed in the source light interface"
    },
    {
      roleZh: "墨色描边",
      roleEn: "Ink outline",
      cssVar: "result panel edge",
      hex: "#1D1D1B",
      share: "Computed in the source light interface"
    },
    {
      roleZh: "淡紫侧边",
      roleEn: "Lavender side",
      cssVar: "skewed side background",
      hex: "#C5C3D0",
      share: "Computed in the source light interface"
    },
    {
      roleZh: "淡紫下沿",
      roleEn: "Pale lower bevel",
      cssVar: "bottom plane background",
      hex: "#F2F0F8",
      share: "Computed in the source light interface"
    },
    {
      roleZh: "奶白标签",
      roleEn: "Warm label",
      cssVar: "record tag background",
      hex: "#FCF9F5",
      share: "Computed in the source light interface"
    },
    {
      roleZh: "输入文字",
      roleEn: "Query ink",
      cssVar: "input color",
      hex: "#000000",
      share: "Computed in the source light interface"
    },
    {
      roleZh: "下载边线",
      roleEn: "Export outline",
      cssVar: "export anchor border",
      hex: "#E5E7EB",
      share: "Computed in the source light interface"
    }
  ],
  measuredTypography: [
    {
      level: "Query",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "20px",
      weight: "400",
      lineHeight: "28px",
      tracking: "normal",
      cssSnippet: "font: 400 20px/28px Inter;"
    },
    {
      level: "Result label",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "12px",
      weight: "600",
      lineHeight: "12px",
      tracking: "normal",
      cssSnippet: "font: 600 12px/12px Inter;"
    },
    {
      level: "Contract address",
      detectedFamily: "ui-monospace",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "400",
      lineHeight: "16px",
      tracking: "normal",
      cssSnippet: "font: 400 12px/16px ui-monospace;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "搜索框",
      targetEn: "Query field",
      radius: "0px",
      border: "2px solid rgb(29, 29, 27)",
      shadow: "none",
      extra: "658px wide; padding 12px 44px.",
      cssSnippet: "input { border-top: 2px solid rgb(29, 29, 27); border-radius: 0px; padding: 12px 44px; }"
    },
    {
      targetZh: "结果标签",
      targetEn: "Record tag",
      radius: "2px",
      border: "1px solid rgb(242, 240, 248)",
      shadow: "none",
      extra: "160px wide; padding 4px 6px.",
      cssSnippet: ".truncate { border-top: 1px solid rgb(242, 240, 248); border-radius: 2px; padding: 4px 6px; }"
    },
    {
      targetZh: "记录面板",
      targetEn: "Record face",
      radius: "0px",
      border: "1px solid rgb(197, 195, 208)",
      shadow: "none",
      extra: "672px wide; padding 0px.",
      cssSnippet: ".group\\/box > span:last-child { border-top: 1px solid rgb(197, 195, 208); border-radius: 0px; padding: 0px; }"
    },
    {
      targetZh: "下载胶囊",
      targetEn: "Export pill",
      radius: "9999px",
      border: "1px solid rgb(229, 231, 235)",
      shadow: "none",
      extra: "241px wide; padding 2px 12px.",
      cssSnippet: "a[href*=\"safe.csv\"] { border-top: 1px solid rgb(229, 231, 235); border-radius: 9999px; padding: 2px 12px; }"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "结果立体面",
      targetEn: "Beveled result face",
      restBg: "rgb(255, 255, 255)",
      restBorder: "1px 1px 0px / rgb(197, 195, 208) rgb(29, 29, 27) rgb(29, 29, 27)",
      restColor: "rgb(0, 0, 0)",
      hoverBg: "rgb(255, 255, 255)",
      hoverBorder: "1px 1px 0px / rgb(29, 29, 27)",
      hoverColor: "rgb(0, 0, 0)",
      transition: "transform 0.15s cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: "transform: translate(4px, -4px); border-color: #1D1D1B;"
    },
    {
      targetZh: "复制按钮",
      targetEn: "Copy affordance",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "0px / rgb(229, 231, 235)",
      restColor: "rgb(0, 0, 0)",
      hoverBg: "rgba(0, 0, 0, 0)",
      hoverBorder: "0px / rgb(229, 231, 235)",
      hoverColor: "rgb(0, 0, 0)",
      transition: "all",
      cssSnippet: "opacity: 1;"
    },
    {
      targetZh: "下载胶囊",
      targetEn: "Download pill",
      restBg: "rgb(252, 249, 245)",
      restBorder: "1px / rgb(229, 231, 235)",
      restColor: "rgba(29, 29, 27, 0.6)",
      hoverBg: "rgb(29, 29, 27)",
      hoverBorder: "1px / rgb(29, 29, 27)",
      hoverColor: "rgb(255, 255, 255)",
      transition: "all",
      cssSnippet: "background: #1D1D1B; color: #FFFFFF;"
    }
  ]
};
