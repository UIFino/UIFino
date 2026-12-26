import type { CatalogBrandSpec } from "@/core/design-md";
import { mastodonScrapedData } from "./scraped";

export const mastodonSpec: CatalogBrandSpec = {
  id: "mastodon",
  slug: "joinmastodon.org",
  siteUrl: "https://joinmastodon.org",
  name: "Mastodon",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/mastodon/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 74 79" fill="currentColor"><path d="M73.7014 17.9592C72.5616 9.62034 65.1774 3.04876 56.424 1.77536C54.9472 1.56019 49.3517 0.7771 36.3901 0.7771H36.2933C23.3281 0.7771 20.5465 1.56019 19.0697 1.77536C10.56 3.01348 2.78877 8.91838 0.903306 17.356C-0.00357857 21.5113 -0.100361 26.1181 0.068112 30.3439C0.308275 36.404 0.354874 42.4535 0.91406 48.489C1.30064 52.498 1.97502 56.4751 2.93215 60.3905C4.72441 67.6217 11.9795 73.6395 19.0876 76.0945C26.6979 78.6548 34.8821 79.0799 42.724 77.3221C43.5866 77.1245 44.4398 76.8953 45.2833 76.6342C47.1867 76.0381 49.4199 75.3714 51.0616 74.2003C51.0841 74.1839 51.1026 74.1627 51.1156 74.1382C51.1286 74.1138 51.1359 74.0868 51.1368 74.0592V68.2108C51.1364 68.185 51.1302 68.1596 51.1185 68.1365C51.1069 68.1134 51.0902 68.0932 51.0695 68.0773C51.0489 68.0614 51.0249 68.0503 50.9994 68.0447C50.9738 68.0391 50.9473 68.0392 50.9218 68.045C45.8976 69.226 40.7491 69.818 35.5836 69.8087C26.694 69.8087 24.3031 65.6569 23.6184 63.9285C23.0681 62.4347 22.7186 60.8764 22.5789 59.2934C22.5775 59.2669 22.5825 59.2403 22.5934 59.216C22.6043 59.1916 22.621 59.1702 22.6419 59.1533C22.6629 59.1365 22.6876 59.1248 22.714 59.1191C22.7404 59.1134 22.7678 59.1139 22.794 59.1206C27.7345 60.2936 32.799 60.8856 37.8813 60.8843C39.1036 60.8843 40.3223 60.8843 41.5447 60.8526C46.6562 60.7115 52.0437 60.454 57.0728 59.4874C57.1983 59.4628 57.3237 59.4416 57.4313 59.4098C65.3638 57.9107 72.9128 53.2051 73.6799 41.2895C73.7086 40.8204 73.7803 36.3758 73.7803 35.889C73.7839 34.2347 74.3216 24.1533 73.7014 17.9592ZM61.4925 47.6918H53.1514V27.5855C53.1514 23.3526 51.3591 21.1938 47.7136 21.1938C43.7061 21.1938 41.6988 23.7476 41.6988 28.7919V39.7974H33.4078V28.7919C33.4078 23.7476 31.3969 21.1938 27.3894 21.1938C23.7654 21.1938 21.9552 23.3526 21.9516 27.5855V47.6918H13.6176V26.9752C13.6176 22.7423 14.7157 19.3795 16.9118 16.8868C19.1772 14.4 22.1488 13.1231 25.8373 13.1231C30.1064 13.1231 33.3325 14.7386 35.4832 17.9662L37.5587 21.3949L39.6377 17.9662C41.7884 14.7386 45.0145 13.1231 49.2765 13.1231C52.9614 13.1231 55.9329 14.4 58.2055 16.8868C60.4017 19.3772 61.4997 22.74 61.4997 26.9752L61.4925 47.6918Z" fill="currentColor"/></svg>',
  platformLabel: "Web · Decentralized Social",
  category: "Content & Community",
  tags: ["community", "social", "fediverse", "open-source", "purple"],
  shortTagsZh: ["桌面网站", "内容社区", "去中心化流", "深梅插画风"],
  shortTagsEn: ["Website", "Community", "Fediverse", "Illustrated"],
  goodForZh: ["开源社区站", "联邦社交网", "非营利产品", "内容平台页"],
  goodForEn: ["OSS Communities", "Social Apps", "Nonprofits", "Content Hubs"],
  notForZh: ["银行对账台", "硬核终端站", "暗黑赛博页"],
  notForEn: ["Banking Admin", "CLI Consoles", "Cyber Themes"],
  summaryZh:
    "去中心化社交网络 Mastodon 的标志性官网：以深梅黑（#150118）插画首屏与页脚包夹明亮纯白（#FFFFFF）/ 浅灰（#F6F6F6）正文区块，搭配温润饱满的 Manrope 超粗标题与电靛蓝（#6364FF）行动按钮。",
  summaryEn:
    "Decentralized social network Mastodon bookends bright #FFFFFF and #F6F6F6 narrative sections between deep plum #150118 illustrated hero and footer bands, anchored by bold Manrope headlines and #6364FF indigo buttons.",
  openFontAlt: "Manrope + JetBrains Mono",
  fonts: {
    display: "Manrope",
    body: "Manrope",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["4px", "6px", "8px", "12px"],
  defaultRadius: "6px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "plum-framed-open-community",
  ctaLabel: "Join mastodon.social",
  light: {
    canvas: "#FFFFFF",
    surface: "#F6F6F6",
    elevated: "#FFFFFF",
    border: "#D4D4D4",
    ink: "#000000",
    muted: "#555555",
    accent: "#5253E5",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#150118",
    surface: "#230829",
    elevated: "#310E3A",
    border: "#4A2254",
    ink: "#FFFFFF",
    muted: "#D4B6DC",
    accent: "#8A8BFF",
    accentFg: "#150118"
  },
  rules: [
    "Bookend bright clean #FFFFFF / #F6F6F6 feature bands inside rich deep plum #150118 illustrated hero and footer frames.",
    "Use punchy ExtraBold Manrope headings (68px H1, 50px H2) to give civic open-source messaging approachable warmth.",
    "Reserve Mastodon indigo (#6364FF / #5253E5) strictly for primary action buttons, active links, and subtle card accents.",
    "Alternate left/right editorial illustrations beside crisp product mockups to keep decentralized concepts human and scannable."
  ],
  rulesZh: [
    "使用深梅黑（#150118）插画首屏与页脚上下包夹清爽明亮的纯白（#FFFFFF）/ 浅灰（#F6F6F6）正文带。",
    "选用饱满圆润的超粗 Manrope 标题（68px H1、50px H2），为去中心化开源产品赋予亲切温度。",
    "标志性靛蓝（#6364FF / #5253E5）克制集中于核心加入按钮、高亮链接与关键图标。",
    "左右交替排布手绘插画与干净界面预览，让联邦社交理念直观易读。"
  ],
  antiAiRulesEn: [
    "NEVER drown the white middle narrative bands in dark glowing gradients.",
    "NEVER substitute generic corporate stock photos for warm custom editorial illustrations.",
    "NEVER cram dense pricing countdowns or aggressive popups into a non-profit community site.",
    "NEVER put dark ink directly onto #150118 deep plum hero or footer surfaces."
  ],
  antiAiRulesZh: [
    "严禁在清爽纯白的中段功能说明区铺满暗色发光渐变。",
    "严禁用生硬商业图库照片替换富有品牌温度的原创编辑插画。",
    "严禁在非营利社区官网塞入倒计时促销条或干扰性弹窗。",
    "严禁在深梅黑（#150118）首屏或页脚上直接放置低对比深色文字。"
  ],
  scraped: mastodonScrapedData
};
