import type { CatalogBrandSpec } from "@/core/design-md";
import { mavenClinicScrapedData } from "./scraped";

export const mavenClinicSpec: CatalogBrandSpec = {
  id: "maven-clinic",
  slug: "mavenclinic.com",
  siteUrl: "https://www.mavenclinic.com",
  name: "Maven Clinic",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/maven-clinic/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 771 100" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M768.9 0H755.8C755.1 0 754.5 0.6 754.5 1.3V71.8L697.1 0.5C696.8 0.2 696.5 0 696.1 0H685.2C684.5 0 684 0.6 684 1.3V98.7C684 99.4 684.5 100 685.2 100H698.4C699.1 100 699.7 99.4 699.7 98.7V28.3L757 99.5C757.3 99.8 757.7 100 758.1 100H768.9C769.6 100 770.2 99.4 770.2 98.7V1.3C770.2 0.6 769.6 0 768.9 0V0Z"/><path d="M657.5 86.1H601.4V56H649.5C650.2 56 650.8 55.5 650.8 54.7V43.7C650.8 43 650.2 42.4 649.5 42.4H601.4V13.9H655.5C656.2 13.9 656.8 13.3 656.8 12.6V1.3C656.8 0.6 656.2 0 655.5 0H587C586.3 0 585.7 0.6 585.7 1.3V98.7C585.7 99.4 586.3 100 587 100H657.5C658.2 100 658.8 99.4 658.8 98.7V87.4C658.8 86.7 658.2 86.1 657.5 86.1V86.1Z"/><path d="M565.1 0H552.1C551.6 0 551.1 0.3 550.9 0.8L516.1 79.6L481.6 0.8C481.4 0.3 480.9 0 480.4 0H466.2C465.3 0 464.7 1 465 1.8L507.9 99.2C508.1 99.7 508.6 100 509.1 100H522.4C522.9 100 523.4 99.7 523.6 99.2L566.3 1.8C566.7 1 566.1 0 565.1 0V0Z"/><path d="M424.7 0.8C424.5 0.3 424 0 423.5 0H410.2C409.7 0 409.2 0.3 409 0.8L364.9 98.2C364.5 99 365.2 100 366.1 100H379.5C380.1 100 380.5 99.7 380.7 99.2L391.2 75.4H442.4L452.9 99.2C453.1 99.7 453.5 100 454 100H467.8C468.7 100 469.3 99 468.9 98.2L424.7 0.8ZM396.9 62.5L416.8 17.2L436.7 62.5H396.9Z"/><path d="M343.6 0H332.8C332.3 0 331.9 0.2 331.7 0.6L292.1 68.3L251.9 0.6C251.7 0.2 251.3 0 250.8 0H240C239.3 0 238.7 0.6 238.7 1.3V98.7C238.7 99.4 239.3 100 240 100H252.6C253.3 100 253.9 99.4 253.9 98.7V30.9L287.7 87.4C288 87.8 288.4 88.1 288.8 88.1H294.8C295.2 88.1 295.6 87.8 295.9 87.4L329.8 30.5L329.9 98.7C329.9 99.4 330.5 100 331.2 100H343.7C344.5 100 345 99.4 345 98.7L344.9 1.3C344.9 0.6 344.3 0 343.6 0L343.6 0Z"/><path d="M169.8 0.1C168.8 0.1 167.8 0.1 166.7 0.2V0.2C164.4 0.4 162 0.8 159.7 1.3C156.2 2.1 152.8 3.3 149.5 4.9C146.2 6.5 143.1 8.4 140.3 10.6C130.2 18.6 123.3 30.3 121.5 43.6C121.3 45.7 121.1 47.9 121.1 50C121.1 54.1 120.6 58.2 119.2 62C118.6 63.8 117.9 65.4 117 67.1C114 72.8 109.4 77.7 103.9 81.1C98.3 84.4 91.9 86.2 85.4 86.2C78.9 86.2 72.5 84.4 66.9 81.1C61.3 77.7 56.8 72.8 53.8 67.1C52.2 72.2 49.9 77 46.9 81.5C51.5 87.2 57.4 91.9 64 95.1C70.7 98.3 78 100 85.4 100C92.8 100 100.1 98.3 106.7 95.1C113.4 91.9 119.2 87.2 123.8 81.5C124.6 80.5 125.3 79.5 126 78.5C126.6 77.7 127.1 76.9 127.6 76C127.8 75.8 127.9 75.6 128 75.4C129.9 78.5 132.1 81.4 134.5 84C138.7 88.6 143.8 92.4 149.5 95.1C155.8 98.2 162.8 99.8 169.8 100C170.4 100 170.8 99.6 170.8 99V87.2C170.8 86.6 170.4 86.2 169.8 86.2C166.1 86.1 162.4 85.4 158.9 84.1C151.8 81.6 145.8 77 141.6 71C140.7 69.8 139.9 68.4 139.2 67.1L139.1 67.1C136.6 62.4 135.1 57 134.9 51.4C134.9 50.9 134.9 50.5 134.9 50C134.9 45.9 135.6 41.8 137 38C139.4 30.9 144 24.9 150.1 20.5C155.9 16.4 162.7 14.1 169.8 13.8C170.4 13.8 170.8 13.4 170.8 12.8V1C170.8 0.5 170.4 0 169.8 0.1Z"/><path d="M49.6 50C49.6 45.9 50.2 41.8 51.6 38H51.6C53.9 31.4 58 25.6 63.5 21.3C69 17 75.7 14.5 82.6 13.9C89.6 13.4 96.6 14.9 102.7 18.3C108.8 21.7 113.8 26.8 117 32.9C118.6 27.8 120.9 23 123.8 18.5C119.2 12.8 113.4 8.1 106.7 4.9C100.1 1.7 92.8 0 85.4 0C78 0 70.7 1.7 64 4.9C57.4 8.1 51.5 12.8 46.9 18.5C46.8 18.8 46.6 19 46.4 19.2L46.4 19.2C45.9 20 45.3 20.7 44.8 21.5C44.1 22.5 43.4 23.6 42.7 24.7C40.8 21.4 38.5 18.4 36 15.6C31.8 11.2 26.9 7.6 21.4 4.9C15 1.8 8.1 0.2 1 0C0.5 0 0 0.5 0 1V12.8C0 13.4 0.5 13.8 1 13.8C6.6 14 12 15.5 16.9 18.1C21.9 20.8 26.2 24.7 29.5 29.4C30.3 30.5 31 31.7 31.7 33C31.7 33 31.7 32.9 31.7 32.9C34.2 37.7 35.7 43.1 35.9 48.8C35.9 49.2 35.9 49.6 35.9 50C35.9 54.1 35.2 58.2 33.8 62C33.2 63.8 32.5 65.5 31.6 67.1C30.7 68.9 29.5 70.7 28.3 72.3C24.6 77 19.8 80.8 14.2 83.2C10.1 85 5.6 86.1 1 86.2C0.4 86.2 0 86.7 0 87.2V99C0 99.5 0.4 100 1 100C8 99.8 15 98.2 21.3 95.1C26.1 92.8 30.4 89.8 34.1 86.2C42.9 77.8 48.7 66.3 49.5 53.3C49.6 52.2 49.6 51.1 49.6 50V50Z"/></svg>',
  platformLabel: "Web · Health",
  category: "Health",
  tags: ["dark", "health", "forest-green", "mint", "warm-editorial", "b2b-care"],
  shortTagsZh: ["桌面网站", "医疗健康", "深林绿调", "斜体混排"],
  shortTagsEn: ["Website", "Healthcare", "Forest Green", "Editorial Mix"],
  goodForZh: ["数字医疗网", "女性健康台", "企业福利页", "临床方案页"],
  goodForEn: ["Digital Health", "Family Benefits", "Clinical Platforms", "ROI Pages"],
  notForZh: ["赛博霓虹盘", "快销折扣页", "极客黑终端"],
  notForEn: ["Neon Gaming UI", "Flash-Sale Retail", "Raw Terminal Tools"],
  summaryZh:
    "以深林松绿（#013126）与温润燕麦纸（#EDE9E3）双色交替铺陈，配 74px 细字重无衬线混排斜体衬线关键词、鲜活薄荷绿（#58EDA2）首屏主钮与人文家庭摄影，打破冷冰冰的传统医疗网站刻板印象。",
  summaryEn:
    "Alternates deep forest pine (#013126) with warm oat paper (#EDE9E3), pairing 74px light sans headlines and italic serif accents with a crisp #58EDA2 mint CTA and intimate family photography.",
  openFontAlt: "Instrument Sans + Newsreader + IBM Plex Mono",
  fonts: {
    display: "Helveticanowdisplay",
    body: "Arial",
    mono: "IBM Plex Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["4px", "8px", "12px", "9999px"],
  defaultRadius: "12px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "deep-pine-editorial-family-healthcare",
  ctaLabel: "Explore platform",
  light: {
    canvas: "#EDE9E3",
    surface: "#FFF9F0",
    elevated: "#DCE9E1",
    border: "#C9D4CE",
    ink: "#013126",
    muted: "#005C57",
    accent: "#02846D",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#01241C",
    surface: "#013126",
    elevated: "#054738",
    border: "#155A4B",
    ink: "#FFF9F0",
    muted: "#9FD1BE",
    accent: "#58EDA2",
    accentFg: "#013126"
  },
  rules: [
    "Alternate full-bleed #013126 deep forest pine sections with warm #EDE9E3 oat paper bands to project both clinical authority and human warmth.",
    "Pair 300-weight tight-tracked sans display titles (Instrument Sans) with a single italic serif keyword (Newsreader) inside hero headlines for editorial empathy.",
    "Reserve high-energy mint (#58EDA2 paired with #013126 ink, >10:1 contrast) strictly for primary hero actions and key metric ring highlights.",
    "Keep portrait photography softly rounded (12px) with zero heavy drop shadows and tiny monochrome specialty dots instead of noisy text badges."
  ],
  rulesZh: [
    "通过全幅深林松绿（#013126）与暖燕麦纸（#EDE9E3）大色块交替翻页，兼顾临床专业权威与家庭照护温度。",
    "主标题采用 300 轻字重紧凑无衬线（Instrument Sans），仅对核心情绪词（healthcare）切换斜体衬线（Newsreader）提升叙事感。",
    "高能量亮薄荷绿（#58EDA2 配 #013126 深林字，对比度超 10:1）仅克制用于首屏主按钮与临床指标弧线高光。",
    "实景人像卡统一采用 12px 柔和圆角与零阴影设计，左上角仅点缀彩色小圆点标示专科方向，杜绝喧宾夺主的角标文字。"
  ],
  antiAiRulesEn: [
    "NEVER replace Maven's warm #013126 pine and #EDE9E3 oat palette with sterile hospital blue (#0066CC) and stark white grids.",
    "NEVER place white text over bright #58EDA2 mint buttons; always anchor #58EDA2 with deep #013126 ink.",
    "NEVER swap intimate editorial family photography for generic 3D stethoscope or glowing DNA-helix stock renders.",
    "NEVER overload portrait care-stage cards with stacked drop shadows, star-rating ribbons, or multi-button toolbars."
  ],
  antiAiRulesZh: [
    "严禁用冰冷医院蓝 #0066CC 与惨白网格替代深林松绿 #013126 加暖燕麦纸 #EDE9E3 的有机配色。",
    "严禁在亮薄荷绿 #58EDA2 按钮上放置白字导致对比度失守，必须配深林绿墨字 #013126。",
    "严禁用 3D 听诊器或发光 DNA 螺旋等廉价素材图替代真实温馨的家庭与医护摄影。",
    "严禁在人像阶段卡片上叠加厚重阴影、促销角标或多排按钮破坏杂志级留白。"
  ],
  scraped: mavenClinicScrapedData
};
