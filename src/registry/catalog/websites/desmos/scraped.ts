import type { CatalogScrapedData } from "@/core/design-md";

export const desmosScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1340px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.desmos.com/",
      desktopImg: "/catalog/desmos/pages/home-desktop.webp",
      mobileImg: "/catalog/desmos/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "紧凑白底功能导航栏",
          nameEn: "Compact Utility Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 50px，纯白顶栏左置圆润无衬线 desmos 品牌标，中段放置 Math Tools / Resources 下拉菜单，右置 3px 微圆角主蓝 Sign Up 按钮。",
          noteEn: "50px white utility bar aligning the geometric desmos wordmark left, Math Tools/Resources dropdowns center, and a 3px-radius #2F72DC Sign Up button right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.21 },
            mobile: { topPct: 0, heightPct: 0.96 }
          }
        },
        {
          index: "02",
          nameZh: "赛事公告与实时函数首屏",
          nameEn: "Contest Strip & Graphing Hero",
          layoutZh: "左蓝右坐标",
          layoutEn: "Split Hero + Graph",
          noteZh: "顶部细蓝横条承接年度数学艺术大赛入口，主体左右等分：左栏皇家蓝配 42px HelveticaNeue-Light 轻字重口号与主按钮，右栏内嵌可拖拽正弦坐标系画布。",
          noteEn: "Slim contest announcement above a 50/50 split stage pairing a royal-blue 42px light-weight hero block with a live draggable sine-wave coordinate graph.",
          bounds: {
            desktop: { topPct: 1.21, heightPct: 15.08 },
            mobile: { topPct: 0.96, heightPct: 13.58 }
          }
        },
        {
          index: "03",
          nameZh: "七彩数学工具坞与笔记本展区",
          nameEn: "Math Tools Dock & Notebook",
          layoutZh: "七标加双块",
          layoutEn: "7 Icons + Feature",
          noteZh: "纯白画布居中排布七枚色彩编码圆角数学计算器图标，下方衔接 Desmos Notebook 公式演示卡片与 Classroom 淡冰蓝过渡条。",
          noteEn: "Pure white band showcasing 7 color-coded calculator app icons above the interactive Desmos Notebook demo and pale-blue Classroom callout.",
          bounds: {
            desktop: { topPct: 16.29, heightPct: 21.42 },
            mobile: { topPct: 14.54, heightPct: 19.42 }
          }
        },
        {
          index: "04",
          nameZh: "平面几何与三维曲面沙盒",
          nameEn: "Geometry & 3D Math Sandboxes",
          layoutZh: "双行左右错",
          layoutEn: "Alternating Demos",
          noteZh: "交替以左右错位排布 Desmos Geometry 紫色多边形构造画布与 Desmos 3D 立体曲面绘图沙盒，配 3px 直爽紫/洋红按钮。",
          noteEn: "Alternating two-column interactive embeds showcasing the purple Desmos Geometry polygon canvas and magenta 3D surface plotter.",
          bounds: {
            desktop: { topPct: 37.71, heightPct: 19.58 },
            mobile: { topPct: 33.96, heightPct: 13.58 }
          }
        },
        {
          index: "05",
          nameZh: "全美考试覆盖图与合作生态",
          nameEn: "Testing Map & Studio Partners",
          layoutZh: "冰蓝图加徽",
          layoutEn: "Map + Logo Wall",
          noteZh: "淡冰蓝（#ECF2FE）通栏左侧展示全美蓝色考区地图、右侧列出 SAT / AP / ACT 覆盖清单，下接 10 枚单色灰度教育机构合作标。",
          noteEn: "Pale ice-blue (#ECF2FE) band pairing a US exam coverage map with SAT/ACT/AP checklists, followed by a monochrome 10-partner logo matrix.",
          bounds: {
            desktop: { topPct: 57.29, heightPct: 23.92 },
            mobile: { topPct: 47.54, heightPct: 30.42 }
          }
        },
        {
          index: "06",
          nameZh: "全球数学艺术画廊与淡灰页脚",
          nameEn: "Math Art Contest & Footer",
          layoutZh: "四画加双栏",
          layoutEn: "4-Up Art + Footer",
          noteZh: "展示四幅函数绘制的 2025 数学艺术获奖作品，底部收束于浅灰蓝（#EFF2F3）极简两栏产品与公司链接页脚。",
          noteEn: "4-column showcase of equation-rendered 2025 Global Math Art Contest winners above a crisp light-gray (#EFF2F3) two-column footer.",
          bounds: {
            desktop: { topPct: 81.21, heightPct: 18.79 },
            mobile: { topPct: 77.96, heightPct: 22.04 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "desmos-sec-01",
      index: "01",
      nameZh: "函数交互首屏与七彩计算器坞",
      nameEn: "Graphing Hero & 7-Tool Dock",
      selector: "<div>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/desmos/sections/01-div.webp",
      noteZh: "50px 紧凑顶栏下方无缝承接蓝白双分首屏，左侧 42px 纤细无衬线标语与右侧实时坐标系曲线并置，底部展开七彩工具图标行。",
      noteEn: "50px compact navbar over a blue-and-white split hero pairing 42px light sans copy with a live sine-wave canvas and 7 color-coded tool tiles."
    },
    {
      id: "desmos-sec-02",
      index: "02",
      nameZh: "浅灰极简双栏学术页脚",
      nameEn: "Compact Light-Gray Footer",
      selector: "<footer>",
      bbox: "1440 × 311px (y: 3815px)",
      img: "/catalog/desmos/sections/02-footer.webp",
      noteZh: "浅灰底（#EFF2F3）搭配品牌标、Company 与 Products 两列规整蓝字链接及极简底边版权带，克制零装饰。",
      noteEn: "Restrained light-gray (#EFF2F3) footer uniting the Desmos wordmark, two clean Company/Products link columns, and a thin legal bar."
    }
  ],
  measuredColors: [
    {
      roleZh: "淡冰蓝功能分区底",
      roleEn: "Ice-Blue Band Canvas",
      cssVar: "--desmos-ice",
      hex: "#ECF2FE",
      share: "49.4%"
    },
    {
      roleZh: "极净纯白画布底",
      roleEn: "Pure Paper White Canvas",
      cssVar: "--desmos-white",
      hex: "#FFFFFF",
      share: "40.8%"
    },
    {
      roleZh: "浅灰冷调页脚底",
      roleEn: "Cool Mist Footer Surface",
      cssVar: "--desmos-mist",
      hex: "#EFF2F3",
      share: "3.4%"
    },
    {
      roleZh: "数学工具主品牌蓝",
      roleEn: "Primary Graphing Blue",
      cssVar: "--desmos-blue",
      hex: "#2F72DC",
      share: "2.0%"
    },
    {
      roleZh: "几何工具亮紫强调",
      roleEn: "Geometry Violet Accent",
      cssVar: "--desmos-purple",
      hex: "#77109A",
      share: "0.5%"
    },
    {
      roleZh: "柔和石墨正文墨色",
      roleEn: "Soft Graphite Body Ink",
      cssVar: "--desmos-ink",
      hex: "#333333",
      share: "2.4%"
    },
    {
      roleZh: "坐标系与边框细灰",
      roleEn: "Grid & Border Silver",
      cssVar: "--desmos-border",
      hex: "#BBBBBB",
      share: "1.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "HelveticaNeue-Light",
      freeAlternative: "Inter",
      size: "42px",
      weight: "300",
      lineHeight: "50.4px (1.20)",
      tracking: "-0.01em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 42px; font-weight: 300; line-height: 1.2; letter-spacing: -0.01em; color: #FFFAFA;"
    },
    {
      level: "H2 Section",
      detectedFamily: "HelveticaNeue-Light",
      freeAlternative: "Inter",
      size: "28px",
      weight: "300",
      lineHeight: "36px (1.29)",
      tracking: "0em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 28px; font-weight: 300; line-height: 1.29; color: #333333;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Helvetica Neue",
      freeAlternative: "Inter",
      size: "18px",
      weight: "300",
      lineHeight: "27px (1.50)",
      tracking: "0em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 18px; font-weight: 300; line-height: 1.5; color: #333333;"
    },
    {
      level: "Axis & Math Formula",
      detectedFamily: "Helvetica Neue",
      freeAlternative: "IBM Plex Mono",
      size: "13px",
      weight: "400",
      lineHeight: "18px (1.38)",
      tracking: "0.02em",
      cssSnippet: "font-family: \"IBM Plex Mono\", ui-monospace, monospace; font-size: 13px; font-weight: 400; letter-spacing: 0.02em; color: #666666;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "微圆角蓝色主按钮（Sign Up / Open Calculator）",
      targetEn: "Crisp 3px Blue Action Button",
      radius: "3px",
      border: "1px solid transparent",
      shadow: "inset 0 1px 0 rgba(255, 255, 255, 0.1), inset 0 -1px 0 rgba(0, 0, 0, 0.04)",
      extra: "height: 38px · padding: 0 12px · bg: #2F72DC",
      cssSnippet: "height: 38px; padding: 0 12px; border-radius: 3px; background: #2F72DC; color: #FFFFFF; box-shadow: inset 0 1px 0 rgba(255,255,255,0.1);"
    },
    {
      targetZh: "50px 极简工具顶栏",
      targetEn: "50px Minimal Utility Navbar",
      radius: "0px",
      border: "1px solid #DDDDDD",
      shadow: "none",
      extra: "height: 50px · 1340px max container",
      cssSnippet: "height: 50px; background: #FFFFFF; border-bottom: 1px solid #DDDDDD; max-width: 1340px;"
    },
    {
      targetZh: "嵌入式实时坐标交互画布",
      targetEn: "Embedded Live Math Canvas",
      radius: "4px",
      border: "1px solid #BBBBBB",
      shadow: "0 2px 8px rgba(0, 0, 0, 0.06)",
      extra: "crisp 1px coordinate grid · zero glass blur",
      cssSnippet: "background: #FFFFFF; border: 1px solid #BBBBBB; border-radius: 4px; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "主计算器蓝按钮（Sign Up / Open Graphing Calculator）",
      targetEn: "Primary Graphing Blue CTA",
      restBg: "#2F72DC",
      restBorder: "#2F72DC",
      restColor: "#FFFFFF",
      hoverBg: "#235DB8",
      hoverBorder: "#235DB8",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".desmos-btn { background: #2F72DC; color: #FFFFFF; border-radius: 3px; transition: background-color 180ms ease; }\n.desmos-btn:hover { background: #235DB8; }"
    },
    {
      targetZh: "七彩计算器工具图标方块",
      targetEn: "Math Tool App Dock Tile",
      restBg: "#FFFFFF",
      restBorder: "#DDDDDD",
      restColor: "#333333",
      hoverBg: "#ECF2FE",
      hoverBorder: "#2F72DC",
      hoverColor: "#2F72DC",
      transition: "160ms ease",
      cssSnippet: ".desmos-tool { background: #FFFFFF; border: 1px solid #DDDDDD; border-radius: 8px; transition: all 160ms ease; }\n.desmos-tool:hover { background: #ECF2FE; border-color: #2F72DC; }"
    }
  ]
};
