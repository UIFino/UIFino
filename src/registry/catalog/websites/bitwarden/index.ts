import type { CatalogBrandSpec } from "@/core/design-md";
import { bitwardenScrapedData } from "./scraped";

export const bitwardenSpec: CatalogBrandSpec = {
  id: "bitwarden",
  slug: "bitwarden.com",
  siteUrl: "https://bitwarden.com",
  name: "Bitwarden",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/bitwarden/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 69 83" fill="#175DDC" xmlns="http://www.w3.org/2000/svg"><path d="M58.273 45.248V10.969H34.278v60.898c4.25-2.25 8.052-4.696 11.409-7.338 8.39-6.57 12.586-12.997 12.586-19.281ZM68.557 4.114v41.134c0 3.07-.598 6.114-1.795 9.132-1.196 3.017-2.678 5.695-4.445 8.034-1.767 2.338-3.874 4.615-6.32 6.829-2.446 2.213-4.704 4.052-6.775 5.516a85.29 85.29 0 0 1-6.481 4.151c-2.25 1.303-3.848 2.187-4.794 2.651a60.55 60.55 0 0 1-2.276 1.071 3.07 3.07 0 0 1-1.393.322c-.5 0-.964-.107-1.392-.322a60.55 60.55 0 0 1-2.277-1.07c-.946-.465-2.544-1.349-4.793-2.652a85.29 85.29 0 0 1-6.48-4.15c-2.072-1.465-4.33-3.304-6.776-5.517-2.446-2.214-4.553-4.49-6.32-6.83-1.768-2.338-3.25-5.016-4.446-8.033C.598 51.362 0 48.318 0 45.248V4.114c0-.929.34-1.732 1.018-2.41.678-.679 1.481-1.018 2.41-1.018h61.7c.93 0 1.733.339 2.411 1.017.678.679 1.018 1.482 1.018 2.41Z"/></svg>',
  platformLabel: "Web · Password Vault",
  category: "Security",
  tags: ["security", "open-source", "royal-blue", "light", "pricing"],
  shortTagsZh: ["安全合规", "开源密码", "宝蓝白底", "清晰定价"],
  shortTagsEn: ["Security", "Open-Source", "Royal Blue", "Clear Pricing"],
  goodForZh: ["开源安全官网", "密码工具页", "个人企业定价", "零知识展示"],
  goodForEn: ["Open-Source Security", "Password Managers", "Dual-Track Pricing", "Zero-Knowledge SaaS"],
  notForZh: ["奢侈品画册", "重暗黑客站", "艺术杂志页"],
  notForEn: ["Luxury Lookbooks", "Pure-Black Hacker Sites", "Editorial Art Zines"],
  summaryZh:
    "以冰灰蓝（#F3F6F9）和纯白（#FFFFFF）清爽基底托举高识别度宝蓝（#175DDC）密码库舞台与深海蓝（#0C3276）反差定价卡，配合 Inter Variable 与 DM Sans 明晰层级及全圆角胶囊按钮，打造高信赖开源安全软件标杆。",
  summaryEn:
    "Crisp ice-gray (#F3F6F9) and white (#FFFFFF) surfaces framing royal-blue (#175DDC) vault stages and deep-navy (#0C3276) pricing cards, paired with Inter Variable, DM Sans, and full-pill actions for trustworthy open-source security.",
  openFontAlt: "Inter + DM Sans + JetBrains Mono",
  fonts: {
    display: "Inter Variable",
    body: "DM Sans",
    mono: "JetBrains Mono",
    tracking: "-0.014em",
    serif: false
  },
  radiusScale: ["0px", "12px", "16px", "9999px"],
  defaultRadius: "9999px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "cobalt-shield-open-security",
  ctaLabel: "Create Account",
  light: {
    canvas: "#FFFFFF",
    surface: "#F3F6F9",
    elevated: "#EBF1F8",
    border: "#D8E2EB",
    ink: "#0A171F",
    muted: "#555D6B",
    accent: "#175DDC",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#07142B",
    surface: "#0C214A",
    elevated: "#13326B",
    border: "#224687",
    ink: "#F4F8FC",
    muted: "#A6BBD9",
    accent: "#175DDC",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Ground over 70% of the page in crisp #FFFFFF and #F3F6F9 ice-gray surfaces, reserving royal blue (#175DDC) and deep navy (#0C3276) for vault stages, quote cards, and flagship pricing tiers.",
    "Pair tight-tracked Inter Variable headings (48px / 28px) with approachable DM Sans 14px body copy and uppercase tracked eyebrows to balance security authority with consumer clarity.",
    "Use 9999px full-pill buttons with crisp 2px #175DDC borders for every primary CTA and audience toggle, contrasting cleanly with 16px-radius card containers.",
    "Present Personal vs. Business pricing through clean segmented pills and a 4-column comparison matrix with clear check indicators and transparent monthly pricing."
  ],
  rulesZh: [
    "全页 70% 以上保留纯白（#FFFFFF）与柔和冰灰蓝（#F3F6F9）明快底面，把宝蓝（#175DDC）和深海蓝（#0C3276）集中用于密码库舞台、客户证言与高反差定价卡。",
    "标题采用紧字距 Inter Variable（48px / 28px）建立工程可信度，正文搭配温润的 14px DM Sans 与全大写眉标，兼顾企业安全权威与个人易读性。",
    "所有主操作按钮与身份切换均采用 9999px 全圆角胶囊配 2px #175DDC 描边，与 16px 圆角内容卡片形成清晰形态区分。",
    "个人与企业双线定价通过顶部分段胶囊切换，下方辅以透明单价大字与四列勾选对比表降低决策阻力。"
  ],
  antiAiRulesEn: [
    "NEVER drown Bitwarden's approachable open-source blue-and-white palette in sinister dark-cyber terminal green or hacker Matrix rain.",
    "NEVER replace real Bitwarden vault, passkey, and team sharing screenshots with generic glowing keyholes or floating 3D padlocks.",
    "NEVER apply heavy rainbow gradients across pricing tiers; stick to solid #0C3276 deep-navy and #175DDC royal-blue surfaces with crisp #A2F4FD accents.",
    "NEVER hide free-tier transparency behind dark patterns; preserve the clear Free vs. Paid feature comparison table."
  ],
  antiAiRulesZh: [
    "严禁把清爽可信的开源蓝白体系篡改成阴郁黑客终端绿或赛博霓虹暗黑风。",
    "严禁用浮夸的 3D 发光钥匙孔或漂浮挂锁插画替代真实的密码库、通行密钥与跨端填充界面。",
    "严禁给定价卡叠加紫粉彩虹渐变，严格收敛在 #0C3276 深海蓝、#175DDC 宝蓝与 #A2F4FD 冰青高光内。",
    "严禁弱化免费版与透明对比表信息层级，保持开源安全产品一目了然的诚信定价排版。"
  ],
  scraped: bitwardenScrapedData
};
