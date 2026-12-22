import type { CatalogScrapedData } from "@/core/design-md";

export const hoppscotchScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-22",
  containerMaxWidth: "1440px",
  pages: [
    {
      id: "home",
      path: "/",
      url: "https://hoppscotch.io/",
      titleZh: "请求工作台",
      titleEn: "REST workbench",
      desktopImg: "/catalog/hoppscotch/pages/home-desktop.jpg",
      mobileImg: "/catalog/hoppscotch/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "全局顶栏",
          nameEn: "Global header",
          layoutZh: "全宽顶栏",
          layoutEn: "Global toolbar",
          noteZh: "字标、命令搜索与登录按钮同列；手机折叠工作区云同步入口。",
          noteEn: "The wordmark, command search and login share one row. Mobile omits the cloud workspace action.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 4.0833
            },
            mobile: {
              topPct: 0.0,
              heightPct: 5.9242
            }
          }
        },
        {
          index: "02",
          nameZh: "请求设置",
          nameEn: "Request setup",
          layoutZh: "标签编排",
          layoutEn: "Request tabs",
          noteZh: "请求标签和环境控制置顶；手机将发送和保存移到 URL 下方。",
          noteEn: "Request tabs and environment controls come first; on mobile Send and Save move below the URL.",
          bounds: {
            desktop: {
              topPct: 4.0833,
              heightPct: 15.5834
            },
            mobile: {
              topPct: 5.9242,
              heightPct: 27.1327
            }
          }
        },
        {
          index: "03",
          nameZh: "参数与结果",
          nameEn: "Parameters and results",
          layoutZh: "编辑画布",
          layoutEn: "Edit canvas",
          noteZh: "细线划分参数编辑与结果窗格；桌面另外显示集合栏。",
          noteEn: "Hairlines separate parameters and results; desktop also shows the Collections rail.",
          bounds: {
            desktop: {
              topPct: 19.6667,
              heightPct: 77.5833
            },
            mobile: {
              topPct: 33.0569,
              heightPct: 61.2559
            }
          }
        },
        {
          index: "04",
          nameZh: "底部控制",
          nameEn: "Bottom controls",
          layoutZh: "底部状态",
          layoutEn: "Status strip",
          noteZh: "桌面把全局操作与编辑器分开；手机改为贴底功能导航。",
          noteEn: "Desktop keeps controls outside the editor; mobile puts workspace navigation along the bottom.",
          bounds: {
            desktop: {
              topPct: 97.25,
              heightPct: 2.75
            },
            mobile: {
              topPct: 94.3128,
              heightPct: 5.6872
            }
          }
        }
      ]
    },
    {
      id: "graphql",
      path: "/graphql",
      url: "https://hoppscotch.io/graphql",
      titleZh: "查询工作台",
      titleEn: "GraphQL workbench",
      desktopImg: "/catalog/hoppscotch/pages/graphql-desktop.jpg",
      mobileImg: "/catalog/hoppscotch/pages/graphql-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "全局顶栏",
          nameEn: "Global header",
          layoutZh: "全宽顶栏",
          layoutEn: "Global toolbar",
          noteZh: "字标、命令搜索与登录按钮同列；手机折叠工作区云同步入口。",
          noteEn: "The wordmark, command search and login share one row. Mobile omits the cloud workspace action.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 4.0833
            },
            mobile: {
              topPct: 0.0,
              heightPct: 5.9242
            }
          }
        },
        {
          index: "02",
          nameZh: "地址与标签",
          nameEn: "Connection and tabs",
          layoutZh: "连接工具",
          layoutEn: "Connection bar",
          noteZh: "地址和连接动作先于代码，标签行切换不同编辑内容。",
          noteEn: "The endpoint and Connect action precede the tabbed editor.",
          bounds: {
            desktop: {
              topPct: 4.0833,
              heightPct: 12.1667
            },
            mobile: {
              topPct: 5.9242,
              heightPct: 17.2985
            }
          }
        },
        {
          index: "03",
          nameZh: "查询编辑",
          nameEn: "Query editor",
          layoutZh: "代码工作台",
          layoutEn: "Code workbench",
          noteZh: "为代码保留连续行号，未运行时仅给操作提示和文档入口。",
          noteEn: "Keep line numbers visible, with lightweight shortcuts and a docs link in the unrun response.",
          bounds: {
            desktop: {
              topPct: 16.25,
              heightPct: 81.0
            },
            mobile: {
              topPct: 23.2227,
              heightPct: 71.0901
            }
          }
        },
        {
          index: "04",
          nameZh: "底部控制",
          nameEn: "Bottom controls",
          layoutZh: "底部状态",
          layoutEn: "Status strip",
          noteZh: "桌面把全局操作与编辑器分开；手机改为贴底功能导航。",
          noteEn: "Desktop keeps controls outside the editor; mobile puts workspace navigation along the bottom.",
          bounds: {
            desktop: {
              topPct: 97.25,
              heightPct: 2.75
            },
            mobile: {
              topPct: 94.3128,
              heightPct: 5.6872
            }
          }
        }
      ]
    },
    {
      id: "realtime",
      path: "/realtime/websocket",
      url: "https://hoppscotch.io/realtime/websocket",
      titleZh: "实时工作台",
      titleEn: "Realtime workbench",
      desktopImg: "/catalog/hoppscotch/pages/realtime-desktop.jpg",
      mobileImg: "/catalog/hoppscotch/pages/realtime-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "全局顶栏",
          nameEn: "Global header",
          layoutZh: "全宽顶栏",
          layoutEn: "Global toolbar",
          noteZh: "字标、命令搜索与登录按钮同列；手机折叠工作区云同步入口。",
          noteEn: "The wordmark, command search and login share one row. Mobile omits the cloud workspace action.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 4.0833
            },
            mobile: {
              topPct: 0.0,
              heightPct: 5.9242
            }
          }
        },
        {
          index: "02",
          nameZh: "协议与连接",
          nameEn: "Protocol and connection",
          layoutZh: "协议标签",
          layoutEn: "Protocol tabs",
          noteZh: "顶部横向标签切换协议，连接动作留在编辑区上方。",
          noteEn: "Horizontal tabs switch protocols above the connection controls.",
          bounds: {
            desktop: {
              topPct: 4.0833,
              heightPct: 10.9167
            },
            mobile: {
              topPct: 5.9242,
              heightPct: 15.5213
            }
          }
        },
        {
          index: "03",
          nameZh: "消息与响应",
          nameEn: "Message and response",
          layoutZh: "消息画布",
          layoutEn: "Message canvas",
          noteZh: "格式与发送控制贴着消息区，接收内容另留结果窗格。",
          noteEn: "Formatting and send controls stay with the message editor, above a separate output pane.",
          bounds: {
            desktop: {
              topPct: 15.0,
              heightPct: 82.25
            },
            mobile: {
              topPct: 21.4455,
              heightPct: 72.8673
            }
          }
        },
        {
          index: "04",
          nameZh: "底部控制",
          nameEn: "Bottom controls",
          layoutZh: "底部状态",
          layoutEn: "Status strip",
          noteZh: "桌面把全局操作与编辑器分开；手机改为贴底功能导航。",
          noteEn: "Desktop keeps controls outside the editor; mobile puts workspace navigation along the bottom.",
          bounds: {
            desktop: {
              topPct: 97.25,
              heightPct: 2.75
            },
            mobile: {
              topPct: 94.3128,
              heightPct: 5.6872
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "header",
      index: "01",
      nameZh: "顶部工具栏",
      nameEn: "Top toolbar",
      selector: "<header>",
      bbox: "1440 × 49px (y: 0px)",
      img: "/catalog/hoppscotch/sections/01-header.jpg",
      noteZh: "字标、搜索和全局动作共用顶部工具条。",
      noteEn: "The wordmark, search and global controls share the toolbar."
    },
    {
      id: "request",
      index: "02",
      nameZh: "请求编辑区",
      nameEn: "Request editor",
      selector: "main",
      bbox: "1440 × 300px (y: 49px)",
      img: "/catalog/hoppscotch/sections/02-request.jpg",
      noteZh: "标签、地址与参数组成连贯的编辑流程。",
      noteEn: "Tabs, URL and parameters stay in one editing flow."
    },
    {
      id: "response",
      index: "03",
      nameZh: "响应与集合",
      nameEn: "Response and collections",
      selector: "main",
      bbox: "1440 × 360px (y: 349px)",
      img: "/catalog/hoppscotch/sections/03-response.jpg",
      noteZh: "保留未发送时的原生留白，并给一处文档入口。",
      noteEn: "Retain the genuine empty state, with one clear documentation link."
    }
  ],
  measuredColors: [
    {
      roleZh: "主编辑背景",
      roleEn: "Editor background",
      cssVar: "--primary-color",
      hex: "#FFFFFF",
      share: "Computed from the captured UI"
    },
    {
      roleZh: "侧栏背景",
      roleEn: "Sidebar surface",
      cssVar: "--primary-contrast-color",
      hex: "#FDFDFD",
      share: "Computed from the captured UI"
    },
    {
      roleZh: "输入框底色",
      roleEn: "Request surface",
      cssVar: "--primary-light-color",
      hex: "#F9FAFB",
      share: "Computed from the captured UI"
    },
    {
      roleZh: "主强调色",
      roleEn: "Action accent",
      cssVar: "--accent-color",
      hex: "#6366F1",
      share: "Computed from the captured UI"
    },
    {
      roleZh: "主要正文",
      roleEn: "Primary text",
      cssVar: "--secondary-dark-color",
      hex: "#111827",
      share: "Computed from the captured UI"
    },
    {
      roleZh: "次级文字",
      roleEn: "Secondary text",
      cssVar: "--secondary-color",
      hex: "#6B7280",
      share: "Computed from the captured UI"
    },
    {
      roleZh: "细分割线",
      roleEn: "Hairline divider",
      cssVar: "--divider-light-color",
      hex: "#F3F4F6",
      share: "Computed from the captured UI"
    },
    {
      roleZh: "强调悬停",
      roleEn: "Accent hover",
      cssVar: "--accent-dark-color",
      hex: "#4F46E5",
      share: "Computed from the captured UI"
    }
  ],
  measuredTypography: [
    {
      level: "Wordmark label",
      detectedFamily: "Inter Variable",
      freeAlternative: "Inter",
      size: "12px",
      weight: "700",
      lineHeight: "16px",
      tracking: "0.3px",
      cssSnippet: "font: 700 12px/16px \"Inter Variable\";"
    },
    {
      level: "Primary action",
      detectedFamily: "Inter Variable",
      freeAlternative: "Inter",
      size: "12px",
      weight: "600",
      lineHeight: "16px",
      tracking: "normal",
      cssSnippet: "font: 600 12px/16px \"Inter Variable\";"
    },
    {
      level: "GraphQL editor",
      detectedFamily: "Roboto Mono Variable",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "500",
      lineHeight: "16.8px",
      tracking: "normal",
      cssSnippet: "font: 500 12px/16.8px \"Roboto Mono Variable\";"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "主发送按钮",
      targetEn: "Send action",
      radius: "4px 0px 0px 4px",
      border: "0px solid rgb(229, 231, 235)",
      shadow: "none",
      extra: "80px wide; 34px high; padding 8px 16px.",
      cssSnippet: "border-radius: 4px 0px 0px 4px; padding: 8px 16px;"
    },
    {
      targetZh: "次级保存动作",
      targetEn: "Save action",
      radius: "4px 0px 0px 4px",
      border: "0px solid rgb(229, 231, 235)",
      shadow: "none",
      extra: "85px wide; 32px high; padding 8px 16px.",
      cssSnippet: "border-radius: 4px 0px 0px 4px; padding: 8px 16px;"
    },
    {
      targetZh: "登录入口",
      targetEn: "Login action",
      radius: "4px",
      border: "0px solid rgb(229, 231, 235)",
      shadow: "none",
      extra: "64px wide; 32px high; padding 8px 16px.",
      cssSnippet: "border-radius: 4px; padding: 8px 16px;"
    },
    {
      targetZh: "集合导入",
      targetEn: "Collections import",
      radius: "4px",
      border: "1px solid rgb(99, 102, 241)",
      shadow: "none",
      extra: "108px wide; 34px high; padding 8px 16px.",
      cssSnippet: "border-radius: 4px; padding: 8px 16px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "主发送按钮",
      targetEn: "Send action",
      restBg: "#6366F1",
      restBorder: "0px solid rgb(229, 231, 235)",
      restColor: "#FFFFFF",
      hoverBg: "#4F46E5",
      hoverBorder: "0px solid rgb(229, 231, 235)",
      hoverColor: "#FFFFFF",
      transition: "background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: "button:hover { background-color: #4F46E5; }"
    },
    {
      targetZh: "次级保存动作",
      targetEn: "Save action",
      restBg: "#F9FAFB",
      restBorder: "0px solid rgb(229, 231, 235)",
      restColor: "#6B7280",
      hoverBg: "#F3F4F6",
      hoverBorder: "0px solid rgb(229, 231, 235)",
      hoverColor: "#111827",
      transition: "background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: "button:hover { background-color: #F3F4F6; }"
    },
    {
      targetZh: "登录入口",
      targetEn: "Login action",
      restBg: "#6366F1",
      restBorder: "0px solid rgb(229, 231, 235)",
      restColor: "#FFFFFF",
      hoverBg: "#4F46E5",
      hoverBorder: "0px solid rgb(229, 231, 235)",
      hoverColor: "#FFFFFF",
      transition: "background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: "button:hover { background-color: #4F46E5; }"
    },
    {
      targetZh: "集合导入",
      targetEn: "Collections import",
      restBg: "#6366F1",
      restBorder: "1px solid rgb(99, 102, 241)",
      restColor: "#FFFFFF",
      hoverBg: "#4F46E5",
      hoverBorder: "1px solid rgb(79, 70, 229)",
      hoverColor: "#FFFFFF",
      transition: "background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: "button:hover { background-color: #4F46E5; }"
    }
  ]
};
