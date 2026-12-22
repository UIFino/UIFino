import type { CatalogScrapedData } from "@/core/design-md";

export const scalarScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-22",
  containerMaxWidth: "1440px",
  pages: [
    {
      id: "home",
      path: "/@local/default/document/drafts/path/%252F/method/get/example/default",
      url: "https://client.scalar.com/@local/default/document/drafts/path/%252F/method/get/example/default",
      titleZh: "空请求编辑器",
      titleEn: "Blank request editor",
      desktopImg: "/catalog/scalar/pages/home-desktop.jpg",
      mobileImg: "/catalog/scalar/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "工作区顶栏",
          nameEn: "Workspace header",
          layoutZh: "通栏工具",
          layoutEn: "Global toolbar",
          noteZh: "品牌菜单与账户入口分开；手机保留图标和注册入口。",
          noteEn: "The brand menu sits opposite account actions. Mobile keeps the icon and registration control.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 5.3333
            },
            mobile: {
              topPct: 0.0,
              heightPct: 3.4335
            }
          }
        },
        {
          index: "02",
          nameZh: "请求操作条",
          nameEn: "Request controls",
          layoutZh: "紧凑操作",
          layoutEn: "Compact controls",
          noteZh: "桌面把 URL、GET 与发送集中在一行；手机把发送另放一行。该请求为空，未发送。",
          noteEn: "URL, GET and Send share a desktop row; Send gets its own row on mobile. No request was issued.",
          bounds: {
            desktop: {
              topPct: 5.3333,
              heightPct: 5.4444
            },
            mobile: {
              topPct: 3.4335,
              heightPct: 10.0143
            }
          }
        },
        {
          index: "03",
          nameZh: "请求与响应",
          nameEn: "Request and response",
          layoutZh: "面板分区",
          layoutEn: "Split panels",
          noteZh: "桌面请求表左、响应框右，收藏树独立；手机在当前宽度收起侧栏。",
          noteEn: "The request and empty response split desktop next to the collection rail. The mobile sidebar is collapsed.",
          bounds: {
            desktop: {
              topPct: 10.7778,
              heightPct: 23.0
            },
            mobile: {
              topPct: 13.4478,
              heightPct: 14.8069
            }
          }
        },
        {
          index: "04",
          nameZh: "标头与参数",
          nameEn: "Headers and query",
          layoutZh: "键值表格",
          layoutEn: "Key-value grid",
          noteZh: "细线表格规范地摆放启用开关、键与值。",
          noteEn: "Thin strokes organize toggles, keys and values.",
          bounds: {
            desktop: {
              topPct: 33.7778,
              heightPct: 18.3333
            },
            mobile: {
              topPct: 28.2546,
              heightPct: 11.8026
            }
          }
        },
        {
          index: "05",
          nameZh: "脚本编辑区域",
          nameEn: "Script editing area",
          layoutZh: "折叠小节",
          layoutEn: "Accordion rows",
          noteZh: "原站的说明、空编辑区和快速检查模板按组出现；未应用任何模板。",
          noteEn: "The native hint, blank editors and suggested checks are grouped. No script was applied.",
          bounds: {
            desktop: {
              topPct: 52.1111,
              heightPct: 44.2222
            },
            mobile: {
              topPct: 40.0572,
              heightPct: 30.329
            }
          }
        },
        {
          index: "06",
          nameZh: "工作台下沿",
          nameEn: "Workspace ending",
          layoutZh: "原生空态",
          layoutEn: "Native empty state",
          noteZh: "桌面留折叠代码片段及响应快捷键；手机单独堆放空响应面板。",
          noteEn: "Desktop ends with a collapsed snippet and response shortcuts; mobile places the empty response in its own lower panel.",
          bounds: {
            desktop: {
              topPct: 96.3333,
              heightPct: 3.6667
            },
            mobile: {
              topPct: 70.3863,
              heightPct: 29.6137
            }
          }
        }
      ]
    },
    {
      id: "collection",
      path: "/@local/default/document/drafts/overview",
      url: "https://client.scalar.com/@local/default/document/drafts/overview",
      titleZh: "集合总览",
      titleEn: "Collection overview",
      desktopImg: "/catalog/scalar/pages/collection-desktop.jpg",
      mobileImg: "/catalog/scalar/pages/collection-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "工作区顶栏",
          nameEn: "Workspace header",
          layoutZh: "通栏工具",
          layoutEn: "Global toolbar",
          noteZh: "品牌菜单与账户入口分开；手机保留图标和注册入口。",
          noteEn: "The brand menu sits opposite account actions. Mobile keeps the icon and registration control.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 5.3333
            },
            mobile: {
              topPct: 0.0,
              heightPct: 5.6872
            }
          }
        },
        {
          index: "02",
          nameZh: "集合标识",
          nameEn: "Collection identity",
          layoutZh: "标题操作",
          layoutEn: "Title and action",
          noteZh: "保留默认 Drafts 标题及下载入口，未下载也未编辑。",
          noteEn: "Drafts is identified by its title beside download; no document was downloaded or edited.",
          bounds: {
            desktop: {
              topPct: 5.3333,
              heightPct: 7.5556
            },
            mobile: {
              topPct: 5.6872,
              heightPct: 11.8483
            }
          }
        },
        {
          index: "03",
          nameZh: "集合导航",
          nameEn: "Collection tabs",
          layoutZh: "横向标签",
          layoutEn: "Horizontal tabs",
          noteZh: "总览下划线标明所在页；手机标签条可原生横滚，整页不横溢。",
          noteEn: "Overview is underlined. The mobile tab rail scrolls natively without page-wide overflow.",
          bounds: {
            desktop: {
              topPct: 12.8889,
              heightPct: 4.5556
            },
            mobile: {
              topPct: 17.5355,
              heightPct: 4.8578
            }
          }
        },
        {
          index: "04",
          nameZh: "集合描述区",
          nameEn: "Collection description",
          layoutZh: "留白表单",
          layoutEn: "Sparse form",
          noteZh: "编辑入口与描述空态相邻；下方留白属于未填写的默认集合。",
          noteEn: "The editor action and description placeholder sit together; space below is intentional in the empty collection.",
          bounds: {
            desktop: {
              topPct: 17.4444,
              heightPct: 82.5556
            },
            mobile: {
              topPct: 22.3934,
              heightPct: 77.6066
            }
          }
        }
      ]
    },
    {
      id: "start",
      path: "/@local/default/get-started",
      url: "https://client.scalar.com/@local/default/get-started",
      titleZh: "工作区起步",
      titleEn: "Workspace start",
      desktopImg: "/catalog/scalar/pages/start-desktop.jpg",
      mobileImg: "/catalog/scalar/pages/start-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "工作区顶栏",
          nameEn: "Workspace header",
          layoutZh: "通栏工具",
          layoutEn: "Global toolbar",
          noteZh: "品牌菜单与账户入口分开；手机保留图标和注册入口。",
          noteEn: "The brand menu sits opposite account actions. Mobile keeps the icon and registration control.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 5.3333
            },
            mobile: {
              topPct: 0.0,
              heightPct: 5.6872
            }
          }
        },
        {
          index: "02",
          nameZh: "工作区开场",
          nameEn: "Workspace opening",
          layoutZh: "主空白区",
          layoutEn: "Open field",
          noteZh: "桌面侧边列出本地文档，手机默认收起，主区保持留白。",
          noteEn: "Local documents sit in the desktop rail, which is collapsed on mobile.",
          bounds: {
            desktop: {
              topPct: 5.3333,
              heightPct: 21.2222
            },
            mobile: {
              topPct: 5.6872,
              heightPct: 19.3128
            }
          }
        },
        {
          index: "03",
          nameZh: "字符插图",
          nameEn: "ASCII illustration",
          layoutZh: "居中字符",
          layoutEn: "Centered ASCII",
          noteZh: "插图由等宽字符排成，保持源文本及设计，不用替代图片。",
          noteEn: "The native artwork is made from monospace glyphs, not a substituted image.",
          bounds: {
            desktop: {
              topPct: 26.5556,
              heightPct: 30.7778
            },
            mobile: {
              topPct: 25.0,
              heightPct: 32.8199
            }
          }
        },
        {
          index: "04",
          nameZh: "开始使用",
          nameEn: "Getting started",
          layoutZh: "纵列入口",
          layoutEn: "Stacked actions",
          noteZh: "快速开始、设置、筛选及下载入口按组列出，并保留原快捷键。",
          noteEn: "Get Started, Settings, Filter and Download are grouped with the native shortcut labels.",
          bounds: {
            desktop: {
              topPct: 57.3333,
              heightPct: 42.6667
            },
            mobile: {
              topPct: 57.8199,
              heightPct: 42.1801
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "top",
      index: "01",
      nameZh: "工作区顶栏",
      nameEn: "Workspace header",
      selector: "<header>",
      bbox: "1440 × 48px (y: 0px)",
      img: "/catalog/scalar/sections/01-top.jpg",
      noteZh: "品牌菜单与账户入口分开；手机保留图标和注册入口。",
      noteEn: "The brand menu sits opposite account actions. Mobile keeps the icon and registration control."
    },
    {
      id: "request",
      index: "02",
      nameZh: "请求操作条",
      nameEn: "Request controls",
      selector: "main header + div",
      bbox: "1440 × 49px (y: 48px)",
      img: "/catalog/scalar/sections/02-request.jpg",
      noteZh: "桌面把 URL、GET 与发送集中在一行；手机把发送另放一行。该请求为空，未发送。",
      noteEn: "URL, GET and Send share a desktop row; Send gets its own row on mobile. No request was issued."
    },
    {
      id: "editor",
      index: "03",
      nameZh: "请求与响应",
      nameEn: "Request and response",
      selector: "section",
      bbox: "1440 × 372px (y: 97px)",
      img: "/catalog/scalar/sections/03-editor.jpg",
      noteZh: "桌面请求表左、响应框右，收藏树独立；手机在当前宽度收起侧栏。",
      noteEn: "The request and empty response split desktop next to the collection rail. The mobile sidebar is collapsed."
    },
    {
      id: "scripts",
      index: "04",
      nameZh: "脚本编辑区域",
      nameEn: "Script editing area",
      selector: "section",
      bbox: "1440 × 431px (y: 469px)",
      img: "/catalog/scalar/sections/04-scripts.jpg",
      noteZh: "原站的说明、空编辑区和快速检查模板按组出现；未应用任何模板。",
      noteEn: "The native hint, blank editors and suggested checks are grouped. No script was applied."
    }
  ],
  measuredColors: [
    {
      roleZh: "原站画布",
      roleEn: "Canvas",
      cssVar: "--scalar-background-1",
      hex: "#FFFFFF",
      share: "Observed computed light-mode CSS"
    },
    {
      roleZh: "浅灰面板",
      roleEn: "Panel gray",
      cssVar: "--scalar-background-2",
      hex: "#F6F6F6",
      share: "Observed computed light-mode CSS"
    },
    {
      roleZh: "交互灰面",
      roleEn: "Hover surface",
      cssVar: "--scalar-background-3",
      hex: "#E7E7E7",
      share: "Observed computed light-mode CSS"
    },
    {
      roleZh: "面板分隔",
      roleEn: "Divider",
      cssVar: "--scalar-border-color",
      hex: "#DFDFDF",
      share: "Observed computed light-mode CSS"
    },
    {
      roleZh: "主要正文",
      roleEn: "Primary ink",
      cssVar: "--scalar-color-1",
      hex: "#1B1B1B",
      share: "Observed computed light-mode CSS"
    },
    {
      roleZh: "次级正文",
      roleEn: "Secondary ink",
      cssVar: "--scalar-color-2",
      hex: "#707070",
      share: "Observed computed light-mode CSS"
    },
    {
      roleZh: "提示文字",
      roleEn: "Hint ink",
      cssVar: "--scalar-color-3",
      hex: "#8E8E8E",
      share: "Observed computed light-mode CSS"
    },
    {
      roleZh: "查询提示色",
      roleEn: "Query color",
      cssVar: "--scalar-color-query",
      hex: "#007B80",
      share: "Observed computed light-mode CSS"
    },
    {
      roleZh: "发送底色",
      roleEn: "Send fill",
      cssVar: "button / computed background",
      hex: "#000000",
      share: "Observed computed on Send"
    }
  ],
  measuredTypography: [
    {
      level: "Collection title",
      detectedFamily: "system-ui (Chromium Noto Sans)",
      freeAlternative: "Inter",
      size: "21px",
      weight: "600",
      lineHeight: "24px",
      tracking: "normal",
      cssSnippet: "font: 600 21px/24px system-ui;"
    },
    {
      level: "Panel heading",
      detectedFamily: "system-ui (Chromium Noto Sans)",
      freeAlternative: "Inter",
      size: "14px",
      weight: "500",
      lineHeight: "20px",
      tracking: "normal",
      cssSnippet: "font: 500 14px/20px system-ui;"
    },
    {
      level: "Account button",
      detectedFamily: "system-ui (Chromium Noto Sans)",
      freeAlternative: "Inter",
      size: "13px",
      weight: "600",
      lineHeight: "16px",
      tracking: "normal",
      cssSnippet: "font: 600 13px/16px system-ui;"
    },
    {
      level: "Workspace breadcrumb",
      detectedFamily: "system-ui (Chromium Noto Sans)",
      freeAlternative: "Inter",
      size: "13px",
      weight: "500",
      lineHeight: "19.5px",
      tracking: "normal",
      cssSnippet: "font: 500 13px/19.5px system-ui;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "工作区顶栏",
      targetEn: "Workspace header",
      radius: "0px",
      border: "1px solid rgb(223, 223, 223)",
      shadow: "none",
      extra: "1440 × 48px; padding 0px 12px.",
      cssSnippet: "border-radius: 0px; padding: 0px 12px; border-bottom: 1px solid rgb(223, 223, 223);"
    },
    {
      targetZh: "发送按钮",
      targetEn: "Send button",
      radius: "3px",
      border: "0px solid rgb(223, 223, 223)",
      shadow: "none",
      extra: "63 × 26px; padding 4px 10px 4px 8px.",
      cssSnippet: "border-radius: 3px; padding: 4px 10px 4px 8px; border-bottom: 0px solid rgb(223, 223, 223);"
    },
    {
      targetZh: "复制按钮",
      targetEn: "Copy URL",
      radius: "3px",
      border: "0px solid rgb(223, 223, 223)",
      shadow: "none",
      extra: "28 × 26px; padding 4px 8px.",
      cssSnippet: "border-radius: 3px; padding: 4px 8px; border-bottom: 0px solid rgb(223, 223, 223);"
    },
    {
      targetZh: "集合标题框",
      targetEn: "Collection title field",
      radius: "3px",
      border: "1px solid rgba(0, 0, 0, 0)",
      shadow: "none",
      extra: "326 × 32px; padding 0px 0px 0px 5px.",
      cssSnippet: "border-radius: 3px; padding: 0px 0px 0px 5px; border-bottom: 1px solid rgba(0, 0, 0, 0);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "发送按钮",
      targetEn: "Send",
      restBg: "rgb(0, 0, 0)",
      restBorder: "0px solid rgb(223, 223, 223)",
      restColor: "rgb(255, 255, 255)",
      hoverBg: "rgba(0, 0, 0, 0.8)",
      hoverBorder: "0px solid rgb(223, 223, 223)",
      hoverColor: "rgb(255, 255, 255)",
      transition: "all",
      cssSnippet: "/* Send hover */ color: rgb(255, 255, 255); background-color: rgba(0, 0, 0, 0.8); border-top: 0px solid rgb(223, 223, 223);"
    },
    {
      targetZh: "注册按钮",
      targetEn: "Register",
      restBg: "rgb(0, 0, 0)",
      restBorder: "0px solid rgb(223, 223, 223)",
      restColor: "rgb(255, 255, 255)",
      hoverBg: "color(srgb 0.15 0.15 0.15)",
      hoverBorder: "0px solid rgb(223, 223, 223)",
      hoverColor: "rgb(255, 255, 255)",
      transition: "all",
      cssSnippet: "/* Register hover */ color: rgb(255, 255, 255); background-color: color(srgb 0.15 0.15 0.15); border-top: 0px solid rgb(223, 223, 223);"
    },
    {
      targetZh: "操作设置",
      targetEn: "Operation settings",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "0px solid rgb(223, 223, 223)",
      restColor: "rgb(112, 112, 112)",
      hoverBg: "rgba(0, 0, 0, 0)",
      hoverBorder: "0px solid rgb(223, 223, 223)",
      hoverColor: "rgb(27, 27, 27)",
      transition: "all",
      cssSnippet: "/* Operation settings hover */ color: rgb(27, 27, 27); background-color: rgba(0, 0, 0, 0); border-top: 0px solid rgb(223, 223, 223);"
    },
    {
      targetZh: "复制网址",
      targetEn: "Copy URL",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "0px solid rgb(223, 223, 223)",
      restColor: "rgb(112, 112, 112)",
      hoverBg: "rgb(231, 231, 231)",
      hoverBorder: "0px solid rgb(223, 223, 223)",
      hoverColor: "rgb(27, 27, 27)",
      transition: "all",
      cssSnippet: "/* Copy URL hover */ color: rgb(27, 27, 27); background-color: rgb(231, 231, 231); border-top: 0px solid rgb(223, 223, 223);"
    },
    {
      targetZh: "鉴权折叠项",
      targetEn: "Authentication",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "0px solid rgb(223, 223, 223)",
      restColor: "rgb(112, 112, 112)",
      hoverBg: "rgba(0, 0, 0, 0)",
      hoverBorder: "0px solid rgb(223, 223, 223)",
      hoverColor: "rgb(27, 27, 27)",
      transition: "all",
      cssSnippet: "/* Authentication hover */ color: rgb(27, 27, 27); background-color: rgba(0, 0, 0, 0); border-top: 0px solid rgb(223, 223, 223);"
    }
  ]
};
