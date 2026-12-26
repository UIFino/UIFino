import type { CatalogBrandSpec } from "@/core/design-md";
import { frontendMastersScrapedData } from "./scraped";

export const frontendMastersSpec: CatalogBrandSpec = {
  id: "frontend-masters",
  slug: "frontendmasters.com",
  siteUrl: "https://frontendmasters.com",
  name: "Frontend Masters",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/frontend-masters/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 142 100" fill="#D0342C"><path d="M141.808 15.3753C139.832 20.5393 137.964 26.0829 136.203 32.0061C134.442 37.9294 132.933 43.7566 131.675 49.4877C130.385 55.2234 129.34 60.6893 128.539 65.8853C127.813 70.2726 127.414 74.7078 127.346 79.1543C127.316 80.6938 127.527 82.2285 127.97 83.7031C128.275 84.8294 128.934 85.8277 129.85 86.5504C128.598 88.1716 126.921 89.4138 125.006 90.1386C123.108 90.9123 121.08 91.3174 119.03 91.3324C116.358 91.4082 113.755 90.4721 111.744 88.7115C109.754 86.9734 108.759 84.0164 108.759 79.8404C108.81 77.7239 109 75.613 109.329 73.5215C109.708 70.8274 110.26 67.772 110.982 64.3553C111.705 60.9386 112.565 57.2154 113.562 53.1858C114.55 49.1607 115.613 45.099 116.752 41.0008C116.426 40.985 116.098 41.0244 115.785 41.1174C115.531 41.2505 115.316 41.4466 115.161 41.6869L87.2572 84.2794C84.4078 85.3269 81.407 85.9039 78.3724 85.9878C76.7065 86.0287 75.0565 85.6563 73.5697 84.9037C72.1366 84.1056 71.0727 82.7783 70.6058 81.2057C70.8345 79.1566 71.0426 76.8696 71.2301 74.3448C71.4177 71.82 71.6075 69.2014 71.7996 66.4891C71.9871 63.795 72.1587 61.0804 72.3142 58.3452C72.4697 55.6099 72.584 52.9525 72.6572 50.3728C72.7304 48.8542 72.7693 47.45 72.7738 46.1602V42.1397C72.7576 41.745 72.662 41.3576 72.4926 41.0008C72.3935 40.9106 72.2756 40.8435 72.1475 40.8043C72.0194 40.7652 71.8841 40.755 71.7516 40.7744C65.5996 51.8616 60.2664 61.181 55.7519 68.7326C52.0664 75.0288 48.0566 81.1295 43.7385 87.01C40.244 91.6389 37.0926 94.9618 34.2842 96.9789C31.4758 98.996 28.7314 100.002 26.0511 99.9977C24.6342 100.028 23.2273 99.7541 21.9254 99.1942C20.6234 98.6344 19.4568 97.8018 18.5041 96.7525C16.4916 94.5891 15.1057 91.6457 14.3464 87.9225C14.8586 88.095 15.3981 88.1718 15.9381 88.1489C19.1399 88.1489 22.273 86.8019 25.3376 84.1079C28.8443 80.9288 31.9938 77.3767 34.7301 73.5146C37.9319 69.1511 41.216 64.1769 44.5824 58.5922C47.9488 53.0074 51.5371 47.3311 55.3472 41.5634C56.8053 39.2152 58.5448 37.0541 60.5271 35.1278C62.0302 33.744 64.0073 32.99 66.0502 33.0215C67.3969 33.0506 68.7353 33.2418 70.0364 33.591C70.2184 33.6196 70.4045 33.6086 70.582 33.5588C70.7594 33.509 70.9241 33.4216 71.0647 33.3024C71.2054 33.1833 71.3187 33.0353 71.3969 32.8684C71.4752 32.7015 71.5166 32.5198 71.5183 32.3355C70.9877 26.1835 69.1284 21.4769 65.9404 18.2157C62.7524 14.9545 58.2356 13.3216 52.3901 13.317C47.6991 13.2946 43.0776 14.4506 38.9496 16.6789C34.7852 18.9107 31.0924 21.9279 28.0751 25.5637C21.6339 33.4152 18.1134 43.2566 18.113 53.4122C18.113 56.9067 19.1765 59.1936 21.3033 60.2731C20.0715 61.9757 18.4753 63.382 16.6311 64.3896C14.8506 65.3672 12.8511 65.8771 10.8199 65.8716C9.40606 65.907 7.9991 65.6635 6.67943 65.1549C5.35976 64.6463 4.15325 63.8827 3.12882 62.9077C1.03853 60.9363 -0.00432929 57.7849 0.000244648 53.4533C-0.0159572 48.6854 0.772684 43.9488 2.33295 39.4434C3.89635 34.9498 6.04146 30.6803 8.71358 26.7438C11.4235 22.7413 14.6174 19.0888 18.2228 15.8693C21.816 12.6432 25.7499 9.81811 29.955 7.44409C34.0694 5.10867 38.4449 3.26638 42.9907 1.95536C47.3825 0.675154 51.9321 0.0169631 56.5066 0C67.6671 0 76.058 3.45561 81.6793 10.3668C87.3007 17.2781 90.1091 28.0588 90.1045 42.7091C90.1045 43.7749 90.0862 45.1791 90.0496 46.9217C90.013 48.6644 89.9558 50.4483 89.8781 52.2733C89.8003 54.1028 89.7249 55.7929 89.6517 57.3435C89.5785 58.894 89.503 60.0146 89.4253 60.7053C89.752 60.7219 90.0792 60.6824 90.3926 60.5887C90.6271 60.467 90.8098 60.2648 90.9072 60.0192L120.862 16.2878C121.777 14.7692 122.611 14.01 123.366 14.01C123.593 14.01 123.915 14.01 124.334 13.9551C124.661 13.9338 124.986 13.8762 125.301 13.7836C126.44 12.4937 128.187 11.8488 130.543 11.8488C132.279 11.8819 134.003 12.1496 135.668 12.6447C137.822 13.2912 139.885 14.2087 141.808 15.3753Z"/></svg>',
  platformLabel: "Web · Full-Stack & AI Courses (Master.dev)",
  category: "Education",
  tags: ["education", "light", "engineering", "crimson", "courses", "clean"],
  shortTagsZh: ["硬核工程", "红黑权威", "白底目录", "路线图系"],
  shortTagsEn: ["Dev Academy", "Crimson", "Clean White", "Roadmaps"],
  goodForZh: ["工程培训网", "视频课程库", "学习路径页", "技术订阅站"],
  goodForEn: ["Engineering Ed", "Video Academies", "Skill Roadmaps", "Tech Subscriptions"],
  notForZh: ["儿童启蒙站", "潮流服饰店", "社交娱乐网"],
  notForEn: ["Kids Apps", "Fashion Retail", "Social Entertainment"],
  summaryZh:
    "资深全栈工程教育标杆（现已升级为 Master.dev）：以纯净白底（#FFFFFF 占 65.9%）与浅雾灰（#F5F6FA）承接高密课程矩阵，搭配深炭黑（#10131C）讲师首屏、猩红（#D0342C）订阅主按钮与 JetBrains Mono 课程时长角标。",
  summaryEn:
    "Authority-first engineering academy (now Master.dev) contrasting luminous white (#FFFFFF at 65.9%) catalog bands and #F5F6FA cards against a #10131C instructor hero, crisp #D0342C crimson CTAs, and JetBrains Mono durations.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "Open Sans",
    body: "Open Sans",
    mono: "JetBrains Mono",
    tracking: "-0.028em",
    serif: false
  },
  radiusScale: ["0px", "6px", "8px"],
  defaultRadius: "6px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "crimson-authority-engineering-academy",
  ctaLabel: "Start learning for $39/month",
  light: {
    canvas: "#FFFFFF",
    surface: "#F5F6FA",
    elevated: "#E9ECF2",
    border: "#E4E7EE",
    ink: "#10131C",
    muted: "#586074",
    accent: "#D0342C",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#10131C",
    surface: "#161B27",
    elevated: "#1F2636",
    border: "#2E374C",
    ink: "#FFFFFF",
    muted: "#9AA3B5",
    accent: "#E0483F",
    accentFg: "#10131C"
  },
  rules: [
    "Alternate deep carbon (#10131C) faculty hero and featured-course bands against expansive white (#FFFFFF) and mist (#F5F6FA) catalog grids.",
    "Reserve signature crimson (#D0342C) strictly for high-intent subscription CTAs, brand emblems, and subtle rank callouts.",
    "Keep course cards crisp and flat with 1px #E4E7EE hairline borders, 8px radii, and authentic instructor photography rather than stock art.",
    "Display course lengths, lesson counts, and roadmap specs in tabular JetBrains Mono (14px) for effortless engineering comparison."
  ],
  rulesZh: [
    "用深炭黑（#10131C）讲师首屏与重点课程带交替纯净白底（#FFFFFF）及雾灰（#F5F6FA）目录网格，形成权威节奏。",
    "经典工程猩红（#D0342C）仅用于高转化订阅按钮、品牌 M 标与榜单强调号，保持克制威信。",
    "课程卡片严守 1px #E4E7EE 细描边与 8px 圆角零弥散阴影，以真实一线工程师录播画面建立信任。",
    "课程总时长与阶段数据统一采用 14px 等宽数字（JetBrains Mono）对齐，便于工程师快速比选。"
  ],
  antiAiRulesEn: [
    "NEVER swap the disciplined #D0342C crimson CTA for trendy neon-purple or rainbow gradient buttons.",
    "NEVER bury real studio instructor photography beneath abstract 3D blobs or cartoon mascot graphics.",
    "NEVER add heavy drop shadows around catalog cards; rely strictly on #F5F6FA fills and 1px #E4E7EE borders.",
    "NEVER replace crisp tabular JetBrains Mono durations with vague pill badges."
  ],
  antiAiRulesZh: [
    "严禁将标志性的 #D0342C 工程猩红主按钮改成浮夸紫蓝霓虹渐变按钮。",
    "严禁用抽象 3D 球体或卡通吉祥物遮挡真实讲师录播教学场景。",
    "严禁给目录卡片套用厚重弥散阴影，坚持 #F5F6FA 底板配 1px #E4E7EE 细边。",
    "严禁省略等宽时长数据或堆砌多余花哨装饰胶囊。"
  ],
  scraped: frontendMastersScrapedData
};
