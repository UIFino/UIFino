import type { CatalogBrandSpec } from "@/core/design-md";
import { radixUiScrapedData } from "./scraped";

export const radixUiSpec: CatalogBrandSpec = {
  id: "radix-ui",
  slug: "radix-ui.com",
  siteUrl: "https://www.radix-ui.com",
  name: "Radix UI",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/radix-ui/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 76 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M43.9022 20.0061H46.4499C46.2647 19.0375 46.17 18.1161 46.17 17.0058V12.3753C46.17 9.25687 44.3893 7.72127 41.1943 7.72127C38.3003 7.72127 36.3324 9.23324 36.0777 11.8083H38.9254C39.0181 10.698 39.8052 9.96561 41.1017 9.96561C42.4446 9.96561 43.3243 10.6743 43.3243 12.1391V12.7061L39.8052 13.1077C37.4206 13.3912 35.5684 14.3834 35.5684 16.7931C35.5684 18.9666 37.2353 20.2659 39.5274 20.2659C41.4027 20.2659 42.9845 19.4863 43.6401 18.1161C43.6689 18.937 43.9022 20.0061 43.9022 20.0061ZM40.3377 18.1634C39.157 18.1634 38.5087 17.5727 38.5087 16.6278C38.5087 15.3757 39.4579 15.0922 40.7082 14.9268L43.3243 14.6197V15.352C43.3243 17.242 41.8658 18.1634 40.3377 18.1634ZM56.2588 20.0061H59.176V3H56.2125V9.96561C55.6569 8.76075 54.3141 7.72127 52.4851 7.72127C49.3058 7.72127 47.099 10.2963 47.099 14.0054C47.099 17.7381 49.3058 20.2896 52.4851 20.2896C54.2678 20.2896 55.68 19.2973 56.2588 18.0925V20.0061ZM56.282 14.218C56.282 16.5569 55.1938 18.0689 53.3185 18.0689C51.3969 18.0689 50.1856 16.486 50.1856 14.0054C50.1856 11.5485 51.3969 9.94198 53.3185 9.94198C55.1938 9.94198 56.282 11.454 56.282 13.7928V14.218ZM60.9066 5.97304H64.0553V3.01996H60.9066V5.97304ZM60.9992 20.0061H63.9627V8.00476H60.9992V20.0061ZM67.6638 20.0061L70.6041 15.8954L73.5212 20.0061H76.9246L72.3636 13.7219L76.5542 8.00476H73.3823L70.7661 11.7138L68.1731 8.00476H64.7697L69.0066 13.8637L64.4919 20.0061H67.6638Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M24.9132 20V14.0168H28.7986L32.4513 20H35.7006L31.6894 13.5686C33.5045 12.986 35.0955 11.507 35.0955 9.01961C35.0955 5.7479 32.7994 4 28.9571 4H22V20H24.9132ZM24.9132 6.35294V11.6863H28.821C31.0395 11.6863 32.1599 10.7675 32.1599 9.01961C32.1599 7.27171 30.9395 6.35294 28.621 6.35294H24.9132Z"/><path d="M7 23C3.13401 23 0 19.6422 0 15.5C0 11.3578 3.13401 8 7 8V23Z"/><path d="M7 0H0V7H7V0Z"/><path d="M11.5 7C13.433 7 15 5.433 15 3.5C15 1.567 13.433 0 11.5 0C9.56704 0 8 1.567 8 3.5C8 5.433 9.56704 7 11.5 7Z"/></svg>',
  platformLabel: "Web · DevTools",
  category: "DevTools",
  tags: ["light", "serif-display", "color-scales", "primitives", "accessible", "pastel"],
  shortTagsZh: ["桌面网站", "开发工具", "人文衬线", "12级色阶"],
  shortTagsEn: ["Website", "DevTools", "Editorial Serif", "12-Step Scale"],
  goodForZh: ["组件原语库", "色彩规范站", "设计系统页", "图标资产库"],
  goodForEn: ["UI Primitives", "Color System Tools", "Design Systems", "Icon Libraries"],
  notForZh: ["团购大卖场", "娱乐直播间", "高噪点潮牌"],
  notForEn: ["Flash-Sale Stores", "Live Streaming Apps", "Grunge Streetwear"],
  summaryZh:
    "清透粉蓝斜切柔彩光晕衬托 66px Adobe Text Pro 典雅衬线大标题，同台陈列高可用无障碍组件浮层、28 套 12 级 APCA 语义色阶矩阵与 15×15 精密像素图标。",
  summaryEn:
    "Soft pastel-washed light canvas pairing 66px Adobe Text Pro editorial serif headlines with accessible primitive anatomy diagrams, 12-step APCA semantic color scales, and 15x15 crisp icons.",
  openFontAlt: "Source Serif 4 + Inter + JetBrains Mono",
  fonts: {
    display: "Adobe Text Pro",
    body: "Untitled Sans",
    mono: "Söhne Mono",
    tracking: "-0.05em",
    serif: true
  },
  radiusScale: ["4px", "8px", "12px", "9999px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "accessible-primitives-lab",
  ctaLabel: "Get started",
  light: {
    canvas: "#FFFFFF",
    surface: "#FCFCFD",
    elevated: "#F0F0F3",
    border: "#E0E1E6",
    ink: "#1C2024",
    muted: "#60646C",
    accent: "#3E63DD",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#111113",
    surface: "#18191B",
    elevated: "#212225",
    border: "#2E3135",
    ink: "#EDEEF0",
    muted: "#9BA1A6",
    accent: "#3E63DD",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Contrast classical 66px `Adobe Text Pro` serif display headlines (`line-height: 0.91`, `-0.05em` tight tracking, `#1C2024` Slate-12 ink) against crisp `Untitled Sans` UI controls and `Söhne Mono` snippets.",
    "Assign every color step a strict semantic role following Radix's 12-step scale: Steps 1–2 (`#FFFFFF` / `#FCFCFD`) for backgrounds, Steps 3–5 for interactive states, Steps 6–8 (`#E0E1E6`) for borders, Step 9 (`#3E63DD`) for solid accents, and Steps 11–12 for APCA-compliant text.",
    "Use subtle diagonal pastel washes (rose-to-indigo at < 8% saturation) behind hero stages while keeping floating component cards pure `#FFFFFF` with `1px solid rgba(0,0,47,0.08)` hairlines.",
    "Explain invisible engineering quality (WAI-ARIA keyboard navigation, focus traps, collision-aware popovers) through radial callout diagrams and screen-reader transcript previews."
  ],
  rulesZh: [
    "主标题大胆采用 66px Adobe Text Pro 经典衬线体（0.91 超紧行高、-0.05em 紧字距、#1C2024 深岩灰），与右侧现代干练的无衬线组件面板形成冷暖智识张力。",
    "严格执行 12 级功能语义色阶：1～2 级做画布底色、3～5 级做悬停按下交互面、6～8 级（#E0E1E6）做细腻描边、9 级（#3E63DD 靛蓝）做实心按钮、11～12 级保障 APCA 正文对比度。",
    "首屏背景仅铺设低饱和度粉紫/淡青几何斜切柔雾，前景卡片坚持纯白底配 `1px rgba(0,0,47,0.08)` 微透明边框与轻柔浮层阴影。",
    "用放射状解剖标注图与屏幕阅读器播报预览卡，把键盘方向键导航、焦点锁定、边缘碰撞翻转等隐形无障碍工程可视化。"
  ],
  antiAiRulesEn: [
    "NEVER pair serif headlines with yellowed vintage parchment backgrounds; Radix's signature look sets editorial serif type on cool clinical `#FFFFFF` / `#FCFCFD` software surfaces.",
    "NEVER pick arbitrary hex grays or saturated borders; adhere strictly to neutral-tinted Slate steps (`#FCFCFD`, `#F0F0F3`, `#E0E1E6`, `#60646C`, `#1C2024`).",
    "NEVER crowd the 15x15 icon specimen sheet with heavy card boxes around every single glyph; group icons cleanly under minimal 12px category headers inside one unified sheet.",
    "NEVER use harsh neon drop-shadows on popovers or dialogs; float overlays with multi-layered soft ambient shadows and 1px translucent dark rings."
  ],
  antiAiRulesZh: [
    "严禁因为用了衬线大标题就把背景做成发黄复古羊皮纸，必须在冷净现代的 #FFFFFF / #FCFCFD 软件白底上排版衬线字。",
    "严禁随意发明脱离色阶体系的脏灰或高饱和彩色边框，中性色严格对齐带微冷调的 Slate 12 级色阶。",
    "严禁给图标库里的每个 15×15 小图标单独套厚重方框，统一收纳在一张大白纸容器内按小字分类松弛排列。",
    "严禁给弹窗与下拉菜单添加刺眼霓虹阴影，浮层统一采用轻盈环境光阴影配 1px 半透细环。"
  ],
  scraped: radixUiScrapedData
};
