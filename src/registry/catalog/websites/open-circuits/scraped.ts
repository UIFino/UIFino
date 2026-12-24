import type { CatalogScrapedData } from "@/core/design-md";
export const openCircuitsScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-24",
  containerMaxWidth: "Native viewport 1440px desktop / 390px phone. Source camera canvas 1440×835 / 390×779 CSS px, 240px desktop component rail; 255px example drawer.",
  pages: [
    {
      id: "home",
      titleZh: "基础与门教学工作区",
      titleEn: "Basic AND Gate learning workspace",
      path: "/",
      url: "https://www.opencircuits.io/",
      desktopImg: "/catalog/open-circuits/pages/home-desktop.jpg",
      mobileImg: "/catalog/open-circuits/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "项目与工具顶栏",
          nameEn: "Project utility header",
          layoutZh: "三段工具",
          layoutEn: "Utility bar",
          noteZh: "实测桌面61.58px，手机65px。左侧项目名，桌面中央原标与右侧工具；手机工具隐藏于真实下拉键。",
          noteEn: "Measured 61.58px on desktop and 65px on the phone. Project name at left, original wordmark and icon tools on desktop; native expander on the phone.",
          bounds: {
            desktop: {
              topPct: 0.0,
              heightPct: 6.842014
            },
            mobile: {
              topPct: 0.0,
              heightPct: 7.701422
            }
          }
        },
        {
          index: "02",
          nameZh: "图形教学工作区",
          nameEn: "Learning canvas workspace",
          layoutZh: "画布侧列",
          layoutEn: "Canvas and rail",
          noteZh: "桌面240px滚动元件列与实际835px高工作画布同处；手机真实779px高画布，关闭元件列后3次双指缩放，完整呈现两开关、与门、LED和全部连线。",
          noteEn: "The desktop 240px scrollable rail shares the workspace with an actual 835px canvas. The phone uses the actual 779px canvas, collapsed rail and three pinch gestures to fit both switches, gate, LED and connections.",
          bounds: {
            desktop: {
              topPct: 6.842014,
              heightPct: 93.157986
            },
            mobile: {
              topPct: 7.701422,
              heightPct: 92.298578
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "utility-bar",
      index: "01",
      nameZh: "项目与工具顶栏",
      nameEn: "Project and tools",
      selector: "<header>",
      bbox: "1440 × 62px",
      img: "/catalog/open-circuits/sections/01-utility-bar.jpg",
      noteZh: "原生61.58px工具条，原标、项目名、图标控件和5px分隔线。",
      noteEn: "Native 61.58px utility bar with source wordmark, scene name, controls and the 5px separator."
    },
    {
      id: "and-canvas",
      index: "02",
      nameZh: "基础与门工作区",
      nameEn: "AND example workspace",
      selector: "main: native scene AND Gate",
      bbox: "1440 × 838px",
      img: "/catalog/open-circuits/sections/02-and-canvas.jpg",
      noteZh: "原生组件列与简单官方样例图，独立滚动列在同一画布之上，不是第二站。",
      noteEn: "Native component rail and official simple example; the scrollable rail shares the canvas. Not another site."
    },
    {
      id: "example-drawer",
      index: "03",
      nameZh: "官方样例抽屉",
      nameEn: "Built-in examples drawer",
      selector: "native sidebar open state, same / URL",
      bbox: "1440 × 900px",
      img: "/catalog/open-circuits/sections/03-example-drawer.jpg",
      noteZh: "点击真实侧栏按钮后，原生抽屉3条源样例、真实署名、背景为同一AND工作区；透明遮层是用户打开抽屉后的UI状态。",
      noteEn: "Native drawer opened by its real control: three source-provided examples, credit and the same AND canvas behind the intended overlay."
    },
    {
      id: "full-adder",
      index: "04",
      nameZh: "全加器桌面状态",
      nameEn: "Full Adder desktop state",
      selector: "main: native Full Adder Circuit desktop state",
      bbox: "1440 × 838px",
      img: "/catalog/open-circuits/sections/04-full-adder.jpg",
      noteZh: "真实官方第三个样例，经原生适配视图后桌面完整呈现，非新页面。",
      noteEn: "Real third built-in example, shown after native camera fitting on desktop. Not a separate page."
    }
  ],
  measuredColors: [
    {
      roleZh: "灰网格底",
      roleEn: "Grid canvas",
      cssVar: "UIFino alias (measured): body/canvas pixel",
      hex: "#CCCCCC",
      share: "76.7907%"
    },
    {
      roleZh: "深灰顶栏",
      roleEn: "Dark utility header",
      cssVar: "UIFino alias (measured): #header background",
      hex: "#222222",
      share: "2.8277%"
    },
    {
      roleZh: "门符号白",
      roleEn: "White gate fill",
      cssVar: "UIFino alias (measured): canvas pixel",
      hex: "#FFFFFF",
      share: "2.8478%"
    },
    {
      roleZh: "边线和图标",
      roleEn: "Outline and icons",
      cssVar: "UIFino alias (measured): #header border",
      hex: "#888888",
      share: "0.7669%"
    },
    {
      roleZh: "组件红色",
      roleEn: "Component red",
      cssVar: "UIFino alias (measured): native cover pixel (140, 480)",
      hex: "#F05543",
      share: "0.1384%"
    },
    {
      roleZh: "元件名灰",
      roleEn: "Component label gray",
      cssVar: "UIFino alias (measured): item cell color",
      hex: "#7B7B7B",
      share: "0.1670%"
    },
    {
      roleZh: "抽屉标题层",
      roleEn: "Drawer heading layer",
      cssVar: "UIFino alias (measured): .sidenav__content h4 background",
      hex: "#3C3C3C",
      share: "0.0054%"
    },
    {
      roleZh: "样例行背景",
      roleEn: "Example row surface",
      cssVar: "UIFino alias (measured): .circuit__preview background",
      hex: "#2F2F2F",
      share: "0.0045%"
    },
    {
      roleZh: "控件文字灰",
      roleEn: "Utility muted ink",
      cssVar: "UIFino alias (measured): sign-in rest text / hover border",
      hex: "#AAAAAA",
      share: "0.0168%"
    }
  ],
  measuredTypography: [
    {
      level: "Project input",
      detectedFamily: "Arial (actual Liberation Sans)",
      freeAlternative: "Inter",
      size: "24px",
      weight: "400",
      lineHeight: "normal",
      tracking: "normal",
      cssSnippet: "font: 400 24px/normal Arial; letter-spacing: normal;"
    },
    {
      level: "Toolbox category",
      detectedFamily: "Arial, sans-serif (actual Liberation Sans)",
      freeAlternative: "IBM Plex Sans",
      size: "24px",
      weight: "700",
      lineHeight: "normal",
      tracking: "normal",
      cssSnippet: "font: 700 24px/normal Arial, sans-serif; letter-spacing: normal;"
    },
    {
      level: "Component label",
      detectedFamily: "Arial, sans-serif (actual Liberation Sans)",
      freeAlternative: "IBM Plex Sans",
      size: "16px",
      weight: "700",
      lineHeight: "normal",
      tracking: "normal",
      cssSnippet: "font: 700 16px/normal Arial, sans-serif; letter-spacing: normal;"
    },
    {
      level: "Example drawer heading",
      detectedFamily: "Arial, sans-serif (actual Liberation Sans)",
      freeAlternative: "IBM Plex Sans",
      size: "24px",
      weight: "700",
      lineHeight: "normal",
      tracking: "normal",
      cssSnippet: "font: 700 24px/normal Arial, sans-serif; letter-spacing: normal;"
    },
    {
      level: "Example row name",
      detectedFamily: "Arial, sans-serif (actual Liberation Sans)",
      freeAlternative: "Inter",
      size: "16px",
      weight: "700",
      lineHeight: "normal",
      tracking: "normal",
      cssSnippet: "font: 700 16px/normal Arial, sans-serif; letter-spacing: normal;"
    },
    {
      level: "Example row caption",
      detectedFamily: "Arial, sans-serif (actual Liberation Sans)",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "normal",
      tracking: "normal",
      cssSnippet: "font: 400 16px/normal Arial, sans-serif; letter-spacing: normal;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "原生顶栏",
      targetEn: "Utility bar",
      radius: "0px",
      border: "rgb(136, 136, 136); width 0px 0px 5px",
      shadow: "none",
      extra: "1440.00 × 61.58 CSS px; padding 5px 0px",
      cssSnippet: "padding: 5px 0px; border-radius: 0px;"
    },
    {
      targetZh: "手机顶栏",
      targetEn: "Phone utility bar",
      radius: "0px",
      border: "rgb(136, 136, 136); width 0px 0px 5px",
      shadow: "none",
      extra: "390.00 × 65.00 CSS px; padding 5px 0px",
      cssSnippet: "padding: 5px 0px; border-radius: 0px;"
    },
    {
      targetZh: "组件面板",
      targetEn: "Component rail",
      radius: "0px",
      border: "rgb(136, 136, 136); width 0px 5px 0px 0px",
      shadow: "none",
      extra: "240.00 × 838.42 CSS px; padding 0px",
      cssSnippet: "padding: 0px; border-radius: 0px;"
    },
    {
      targetZh: "元件格",
      targetEn: "Component cell",
      radius: "0px",
      border: "rgb(123, 123, 123); width 0px",
      shadow: "none",
      extra: "100.00 × 123.00 CSS px; padding 10px",
      cssSnippet: "padding: 10px; border-radius: 0px;"
    },
    {
      targetZh: "图形按钮",
      targetEn: "Component icon button",
      radius: "0px",
      border: "rgb(0, 0, 0); width 0px",
      shadow: "none",
      extra: "80.00 × 83.00 CSS px; padding 0px",
      cssSnippet: "padding: 0px; border-radius: 0px;"
    },
    {
      targetZh: "样例抽屉",
      targetEn: "Example drawer",
      radius: "0px",
      border: "rgb(136, 136, 136); width 0px 5px 0px 0px",
      shadow: "none",
      extra: "255.00 × 900.00 CSS px; padding 0px",
      cssSnippet: "padding: 0px; border-radius: 0px;"
    },
    {
      targetZh: "样例列表项",
      targetEn: "Example row",
      radius: "0px",
      border: "rgb(255, 255, 255) rgb(255, 255, 255) rgb(136, 136, 136); width 0px 0px 1px",
      shadow: "none",
      extra: "250.00 × 59.00 CSS px; padding 4px 6px",
      cssSnippet: "padding: 4px 6px; border-radius: 0px;"
    },
    {
      targetZh: "顶部按钮",
      targetEn: "Utility button",
      radius: "4px",
      border: "rgb(136, 136, 136); width 1px",
      shadow: "none",
      extra: "53.50 × 30.00 CSS px; padding 0px 5px",
      cssSnippet: "padding: 0px 5px; border-radius: 4px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "登录按钮（仅悬停）",
      targetEn: "Sign-in button (hover only)",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "rgb(136, 136, 136)",
      restColor: "rgb(170, 170, 170)",
      hoverBg: "rgba(0, 0, 0, 0)",
      hoverBorder: "rgb(170, 170, 170)",
      hoverColor: "rgb(187, 187, 187)",
      transition: "all",
      cssSnippet: ".header__right__account button:hover {color: #bbb; border-color: #aaa;}"
    },
    {
      targetZh: "工具图标",
      targetEn: "Utilities icon",
      restBg: "rgba(0, 0, 0, 0)",
      restBorder: "rgb(0, 0, 0)",
      restColor: "rgb(0, 0, 0)",
      hoverBg: "rgb(60, 60, 60)",
      hoverBorder: "rgb(0, 0, 0)",
      hoverColor: "rgb(0, 0, 0)",
      transition: "all",
      cssSnippet: ".header__right__dropdown:hover .header__right__dropdown__button {background-color: #3c3c3c;}"
    }
  ]
};
