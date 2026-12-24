import type { CatalogScrapedData } from "@/core/design-md";
export const shoelaceScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-24",
  containerMaxWidth:
    "760px desktop article between 320px sidebar and 260px contents rail; 358px mobile article; 356px mobile demo interiors",
  pages: [
    {
      id: "home",
      titleZh: "分割面板组件",
      titleEn: "Split Panel",
      path: "/components/split-panel",
      url: "https://shoelace.style/components/split-panel",
      desktopImg: "/catalog/shoelace/pages/home-desktop.jpg",
      mobileImg: "/catalog/shoelace/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "导航工具条",
          nameEn: "Navigation toolbar",
          layoutZh: "快捷工具",
          layoutEn: "Utility bar",
          noteZh: "桌面右上原生工具高42px，左为320px导航轨；手机菜单与工具的顶层带高40px。",
          noteEn:
            "The desktop utility toolbar is 42px high beside a 320px rail; the phone menu and toolbar occupy the first 40px.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 0.3987
            },
            mobile: {
              topPct: 0.0,
              heightPct: 0.3386
            }
          }
        },
        {
          index: "02",
          nameZh: "组件开篇",
          nameEn: "Component opening",
          layoutZh: "标题演示",
          layoutEn: "Title and demo",
          noteZh:
            "标题、版本状态、描述与真实预览依次排列；桌面760px正文/260px目录，手机358px正文。",
          noteEn:
            "Title, version status, description and genuine preview appear in order: 760px desktop article, 260px contents rail, 358px mobile article.",
          bounds: {
            desktop: {
              topPct: 0.3987,
              heightPct: 5.4857
            },
            mobile: {
              topPct: 0.3386,
              heightPct: 6.3265
            }
          }
        },
        {
          index: "03",
          nameZh: "初始位置演示",
          nameEn: "Initial positions",
          layoutZh: "并列分割",
          layoutEn: "Side-by-side panes",
          noteZh: "百分比和像素初始位置分别展示，演示视口保持原生可操作。",
          noteEn:
            "Percentage-based and pixel-based initial positions are demonstrated separately in the genuine preview.",
          bounds: {
            desktop: {
              topPct: 5.8844,
              heightPct: 10.0438
            },
            mobile: {
              topPct: 6.6651,
              heightPct: 9.686
            }
          }
        },
        {
          index: "04",
          nameZh: "垂直分割",
          nameEn: "Vertical split",
          layoutZh: "上下分割",
          layoutEn: "Stacked panes",
          noteZh: "保持上下分隔的示例，完整宽度自然随手机变化。",
          noteEn: "The vertical demo stacks its panes and reflows within the native phone width.",
          bounds: {
            desktop: {
              topPct: 15.9282,
              heightPct: 6.5685
            },
            mobile: {
              topPct: 16.3511,
              heightPct: 6.3438
            }
          }
        },
        {
          index: "05",
          nameZh: "吸附与函数",
          nameEn: "Snapping",
          layoutZh: "吸附演示",
          layoutEn: "Snap examples",
          noteZh: "多个原生吸附点、重复和自定义函数展示，代码区是原生局部横滚。",
          noteEn:
            "Native snap points, repeated spacing and custom logic are demonstrated; code has native local scrolling.",
          bounds: {
            desktop: {
              topPct: 22.4967,
              heightPct: 15.1401
            },
            mobile: {
              topPct: 22.6949,
              heightPct: 17.0752
            }
          }
        },
        {
          index: "06",
          nameZh: "禁用与主面板",
          nameEn: "Disabled and primary",
          layoutZh: "状态设置",
          layoutEn: "State controls",
          noteZh: "禁用状态与可选主面板通过真实禁用示例与下拉框说明。",
          noteEn: "A real disabled example and primary-panel select explain distinct behavior.",
          bounds: {
            desktop: {
              topPct: 37.6368,
              heightPct: 10.6646
            },
            mobile: {
              topPct: 39.7701,
              heightPct: 10.9708
            }
          }
        },
        {
          index: "07",
          nameZh: "面板尺寸限制",
          nameEn: "Size constraints",
          layoutZh: "尺寸演示",
          layoutEn: "Size examples",
          noteZh: "原始最小/最大尺寸约束演示，移动端两个分区完整可见。",
          noteEn: "The real min/max example keeps both panes fully visible on the phone.",
          bounds: {
            desktop: {
              topPct: 48.3014,
              heightPct: 5.7312
            },
            mobile: {
              topPct: 50.7409,
              heightPct: 6.0847
            }
          }
        },
        {
          index: "08",
          nameZh: "嵌套分割",
          nameEn: "Nested split",
          layoutZh: "嵌套分区",
          layoutEn: "Nested panes",
          noteZh: "父面板水平分割，子面板上下分割；不同分割方向原生组合。",
          noteEn: "Horizontal parent and vertical nested panes compose without invented UI.",
          bounds: {
            desktop: {
              topPct: 54.0326,
              heightPct: 6.2906
            },
            mobile: {
              topPct: 56.8256,
              heightPct: 5.8523
            }
          }
        },
        {
          index: "09",
          nameZh: "分隔线皮肤",
          nameEn: "Divider customization",
          layoutZh: "定制控件",
          layoutEn: "Handle examples",
          noteZh: "普通粗灰拖柄和粉色细线拖柄是两个真实原示例；保留边框与Source/HTML/React控件。",
          noteEn:
            "Two actual examples use a thick gray and fine pink handle; keep border and source controls.",
          bounds: {
            desktop: {
              topPct: 60.3232,
              heightPct: 8.4395
            },
            mobile: {
              topPct: 62.6779,
              heightPct: 8.2556
            }
          }
        },
        {
          index: "10",
          nameZh: "引入组件",
          nameEn: "Importing",
          layoutZh: "代码标签",
          layoutEn: "Import tabs",
          noteZh: "引入代码与多框架标签保留原生横滚长代码。",
          noteEn:
            "The real import code and framework tabs preserve native scrolling for long code.",
          bounds: {
            desktop: {
              topPct: 68.7627,
              heightPct: 4.2043
            },
            mobile: {
              topPct: 70.9335,
              heightPct: 4.4797
            }
          }
        },
        {
          index: "11",
          nameZh: "接口参考",
          nameEn: "API reference",
          layoutZh: "内滚表格",
          layoutEn: "Scrollable tables",
          noteZh:
            "Slots、Properties、Events、Custom Properties、Parts使用独立内滚；静态截图展示左端初态，原生横滚可完整读取后续列。",
          noteEn:
            "Slots, Properties, Events, Custom Properties and Parts use independent horizontal scrolling. Captures show the left initial state; later columns are readable by native scrolling.",
          bounds: {
            desktop: {
              topPct: 72.967,
              heightPct: 27.033
            },
            mobile: {
              topPct: 75.4132,
              heightPct: 24.5868
            }
          }
        }
      ]
    },
    {
      id: "tree",
      titleZh: "树形导航组件",
      titleEn: "Tree",
      path: "/components/tree",
      url: "https://shoelace.style/components/tree",
      desktopImg: "/catalog/shoelace/pages/tree-desktop.jpg",
      mobileImg: "/catalog/shoelace/pages/tree-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "导航工具条",
          nameEn: "Navigation toolbar",
          layoutZh: "快捷工具",
          layoutEn: "Utility bar",
          noteZh: "桌面右上原生工具高42px，左为320px导航轨；手机菜单与工具的顶层带高40px。",
          noteEn:
            "The desktop utility toolbar is 42px high beside a 320px rail; the phone menu and toolbar occupy the first 40px.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 0.7033
            },
            mobile: {
              topPct: 0.0,
              heightPct: 0.592
            }
          }
        },
        {
          index: "02",
          nameZh: "组件开篇",
          nameEn: "Component opening",
          layoutZh: "标题演示",
          layoutEn: "Title and demo",
          noteZh:
            "标题、版本状态、描述与真实预览依次排列；桌面760px正文/260px目录，手机358px正文。",
          noteEn:
            "Title, version status, description and genuine preview appear in order: 760px desktop article, 260px contents rail, 358px mobile article.",
          bounds: {
            desktop: {
              topPct: 0.7033,
              heightPct: 10.077
            },
            mobile: {
              topPct: 0.592,
              heightPct: 10.8837
            }
          }
        },
        {
          index: "03",
          nameZh: "选择模式",
          nameEn: "Selection modes",
          layoutZh: "选项演示",
          layoutEn: "Mode selector",
          noteZh: "Single/Multiple/Leaf概念与原生选择器分开，保留树节点的层级。",
          noteEn: "Single, Multiple and Leaf modes accompany a genuine select and tree hierarchy.",
          bounds: {
            desktop: {
              topPct: 10.7803,
              heightPct: 11.5447
            },
            mobile: {
              topPct: 11.4757,
              heightPct: 11.9082
            }
          }
        },
        {
          index: "04",
          nameZh: "缩进引导线",
          nameEn: "Indent guides",
          layoutZh: "层级缩进",
          layoutEn: "Hierarchy guides",
          noteZh: "原图竖线、节点嵌套和叶子项目都位于同一可用358px手机正文。",
          noteEn: "Actual indent lines, nested nodes and leaves fit the 358px article on a phone.",
          bounds: {
            desktop: {
              topPct: 22.325,
              heightPct: 10.1998
            },
            mobile: {
              topPct: 23.3839,
              heightPct: 9.8878
            }
          }
        },
        {
          index: "05",
          nameZh: "惰性加载",
          nameEn: "Lazy loading",
          layoutZh: "展开入口",
          layoutEn: "Lazy node",
          noteZh: "保留Available Trees的真实初始折叠入口；没有访问外部文件。",
          noteEn: "Keep the authentic collapsed Available Trees node; no external files accessed.",
          bounds: {
            desktop: {
              topPct: 32.5248,
              heightPct: 7.7692
            },
            mobile: {
              topPct: 33.2717,
              heightPct: 9.0046
            }
          }
        },
        {
          index: "06",
          nameZh: "展开图标",
          nameEn: "Expand and collapse",
          layoutZh: "图标示例",
          layoutEn: "Expand controls",
          noteZh: "原生自定义加减图标，再通过文件夹/叶子图标展示语义标签。",
          noteEn:
            "Real plus/minus expand controls and subsequent folder/leaf icons demonstrate semantic markers.",
          bounds: {
            desktop: {
              topPct: 40.294,
              heightPct: 12.5071
            },
            mobile: {
              topPct: 42.2763,
              heightPct: 13.4514
            }
          }
        },
        {
          index: "07",
          nameZh: "引入组件",
          nameEn: "Importing",
          layoutZh: "代码标签",
          layoutEn: "Import tabs",
          noteZh: "引入代码与多框架标签保留原生横滚长代码。",
          noteEn:
            "The real import code and framework tabs preserve native scrolling for long code.",
          bounds: {
            desktop: {
              topPct: 52.8011,
              heightPct: 7.4154
            },
            mobile: {
              topPct: 55.7277,
              heightPct: 7.8323
            }
          }
        },
        {
          index: "08",
          nameZh: "接口参考",
          nameEn: "API reference",
          layoutZh: "内滚表格",
          layoutEn: "Scrollable tables",
          noteZh:
            "Slots、Properties、Events、Custom Properties、Parts使用独立内滚；静态截图展示左端初态，原生横滚可完整读取后续列。",
          noteEn:
            "Slots, Properties, Events, Custom Properties and Parts use independent horizontal scrolling. Captures show the left initial state; later columns are readable by native scrolling.",
          bounds: {
            desktop: {
              topPct: 60.2165,
              heightPct: 39.7835
            },
            mobile: {
              topPct: 63.56,
              heightPct: 36.44
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "split-basic",
      index: "01",
      nameZh: "基础分割演示",
      nameEn: "Basic split demo",
      selector: "/components/split-panel · CSS y=0–619",
      bbox: "1440 × 619px",
      img: "/catalog/shoelace/sections/01-split-basic.jpg",
      noteZh: "左右可操作原生分区；真实键盘测试50%→51%→50%。",
      noteEn: "Genuine operable start/end panes; keyboard verified from 50% to 51% and back."
    },
    {
      id: "split-orientation",
      index: "02",
      nameZh: "初始位置与方向",
      nameEn: "Initial size and orientation",
      selector: "/components/split-panel · CSS y=722–2369",
      bbox: "1440 × 1647px",
      img: "/catalog/shoelace/sections/02-split-orientation.jpg",
      noteZh: "百分比/像素初始位置与纵向分割三个原生预览全幅切片。",
      noteEn: "Three full real previews for percentage, pixel and vertical initial positioning."
    },
    {
      id: "nested-handles",
      index: "03",
      nameZh: "嵌套与拖柄",
      nameEn: "Nested panes and handles",
      selector: "/components/split-panel · CSS y=5691–7242",
      bbox: "1440 × 1551px",
      img: "/catalog/shoelace/sections/03-nested-handles.jpg",
      noteZh: "原生嵌套结构、粗灰与粉色定制两种手柄。",
      noteEn: "Actual nested layout plus thick gray and pink custom handles."
    },
    {
      id: "tree-open",
      index: "04",
      nameZh: "展开树形示例",
      nameEn: "Expanded tree demo",
      selector: "/components/tree · CSS y=0–643",
      bbox: "1440 × 643px",
      img: "/catalog/shoelace/sections/04-tree-open.jpg",
      noteZh: "真实点击Deciduous展开，呈现Birch、Maple、Oak。",
      noteEn: "The genuine Deciduous node was expanded to show Birch, Maple and Oak."
    },
    {
      id: "tree-guides",
      index: "05",
      nameZh: "模式与层级线",
      nameEn: "Selection and indent guides",
      selector: "/components/tree · CSS y=746–1942",
      bbox: "1440 × 1196px",
      img: "/catalog/shoelace/sections/05-tree-guides.jpg",
      noteZh: "选择模式和原生连线树展示层级关系；正文与示例均完整。",
      noteEn:
        "Mode selector and original indent guides show actual hierarchy with complete text/demos."
    }
  ],
  measuredColors: [
    {
      roleZh: "白色画布",
      roleEn: "Page canvas",
      cssVar: "UIFino alias (measured): page-canvas",
      hex: "#FFFFFF",
      share: "80.4890%"
    },
    {
      roleZh: "浅灰演示",
      roleEn: "Preview panel",
      cssVar: "UIFino alias (measured): preview-panel",
      hex: "#F9F9F9",
      share: "16.4416%"
    },
    {
      roleZh: "正文墨色",
      roleEn: "Text ink",
      cssVar: "UIFino alias (measured): text-ink",
      hex: "#18181B",
      share: "0.7403%"
    },
    {
      roleZh: "静音文字",
      roleEn: "Muted ink",
      cssVar: "UIFino alias (measured): muted-ink",
      hex: "#71717A",
      share: "0.0055%"
    },
    {
      roleZh: "链接蓝",
      roleEn: "Article blue",
      cssVar: "UIFino alias (measured): article-blue",
      hex: "#0369A1",
      share: "0.0049%"
    },
    {
      roleZh: "导栏标志",
      roleEn: "Brand line",
      cssVar: "UIFino alias (measured): brand-line",
      hex: "#0EA5E9",
      share: "0.1532%"
    },
    {
      roleZh: "工具深底",
      roleEn: "Toolbar background",
      cssVar: "UIFino alias (measured): toolbar-background",
      hex: "#27272A",
      share: "0.2027%"
    },
    {
      roleZh: "演示边线",
      roleEn: "Preview border",
      cssVar: "UIFino alias (measured): preview-border",
      hex: "#E4E4E7",
      share: "0.6200%"
    }
  ],
  measuredTypography: [
    {
      level: "Component title",
      detectedFamily:
        '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"',
      freeAlternative: "Inter",
      size: "40px",
      weight: "500",
      lineHeight: "72px",
      tracking: "normal",
      cssSnippet: "font-size:40px;font-weight:500;line-height:72px;"
    },
    {
      level: "Section heading",
      detectedFamily:
        '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"',
      freeAlternative: "Inter",
      size: "30px",
      weight: "500",
      lineHeight: "54px",
      tracking: "normal",
      cssSnippet: "font-size:30px;font-weight:500;line-height:54px;"
    },
    {
      level: "Example heading",
      detectedFamily:
        '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"',
      freeAlternative: "Inter",
      size: "26px",
      weight: "500",
      lineHeight: "46.8px",
      tracking: "normal",
      cssSnippet: "font-size:26px;font-weight:500;line-height:46.8px;"
    },
    {
      level: "Reading text",
      detectedFamily:
        '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"',
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "28.8px",
      tracking: "normal",
      cssSnippet: "font-size:16px;font-weight:400;line-height:28.8px;"
    },
    {
      level: "Preview toolbar",
      detectedFamily:
        '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"',
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "28.8px",
      tracking: "normal",
      cssSnippet: "font-size:16px;font-weight:400;line-height:28.8px;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "左栏",
      targetEn: "Sidebar",
      radius: "0px",
      border: "0px none",
      shadow: "none",
      extra: "320 × 900 CSS px; padding 32px",
      cssSnippet: "border-radius:0px;padding:32px;"
    },
    {
      targetZh: "快捷工具条",
      targetEn: "Utility bar",
      radius: "0px 0px 8px 8px",
      border: "0px none rgb(24, 24, 27)",
      shadow: "none",
      extra: "146 × 42 CSS px; padding 2px 4px",
      cssSnippet: "border-radius:0px 0px 8px 8px;padding:2px 4px;"
    },
    {
      targetZh: "演示外壳",
      targetEn: "Example frame",
      radius: "3px",
      border: "0px none rgb(24, 24, 27)",
      shadow: "none",
      extra: "760 × 291 CSS px; padding 0px",
      cssSnippet: "border-radius:3px;padding:0px;"
    },
    {
      targetZh: "演示区域",
      targetEn: "Demo area",
      radius: "3px 3px 0px 0px",
      border: "0px none",
      shadow: "none",
      extra: "760 × 249 CSS px; padding 24px 52px 24px 24px",
      cssSnippet: "border-radius:3px 3px 0px 0px;padding:24px 52px 24px 24px;"
    },
    {
      targetZh: "代码工具条",
      targetEn: "Source controls",
      radius: "0px 0px 3px 3px",
      border: "1px solid rgb(228, 228, 231)",
      shadow: "none",
      extra: "760 × 42 CSS px; padding 0px",
      cssSnippet: "border-radius:0px 0px 3px 3px;padding:0px;"
    },
    {
      targetZh: "手机正文",
      targetEn: "Phone article",
      radius: "0px",
      border: "0px none rgb(24, 24, 27)",
      shadow: "none",
      extra: "358 × 11650.34 CSS px; padding 0px",
      cssSnippet: "border-radius:0px;padding:0px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "侧栏入口",
      targetEn: "Sidebar link",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "rgb(24, 24, 27)",
      restColor: "rgb(24, 24, 27)",
      hoverBg: "rgba(0, 0, 0, 0)",
      hoverBorder: "rgb(3, 105, 161)",
      hoverColor: "rgb(3, 105, 161)",
      transition: "opacity 0.1s",
      cssSnippet:
        "#sidebar nav a:not([aria-current]):hover { color: rgb(3, 105, 161); background-color: rgba(0, 0, 0, 0); border-color: rgb(3, 105, 161); }"
    },
    {
      targetZh: "正文外链",
      targetEn: "Article link",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "rgb(3, 105, 161)",
      restColor: "rgb(3, 105, 161)",
      hoverBg: "rgba(0, 0, 0, 0)",
      hoverBorder: "rgb(7, 89, 133)",
      hoverColor: "rgb(7, 89, 133)",
      transition: "opacity 0.1s",
      cssSnippet:
        "main .content__body a.external-link:hover { color: rgb(7, 89, 133); background-color: rgba(0, 0, 0, 0); border-color: rgb(7, 89, 133); }"
    }
  ]
};
