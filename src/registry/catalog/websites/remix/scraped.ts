import type { CatalogScrapedData } from "@/core/design-md";

export const remixScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-22",
  containerMaxWidth: "708px",
  pages: [
    {
      id: "home",
      path: "/",
      url: "https://docs.remix.run/",
      titleZh: "入门概览",
      titleEn: "Introduction",
      desktopImg: "/catalog/remix/pages/home-desktop.jpg",
      mobileImg: "/catalog/remix/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "站点顶栏",
          nameEn: "Global navbar",
          layoutZh: "通栏导航",
          layoutEn: "Site toolbar",
          noteZh: "品牌与站点入口放在顶栏；手机搜索和主菜单以按钮显示。",
          noteEn: "The site bar holds the wordmark and links; phones use compact search and menu controls.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 2.769
            },
            mobile: {
              topPct: 0.0,
              heightPct: 1.3672
            }
          }
        },
        {
          index: "02",
          nameZh: "文章导语",
          nameEn: "Article opening",
          layoutZh: "三栏阅读",
          layoutEn: "Reading rails",
          noteZh: "白色正文面板与左右索引分区；手机将章节和提纲收入折叠控件。",
          noteEn: "The white article panel separates the reading rails. Mobile collapses the chapter and in-page outline.",
          bounds: {
            desktop: {
              topPct: 2.769,
              heightPct: 7.3002
            },
            mobile: {
              topPct: 1.3672,
              heightPct: 6.6439
            }
          }
        },
        {
          index: "03",
          nameZh: "快速创建",
          nameEn: "Quick start",
          layoutZh: "代码标签",
          layoutEn: "Code tabs",
          noteZh: "用包管理器标签区分同一任务的命令示例。",
          noteEn: "Package-manager tabs distinguish equivalent commands.",
          bounds: {
            desktop: {
              topPct: 10.0692,
              heightPct: 10.8559
            },
            mobile: {
              topPct: 8.0111,
              heightPct: 7.9043
            }
          }
        },
        {
          index: "04",
          nameZh: "核心概念",
          nameEn: "Core concepts",
          layoutZh: "短段列表",
          layoutEn: "Concept list",
          noteZh: "用短项目符号交代 API、组件和渲染的基本关系。",
          noteEn: "Compact bullets explain the relationships between APIs, components, and rendering.",
          bounds: {
            desktop: {
              topPct: 20.9251,
              heightPct: 15.7017
            },
            mobile: {
              topPct: 15.9154,
              heightPct: 18.3294
            }
          }
        },
        {
          index: "05",
          nameZh: "协作入口",
          nameEn: "Agent guidance",
          layoutZh: "说明链接",
          layoutEn: "Prose and links",
          noteZh: "简短说明后提供文档和示例入口。",
          noteEn: "Short prose points to the documentation and examples.",
          bounds: {
            desktop: {
              topPct: 36.6268,
              heightPct: 15.859
            },
            mobile: {
              topPct: 34.2448,
              heightPct: 19.5899
            }
          }
        },
        {
          index: "06",
          nameZh: "模块一览",
          nameEn: "Modules overview",
          layoutZh: "层级说明",
          layoutEn: "Nested sections",
          noteZh: "按服务端、数据与界面等模块逐项给出导航。",
          noteEn: "Group server, data, and interface pointers by module.",
          bounds: {
            desktop: {
              topPct: 52.4858,
              heightPct: 43.3921
            },
            mobile: {
              topPct: 53.8347,
              heightPct: 42.5977
            }
          }
        },
        {
          index: "07",
          nameZh: "站点页脚",
          nameEn: "Site footer",
          layoutZh: "许可署名",
          layoutEn: "License band",
          noteZh: "MIT 文档署名与站点字标在正文之后单独一行。",
          noteEn: "MIT attribution and the site wordmark follow the article in their own row.",
          bounds: {
            desktop: {
              topPct: 95.8779,
              heightPct: 4.1221
            },
            mobile: {
              topPct: 96.4324,
              heightPct: 3.5676
            }
          }
        }
      ]
    },
    {
      id: "animation",
      path: "/animation/",
      url: "https://docs.remix.run/animation/",
      titleZh: "动效指南",
      titleEn: "Animation",
      desktopImg: "/catalog/remix/pages/animation-desktop.jpg",
      mobileImg: "/catalog/remix/pages/animation-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "站点顶栏",
          nameEn: "Global navbar",
          layoutZh: "通栏导航",
          layoutEn: "Site toolbar",
          noteZh: "品牌与站点入口放在顶栏；手机搜索和主菜单以按钮显示。",
          noteEn: "The site bar holds the wordmark and links; phones use compact search and menu controls.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 0.708
            },
            mobile: {
              topPct: 0.0,
              heightPct: 0.4586
            }
          }
        },
        {
          index: "02",
          nameZh: "文章导语",
          nameEn: "Article opening",
          layoutZh: "三栏阅读",
          layoutEn: "Reading rails",
          noteZh: "白色正文面板与左右索引分区；手机将章节和提纲收入折叠控件。",
          noteEn: "The white article panel separates the reading rails. Mobile collapses the chapter and in-page outline.",
          bounds: {
            desktop: {
              topPct: 0.708,
              heightPct: 4.8431
            },
            mobile: {
              topPct: 0.4586,
              heightPct: 5.5755
            }
          }
        },
        {
          index: "03",
          nameZh: "视觉状态",
          nameEn: "Visual states",
          layoutZh: "示例并列",
          layoutEn: "Prose and demos",
          noteZh: "解释状态关系后并列展示代码和预览区域。",
          noteEn: "Pair explanation with code and demo surfaces.",
          bounds: {
            desktop: {
              topPct: 5.5511,
              heightPct: 12.5422
            },
            mobile: {
              topPct: 6.0341,
              heightPct: 11.8676
            }
          }
        },
        {
          index: "04",
          nameZh: "进出场动效",
          nameEn: "Entry and exit",
          layoutZh: "组件示例",
          layoutEn: "Component examples",
          noteZh: "按进入和离开两个阶段说明组件表现。",
          noteEn: "Explain component behavior by entry and exit.",
          bounds: {
            desktop: {
              topPct: 18.0933,
              heightPct: 16.5487
            },
            mobile: {
              topPct: 17.9017,
              heightPct: 16.3609
            }
          }
        },
        {
          index: "05",
          nameZh: "布局动画",
          nameEn: "Layout animation",
          layoutZh: "交互例子",
          layoutEn: "Interactive demo",
          noteZh: "将结构动画的示例与说明对齐。",
          noteEn: "Align layout animation demos with the explanation.",
          bounds: {
            desktop: {
              topPct: 34.642,
              heightPct: 17.0716
            },
            mobile: {
              topPct: 34.2626,
              heightPct: 16.2534
            }
          }
        },
        {
          index: "06",
          nameZh: "过渡曲线",
          nameEn: "Motion curves",
          layoutZh: "示例分组",
          layoutEn: "Example groups",
          noteZh: "按不同过渡形式组织代码和交互示例。",
          noteEn: "Group code and examples by transition behavior.",
          bounds: {
            desktop: {
              topPct: 51.7136,
              heightPct: 27.5543
            },
            mobile: {
              topPct: 50.516,
              heightPct: 26.9313
            }
          }
        },
        {
          index: "07",
          nameZh: "交互打断",
          nameEn: "Interruptible motion",
          layoutZh: "短节说明",
          layoutEn: "Compact section",
          noteZh: "补充动效被打断时的规则和边界。",
          noteEn: "Describe how motion behaves when interrupted.",
          bounds: {
            desktop: {
              topPct: 79.2679,
              heightPct: 9.9035
            },
            mobile: {
              topPct: 77.4473,
              heightPct: 10.291
            }
          }
        },
        {
          index: "08",
          nameZh: "减少动效",
          nameEn: "Reduced motion",
          layoutZh: "说明段落",
          layoutEn: "Prose and code",
          noteZh: "以独立小节解释减少动效的可访问性策略。",
          noteEn: "Give reduced-motion accessibility its own section.",
          bounds: {
            desktop: {
              topPct: 89.1714,
              heightPct: 9.7747
            },
            mobile: {
              topPct: 87.7383,
              heightPct: 11.0649
            }
          }
        },
        {
          index: "09",
          nameZh: "站点页脚",
          nameEn: "Site footer",
          layoutZh: "许可署名",
          layoutEn: "License band",
          noteZh: "MIT 文档署名与站点字标在正文之后单独一行。",
          noteEn: "MIT attribution and the site wordmark follow the article in their own row.",
          bounds: {
            desktop: {
              topPct: 98.9461,
              heightPct: 1.0539
            },
            mobile: {
              topPct: 98.8032,
              heightPct: 1.1968
            }
          }
        }
      ]
    },
    {
      id: "routing",
      path: "/routing-and-controllers/",
      url: "https://docs.remix.run/routing-and-controllers/",
      titleZh: "路由与控制",
      titleEn: "Routing and Controllers",
      desktopImg: "/catalog/remix/pages/routing-desktop.jpg",
      mobileImg: "/catalog/remix/pages/routing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "站点顶栏",
          nameEn: "Global navbar",
          layoutZh: "通栏导航",
          layoutEn: "Site toolbar",
          noteZh: "品牌与站点入口放在顶栏；手机搜索和主菜单以按钮显示。",
          noteEn: "The site bar holds the wordmark and links; phones use compact search and menu controls.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 0.8409
            },
            mobile: {
              topPct: 0.0,
              heightPct: 0.4504
            }
          }
        },
        {
          index: "02",
          nameZh: "文章导语",
          nameEn: "Article opening",
          layoutZh: "三栏阅读",
          layoutEn: "Reading rails",
          noteZh: "白色正文面板与左右索引分区；手机将章节和提纲收入折叠控件。",
          noteEn: "The white article panel separates the reading rails. Mobile collapses the chapter and in-page outline.",
          bounds: {
            desktop: {
              topPct: 0.8409,
              heightPct: 2.8476
            },
            mobile: {
              topPct: 0.4504,
              heightPct: 3.012
            }
          }
        },
        {
          index: "03",
          nameZh: "路由约定",
          nameEn: "Route contract",
          layoutZh: "说明示例",
          layoutEn: "Prose and code",
          noteZh: "在开头交代路径与处理动作的分工。",
          noteEn: "Lead with the division between routes and their actions.",
          bounds: {
            desktop: {
              topPct: 3.6885,
              heightPct: 14.7444
            },
            mobile: {
              topPct: 3.4624,
              heightPct: 15.2357
            }
          }
        },
        {
          index: "04",
          nameZh: "路由构造",
          nameEn: "Route builders",
          layoutZh: "代码实例",
          layoutEn: "Code examples",
          noteZh: "将各类构造方法列在明确的小节。",
          noteEn: "Give route builders a distinct section and examples.",
          bounds: {
            desktop: {
              topPct: 18.4329,
              heightPct: 27.3578
            },
            mobile: {
              topPct: 18.6981,
              heightPct: 25.6861
            }
          }
        },
        {
          index: "05",
          nameZh: "控制与动作",
          nameEn: "Controllers and actions",
          layoutZh: "结构示例",
          layoutEn: "Structure examples",
          noteZh: "用文件名和代码块标出控制器组合。",
          noteEn: "Label controller examples using filenames and code blocks.",
          bounds: {
            desktop: {
              topPct: 45.7907,
              heightPct: 20.4778
            },
            mobile: {
              topPct: 44.3842,
              heightPct: 21.9775
            }
          }
        },
        {
          index: "06",
          nameZh: "响应行为",
          nameEn: "Response behavior",
          layoutZh: "分层说明",
          layoutEn: "Nested sections",
          noteZh: "在一个主题组说明响应、跳转及错误。",
          noteEn: "Group responses, redirects, and errors under a common heading.",
          bounds: {
            desktop: {
              topPct: 66.2685,
              heightPct: 15.4802
            },
            mobile: {
              topPct: 66.3617,
              heightPct: 15.9676
            }
          }
        },
        {
          index: "07",
          nameZh: "控制器映射",
          nameEn: "Controller mapping",
          layoutZh: "示例组合",
          layoutEn: "Example sequence",
          noteZh: "将映射写法与分段解释搭配。",
          noteEn: "Pair mapping syntax with short explanations.",
          bounds: {
            desktop: {
              topPct: 81.7487,
              heightPct: 10.6068
            },
            mobile: {
              topPct: 82.3293,
              heightPct: 10.1901
            }
          }
        },
        {
          index: "08",
          nameZh: "代码归类",
          nameEn: "Organize route code",
          layoutZh: "结构说明",
          layoutEn: "Prose and code",
          noteZh: "以目录结构案例结束技术说明。",
          noteEn: "Close with examples of route-owned file organization.",
          bounds: {
            desktop: {
              topPct: 92.3555,
              heightPct: 6.3927
            },
            mobile: {
              topPct: 92.5194,
              heightPct: 6.3054
            }
          }
        },
        {
          index: "09",
          nameZh: "站点页脚",
          nameEn: "Site footer",
          layoutZh: "许可署名",
          layoutEn: "License band",
          noteZh: "MIT 文档署名与站点字标在正文之后单独一行。",
          noteEn: "MIT attribution and the site wordmark follow the article in their own row.",
          bounds: {
            desktop: {
              topPct: 98.7482,
              heightPct: 1.2518
            },
            mobile: {
              topPct: 98.8248,
              heightPct: 1.1752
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
      nameZh: "文档顶栏",
      nameEn: "Documentation header",
      selector: "<header>",
      bbox: "1440 × 88px (y: 0px)",
      img: "/catalog/remix/sections/01-header.jpg",
      noteZh: "品牌和站点工具并排排列，薄荷底标识当前栏目。",
      noteEn: "Branding and controls align in one strip; mint identifies the current section."
    },
    {
      id: "opening",
      index: "02",
      nameZh: "三栏开篇",
      nameEn: "Three-column opening",
      selector: "main h1",
      bbox: "1440 × 352px (y: 88px)",
      img: "/catalog/remix/sections/02-opening.jpg",
      noteZh: "正文标题、面包屑和复制动作与左右索引分工。",
      noteEn: "Breadcrumbs, title, and copying remain with the central text, apart from the rails."
    },
    {
      id: "quickstart",
      index: "03",
      nameZh: "快速开始",
      nameEn: "Quick start code",
      selector: "#quick-start",
      bbox: "1440 × 540px (y: 310px)",
      img: "/catalog/remix/sections/03-quickstart.jpg",
      noteZh: "切换包管理器标签并保持代码示例在同一阅读列。",
      noteEn: "Package-manager tabs preserve a consistent column for command examples."
    },
    {
      id: "footer",
      index: "04",
      nameZh: "站点链接",
      nameEn: "Site links",
      selector: "<footer>",
      bbox: "1440 × 130px (y: 3047px)",
      img: "/catalog/remix/sections/04-footer.jpg",
      noteZh: "链接按文档、社区、支持等类别纵向汇列。",
      noteEn: "Link groups keep documentation, community, and support distinct."
    }
  ],
  measuredColors: [
    {
      roleZh: "正文底色",
      roleEn: "Article surface",
      cssVar: "Computed style",
      hex: "#FFFFFF",
      share: "Observed CSS property"
    },
    {
      roleZh: "头栏底色",
      roleEn: "Toolbar surface",
      cssVar: "Computed style",
      hex: "#F3F5F7",
      share: "Observed CSS property"
    },
    {
      roleZh: "正文墨色",
      roleEn: "Article ink",
      cssVar: "Computed style",
      hex: "#1B1B1F",
      share: "Observed CSS property"
    },
    {
      roleZh: "搜索字色",
      roleEn: "Search muted text",
      cssVar: "Computed style",
      hex: "#6B7280",
      share: "Observed CSS property"
    },
    {
      roleZh: "代码底色",
      roleEn: "Code surface",
      cssVar: "Computed style",
      hex: "#F2F2F4",
      share: "Observed CSS property"
    },
    {
      roleZh: "复制图标",
      roleEn: "Copy icon",
      cssVar: "Computed style",
      hex: "#9CA3AF",
      share: "Observed CSS property"
    },
    {
      roleZh: "章节悬停",
      roleEn: "Chapter hover",
      cssVar: "Computed style",
      hex: "#F0F1F2",
      share: "Observed CSS property"
    },
    {
      roleZh: "上栏链接",
      roleEn: "Global hover ink",
      cssVar: "Computed style",
      hex: "#0074C0",
      share: "Observed CSS property"
    }
  ],
  measuredTypography: [
    {
      level: "Article title",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "44px",
      weight: "700",
      lineHeight: "50.6px",
      tracking: "-0.66px",
      cssSnippet: "font: 700 44px/50.6px \"Inter\";"
    },
    {
      level: "Section heading",
      detectedFamily: "Noto Sans",
      freeAlternative: "Inter",
      size: "24px",
      weight: "600",
      lineHeight: "27.6px",
      tracking: "-0.6px",
      cssSnippet: "font: 600 24px/27.6px \"Noto Sans\";"
    },
    {
      level: "Article body",
      detectedFamily: "Noto Sans",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "25.6px",
      tracking: "normal",
      cssSnippet: "font: 400 16px/25.6px \"Noto Sans\";"
    },
    {
      level: "Command sample",
      detectedFamily: "Liberation Mono",
      freeAlternative: "JetBrains Mono",
      size: "14px",
      weight: "400",
      lineHeight: "22.4px",
      tracking: "normal",
      cssSnippet: "font: 400 14px/22.4px \"Liberation Mono\";"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "搜索控件",
      targetEn: "Search field",
      radius: "8px",
      border: "1px solid rgba(0, 0, 0, 0.1)",
      shadow: "none",
      extra: "280px wide; padding 8px.",
      cssSnippet: "border-radius: 8px; padding: 8px; border-top: 1px solid rgba(0, 0, 0, 0.1);"
    },
    {
      targetZh: "代码区",
      targetEn: "Code sample",
      radius: "0px 0px 8px 8px",
      border: "0px none rgb(36, 41, 46)",
      shadow: "none",
      extra: "708px wide; padding 16px.",
      cssSnippet: "border-radius: 0px 0px 8px 8px; padding: 16px; border-top: 0px none rgb(36, 41, 46);"
    },
    {
      targetZh: "复制动作",
      targetEn: "Copy action",
      radius: "4px",
      border: "0px none rgb(156, 163, 175)",
      shadow: "none",
      extra: "18px wide; padding 0px.",
      cssSnippet: "border-radius: 4px; padding: 0px; border-top: 0px none rgb(156, 163, 175);"
    },
    {
      targetZh: "正文面板",
      targetEn: "Article surface",
      radius: "16px 0px 0px 16px",
      border: "0px none rgb(27, 27, 31)",
      shadow: "none",
      extra: "1092px wide; padding 44px 52px 52px.",
      cssSnippet: "border-radius: 16px 0px 0px 16px; padding: 44px 52px 52px; border-top: 0px none rgb(27, 27, 31);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "顶部链接",
      targetEn: "Global link",
      restBg: "transparent",
      restBorder: "0px none rgb(49, 53, 57)",
      restColor: "#313539",
      hoverBg: "transparent",
      hoverBorder: "0px none rgb(0, 116, 192)",
      hoverColor: "#0074C0",
      transition: "all",
      cssSnippet: "header a[href='https://github.com/remix-run/remix']:hover { color: rgb(0, 116, 192); background-color: rgba(0, 0, 0, 0); border-top: 0px none rgb(0, 116, 192); }"
    },
    {
      targetZh: "章节链接",
      targetEn: "Chapter link",
      restBg: "transparent",
      restBorder: "0px none rgb(27, 27, 31)",
      restColor: "#1B1B1F",
      hoverBg: "#F0F1F2",
      hoverBorder: "0px none rgb(27, 27, 31)",
      hoverColor: "#1B1B1F",
      transition: "color 0.15s ease-in-out, background-color 0.15s ease-in-out",
      cssSnippet: "#docs-navigation a[href='/animation/']:hover { color: rgb(27, 27, 31); background-color: rgba(0, 0, 0, 0.05); border-top: 0px none rgb(27, 27, 31); }"
    },
    {
      targetZh: "复制代码",
      targetEn: "Copy code",
      restBg: "transparent",
      restBorder: "0px none rgb(156, 163, 175)",
      restColor: "#9CA3AF",
      hoverBg: "transparent",
      hoverBorder: "0px none rgb(107, 114, 128)",
      hoverColor: "#6B7280",
      transition: "opacity 0.15s, color 0.15s",
      cssSnippet: "main button[aria-label*='copy' i]:hover { color: rgb(107, 114, 128); background-color: rgba(0, 0, 0, 0); border-top: 0px none rgb(107, 114, 128); }"
    }
  ]
};
