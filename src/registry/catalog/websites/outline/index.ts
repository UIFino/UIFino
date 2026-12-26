import type { CatalogBrandSpec } from "@/core/design-md";
import { outlineScrapedData } from "./scraped";

export const outlineSpec: CatalogBrandSpec = {
  id: "outline",
  slug: "getoutline.com",
  siteUrl: "https://www.getoutline.com",
  name: "Outline",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/outline/cover.webp",
  logoSvg:
    '<svg fill="currentColor" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path d="M32,57.6 L32,59.1606101 C32,61.3697491 30.209139,63.1606101 28,63.1606101 C27.3130526,63.1606101 26.6376816,62.9836959 26.038955,62.6469122 L2.03895504,49.1469122 C0.779447116,48.438439 -4.3614532e-15,47.1057033 -7.10542736e-15,45.6606101 L-7.10542736e-15,18.3393899 C-7.28240024e-15,16.8942967 0.779447116,15.561561 2.03895504,14.8530878 L26.038955,1.35308779 C27.9643866,0.270032565 30.4032469,0.952913469 31.4863021,2.87834498 C31.8230858,3.47707155 32,4.15244252 32,4.83938994 L32,6.4 L34.8506085,5.54481746 C36.9665799,4.91002604 39.1965137,6.11075966 39.8313051,8.22673106 C39.9431692,8.59961116 40,8.98682435 40,9.3761226 L40,11 L43.5038611,10.5620174 C45.6959408,10.2880074 47.6951015,11.8429102 47.9691115,14.0349899 C47.9896839,14.1995692 48,14.3652688 48,14.5311289 L48,49.4688711 C48,51.6780101 46.209139,53.4688711 44,53.4688711 C43.8341399,53.4688711 43.6684404,53.458555 43.5038611,53.4379826 L40,53 L40,54.6238774 C40,56.8330164 38.209139,58.6238774 36,58.6238774 C35.6107017,58.6238774 35.2234886,58.5670466 34.8506085,58.4551825 L32,57.6 Z M32,53.4238774 L36,54.6238774 L36,9.3761226 L32,10.5761226 L32,53.4238774 Z M40,15.0311289 L40,48.9688711 L44,49.4688711 L44,14.5311289 L40,15.0311289 Z M5.32907052e-15,44.4688711 L5.32907052e-15,19.5311289 L3.55271368e-15,44.4688711 Z M4,18.3393899 L4,45.6606101 L28,59.1606101 L28,4.83938994 L4,18.3393899 Z M8,21 L12,19 L12,45 L8,43 L8,21 Z"></path></svg>',
  platformLabel: "Web · Productivity",
  category: "Productivity",
  tags: ["light", "wiki", "documentation", "opensource", "cobalt"],
  shortTagsZh: ["桌面网站", "效率办公", "极净白底", "钴蓝点缀"],
  shortTagsEn: ["Website", "Productivity", "Clean White", "Cobalt Blue"],
  goodForZh: ["团队文档", "知识维基", "开源产品", "更新日志"],
  goodForEn: ["Team Wiki", "Internal Docs", "OSS Product", "Changelog"],
  notForZh: ["霓虹游戏", "潮牌电商", "暗黑影院"],
  notForEn: ["Neon Gaming", "Streetwear", "Dark Cinema"],
  summaryZh:
    "以 69% 纯白底色、27% 冷雾蓝灰辅助面（#F4F7FA）与仅 1% 高饱和电光钴蓝（#3141F5）构成极度克制的开源团队 Wiki 官网，搭配锐利 4px–8px 圆角与清晰文档层级。",
  summaryEn:
    "Restrained open-source team wiki pairing 69% pure white canvas, 27% cool mist bands (#F4F7FA), and 1% electric cobalt (#3141F5) with crisp 4px–8px corners and calm editorial spacing.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "HK Grotesk",
    body: "Inter",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "4px", "8px", "12px"],
  defaultRadius: "4px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "productivity-workspace",
  ctaLabel: "Get Started",
  light: {
    canvas: "#FFFFFF",
    surface: "#F4F7FA",
    elevated: "#E2EAF2",
    border: "#EAEAEA",
    ink: "#121212",
    muted: "#5E6573",
    accent: "#3141F5",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0C0E14",
    surface: "#141822",
    elevated: "#1E2433",
    border: "#2B3245",
    ink: "#F4F7FA",
    muted: "#9AA3B5",
    accent: "#6E7DFF",
    accentFg: "#0C0E14"
  },
  rules: [
    "Reserve ~96% of viewport area for pure white (#FFFFFF) and cool mist (#F4F7FA) neutral surfaces.",
    "Deploy #3141F5 electric cobalt sparingly (~1% share) for primary CTAs, active tabs, and links.",
    "Maintain disciplined 4px button corners and 8px product window frames separated by 1px #EAEAEA borders.",
    "Let crisp real-app wiki mockups and HK Grotesk/Plus Jakarta Sans hierarchy carry visual authority without decorative gradients."
  ],
  rulesZh: [
    "约 96% 视口面积保持纯白（#FFFFFF）与冷雾蓝灰（#F4F7FA）素净中性底色。",
    "电光钴蓝（#3141F5）严格控制在约 1% 占比，仅用于主操作按钮、激活标签与链接高亮。",
    "坚持 4px 利落按钮圆角与 8px 产品演示框，配合 1px #EAEAEA 细线构建清晰边界。",
    "依靠真实知识库界面预览与严谨字阶建立信任感，杜绝多余渐变与装饰性噪点。"
  ],
  antiAiRulesEn: [
    "NEVER drown Outline's serene white wiki canvas in purple-blue glowing aura blobs or glassmorphism.",
    "NEVER inflate button radius to exaggerated pills; preserve Outline's sharp 4px software geometry.",
    "NEVER substitute generic isometric cartoons for crisp, readable document editor screenshots.",
    "NEVER overcrowd comparison pricing tables with loud colored headers; rely on fine hairline dividers."
  ],
  antiAiRulesZh: [
    "严禁在素净知识库画布上铺设发光紫蓝光斑或过度毛玻璃特效。",
    "严禁将按钮改成臃肿大胶囊，保持软件工具特有的 4px 利落几何圆角。",
    "严禁用泛化矢量插画取代真实清晰、可阅读的文档编辑器界面截图。",
    "严禁给定价对比表堆砌刺眼彩色表头，保持克制的细线矩阵结构。"
  ],
  scraped: outlineScrapedData
};
