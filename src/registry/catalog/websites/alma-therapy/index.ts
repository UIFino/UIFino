import type { CatalogBrandSpec } from "@/core/design-md";
import { almaTherapyScrapedData } from "./scraped";

export const almaTherapySpec: CatalogBrandSpec = {
  id: "alma-therapy",
  slug: "helloalma.com",
  siteUrl: "https://helloalma.com",
  name: "Alma",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/alma-therapy/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 22 22" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M15 8C15 10.2091 13.2091 12 11 12C8.79086 12 7 10.2091 7 8C7 5.79086 8.79086 4 11 4C13.2091 4 15 5.79086 15 8ZM13 8C13 9.10457 12.1046 10 11 10C9.89543 10 9 9.10457 9 8C9 6.89543 9.89543 6 11 6C12.1046 6 13 6.89543 13 8Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M11 0C4.92487 0 0 4.92487 0 11C0 17.0751 4.92487 22 11 22C17.0751 22 22 17.0751 22 11C22 4.92487 17.0751 0 11 0ZM2 11C2 13.0902 2.71255 15.014 3.90798 16.5417C5.55245 14.3889 8.14627 13 11.0645 13C13.9448 13 16.5092 14.3531 18.1565 16.4583C19.313 14.9443 20 13.0524 20 11C20 6.02944 15.9706 2 11 2C6.02944 2 2 6.02944 2 11ZM11 20C8.84977 20 6.87565 19.2459 5.32767 17.9878C6.59352 16.1812 8.69106 15 11.0645 15C13.4084 15 15.4833 16.1521 16.7538 17.9209C15.1939 19.2191 13.1881 20 11 20Z"/></svg>',
  platformLabel: "Web · Health",
  category: "Health",
  tags: ["dark", "health", "therapy", "forest-green", "parchment", "editorial-serif"],
  shortTagsZh: ["桌面网站", "医疗健康", "心理咨询", "墨绿衬线"],
  shortTagsEn: ["Website", "Mental Health", "Forest Green", "Editorial Serif"],
  goodForZh: ["心理咨询网", "预约匹配站", "医师入驻页", "健康门户页"],
  goodForEn: ["Therapy Matching", "Telehealth Care", "Provider Portals", "Trust Landing"],
  notForZh: ["高频行情盘", "快销折扣页", "赛博游戏站"],
  notForEn: ["Trading Desks", "Flash-Sale Retail", "Neon Gaming UI"],
  summaryZh:
    "以沉稳深墨绿（#02291C）、青绿（#0C474A）与暖羊皮纸（#F7F6F1）构建极具安全感的心理健康空间，搭配 60px Tiempos 细字重衬线标题与克制 4px 墨绿按钮，兼顾临床专业度与人文抚慰感。",
  summaryEn:
    "Pairs calming deep pine (#02291C), confidential teal (#0C474A), and warm parchment (#F7F6F1) with 60px light Tiempos serifs and understated 4px forest-green actions for trustworthy mental healthcare.",
  openFontAlt: "Newsreader + DM Sans",
  fonts: {
    display: "Tiempos",
    body: "Basier Circle",
    mono: "DM Sans",
    tracking: "-0.02em",
    serif: true
  },
  radiusScale: ["0px", "4px", "8px", "9999px"],
  defaultRadius: "4px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 80],
  archetype: "deep-pine-confidential-editorial-therapy",
  ctaLabel: "Join Alma",
  light: {
    canvas: "#FFFFFF",
    surface: "#F7F6F1",
    elevated: "#E6E4DE",
    border: "#D9D6CE",
    ink: "#02291C",
    muted: "#497557",
    accent: "#2F5B3D",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#021F15",
    surface: "#02291C",
    elevated: "#0C474A",
    border: "#1C5A52",
    ink: "#F7F6F1",
    muted: "#A4C2B6",
    accent: "#8ECBA4",
    accentFg: "#021F15"
  },
  rules: [
    "Establish emotional safety by pairing deep organic pine (#02291C) and confidential teal (#0C474A) bands with soft #F7F6F1 warm parchment surfaces.",
    "Set hero (60px) and section headings (44px) in graceful 300-weight editorial serif (Newsreader fallback) with -0.02em tracking and airy breathing room.",
    "Keep buttons sharp and restrained (4px radius, 36px height, zero drop shadow) in solid #2F5B3D forest green on light surfaces or pure white over dark photography.",
    "Use subtle 1px #E6E4DE dividers across FAQs and cost estimates rather than heavy card boxes or saturated warning colors."
  ],
  rulesZh: [
    "以深邃墨绿（#02291C）与深青绿（#0C474A）搭配暖羊皮纸（#F7F6F1），在心理医疗场景中建立沉稳私密的安全感。",
    "首屏（60px）与小节标题（44px）采用 300 轻字重人文衬线（开源平替 Newsreader），字距微收至 -0.02em。",
    "操作按钮坚持 4px 微圆角、36px 精致高度与零阴影设计，浅底用 #2F5B3D 墨绿、深图首屏用纯白反色。",
    "常见问题与费用试算仅用 1px #E6E4DE 浅石细线分割，避免生硬方框与刺激性高亮警示色。"
  ],
  antiAiRulesEn: [
    "NEVER replace Alma's calming #02291C pine and #F7F6F1 parchment palette with sterile clinic blue or bright purple gradients.",
    "NEVER wrap therapist portraits or FAQ rows in heavy drop shadows or glowing neon outlines.",
    "NEVER swap the serene 300-weight serif display titles for loud heavy-bold sans-serif headlines.",
    "NEVER crowd mental health landing pages with countdown timers, flashy sale stickers, or synthetic 3D brain illustrations."
  ],
  antiAiRulesZh: [
    "严禁用冰冷诊所蓝或紫粉渐变替代沉稳舒缓的深墨绿 #02291C 与暖羊皮纸 #F7F6F1。",
    "严禁给咨询师头像或问答列表添加厚重投影或发光霓虹描边。",
    "严禁把温润的 300 字重人文衬线标题替换成压迫感极强的粗黑无衬线大字。",
    "严禁在心理健康页面堆砌促销倒计时、廉价折扣贴纸或合成 3D 大脑插画。"
  ],
  scraped: almaTherapyScrapedData
};
