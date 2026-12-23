import type { CatalogScrapedData } from "@/core/design-md";

export const zendeskScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-23",
  containerMaxWidth: "1440px",
  pages: [
    {
      id: "home",
      titleZh: "界面与品牌色板",
      titleEn: "UI and brand palette",
      path: "/design/palette",
      url: "https://garden.zendesk.com/design/palette",
      desktopImg: "/catalog/zendesk/pages/home-desktop.jpg",
      mobileImg: "/catalog/zendesk/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "全站顶栏",
          nameEn: "Global header",
          layoutZh: "品牌导航",
          layoutEn: "Brand bar",
          noteZh: "80px 桌面顶栏放品牌和主导航；390px 窄屏变为 60px 图标栏。",
          noteEn:
            "An 80px brand and navigation bar contracts to a 60px icon bar on a 390px screen.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 1.287
            },
            mobile: {
              topPct: 0.0,
              heightPct: 0.54481
            }
          }
        },
        {
          index: "02",
          nameZh: "色板导读",
          nameEn: "Palette introduction",
          layoutZh: "提纲导语",
          layoutEn: "Reading outline",
          noteZh: "先说明色板分为界面色与品牌色；窄屏把页内提纲移到正文前面。",
          noteEn:
            "Introduce the UI and brand palettes; the page outline moves ahead of the body on mobile.",
          bounds: {
            desktop: {
              topPct: 1.287,
              heightPct: 3.36229
            },
            mobile: {
              topPct: 0.54481,
              heightPct: 3.57759
            }
          }
        },
        {
          index: "03",
          nameZh: "主要界面色",
          nameEn: "Primary UI colors",
          layoutZh: "成对色阶",
          layoutEn: "Paired ramps",
          noteZh:
            "灰、墨绿、蓝、绿、红、黄按用途并列。桌面每列 352px，手机以 346px 单列展示同一组十二档色阶。",
          noteEn:
            "Six UI hues begin with grey and kale. Their twelve-step ramps are paired at 352px each on desktop and stack at 346px on mobile.",
          bounds: {
            desktop: {
              topPct: 4.64929,
              heightPct: 30.11583
            },
            mobile: {
              topPct: 4.1224,
              heightPct: 32.28911
            }
          }
        },
        {
          index: "04",
          nameZh: "次要界面色",
          nameEn: "Secondary UI colors",
          layoutZh: "色阶矩阵",
          layoutEn: "Hue matrix",
          noteZh:
            "十一组辅助色用相同的行高与左右边距展示，不依赖颜色区分：每行写明名称和十六进制值。",
          noteEn:
            "Eleven supplementary hues reuse the same row height and alignment. Every row names its shade and prints the hex value.",
          bounds: {
            desktop: {
              topPct: 34.76512,
              heightPct: 54.56885
            },
            mobile: {
              topPct: 36.41151,
              heightPct: 56.22446
            }
          }
        },
        {
          index: "05",
          nameZh: "产品识别色",
          nameEn: "Product brand colors",
          layoutZh: "产品色列",
          layoutEn: "Product colors",
          noteZh: "七个产品色使用产品名而非数值阶号，区别于上面的界面色阶。",
          noteEn:
            "The final seven swatches use product names instead of shade numbers, separating brand identity from UI hue ramps.",
          bounds: {
            desktop: {
              topPct: 89.33398,
              heightPct: 8.10811
            },
            mobile: {
              topPct: 92.63598,
              heightPct: 4.93962
            }
          }
        },
        {
          index: "06",
          nameZh: "署名页脚",
          nameEn: "Credits and links",
          layoutZh: "分组链接",
          layoutEn: "Footer links",
          noteZh: "深墨绿底区分文档与站务链接，保留 Garden 与 Zendesk 的归属信息。",
          noteEn:
            "A deep teal footer closes the document with utility links and the Garden–Zendesk attribution.",
          bounds: {
            desktop: {
              topPct: 97.44208,
              heightPct: 2.55792
            },
            mobile: {
              topPct: 97.57559,
              heightPct: 2.42441
            }
          }
        }
      ]
    },
    {
      id: "button",
      titleZh: "按钮样本与用法",
      titleEn: "Button playground and usage",
      path: "/components/button",
      url: "https://garden.zendesk.com/components/button",
      desktopImg: "/catalog/zendesk/pages/button-desktop.jpg",
      mobileImg: "/catalog/zendesk/pages/button-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "全站顶栏",
          nameEn: "Global header",
          layoutZh: "品牌导航",
          layoutEn: "Brand bar",
          noteZh: "80px 桌面顶栏放品牌和主导航；390px 窄屏变为 60px 图标栏。",
          noteEn:
            "An 80px brand and navigation bar contracts to a 60px icon bar on a 390px screen.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 1.738
            },
            mobile: {
              topPct: 0.0,
              heightPct: 1.09689
            }
          }
        },
        {
          index: "02",
          nameZh: "用途与边界",
          nameEn: "Use and misuse",
          layoutZh: "并列说明",
          layoutEn: "Usage guidance",
          noteZh: "先给按钮的作用，再区分该用和不该用的情境。手机把页内目录与两组要点顺序展开。",
          noteEn:
            "The title leads into use and misuse guidance; narrow screens put the contents list and both sets of notes into reading order.",
          bounds: {
            desktop: {
              topPct: 1.738,
              heightPct: 7.32131
            },
            mobile: {
              topPct: 1.09689,
              heightPct: 14.29616
            }
          }
        },
        {
          index: "03",
          nameZh: "按钮状态",
          nameEn: "Button states",
          layoutZh: "交互样本",
          layoutEn: "State specimens",
          noteZh: "默认、危险、禁用与图标按钮各占一个可运行样本，下方保留同一组工具。",
          noteEn:
            "Each default, danger, disabled and media example occupies its own playground with a consistent toolbar.",
          bounds: {
            desktop: {
              topPct: 9.05931,
              heightPct: 23.98436
            },
            mobile: {
              topPct: 15.39305,
              heightPct: 20.91408
            }
          }
        },
        {
          index: "04",
          nameZh: "尺寸与变体",
          nameEn: "Size and variants",
          layoutZh: "对照样本",
          layoutEn: "Variant tests",
          noteZh: "小、中、大分别为 32、40、48px 高；等宽、占满容器与主次按钮用独立示例说明。",
          noteEn:
            "Show 32/40/48px heights together, then demonstrate full-width buttons and visual types in separate examples.",
          bounds: {
            desktop: {
              topPct: 33.04367,
              heightPct: 18.09689
            },
            mobile: {
              topPct: 36.30713,
              heightPct: 16.32541
            }
          }
        },
        {
          index: "05",
          nameZh: "包配置",
          nameEn: "Package setup",
          layoutZh: "键值行",
          layoutEn: "Setup rows",
          noteZh: "包名、安装、依赖与导入用键值行解释，把安装命令放在示例之后。",
          noteEn:
            "Name, install, dependencies and import form compact keyed rows below the live examples.",
          bounds: {
            desktop: {
              topPct: 51.14056,
              heightPct: 5.84401
            },
            mobile: {
              topPct: 52.63254,
              heightPct: 6.27057
            }
          }
        },
        {
          index: "06",
          nameZh: "属性参考",
          nameEn: "API reference",
          layoutZh: "属性表格",
          layoutEn: "Prop table",
          noteZh: "组件结构示例连接属性名与类型，随后分开说明起始、结束图标。",
          noteEn:
            "A structure snippet leads into prop names and types, followed by separate start and end icon references.",
          bounds: {
            desktop: {
              topPct: 56.98458,
              heightPct: 39.56116
            },
            mobile: {
              topPct: 58.90311,
              heightPct: 36.21572
            }
          }
        },
        {
          index: "07",
          nameZh: "署名页脚",
          nameEn: "Credits and links",
          layoutZh: "分组链接",
          layoutEn: "Footer links",
          noteZh: "深墨绿底区分文档与站务链接，保留 Garden 与 Zendesk 的归属信息。",
          noteEn:
            "A deep teal footer closes the document with utility links and the Garden–Zendesk attribution.",
          bounds: {
            desktop: {
              topPct: 96.54573,
              heightPct: 3.45427
            },
            mobile: {
              topPct: 95.11883,
              heightPct: 4.88117
            }
          }
        }
      ]
    },
    {
      id: "components",
      titleZh: "组件目录",
      titleEn: "Components overview",
      path: "/components",
      url: "https://garden.zendesk.com/components",
      desktopImg: "/catalog/zendesk/pages/components-desktop.jpg",
      mobileImg: "/catalog/zendesk/pages/components-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "全站顶栏",
          nameEn: "Global header",
          layoutZh: "品牌导航",
          layoutEn: "Brand bar",
          noteZh: "80px 桌面顶栏放品牌和主导航；390px 窄屏变为 60px 图标栏。",
          noteEn:
            "An 80px brand and navigation bar contracts to a 60px icon bar on a 390px screen.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 3.67647
            },
            mobile: {
              topPct: 0.0,
              heightPct: 2.50313
            }
          }
        },
        {
          index: "02",
          nameZh: "目录导语",
          nameEn: "Index introduction",
          layoutZh: "标题导语",
          layoutEn: "Title and intro",
          noteZh: "用一条说明标明这是交互界面开发指南；手机在列表前给出页内目录。",
          noteEn:
            "A one-line introduction establishes the developer audience; the mobile contents list precedes the index.",
          bounds: {
            desktop: {
              topPct: 3.67647,
              heightPct: 7.3989
            },
            mobile: {
              topPct: 2.50313,
              heightPct: 12.26533
            }
          }
        },
        {
          index: "03",
          nameZh: "基础能力",
          nameEn: "Foundations",
          layoutZh: "嵌套索引",
          layoutEn: "Nested links",
          noteZh: "基础样式、设计令牌与主题按标题和缩进分层，而不是重复画功能卡。",
          noteEn:
            "Bedrock CSS, design tokens and theming are nested links rather than a gallery of feature cards.",
          bounds: {
            desktop: {
              topPct: 11.07537,
              heightPct: 12.5
            },
            mobile: {
              topPct: 14.76846,
              heightPct: 11.34752
            }
          }
        },
        {
          index: "04",
          nameZh: "组件清单",
          nameEn: "Component directory",
          layoutZh: "分组列表",
          layoutEn: "Grouped list",
          noteZh: "按钮、表单、加载和通知都落在同一条扫描轴线上，二级主题用缩进表示。",
          noteEn:
            "Buttons, forms, loaders and notifications stay on one scanning axis, with indents indicating subordinate topics.",
          bounds: {
            desktop: {
              topPct: 23.57537,
              heightPct: 69.11765
            },
            mobile: {
              topPct: 26.11598,
              heightPct: 62.7451
            }
          }
        },
        {
          index: "05",
          nameZh: "署名页脚",
          nameEn: "Credits and links",
          layoutZh: "分组链接",
          layoutEn: "Footer links",
          noteZh: "深墨绿底区分文档与站务链接，保留 Garden 与 Zendesk 的归属信息。",
          noteEn:
            "A deep teal footer closes the document with utility links and the Garden–Zendesk attribution.",
          bounds: {
            desktop: {
              topPct: 92.69301,
              heightPct: 7.30699
            },
            mobile: {
              topPct: 88.86108,
              heightPct: 11.13892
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
      nameZh: "全站顶栏",
      nameEn: "Global header",
      selector: "<header>",
      bbox: "1440 × 80px (y: 0px)",
      img: "/catalog/zendesk/sections/01-header.jpg",
      noteZh: "白底 80px 顶栏连接品牌、三类内容、检索及辅助控制。",
      noteEn:
        "The 80px white bar joins identity, primary destinations, search and utility controls."
    },
    {
      id: "primary",
      index: "02",
      nameZh: "中性色阶对照",
      nameEn: "Neutral ramp pair",
      selector: "#primary-colors",
      bbox: "1440 × 612px (y: 413px)",
      img: "/catalog/zendesk/sections/02-primary.jpg",
      noteZh: "从小节标题读到完整的 grey 与 kale 两列，各有十二档。",
      noteEn: "Read from the subsection heading through all twelve grey and kale steps."
    },
    {
      id: "semantic",
      index: "03",
      nameZh: "蓝绿界面色阶",
      nameEn: "Blue and green UI ramps",
      selector: "figure",
      bbox: "1440 × 528px (y: 1045px)",
      img: "/catalog/zendesk/sections/03-semantic.jpg",
      noteZh: "同样的十二行比较交互色蓝与成功色绿，从最浅一直到最深。",
      noteEn:
        "Two twelve-step columns compare the blue and green interface hues from lightest to darkest."
    },
    {
      id: "secondary",
      index: "04",
      nameZh: "辅助色阶",
      nameEn: "Supplementary ramps",
      selector: "#secondary-colors",
      bbox: "1440 × 632px (y: 2161px)",
      img: "/catalog/zendesk/sections/04-secondary.jpg",
      noteZh: "用途说明之后，purple 和 royal 两列用相同的标签对齐来比较。",
      noteEn:
        "The secondary guidance introduces purple and royal ramps with the same label alignment."
    },
    {
      id: "brand",
      index: "05",
      nameZh: "产品专属色",
      nameEn: "Named product colors",
      selector: "#brand-colors",
      bbox: "1440 × 504px (y: 5553px)",
      img: "/catalog/zendesk/sections/05-brand.jpg",
      noteZh: "品牌色不按深浅编号，而是按 Zendesk 的产品名称区分。",
      noteEn: "Product swatches use Zendesk product names instead of a numeric lightness scale."
    },
    {
      id: "credits",
      index: "06",
      nameZh: "设计系统页脚",
      nameEn: "Design system footer",
      selector: "footer",
      bbox: "1440 × 159px (y: 6057px)",
      img: "/catalog/zendesk/sections/06-credits.jpg",
      noteZh: "以深墨绿底和紧凑链接标明设计系统的归属。",
      noteEn: "Deep teal and compact links mark the end of the design-system reference."
    }
  ],
  measuredColors: [
    {
      roleZh: "文档底色",
      roleEn: "Document canvas",
      cssVar: "computed background-color",
      hex: "#FFFFFF",
      share: "61%"
    },
    {
      roleZh: "侧栏底色",
      roleEn: "Sidebar surface",
      cssVar: "computed background-color",
      hex: "#F8F9F9",
      share: "34.4%"
    },
    {
      roleZh: "页脚深墨绿",
      roleEn: "Footer teal",
      cssVar: "computed background-color",
      hex: "#063940",
      share: "4.6%"
    },
    {
      roleZh: "主文墨色",
      roleEn: "Primary ink",
      cssVar: "computed color",
      hex: "#293239",
      share: "66 text samples"
    },
    {
      roleZh: "正文链接",
      roleEn: "Link blue",
      cssVar: "computed color",
      hex: "#1F73B7",
      share: "5 text samples"
    },
    {
      roleZh: "说明文字",
      roleEn: "Secondary text",
      cssVar: "computed color",
      hex: "#5C6970",
      share: "4 text samples"
    },
    {
      roleZh: "文档浅边框",
      roleEn: "Document hairline",
      cssVar: "computed border-color",
      hex: "#D8DCDE",
      share: "1 border sample"
    }
  ],
  measuredTypography: [
    {
      level: "H1 · Page title",
      detectedFamily: "system-ui",
      size: "48px",
      weight: "700",
      lineHeight: "52px",
      tracking: "normal",
      freeAlternative: "Inter",
      cssSnippet:
        "font-family: system-ui, sans-serif; font-size: 48px; line-height: 52px; font-weight: 700;"
    },
    {
      level: "H2 · Section title",
      detectedFamily: "system-ui",
      size: "36px",
      weight: "600",
      lineHeight: "44px",
      tracking: "normal",
      freeAlternative: "Inter",
      cssSnippet:
        "font-family: system-ui, sans-serif; font-size: 36px; line-height: 44px; font-weight: 600;"
    },
    {
      level: "H3 · Hue family",
      detectedFamily: "system-ui",
      size: "26px",
      weight: "600",
      lineHeight: "32px",
      tracking: "normal",
      freeAlternative: "Inter",
      cssSnippet:
        "font-family: system-ui, sans-serif; font-size: 26px; line-height: 32px; font-weight: 600;"
    },
    {
      level: "Body · Description",
      detectedFamily: "system-ui",
      size: "16px",
      weight: "400",
      lineHeight: "24px",
      tracking: "normal",
      freeAlternative: "Inter",
      cssSnippet:
        "font-family: system-ui, sans-serif; font-size: 16px; line-height: 24px; font-weight: 400;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "色阶首行",
      targetEn: "First swatch",
      radius: "12px 12px 0px 0px",
      border: "0px none rgb(41, 50, 57)",
      shadow: "none",
      extra: "352 × 44px desktop; 346 × 44px mobile; 12px padding.",
      cssSnippet:
        "border-radius: 12px 12px 0px 0px; border-top: 0px none rgb(41, 50, 57); box-shadow: none; padding: 12px;"
    },
    {
      targetZh: "标准按钮",
      targetEn: "Default button",
      radius: "4px",
      border: "1px solid rgb(31, 115, 183)",
      shadow: "none",
      extra: "77 × 40px at 1440px, with a 1px blue outline.",
      cssSnippet:
        "border-radius: 4px; border-top: 1px solid rgb(31, 115, 183); box-shadow: none; padding: 0px 15px;"
    },
    {
      targetZh: "桌面顶栏",
      targetEn: "Desktop header",
      radius: "0px",
      border: "0px none rgb(41, 50, 57)",
      shadow: "rgba(10, 13, 14, 0.04) 0px 16px 24px 0px",
      extra: "80px tall with 16px side padding.",
      cssSnippet:
        "border-radius: 0px; border-top: 0px none rgb(41, 50, 57); box-shadow: rgba(10, 13, 14, 0.04) 0px 16px 24px 0px; padding: 0px 16px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "标题锚点",
      targetEn: "Heading anchor",
      restBg: "rgba(0, 0, 0, 0)",
      restColor: "rgba(0, 0, 0, 0)",
      restBorder: "0px solid rgba(0, 0, 0, 0)",
      hoverBg: "rgba(0, 0, 0, 0)",
      hoverColor: "rgb(41, 50, 57)",
      hoverBorder: "0px solid rgba(0, 0, 0, 0)",
      transition:
        "border-color 0.25s ease-in-out, box-shadow 0.1s ease-in-out, background-color 0.25s ease-in-out, color 0.25s ease-in-out, outline-color 0.1s ease-in-out, z-index 0.25s ease-in-out",
      cssSnippet:
        "main h2 a { background-color: rgba(0, 0, 0, 0); color: rgba(0, 0, 0, 0); }\nmain h2 a:hover { background-color: rgba(0, 0, 0, 0); color: rgb(41, 50, 57); text-decoration: underline; }"
    },
    {
      targetZh: "侧栏目录入口",
      targetEn: "Sidebar overview link",
      restBg: "rgba(0, 0, 0, 0)",
      restColor: "rgb(41, 50, 57)",
      restBorder: "0px none rgb(41, 50, 57)",
      hoverBg: "rgba(31, 115, 183, 0.08)",
      hoverColor: "rgb(41, 50, 57)",
      hoverBorder: "0px none rgb(41, 50, 57)",
      transition: "background-color 0.25s ease-in-out, color 0.25s ease-in-out",
      cssSnippet:
        "nav a { background-color: rgba(0, 0, 0, 0); color: rgb(41, 50, 57); }\nnav a:hover { background-color: rgba(31, 115, 183, 0.08); color: rgb(41, 50, 57); text-decoration: none; }"
    },
    {
      targetZh: "正文组件链接",
      targetEn: "Inline component link",
      restBg: "rgba(0, 0, 0, 0)",
      restColor: "rgb(31, 115, 183)",
      restBorder: "0px solid rgba(0, 0, 0, 0)",
      hoverBg: "rgba(0, 0, 0, 0)",
      hoverColor: "rgb(19, 69, 109)",
      hoverBorder: "0px solid rgba(0, 0, 0, 0)",
      transition:
        "border-color 0.25s ease-in-out, box-shadow 0.1s ease-in-out, background-color 0.25s ease-in-out, color 0.25s ease-in-out, outline-color 0.1s ease-in-out, z-index 0.25s ease-in-out",
      cssSnippet:
        "main p a { background-color: rgba(0, 0, 0, 0); color: rgb(31, 115, 183); }\nmain p a:hover { background-color: rgba(0, 0, 0, 0); color: rgb(19, 69, 109); text-decoration: underline; }"
    }
  ]
};
