import type { CatalogBrandSpec } from "@/core/design-md";
import { exercismScrapedData } from "./scraped";

export const exercismSpec: CatalogBrandSpec = {
  id: "exercism",
  slug: "exercism.org",
  siteUrl: "https://exercism.org",
  name: "Exercism",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/exercism/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 97 18" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M58.6542 2.47101C58.6542 3.78502 59.3967 4.44203 60.8816 4.44203C62.2015 4.44203 62.8615 3.78502 62.8615 2.47101C62.8615 1.157 62.2015 0.5 60.8816 0.5C59.3967 0.5 58.6542 1.157 58.6542 2.47101ZM29.2342 12.5035C30.501 14.4561 32.912 14.7815 36.4673 13.4798C37.7143 18.6052 25.2436 19.0934 25.2436 11.2832C25.7299 4.2639 31.9778 4.2639 34.4719 5.66965C37.3297 7.12871 37.7143 10.7951 35.2202 12.0154C34.4619 12.4263 32.4666 12.5891 29.2342 12.5035ZM29.2342 9.8188C29.9825 6.64592 32.9754 7.86626 32.9754 9.0866C32.9754 9.09909 32.9761 9.11286 32.9768 9.12772C32.9899 9.40307 33.0206 10.0504 29.2342 9.8188ZM46.1844 8.18759C44.454 7.94695 43.4507 8.19585 43.1742 8.9343C42.8978 9.67275 42.8142 12.3277 42.9234 16.8992C41.0689 17.2015 39.8983 16.8696 39.4115 15.9036C38.9248 14.9376 38.7575 12.6145 38.9098 8.9343C39.0771 6.94307 39.9132 5.69855 41.4183 5.20074C42.4318 4.86552 44.8442 4.67937 45.9336 5.69855C46.2858 6.0281 46.3694 6.85778 46.1844 8.18759ZM64.585 16.6484C62.8528 17.8261 60.1986 17.0789 59.5535 16.1535C58.7136 14.9487 58.462 11.4844 58.7987 5.76067H62.8528C63.0468 9.63051 63.3072 11.981 63.6342 12.812C63.9612 13.6431 64.2781 14.9219 64.585 16.6484ZM14.696 11.2832L14.525 11.1243L10.4278 7.31765C11.1223 5.7364 11.9469 5.0493 12.9016 5.25634C13.8562 5.46338 15.1743 6.72792 16.8559 9.04995C19.5038 5.95029 21.3917 4.69148 22.5197 5.27352C23.6476 5.85557 23.7027 6.8351 22.6849 8.21211L19.6352 11.3511C21.6537 13.4892 22.7351 14.8726 22.8794 15.5015C23.0237 16.1304 22.7734 16.6432 22.1286 17.0402C20.9963 17.5031 19.2471 16.6788 16.8809 14.5673C14.8617 16.9248 13.3474 17.7524 12.3381 17.05C10.9765 16.1977 11.1066 14.9182 12.7283 13.2116L14.696 11.2832ZM6.34014 14.084C9.5754 13.681 10.6776 14.2194 9.64673 15.6991C7.07154 17.5625 4.49915 17.6196 1.92954 15.8706C0.643179 14.9951 0 12.3133 0 7.82534C0.525692 3.17511 1.49108 0.779871 2.89617 0.639623C4.30125 0.499374 6.5359 0.569828 9.6001 0.850984C10.5067 1.79725 9.95626 2.85201 7.94881 4.01527C6.81948 3.92228 5.45198 3.92228 3.84632 4.01527C3.78859 4.86207 3.78859 5.7524 3.84632 6.68627C6.80912 6.52972 8.21024 6.9565 8.04967 7.96661C7.88911 8.97671 6.57845 9.48675 4.11771 9.49674L3.96134 12.8287C3.9721 13.8388 4.76503 14.2572 6.34014 14.084ZM56.8351 6.77456C56.8639 6.74691 56.8781 6.73308 56.8777 6.73308L56.8351 6.77456ZM56.8351 6.77456C55.9866 7.58815 54.6826 8.39772 52.9231 9.20329C51.6531 9.75443 51.3042 10.7429 51.8763 12.1686C52.4484 13.5944 53.6815 14.3712 55.5758 14.4991C57.0928 14.5687 57.5819 15.0518 57.0431 15.9482C55.5697 17.5515 53.5482 17.8529 50.9787 16.8523C47.7427 15.2747 46.8473 12.6331 48.2923 8.92772C49.6877 5.79278 51.9999 4.55794 55.2289 5.2232C56.7871 5.65027 57.3225 6.16739 56.8351 6.77456ZM66.1977 16.4692C65.3493 15.6991 65.5817 14.8442 66.895 13.9044C69.1157 14.2361 70.1189 14.2655 69.9048 13.9927C69.6907 13.7199 68.5875 12.8387 66.5952 11.3493C64.961 9.81122 64.9912 8.21024 66.6857 6.54634C68.3802 4.88245 70.391 4.54463 72.718 5.53288C74.0604 6.12046 74.1602 6.80915 73.0174 7.59894C71.9301 7.64897 70.8229 7.80763 69.6959 8.07493C69.5122 8.63452 70.3358 9.64071 72.1667 11.0935C74.3849 12.9052 74.7568 14.5425 73.2823 16.0055C71.8079 17.4685 69.4464 17.623 66.1977 16.4692ZM94.9182 5.47908C92.3492 5.0493 90.0681 5.58017 88.075 7.07171C85.7518 4.44225 83.2797 4.44225 80.6589 7.07171C80.5037 5.79276 79.9636 5.18464 79.0387 5.24734C77.7707 5.24734 77.0189 6.08256 76.7834 7.75301C76.2712 12.7106 76.7745 15.7295 78.2932 16.8098C78.8809 17.1631 79.4867 17.0756 80.1107 16.5472C80.6744 16.07 80.8342 13.7889 80.59 9.70406C81.3638 8.70556 82.5877 8.43106 84.2618 8.88057C84.2618 11.7912 84.6119 14.2291 85.3122 16.1941C85.9489 17.0073 86.7858 17.1937 87.8229 16.7534C88.3959 16.4254 88.5326 13.972 88.2328 9.39312C89.8403 8.1518 91.2244 8.03425 92.3849 9.04046C92.5416 12.1112 92.7376 14.2428 92.9729 15.4352C93.2082 16.6275 94.1999 17.1211 95.9481 16.9158C97.1072 16.212 97.3264 12.7858 96.6056 6.63743C96.3204 5.96295 95.7579 5.57684 94.9182 5.47908Z"/></svg>',
  platformLabel: "Web · Free Open-Source Coding Tracks",
  category: "Education",
  tags: ["education", "light", "coding", "violet", "mentorship", "friendly"],
  shortTagsZh: ["开源刷题", "紫白亲和", "导师批注", "多语言墙"],
  shortTagsEn: ["Code Tracks", "Royal Violet", "Mentoring", "Open Source"],
  goodForZh: ["编程练习网", "开源学院站", "开发者社区", "免费教学页"],
  goodForEn: ["Coding Practice", "Mentor Hubs", "Open Academies", "Dev Communities"],
  notForZh: ["高奢珠宝店", "暗黑终端盘", "重广告门户"],
  notForEn: ["Luxury Retail", "Dark Terminals", "Ad-Heavy Portals"],
  summaryZh:
    "免费开源编程练习与导师批注社区标杆：纯白与淡蓝雾底（#FBFCFE）承接温暖手绘插画与 89 门编程语言彩色轨道墙，亮紫（#604FCD）主按钮与厚实深皇家紫（#130B43）全索引页脚形成极具亲和力的教育视觉体系。",
  summaryEn:
    "Beloved free coding practice and mentorship hub built on crisp white and #FBFCFE mist surfaces, uniting warm editorial illustrations, 89 colorful language track badges, #604FCD violet actions, and a deep #130B43 royal-indigo footer.",
  openFontAlt: "Plus Jakarta Sans + DM Sans",
  fonts: {
    display: "Poppins",
    body: "Poppins",
    mono: "DM Sans",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "6px", "8px"],
  defaultRadius: "6px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "violet-friendly-open-coding-academy",
  ctaLabel: "Sign up for free",
  light: {
    canvas: "#FBFCFE",
    surface: "#FFFFFF",
    elevated: "#F2F0FC",
    border: "#D5D8E4",
    ink: "#130B43",
    muted: "#4F4970",
    accent: "#604FCD",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0E092A",
    surface: "#171040",
    elevated: "#221859",
    border: "#382B78",
    ink: "#F7F8FC",
    muted: "#B4ADD9",
    accent: "#8A7AE8",
    accentFg: "#0E092A"
  },
  rules: [
    "Pair bright open #FBFCFE / #FFFFFF workspace bands with bold #130B43 royal-indigo anchors (top strip and comprehensive language-track footer).",
    "Use #604FCD violet strictly on primary conversion actions and active tab underlines rather than washing entire backgrounds in purple.",
    "Substitute warm hand-drawn human mentoring illustrations and crisp hexagon language badges for generic corporate stock photos.",
    "Keep interactive editor cards and track tiles flat with 1px #D5D8E4 cool borders and 6–8px rounded corners."
  ],
  rulesZh: [
    "主体画布保持明亮 #FBFCFE 与纯白呼吸感，仅在顶部提示条与底部全语言矩阵页脚使用深皇家紫（#130B43）压阵。",
    "亮紫强调色（#604FCD）严格收敛于核心注册按钮与高亮指示线，避免大面积紫色淹没阅读。",
    "以温暖手绘师徒插画与精致彩色编程语言图标替代冰冷商务图库照。",
    "轨道卡片与批注编辑框统一保持 1px #D5D8E4 细描边与 6–8px 亲和微圆角，克制阴影。"
  ],
  antiAiRulesEn: [
    "NEVER turn Exercism's joyful approachable purple-and-white palette into moody dark neon cyberpunk.",
    "NEVER replace custom mentoring illustrations with generic 3D robot mascots.",
    "NEVER omit the crisp 89-track icon wall that gives learners instant discovery.",
    "NEVER wrap language badges in bulky drop shadows or cluttered promo tags."
  ],
  antiAiRulesZh: [
    "严禁把亲和明亮的紫白社区改造成压抑暗黑赛博霓虹风格。",
    "严禁用千篇一律的 3D 卡通机器人替代温暖手绘人类协作插画。",
    "严禁削弱标志性的多语言轨道图标矩阵，保持一眼选课的爽快感。",
    "严禁给简洁的语言徽章叠加厚重投影与促销标签。"
  ],
  scraped: exercismScrapedData
};
