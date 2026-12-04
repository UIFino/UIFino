import type { UiStyleSpec } from "@/core/styles";
import { SageWellnessShowcase } from "./showcase";
import { sageWellnessSpecimenUniverse } from "./specimen-data";

export const sageWellnessStyle: UiStyleSpec = {
  id: "sage-wellness",
  slug: "sage-wellness",
  name: "Sage Wellness",
  nameZh: "鼠尾草绿",
  group: "organic",
  primaryTone: "light",
  scenarios: ["landing", "commerce", "community"],
  swatch: ["#F5F4EE", "#2F5E41"],
  summaryEn:
    "Muted botanical sage greens paired with unbleached oat-linen surfaces, calm serif headlines, pill controls, and low-anxiety organic spacing.",
  summaryZh:
    "温润鼠尾草灰绿配未漂白燕麦奶白底色、舒缓人文衬线标题与胶囊圆角控件，构筑零压迫感的自然疗愈呼吸空间。",
  defaultRadius: 12,
  radiusLabelEn: "12px Pebble Curve",
  radiusLabelZh: "12px 鹅卵石圆角",
  borderSpec: "1px solid #D4D5C8",
  shadowSpec: "0 8px 24px -10px rgba(42,52,40,0.08)",
  surfaceEffect: "organic-linen",
  fonts: {
    display: "Newsreader",
    body: "Geist",
    mono: "Geist Mono",
    tracking: "-0.015em",
    serif: true
  },
  light: {
    canvas: "#F5F4EE",
    surface: "#FCFCF9",
    elevated: "#EAE9DF",
    border: "#D4D5C8",
    ink: "#1E2820",
    muted: "#536256",
    accent: "#2F5E41",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#111713",
    surface: "#171F1A",
    elevated: "#202B24",
    border: "#304036",
    ink: "#EDF2EE",
    muted: "#9AA99E",
    accent: "#88C49C",
    accentFg: "#0F1A13"
  },
  goodForZh: ["身心冥想与睡眠健康应用", "有机茶饮与植物护肤独立站", "轻量化个人笔记与手记工具", "可持续生活方式社区"],
  goodForEn: [
    "Sleep & Mindfulness Apps",
    "Botanical Tea & Skincare Brands",
    "Calm Personal Note Workspaces",
    "Sustainable Lifestyle Communities"
  ],
  notForZh: ["高频期货毫秒看盘系统", "硬核机甲电竞直播间", "高密度工业告警监控屏"],
  notForEn: [
    "High-Frequency Derivatives Trading",
    "Hardcore Mecha Esports",
    "Industrial SCADA Alarm Walls"
  ],
  dosZh: [
    "采用未漂白燕麦暖灰白画布托起微亮棉白卡片，将深鼠尾草绿收敛于胶囊主按钮与关键比例数字。",
    "搭配自然窗光下的粗陶、木盘与原叶器物摄影，暗色模式同步切换为静谧深苔石板底。",
    "保持宽松段落行高与柔和鹅卵石圆角，杜绝刺眼红字倒计时与压迫式弹窗。"
  ],
  dosEn: [
    "Anchor warm cream cards on unbleached oat-linen canvases with deep botanical sage reserved for pill CTAs.",
    "Use natural daylight stoneware, ash-wood, and botanical photography with matching moss-slate dark lighting.",
    "Maintain generous line-height and 12px pebble curves free of aggressive countdowns or harsh red banners."
  ],
  dontsZh: [
    "严禁混入刺眼荧光绿或冷蓝纯白底色破坏自然棉麻色温。",
    "严禁使用尖锐直角红框告警或密集拥挤的多层嵌套小卡片。"
  ],
  dontsEn: [
    "Never substitute synthetic neon green or cold #FFFFFF hospital glare for natural botanical tones.",
    "Avoid sharp 0px alarm boxes or cramped nested dashboard widgets."
  ],
  tags: ["organic", "sage", "wellness", "botanical", "calm", "12px"],
  references: ["granola.ai", "ouraring.com", "daylightcomputer.com"],
  relatedBrandIds: ["oura", "ugmonk", "daylight-computer", "gentler-streak-app"],
  covers: {
    dark: "/styles/sage-wellness/cover-dark.jpg",
    light: "/styles/sage-wellness/cover-light.jpg",
    enDark: "/styles/sage-wellness/cover-en-dark.jpg",
    enLight: "/styles/sage-wellness/cover-en-light.jpg"
  },
  specimenUniverse: sageWellnessSpecimenUniverse,
  Showcase: SageWellnessShowcase
};
