import type { CatalogScrapedData } from "@/core/design-md";
export const graphisualScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-24",
  containerMaxWidth: "Native full viewport 1440×900 desktop / 390×844 phone; desktop live right run dock 360px, original mobile auto fit 69%, desktop 100%, cover 150%.",
  pages: [
    {
      id: "home",
      titleZh: "宽度优先搜索运行态",
      titleEn: "Breadth-first search workspace",
      path: "/",
      url: "https://graphisual.app/",
      desktopImg: "/catalog/graphisual/pages/home-desktop.jpg",
      mobileImg: "/catalog/graphisual/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "顶部浮动控制",
          nameEn: "Top control deck",
          layoutZh: "浮动键组",
          layoutEn: "Floating keycaps",
          noteZh: "桌面实际浮条y20、高55px，至下方dock开端y88；手机步进键y20–52，外围实际控制条至约64px。源画布仍在其后，不是站点header。",
          noteEn: "Desktop actual floating toolbar at y20, height 55px; region ends at the dock start y88. Phone step keys y20–52 with deck through about y64. The grid remains behind, not a site header.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 9.777778
            },
            mobile: {
              topPct: 0.0,
              heightPct: 7.582938
            }
          }
        },
        {
          index: "02",
          nameZh: "图与算法面板",
          nameEn: "Graph and run dock",
          layoutZh: "图文并列",
          layoutEn: "Graph and dock",
          noteZh: "桌面y88–824右侧360px运行栏与同视口15节点并列。手机y64–735原生69%相机显示完整树与分支，不假造桌面代码栏。",
          noteEn: "Desktop y88–824 combines the 360px run dock with the intact tree. Phone y64–735 displays the native 69% fitted graph and branch states, without a fabricated desktop code panel.",
          bounds: {
            desktop: {
              topPct: 9.777778,
              heightPct: 81.777778
            },
            mobile: {
              topPct: 7.582938,
              heightPct: 79.50237
            }
          }
        },
        {
          index: "03",
          nameZh: "底部控制与提示",
          nameEn: "Bottom controls and caption",
          layoutZh: "底部浮层",
          layoutEn: "Bottom overlay",
          noteZh: "桌面y824–900为缩放、撤销与设置浮钮；手机y735–844是收起的原生代码状态抽屉及当前步骤提示。",
          noteEn: "Desktop y824–900 contains zoom, undo and settings; phone y735–844 is the naturally collapsed code/state caption drawer.",
          bounds: {
            desktop: {
              topPct: 91.555556,
              heightPct: 8.444444
            },
            mobile: {
              topPct: 87.085308,
              heightPct: 12.914692
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "step-toolbar",
      index: "01",
      nameZh: "运行工具浮条",
      nameEn: "Floating control deck",
      selector: "native .gs-toolbar and grid",
      bbox: "1440 × 88px",
      img: "/catalog/graphisual/sections/01-step-toolbar.jpg",
      noteZh: "真实浮动机械键帽，后运行态控件灰化，非全宽导航。",
      noteEn: "Actual floating tactile controls with disabled editing during the run, not a full-width nav."
    },
    {
      id: "bfs-workspace",
      index: "02",
      nameZh: "逐步搜索工作区",
      nameEn: "Stepwise run workspace",
      selector: "native board + .nb-dock",
      bbox: "1440 × 736px",
      img: "/catalog/graphisual/sections/02-bfs-workspace.jpg",
      noteZh: "完整树15节点的第4/31步，右栏360×736px含当前提示、代码与进度。",
      noteEn: "Complete 15-node tree at 4/31; native 360×736px dock contains the caption, code, and progress."
    },
    {
      id: "bottom-utilities",
      index: "03",
      nameZh: "缩放与工作区工具",
      nameEn: "Zoom and workspace controls",
      selector: "native bottom floating control groups",
      bbox: "1440 × 76px",
      img: "/catalog/graphisual/sections/03-bottom-utilities.jpg",
      noteZh: "原生底部左右工具条；运行态不可用的操作按实测保持灰化。",
      noteEn: "Native bottom-left and bottom-right utility clusters, with actual disabled run controls."
    },
    {
      id: "tree-template",
      index: "04",
      nameZh: "初始二叉树模板",
      nameEn: "Tree template editing state",
      selector: "native Tree template, identical root URL",
      bbox: "1440 × 900px",
      img: "/catalog/graphisual/sections/04-tree-template.jpg",
      noteZh: "运行前真实内置Tree模板15节点，原生100%桌面；手机69%完整原图留在QA包。不是额外路由。",
      noteEn: "Actual built-in Tree before running, 15 nodes and native 100% desktop; the paired raw phone 69% state is in QA. Not an additional route."
    }
  ],
  measuredColors: [
    {
      roleZh: "石墨画布",
      roleEn: "Graphite canvas",
      cssVar: "--color-paper",
      hex: "#1B1C1F",
      share: "64.22623%"
    },
    {
      roleZh: "面板深灰",
      roleEn: "Panel surface",
      cssVar: "--color-surface",
      hex: "#2A2C30",
      share: "0.15239%"
    },
    {
      roleZh: "节点底色",
      roleEn: "Default node fill",
      cssVar: "--gradient-default-mid",
      hex: "#34373C",
      share: "2.96653%"
    },
    {
      roleZh: "节点描边",
      roleEn: "Node outline",
      cssVar: "--color-node-stroke",
      hex: "#8A8F99",
      share: "0.24655%"
    },
    {
      roleZh: "米白文字",
      roleEn: "Warm text",
      cssVar: "--color-text",
      hex: "#EBE8E1",
      share: "0.11427%"
    },
    {
      roleZh: "琥珀状态",
      roleEn: "Amber run accent",
      cssVar: "--amber / --color-state-change",
      hex: "#F2A33A",
      share: "0.00940%"
    },
    {
      roleZh: "次级文字",
      roleEn: "Muted legend",
      cssVar: "--color-text-muted",
      hex: "#9C9991",
      share: "0.06919%"
    }
  ],
  measuredTypography: [
    {
      level: "Tool legend / Generate",
      detectedFamily: "ui-monospace, \"SF Mono\", Menlo, Consolas, \"Liberation Mono\", monospace",
      freeAlternative: "JetBrains Mono",
      size: "9.6px",
      weight: "500",
      lineHeight: "9.6px",
      tracking: "source computed font stack; actual kerning not restyled",
      cssSnippet: "font-family: ui-monospace, \"SF Mono\", Menlo, Consolas, \"Liberation Mono\", monospace; font-size: 9.6px; font-weight: 500; line-height: 9.6px;"
    },
    {
      level: "Canvas node labels / desktop",
      detectedFamily: "Outfit, system-ui, sans-serif",
      freeAlternative: "Outfit",
      size: "12px",
      weight: "700",
      lineHeight: "16px",
      tracking: "source computed font stack; actual kerning not restyled",
      cssSnippet: "font-family: Outfit, system-ui, sans-serif; font-size: 12px; font-weight: 700; line-height: 16px;"
    },
    {
      level: "Canvas node labels / phone",
      detectedFamily: "Outfit, system-ui, sans-serif",
      freeAlternative: "Outfit",
      size: "14px",
      weight: "700",
      lineHeight: "20px",
      tracking: "source computed font stack; actual kerning not restyled",
      cssSnippet: "font-family: Outfit, system-ui, sans-serif; font-size: 14px; font-weight: 700; line-height: 20px;"
    },
    {
      level: "Zoom percentage",
      detectedFamily: "ui-monospace, \"SF Mono\", Menlo, Consolas, \"Liberation Mono\", monospace",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "500",
      lineHeight: "16px",
      tracking: "source computed font stack; actual kerning not restyled",
      cssSnippet: "font-family: ui-monospace, \"SF Mono\", Menlo, Consolas, \"Liberation Mono\", monospace; font-size: 12px; font-weight: 500; line-height: 16px;"
    },
    {
      level: "Code tab",
      detectedFamily: "ui-monospace, \"SF Mono\", Menlo, Consolas, \"Liberation Mono\", monospace",
      freeAlternative: "JetBrains Mono",
      size: "10.4px",
      weight: "600",
      lineHeight: "15.6px",
      tracking: "source computed font stack; actual kerning not restyled",
      cssSnippet: "font-family: ui-monospace, \"SF Mono\", Menlo, Consolas, \"Liberation Mono\", monospace; font-size: 10.4px; font-weight: 600; line-height: 15.6px;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "顶部浮条",
      targetEn: "Floating toolbar",
      radius: "9px",
      border: "0px solid rgba(0, 0, 0, 0)",
      shadow: "rgba(255, 255, 255, 0.1) 0px 1px 0px 0px inset, rgba(0, 0, 0, 0.25) 0px -1px 0px 0px inset, rgba(0, 0, 0, 0.34) 0px 0px 0px 1px, rgba(0, 0, 0, 0.2) 0.5px 1px 1px 0px, rgba(0, 0, 0, 0.2) 1px 2px 2px 0px, rgba(0, 0, 0, 0.2) 2px 4px 4px 0px, rgba(0, 0, 0, 0.18) 4px 8px 8px 0px, rgba(0, 0, 0, 0.16) 8px 16px 16px 0px",
      extra: "771.44 × 55.00 CSS px; padding 8px 8px 11px; x334.28 y20.00",
      cssSnippet: "padding: 8px 8px 11px; border-radius: 9px; box-shadow: rgba(255, 255, 255, 0.1) 0px 1px 0px 0px inset, rgba(0, 0, 0, 0.25) 0px -1px 0px 0px inset, rgba(0, 0, 0, 0.34) 0px 0px 0px 1px, rgba(0, 0, 0, 0.2) 0.5px 1px 1px 0px, rgba(0, 0, 0, 0.2) 1px 2px 2px 0px, rgba(0, 0, 0, 0.2) 2px 4px 4px 0px, rgba(0, 0, 0, 0.18) 4px 8px 8px 0px, rgba(0, 0, 0, 0.16) 8px 16px 16px 0px;"
    },
    {
      targetZh: "生成键帽",
      targetEn: "Generate key",
      radius: "7px",
      border: "0px none rgb(235, 232, 225)",
      shadow: "rgb(32, 34, 38) 0px 3px 0px 0px, rgba(0, 0, 0, 0.5) 0px 3.5px 0px 0px, rgba(0, 0, 0, 0.35) 0px 4.5px 1px 0px, rgba(0, 0, 0, 0.25) 0px 6px 3px 0px, rgba(0, 0, 0, 0.45) 1px 8px 10px -3px",
      extra: "110.00 × 32.00 CSS px; padding 0px 14px; x655.72 y30.00",
      cssSnippet: "padding: 0px 14px; border-radius: 7px; box-shadow: rgb(32, 34, 38) 0px 3px 0px 0px, rgba(0, 0, 0, 0.5) 0px 3.5px 0px 0px, rgba(0, 0, 0, 0.35) 0px 4.5px 1px 0px, rgba(0, 0, 0, 0.25) 0px 6px 3px 0px, rgba(0, 0, 0, 0.45) 1px 8px 10px -3px;"
    },
    {
      targetZh: "步进切换",
      targetEn: "STEP toggle",
      radius: "6px",
      border: "0px none rgb(156, 153, 145)",
      shadow: "none",
      extra: "45.72 × 28.00 CSS px; padding 0px 10px 6px; x395.00 y31.00",
      cssSnippet: "padding: 0px 10px 6px; border-radius: 6px; box-shadow: none;"
    },
    {
      targetZh: "算法右栏",
      targetEn: "Run notebook",
      radius: "9px",
      border: "0px solid rgba(0, 0, 0, 0)",
      shadow: "rgba(255, 255, 255, 0.1) 0px 1px 0px 0px inset, rgba(0, 0, 0, 0.25) 0px -1px 0px 0px inset, rgba(0, 0, 0, 0.34) 0px 0px 0px 1px, rgba(0, 0, 0, 0.2) 0.5px 1px 1px 0px, rgba(0, 0, 0, 0.2) 1px 2px 2px 0px, rgba(0, 0, 0, 0.2) 2px 4px 4px 0px, rgba(0, 0, 0, 0.18) 4px 8px 8px 0px, rgba(0, 0, 0, 0.16) 8px 16px 16px 0px",
      extra: "360.00 × 736.00 CSS px; padding 14px; x1064.00 y88.00",
      cssSnippet: "padding: 14px; border-radius: 9px; box-shadow: rgba(255, 255, 255, 0.1) 0px 1px 0px 0px inset, rgba(0, 0, 0, 0.25) 0px -1px 0px 0px inset, rgba(0, 0, 0, 0.34) 0px 0px 0px 1px, rgba(0, 0, 0, 0.2) 0.5px 1px 1px 0px, rgba(0, 0, 0, 0.2) 1px 2px 2px 0px, rgba(0, 0, 0, 0.2) 2px 4px 4px 0px, rgba(0, 0, 0, 0.18) 4px 8px 8px 0px, rgba(0, 0, 0, 0.16) 8px 16px 16px 0px;"
    },
    {
      targetZh: "下一步键帽",
      targetEn: "Next step",
      radius: "7px",
      border: "0px none rgb(235, 232, 225)",
      shadow: "rgb(32, 34, 38) 0px 2px 0px 0px, rgba(0, 0, 0, 0.45) 0px 2.5px 0px 0px, rgba(0, 0, 0, 0.3) 0px 3.5px 1px 0px, rgba(0, 0, 0, 0.38) 0.5px 5px 6px -2px",
      extra: "32.00 × 32.00 CSS px; padding 0px; x1220.44 y142.00",
      cssSnippet: "padding: 0px; border-radius: 7px; box-shadow: rgb(32, 34, 38) 0px 2px 0px 0px, rgba(0, 0, 0, 0.45) 0px 2.5px 0px 0px, rgba(0, 0, 0, 0.3) 0px 3.5px 1px 0px, rgba(0, 0, 0, 0.38) 0.5px 5px 6px -2px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "生成键帽",
      targetEn: "Generate native hover",
      restBg: "linear-gradient(180deg,#36383d 0%,#383b3f 30%,#42454b 100%)",
      restBorder: "rgb(235, 232, 225)",
      restColor: "rgb(235, 232, 225)",
      hoverBg: "linear-gradient(180deg,#3c3f44 0%,#3e4146 30%,#494d53 100%)",
      hoverBorder: "rgb(235, 232, 225)",
      hoverColor: "rgb(235, 232, 225)",
      transition: "none",
      cssSnippet: ".gs-button:hover { --_cap-bg: var(--control-hover-bg); }"
    },
    {
      targetZh: "放大键帽",
      targetEn: "Zoom in native hover",
      restBg: "linear-gradient(180deg,#2d2f33 0%,#2f3135 30%,#37393e 100%)",
      restBorder: "rgb(235, 232, 225)",
      restColor: "rgb(235, 232, 225)",
      hoverBg: "linear-gradient(180deg,#34363b 0%,#36393d 30%,#3f4247 100%)",
      hoverBorder: "rgb(235, 232, 225)",
      hoverColor: "rgb(235, 232, 225)",
      transition: "none",
      cssSnippet: ".gs-button:hover { --_cap-bg: var(--control-hover-bg); }"
    },
    {
      targetZh: "步进切换",
      targetEn: "STEP native hover",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "rgb(156, 153, 145)",
      restColor: "rgb(156, 153, 145)",
      hoverBg: "rgba(255, 255, 255, 0.043)",
      hoverBorder: "rgb(235, 232, 225)",
      hoverColor: "rgb(235, 232, 225)",
      transition: "none",
      cssSnippet: ".gs-toggle:hover { color: var(--control-fg); }"
    }
  ]
};
