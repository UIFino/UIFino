import type { UiStyleSpec } from "@/core/styles";
import { HorologyPrecisionShowcase } from "./showcase";
import { horologyPrecisionSpecimenUniverse } from "./specimen-data";

export const horologyPrecisionStyle: UiStyleSpec = {
  id: "horology-precision",
  slug: "horology-precision",
  name: "Horology",
  nameZh: "精密腕表",
  group: "luxury",
  primaryTone: "dark",
  scenarios: ["landing", "commerce", "dashboard"],
  swatch: ["#070C16", "#DFBD84"],
  summaryEn:
    "Midnight sapphire dial surfaces, 1px brushed 18k champagne-gold hairlines, refined serif display titles, and tabular chronometer specifications.",
  summaryZh:
    "深邃午夜蓝表盘底色配 1px 香槟暗金细描边、典雅衬线大标题与等宽机芯公差参数表，凝练瑞士高级制表与精密光学的静奢气度。",
  defaultRadius: 4,
  radiusLabelEn: "4px Faceted Lug",
  radiusLabelZh: "4px 倒角表耳",
  borderSpec: "1px solid #253352",
  shadowSpec: "inset 0 1px 0 rgba(223,189,132,0.2)",
  surfaceEffect: "luxury-hairline",
  fonts: {
    display: "Newsreader",
    body: "Geist",
    mono: "Geist Mono",
    tracking: "-0.015em",
    serif: true
  },
  dark: {
    canvas: "#070C16",
    surface: "#0D1424",
    elevated: "#151F35",
    border: "#253352",
    ink: "#F4F1EA",
    muted: "#94A0B8",
    accent: "#DFBD84",
    accentFg: "#070C16"
  },
  light: {
    canvas: "#F6F4EF",
    surface: "#FFFFFF",
    elevated: "#ECE8DF",
    border: "#D5CEC0",
    ink: "#0F1626",
    muted: "#525B6E",
    accent: "#7C5821",
    accentFg: "#FFFFFF"
  },
  goodForZh: ["高级腕表与精密光学品牌", "私人游艇与定制超跑展厅", "私人财富家族办公室门户", "典藏相机与音响首发页"],
  goodForEn: [
    "Haute Horlogerie & Fine Optics",
    "Bespoke Automotive & Yachting",
    "Private Family Office Portals",
    "Flagship Audio & Camera Launches"
  ],
  notForZh: ["平价快消拼团秒杀", "儿童卡通闯关社区", "密集客服工单录入后台"],
  notForEn: [
    "Discount Coupon Marketplaces",
    "Playful Kids Trivia Apps",
    "High-Volume Call-Center CRMs"
  ],
  dosZh: [
    "以深海午夜蓝画布托起暖象牙白衬线大标题，将 18K 香槟金严格用于主预约按钮、活跃描边与精准读数。",
    "搭配微距机械夹板、手工玑镂金属纹理等影棚级实拍图，参数列统一采用等宽数字对齐。",
    "保持克制字距与留白气度，让工艺细节成为唯一主角。"
  ],
  dosEn: [
    "Set warm ivory serif headlines over nocturnal sapphire panels and reserve 18k champagne gold for key accents and CTAs.",
    "Pair macro horological movement photography with crisp tabular-nums engineering specifications.",
    "Let generous negative space and 1px faceted borders project quiet authority."
  ],
  dontsZh: [
    "严禁大面积铺满廉价亮黄渐变或闪烁金色粒子特效，避免落入俗艳暴发感。",
    "严禁混用圆胖卡通按钮或促销划线价标签。"
  ],
  dontsEn: [
    "Never flood large backgrounds with gaudy yellow-gold gradients or sparkling casino effects.",
    "Avoid bubbly pill buttons or strike-through discount tags."
  ],
  tags: ["luxury", "horology", "sapphire", "champagne-gold", "serif", "precision"],
  references: ["hodinkee.com", "analogue.co", "nomos-glashuette.com"],
  relatedBrandIds: ["analogue", "oura", "teenage-engineering", "nothing"],
  covers: {
    dark: "/styles/horology-precision/cover-dark.jpg",
    light: "/styles/horology-precision/cover-light.jpg",
    enDark: "/styles/horology-precision/cover-en-dark.jpg",
    enLight: "/styles/horology-precision/cover-en-light.jpg"
  },
  specimenUniverse: horologyPrecisionSpecimenUniverse,
  Showcase: HorologyPrecisionShowcase
};
