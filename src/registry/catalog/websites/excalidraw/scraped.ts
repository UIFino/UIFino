import type { CatalogScrapedData } from "@/core/design-md";

export const excalidrawScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-22",
  containerMaxWidth: "800px",
  pages: [
    {
      id: "home",
      titleZh: "图表素材库（搜索 chart）",
      titleEn: "Library results for chart",
      path: "/",
      url: "https://libraries.excalidraw.com/",
      desktopImg: "/catalog/excalidraw/pages/home-desktop.jpg",
      mobileImg: "/catalog/excalidraw/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "主题工具栏",
          nameEn: "Theme toolbar",
          layoutZh: "边角开关",
          layoutEn: "Corner control",
          noteZh: "月亮图标靠右放置，与下面的检索区分开。",
          noteEn: "A single moon control sits at the right edge above the directory.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 1.7428
            },
            mobile: {
              topPct: 0.0,
              heightPct: 1.3351
            }
          }
        },
        {
          index: "02",
          nameZh: "目录与检索",
          nameEn: "Directory and search",
          layoutZh: "居中堆叠",
          layoutEn: "Centered stack",
          noteZh: "站名、许可说明、排序与检索框上下排列；输入 chart 后展示七个结果。",
          noteEn: "The title, license note, sort links and search field stack above seven matches for chart.",
          bounds: {
            desktop: {
              topPct: 1.7428,
              heightPct: 11.816
            },
            mobile: {
              topPct: 1.3351,
              heightPct: 9.5594
            }
          }
        },
        {
          index: "03",
          nameZh: "可视化资源",
          nameEn: "Visualization kits",
          layoutZh: "缩略列表",
          layoutEn: "Preview rows",
          noteZh: "数据可视化与通用界面工具包各带预览图；作者、下载数、描述从左往下读。",
          noteEn: "Data Viz and Universal UI kit float previews opposite the author, download count and description.",
          bounds: {
            desktop: {
              topPct: 13.5587,
              heightPct: 22.1331
            },
            mobile: {
              topPct: 10.8945,
              heightPct: 21.8959
            }
          }
        },
        {
          index: "04",
          nameZh: "图表与组织架构",
          nameEn: "Charts and hierarchy",
          layoutZh: "列表双例",
          layoutEn: "Two result rows",
          noteZh: "柱线饼图与组织图各自保留导入和下载两个动作。",
          noteEn: "Charts and Organization Chart each keep separate import and download actions.",
          bounds: {
            desktop: {
              topPct: 35.6919,
              heightPct: 21.5058
            },
            mobile: {
              topPct: 32.7904,
              heightPct: 21.1215
            }
          }
        },
        {
          index: "05",
          nameZh: "仪表盘与流程",
          nameEn: "Dashboards and flows",
          layoutZh: "图文配对",
          layoutEn: "Paired previews",
          noteZh: "仪表盘组件与流程符号以图例、说明和元素列表区分用途。",
          noteEn: "Dashboard components and flow symbols use previews and item lists to distinguish their uses.",
          bounds: {
            desktop: {
              topPct: 57.1976,
              heightPct: 25.3398
            },
            mobile: {
              topPct: 53.9119,
              heightPct: 28.5447
            }
          }
        },
        {
          index: "06",
          nameZh: "架构图符号",
          nameEn: "IT diagram symbols",
          layoutZh: "摘要列表",
          layoutEn: "Item summary",
          noteZh: "最后一项用小图预览和压缩的项目清单描述符号库。",
          noteEn: "The final result pairs an icon preview with a compact inventory of its shapes.",
          bounds: {
            desktop: {
              topPct: 82.5375,
              heightPct: 15.2318
            },
            mobile: {
              topPct: 82.4566,
              heightPct: 15.8344
            }
          }
        },
        {
          index: "07",
          nameZh: "网站页尾",
          nameEn: "Site footer",
          layoutZh: "细线分隔",
          layoutEn: "Ruled footer",
          noteZh: "细线上方拉开间隔，底部仅留网站和源码入口。",
          noteEn: "A ruled footer ends the results with site and source links.",
          bounds: {
            desktop: {
              topPct: 97.7693,
              heightPct: 2.2307
            },
            mobile: {
              topPct: 98.2911,
              heightPct: 1.7089
            }
          }
        }
      ]
    },
    {
      id: "board",
      titleZh: "白板欢迎页",
      titleEn: "Whiteboard welcome",
      path: "/",
      url: "https://excalidraw.com/",
      desktopImg: "/catalog/excalidraw/pages/board-desktop.jpg",
      mobileImg: "/catalog/excalidraw/pages/board-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "边缘工具",
          nameEn: "Edge controls",
          layoutZh: "浮动工具",
          layoutEn: "Floating controls",
          noteZh: "桌面在上沿展开放置工具；手机在顶部仅保留菜单与素材库入口。",
          noteEn: "Desktop spreads tools across the top; mobile keeps only the menu and library at the top corners.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 6.6667
            },
            mobile: {
              topPct: 0.0,
              heightPct: 5.2133
            }
          }
        },
        {
          index: "02",
          nameZh: "白板欢迎区",
          nameEn: "Whiteboard welcome",
          layoutZh: "居中提示",
          layoutEn: "Centered prompt",
          noteZh: "手写品牌与本地保存说明居中，周围是未作画的真实画布。",
          noteEn: "The wordmark and local-storage reminder sit in the middle of an intentionally empty board.",
          bounds: {
            desktop: {
              topPct: 6.6667,
              heightPct: 42.8889
            },
            mobile: {
              topPct: 5.2133,
              heightPct: 46.327
            }
          }
        },
        {
          index: "03",
          nameZh: "起步入口",
          nameEn: "Start actions",
          layoutZh: "纵向菜单",
          layoutEn: "Vertical actions",
          noteZh: "打开文件、帮助、协作和注册依次排列；此次没有打开文件或发起分享。",
          noteEn: "Open, help, collaboration and sign-up appear in a vertical menu; no file or session was shared.",
          bounds: {
            desktop: {
              topPct: 49.5556,
              heightPct: 19.5556
            },
            mobile: {
              topPct: 51.5403,
              heightPct: 20.8531
            }
          }
        },
        {
          index: "04",
          nameZh: "画布下沿",
          nameEn: "Lower canvas",
          layoutZh: "边缘操作",
          layoutEn: "Edge actions",
          noteZh: "桌面缩放等控件分布两端，手机改为底部工具条和撤销操作。",
          noteEn: "Desktop keeps zoom and help near the lower corners; touch tools and undo sit at the mobile bottom.",
          bounds: {
            desktop: {
              topPct: 69.1111,
              heightPct: 30.8889
            },
            mobile: {
              topPct: 72.3934,
              heightPct: 27.6066
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "theme",
      index: "01",
      nameZh: "主题工具栏",
      nameEn: "Theme toolbar",
      selector: "nav",
      bbox: "1440 × 50px (y: 0px)",
      img: "/catalog/excalidraw/sections/01-theme.jpg",
      noteZh: "月亮图标靠右放置，与下面的检索区分开。",
      noteEn: "A single moon control sits at the right edge above the directory."
    },
    {
      id: "search",
      index: "02",
      nameZh: "目录与检索",
      nameEn: "Directory and search",
      selector: "header",
      bbox: "1440 × 339px (y: 50px)",
      img: "/catalog/excalidraw/sections/02-search.jpg",
      noteZh: "站名、许可说明、排序与检索框上下排列；输入 chart 后展示七个结果。",
      noteEn: "The title, license note, sort links and search field stack above seven matches for chart."
    },
    {
      id: "kits",
      index: "03",
      nameZh: "可视化资源",
      nameEn: "Visualization kits",
      selector: ".library",
      bbox: "1440 × 635px (y: 389px)",
      img: "/catalog/excalidraw/sections/03-kits.jpg",
      noteZh: "数据可视化与通用界面工具包各带预览图；作者、下载数、描述从左往下读。",
      noteEn: "Data Viz and Universal UI kit float previews opposite the author, download count and description."
    },
    {
      id: "charts",
      index: "04",
      nameZh: "图表与组织架构",
      nameEn: "Charts and hierarchy",
      selector: ".library",
      bbox: "1440 × 617px (y: 1024px)",
      img: "/catalog/excalidraw/sections/04-charts.jpg",
      noteZh: "柱线饼图与组织图各自保留导入和下载两个动作。",
      noteEn: "Charts and Organization Chart each keep separate import and download actions."
    },
    {
      id: "footer",
      index: "05",
      nameZh: "网站页尾",
      nameEn: "Site footer",
      selector: "footer",
      bbox: "1440 × 64px (y: 2805px)",
      img: "/catalog/excalidraw/sections/05-footer.jpg",
      noteZh: "细线上方拉开间隔，底部仅留网站和源码入口。",
      noteEn: "A ruled footer ends the results with site and source links."
    }
  ],
  measuredColors: [
    {
      roleZh: "画布",
      roleEn: "Canvas",
      cssVar: "--oc-gray-0",
      hex: "#F8F9FA",
      share: "Computed CSS variable on the light library directory"
    },
    {
      roleZh: "分隔线",
      roleEn: "Divider",
      cssVar: "--oc-gray-4",
      hex: "#CED4DA",
      share: "Computed CSS variable on the light library directory"
    },
    {
      roleZh: "输入框描边",
      roleEn: "Search outline",
      cssVar: "--oc-gray-5",
      hex: "#ADB5BD",
      share: "Computed CSS variable on the light library directory"
    },
    {
      roleZh: "次要标注",
      roleEn: "Metadata",
      cssVar: "--muted",
      hex: "#868E96",
      share: "Computed CSS variable on the light library directory"
    },
    {
      roleZh: "主要文字",
      roleEn: "Body ink",
      cssVar: "--text",
      hex: "#495057",
      share: "Computed CSS variable on the light library directory"
    },
    {
      roleZh: "下载链接",
      roleEn: "Download link",
      cssVar: "--link",
      hex: "#1971C2",
      share: "Computed CSS variable on the light library directory"
    },
    {
      roleZh: "导入链接",
      roleEn: "Import link",
      cssVar: "--primary",
      hex: "#66A80F",
      share: "Computed CSS variable on the light library directory"
    },
    {
      roleZh: "蓝色悬停",
      roleEn: "Link hover",
      cssVar: "--oc-blue-9",
      hex: "#1864AB",
      share: "Computed CSS variable on the light library directory"
    },
    {
      roleZh: "绿色悬停",
      roleEn: "Import hover",
      cssVar: "--oc-lime-9",
      hex: "#5C940D",
      share: "Computed CSS variable on the light library directory"
    }
  ],
  measuredTypography: [
    {
      level: "Directory title",
      detectedFamily: "Roboto (system sans-serif)",
      freeAlternative: "Inter",
      size: "48px",
      weight: "700",
      lineHeight: "55.2px",
      tracking: "normal",
      cssSnippet: "font: 700 48px/55.2px Roboto, sans-serif;"
    },
    {
      level: "Lead sentence",
      detectedFamily: "Roboto (system sans-serif)",
      freeAlternative: "Inter",
      size: "19.2px",
      weight: "400",
      lineHeight: "22.08px",
      tracking: "normal",
      cssSnippet: "font: 400 19.2px/22.08px Roboto, sans-serif;"
    },
    {
      level: "Result name",
      detectedFamily: "Roboto (system sans-serif)",
      freeAlternative: "Inter",
      size: "24px",
      weight: "700",
      lineHeight: "27.6px",
      tracking: "normal",
      cssSnippet: "font: 700 24px/27.6px Roboto, sans-serif;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "检索框",
      targetEn: "Search field",
      radius: "12.8px",
      border: "1px solid rgb(173, 181, 189)",
      shadow: "none",
      extra: "300px wide; padding 11.2px 19.2px.",
      cssSnippet: "border-radius: 12.8px; padding: 11.2px 19.2px; border-top: 1px solid rgb(173, 181, 189);"
    },
    {
      targetZh: "导入素材",
      targetEn: "Library import",
      radius: "4px",
      border: "1px solid rgb(102, 168, 15)",
      shadow: "none",
      extra: "201px wide; padding 8px 16px.",
      cssSnippet: "border-radius: 4px; padding: 8px 16px; border-top: 1px solid rgb(102, 168, 15);"
    },
    {
      targetZh: "下载素材",
      targetEn: "Download action",
      radius: "4px",
      border: "1px solid rgb(25, 113, 194)",
      shadow: "none",
      extra: "129px wide; padding 8px 16px.",
      cssSnippet: "border-radius: 4px; padding: 8px 16px; border-top: 1px solid rgb(25, 113, 194);"
    },
    {
      targetZh: "目录内容",
      targetEn: "Directory column",
      radius: "0px",
      border: "0px none rgb(73, 80, 87)",
      shadow: "none",
      extra: "800px wide; padding 0px.",
      cssSnippet: "border-radius: 0px; padding: 0px; border-top: 0px none rgb(73, 80, 87);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "导入素材",
      targetEn: "Import library",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "1px solid rgb(102, 168, 15)",
      restColor: "rgb(102, 168, 15)",
      hoverBg: "rgba(0, 0, 0, 0)",
      hoverBorder: "2px solid rgb(92, 148, 13)",
      hoverColor: "rgb(92, 148, 13)",
      transition: "all",
      cssSnippet: ".library:not(#template) a.btn.primary:hover { color: rgb(92, 148, 13); border-top: 2px solid rgb(92, 148, 13); }"
    },
    {
      targetZh: "下载素材",
      targetEn: "Download library",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "1px solid rgb(25, 113, 194)",
      restColor: "rgb(25, 113, 194)",
      hoverBg: "rgba(0, 0, 0, 0)",
      hoverBorder: "2px solid rgb(24, 100, 171)",
      hoverColor: "rgb(24, 100, 171)",
      transition: "all",
      cssSnippet: ".library:not(#template) a.btn:not(.primary):hover { color: rgb(24, 100, 171); border-top: 2px solid rgb(24, 100, 171); }"
    }
  ]
};
