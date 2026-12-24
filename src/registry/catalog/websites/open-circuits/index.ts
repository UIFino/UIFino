import type { CatalogBrandSpec } from "@/core/design-md";
import { openCircuitsScrapedData } from "./scraped";
export const openCircuitsSpec: CatalogBrandSpec = {
  id: "open-circuits",
  slug: "opencircuits.io",
  name: "OpenCircuits",
  kind: "website",
  defaultTheme: "light",
  siteUrl: "https://www.opencircuits.io/",
  coverImg: "/catalog/open-circuits/cover.jpg",
  logoUrl: "/catalog/open-circuits/open-circuits-mark.png",
  platformLabel: "Web · Logic education workspace",
  category: "Education",
  tags: [
    "Educational electronics",
    "Circuit canvas",
    "Component toolbox",
    "Example library",
    "Touch canvas navigation"
  ],
  shortTagsZh: [
    "逻辑电路",
    "教学画布",
    "元件面板",
    "内建样例"
  ],
  shortTagsEn: [
    "Logic circuits",
    "Learning canvas",
    "Component toolbox",
    "Built-in examples"
  ],
  goodForZh: [
    "节点编辑器",
    "教学工作台",
    "图形关系图",
    "原生工具"
  ],
  goodForEn: [
    "Node editors",
    "Learning workspace",
    "Graph editors",
    "Native tools"
  ],
  notForZh: [
    "电商结算",
    "营销首页",
    "实物控制"
  ],
  notForEn: [
    "Checkout",
    "Marketing sites",
    "Physical control"
  ],
  summaryZh: "以浅灰网格覆盖工作区、深灰工具条和原生滚动元件列形成可探索的逻辑教学画布。主图为真实官方 Basic AND Gate 样例，390px 手机通过三次原生双指捏合完整呈现两枚开关、与门与 LED（并非默认缩放）；示例抽屉的三条官方缩略图与 Full Adder 桌面封面均取自真实原站。手机展开元件列存在原站9px横向溢出，已排除此状态。仅匿名本地教学演示，不代表实际硬件安全或准确性。来源、GPLv3、标识与实拍边界：https://uifino.com/catalog/open-circuits/ATTRIBUTION.txt",
  summaryEn: "An educational circuit editor combines a gray ruled workspace, dark utility bar and native scrolling component rail. Its actual Basic AND Gate example is shown in the primary pair; three native pinch gestures on the 390px phone fit both switches, gate and LED (not the default zoom). The real three-example drawer and desktop Full Adder cover are source-provided states, not additional routes. The source mobile expanded component rail overflows by 9px, so this state is excluded. Anonymous learning reference, not a physical safety or accuracy claim. Source, GPLv3, mark and capture scope: https://uifino.com/catalog/open-circuits/ATTRIBUTION.txt",
  openFontAlt: "Inter + IBM Plex Sans",
  fonts: {
    display: "Arial, sans-serif (actual Liberation Sans; brand wordmark is an SVG)",
    body: "Arial, sans-serif (actual Liberation Sans)",
    mono: "Not observed in selected interface",
    tracking: "normal in measured UI; graphic wordmark is original SVG",
    serif: false
  },
  radiusScale: [
    "0px",
    "4px",
    "5px",
    "6px"
  ],
  defaultRadius: "4px",
  spacingScale: [
    4,
    5,
    6,
    9,
    10,
    12,
    15,
    19,
    24,
    25,
    50,
    80,
    100
  ],
  archetype: "canvas-and-component-toolbox",
  ctaLabel: "Explore example circuits",
  light: {
    canvas: "#CCCCCC",
    surface: "#F4F4F4",
    elevated: "#FFFFFF",
    border: "#888888",
    ink: "#222222",
    muted: "#555555",
    accent: "#F05543",
    accentFg: "#161616"
  },
  dark: {
    canvas: "#222222",
    surface: "#2F2F2F",
    elevated: "#3C3C3C",
    border: "#888888",
    ink: "#FFFFFF",
    muted: "#AAAAAA",
    accent: "#F05543",
    accentFg: "#161616"
  },
  rulesZh: [
    "工作区顶栏为桌面实测61.58px和手机65px，深灰#222222上方仅保留项目名、源标及图标工具；底部5px灰色分隔线，手机使用60×40px原生工具展开键，避免添加第二层营销导航。",
    "标准画布保持真实1440×835px和390×779px原生CSS画布宽高；手机主图必须通过正常双指缩放使两枚开关、与门、LED及完整连线进入同一画布，而非从桌面裁图或改变CSS。",
    "桌面左侧滚动元件列实际240px宽（5px右描边），按100px宽的两列元件格组织，24px/700分类标题与16px/700元件名，图标按钮80×83px。右侧剩余是方格工作区，不套通用卡片系统。",
    "原生示例抽屉255px外宽，三行各250×59px、4px 6px内距、50px缩略图、16px/700标题及16px/400描述。保留实际行顺序及原站长名省略号；点击示例只读加载内置数据。",
    "灰色方格与白色门符号主导真实画面，红色点只在组件按钮图形中出现。复用色板用深色文字提高对比，实际源图与UIFino衍生色板分开。手机元件列打开原生9px横溢状态不入库。"
  ],
  rules: [
    "Keep the source utility bar at the measured 61.58px desktop and 65px phone heights, dark #222222 with a 5px separator. Retain the project name, source mark and icon controls; the phone has the native 60×40px tools expander, not a second marketing nav.",
    "Use the actual 1440×835px and 390×779px CSS canvas. Fit the two switches, gate, LED and complete connections into the phone canvas by native pinch gestures; neither desktop cropping nor a CSS rewrite is the source interaction.",
    "The desktop component rail is 240px wide with a 5px right border, two columns of 100px item cells, 24px/700 category headings, 16px/700 item names and 80×83px icon buttons. The rest is a working grid, not a set of generic cards.",
    "Use the native 255px example drawer and three 250×59px rows, 4px by 6px padding, 50px thumbnails, 16px/700 titles and 16px/400 captions. Keep the source order and intentional title ellipsis; selecting a sample loads read-only built-ins.",
    "Gray grid and white gate symbols dominate the genuine screen; the red accent belongs to a component graphic. Reuse contrasting text tokens while separating original screenshots from adapted UIFino palettes. Exclude the source phone expanded rail state which overflows by 9px."
  ],
  antiAiRulesZh: [
    "不要把工程学习工作区转换成营销主视觉、半透明玻璃卡片或圆形装饰。保留真正的直角浅灰工作区与深灰固定工具条。",
    "不要将官方样例示意图重新绘制或把元件连线当商品插画；主图保持同一Basic AND Gate源状态，Full Adder仅为桌面补充状态及封面，不伪称新路径。",
    "不要把手机默认裁切状态或展开面板横溢状态当合格移动资产。主图是真实390×844视口经原生捏合；相机适配不是默认站点响应式比例。",
    "不要生成虚拟账号或共享电路，示例抽屉仅展示3条官方随源样例，My Circuits为空白。源标保持原版图片，禁止自行替换或暗示实物控制。",
    "不要对来源CSS颜色缺乏对比的部分编造修正版截图。保留真实源截图，暗色板及更深文字是UIFino适配；不将DOM绘制分辨率冒充物理硬件能力。"
  ],
  antiAiRulesEn: [
    "Do not convert this learning workspace into a hero, glass cards or decorative circles. Keep the actual squared gray work area and dark fixed tool bar.",
    "Do not redraw source samples or turn their symbols into product art. Keep the same Basic AND Gate built-in state for the primary pair; Full Adder is a desktop supplemental state and cover, not another route.",
    "Never pass the clipped mobile default or the expanded rail overflow as accepted mobile assets. The primary pair uses a real 390×844 phone viewport and native pinching; the camera fit is not the default layout.",
    "Do not invent accounts or shared circuits. The drawer presents three official built-in examples with empty My Circuits. Preserve the source mark and avoid physical-control claims.",
    "Do not fabricate corrected screenshots when source CSS contrast is weak. Keep genuine screenshots; the dark palette and deeper text are UIFino adaptations, and canvas raster resolution is not hardware capability."
  ]
,
  scraped: openCircuitsScrapedData
};
