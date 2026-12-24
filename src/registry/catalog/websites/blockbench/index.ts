import type { CatalogBrandSpec } from "@/core/design-md";
import { blockbenchScrapedData } from "./scraped";
export const blockbenchSpec: CatalogBrandSpec = {
  id: "blockbench",
  slug: "web.blockbench.net",
  siteUrl: "https://web.blockbench.net/",
  name: "Blockbench · Geometry workspace",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/blockbench/cover.jpg",
  logoUrl: "/catalog/blockbench/mark.png",
  category: "Design",
  platformLabel: "Web · Low-poly modeling PWA",
  tags: [
    "3D modeling",
    "Responsive workspace",
    "Native WebGL",
    "Geometric primitives",
    "View modes"
  ],
  shortTagsZh: ["低模建模", "三维工作台", "双态视图", "移动工具轨"],
  shortTagsEn: ["Low-poly", "3D workspace", "View modes", "Mobile tools"],
  goodForZh: ["模型编辑器", "多栏工作台", "几何检查"],
  goodForEn: ["Model editors", "Multi-pane tools", "Geometry review"],
  notForZh: ["模型素材店", "客户端作品", "线上协作会话"],
  notForEn: ["Model marketplaces", "Client portfolios", "Shared sessions"],
  summaryZh:
    "官方 Blockbench 5.2.4 PWA 的一个真实本地项目。原生 Add Mesh 生成 16×8×16 矩形体，用 Solid 灰面与 Colored Solid 蓝面两种状态观察同一几何。桌面为 UV、3D、Transform/Outliner 三栏，手机切为独立面板和纵向工具列。两态属于同一公开路由，不计两个网站；无第三方模型、上传或分享。来源与署名：https://uifino.com/catalog/blockbench/ATTRIBUTION.txt",
  summaryEn:
    "A real local project in the official Blockbench 5.2.4 PWA. The native Add Mesh action creates a 16 × 8 × 16 cuboid; Solid and Colored Solid reveal the same geometry in gray and blue. Desktop shows UV, 3D and Transform/Outliner panes; mobile switches panels and uses a vertical tool rail. Two captured states of one public editor route, not two sites. No client models, upload or share action. Source and credits: https://uifino.com/catalog/blockbench/ATTRIBUTION.txt",
  fonts: {
    display: "Assistant",
    body: "Assistant",
    mono: "monospace",
    tracking: "normal",
    serif: false
  },
  openFontAlt: "IBM Plex Sans + IBM Plex Mono",
  radiusScale: ["0px", "4px", "5px", "6px"],
  defaultRadius: "4px",
  spacingScale: [2, 4, 6, 8, 12, 16],
  archetype: "native-multicolumn-3d-editor",
  ctaLabel: "Generic Model",
  light: {
    canvas: "#F5F7FA",
    surface: "#FFFFFF",
    elevated: "#E5EAF0",
    border: "#B0B8CB",
    ink: "#121418",
    muted: "#525B6B",
    accent: "#286FD8",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#14171B",
    surface: "#1E2127",
    elevated: "#272A31",
    border: "#3B3E49",
    ink: "#CACAD4",
    muted: "#848891",
    accent: "#3E90FF",
    accentFg: "#000006"
  },
  rulesZh: [
    "1440px 宽时原生 UV 边栏宽 366px，居中视窗 756px，右侧 Transform/Outliner 宽 314px。保持三者实际比例和边界。",
    "390px 手机的预览是完整 390×697px 视窗，顶端为 38px 菜单加 40px 工具区，底端为状态条和独立的面板选择器。侧栏并非桌面缩放。",
    "默认通用网格由 Native Add Mesh 建立，长宽 16、高 8。两种视图状态使用同一网格、同一变换和原生三色轴，不给蓝色或灰色添加虚构的材质含义。",
    "顶部启用工具实测 36×30px、4px 圆角与 #3E90FF 蓝色；桶形/姿态工具用紧凑图标，保持原生透明棋盘视窗。"
  ],
  rules: [
    "At 1440px the actual UV pane is 366px, the central viewport 756px and Transform/Outliner pane 314px. Keep these measured divisions, not a generic grid.",
    "At 390px the native 3D viewport is 390 × 697px. A 38px menu and 40px tool strip precede it; status and separate panel selector follow it. Sidebars are not desktop-scale copies.",
    "The generic mesh comes from Add Mesh with a diameter of 16 and height of 8. Both view states retain the same geometry, transformation and three-axis gizmo; do not assign invented material meaning to gray or blue.",
    "An active desktop tool measures 36 × 30px, radius 4px and blue #3E90FF. Keep the compact icon tools and the original checkerboard viewport."
  ],
  antiAiRulesZh: [
    "不要把两个状态伪装成不同公开地址；Solid 与 Colored Solid 都是同一原生编辑器入口的真实状态。",
    "不要用外部角色模型、官网下载的第三方作品或自动生成的材质图填满视窗。此处仅收本地通用矩形体。",
    "不要把手机边栏从桌面截图裁下塞入移动图；手机底部面板栏与右侧工具轨是网站自己渲染。",
    "不要把直径/高度变化标成消费级商品参数、真正上传状态或协作凭据。深色工作台是实拍，浅色仅作 UIFino 展示调色。"
  ],
  antiAiRulesEn: [
    "Do not invent separate public addresses for Solid and Colored Solid. Both are authentic states of the same editor route.",
    "Do not replace the locally created cuboid with external characters, customer work or invented textures.",
    "Do not crop desktop sidebars into the phone view. The bottom selectors and right-side tool rail are rendered by the native mobile editor.",
    "Do not present the diameter/height fields as a product catalog, real upload state or sharing credentials. Dark is captured; the light palette is a UIFino adaptation."
  ],
  scraped: blockbenchScrapedData
};
