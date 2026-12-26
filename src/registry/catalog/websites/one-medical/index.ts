import type { CatalogBrandSpec } from "@/core/design-md";
import { oneMedicalScrapedData } from "./scraped";

export const oneMedicalSpec: CatalogBrandSpec = {
  id: "one-medical",
  slug: "onemedical.com",
  siteUrl: "https://www.onemedical.com",
  name: "One Medical",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/one-medical/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 32 32" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M27.664 12.111c-2.182 0-3.952 1.715-3.952 3.829 0 2.115 1.77 3.828 3.952 3.828 2.183 0 3.952-1.713 3.952-3.828 0-2.114-1.769-3.829-3.952-3.829zM15.808.627c-2.182 0-3.952 1.713-3.952 3.827 0 2.115 1.77 3.829 3.952 3.829 2.183 0 3.952-1.714 3.952-3.829 0-2.114-1.769-3.827-3.952-3.827zm0 22.97c-2.182 0-3.952 1.714-3.952 3.828 0 2.115 1.77 3.829 3.952 3.829 2.183 0 3.952-1.714 3.952-3.829 0-2.114-1.769-3.828-3.952-3.828zm0-11.486c-2.182 0-3.952 1.715-3.952 3.829s1.77 3.828 3.952 3.828c2.183 0 3.952-1.714 3.952-3.828s-1.769-3.829-3.952-3.829zm-11.855 0C1.77 12.111 0 13.826 0 15.94c0 2.115 1.77 3.828 3.953 3.828 2.182 0 3.951-1.713 3.951-3.828 0-2.114-1.769-3.829-3.951-3.829z" fill-rule="nonzero"/></svg>',
  platformLabel: "Web · Health",
  category: "Health",
  tags: ["light", "health", "primary-care", "emerald", "editorial-serif", "telehealth"],
  shortTagsZh: ["桌面网站", "医疗健康", "深松绿调", "人文衬线"],
  shortTagsEn: ["Website", "Health", "Botanical Green", "Warm Serif"],
  goodForZh: ["家庭诊所网", "远程医疗页", "会员健康站", "诊室预约端"],
  goodForEn: ["Primary Care", "Telehealth Clinics", "Health Membership", "Clinic Booking"],
  notForZh: ["极客命令行", "电竞直播间", "加密交易所"],
  notForEn: ["CLI Dev Tools", "Esports Streams", "Crypto Exchanges"],
  summaryZh:
    "以温润亚麻石材（#F5F3EF）与纯白画布交替衔接标志性深松绿（#005450）全幅会员带，配 GT Super Display 圆润人文衬线、手绘诊所线稿与暖蜜琥珀（#FFC776）胶囊按钮，将家庭全科医疗塑造成如精品社区客厅般的温暖体验。",
  summaryEn:
    "Warm linen stone (#F5F3EF) and crisp white alternating with signature botanical emerald (#005450) membership bands, uniting soft GT Super Display serifs, bespoke clinical line-art, and #FFC776 honey amber pill CTAs.",
  openFontAlt: "Fraunces + Plus Jakarta Sans + IBM Plex Mono",
  fonts: {
    display: "GT Super Display",
    body: "Ginto",
    mono: "IBM Plex Mono",
    tracking: "-0.015em",
    serif: true
  },
  radiusScale: ["4px", "12px", "20px", "9999px"],
  defaultRadius: "4px",
  spacingScale: [4, 8, 12, 16, 24, 40, 64, 96],
  archetype: "botanical-emerald-warm-clinic-editorial",
  ctaLabel: "Book an appointment",
  light: {
    canvas: "#FFFFFF",
    surface: "#F5F3EF",
    elevated: "#EEF6F4",
    border: "#D7E2DF",
    ink: "#004D49",
    muted: "#426360",
    accent: "#005450",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#072624",
    surface: "#0B3B38",
    elevated: "#124E4A",
    border: "#1E6660",
    ink: "#F5F3EF",
    muted: "#A4C2BE",
    accent: "#FFC776",
    accentFg: "#072624"
  },
  rules: [
    "Replace sterile clinical black with deep pine #004D49 ink on #FFFFFF and #F5F3EF warm linen stone, anchoring membership and conversion bands in full-bleed #005450 botanical emerald.",
    "Set hero and symptom headlines in generous, soft-terminal editorial serif (GT Super Display / Fraunces 500–600 weight, 72px–88px) paired with airy 1.75 line-height Ginto / Plus Jakarta Sans body copy.",
    "Use #FFC776 warm honey amber strictly on full-pill CTAs sitting over #005450 dark emerald bands, while light surfaces use solid #005450 pills and #068466 arrow links.",
    "Balance sunlit human clinic photography with bespoke low-contrast hand-drawn spot icons and generous editorial margins rather than dense hospital portals."
  ],
  rulesZh: [
    "全站正文与标题用深松绿 #004D49 替代冰冷纯黑墨色，以 #FFFFFF 与 #F5F3EF 暖亚麻承接内容，会员与转化横幅切入全幅 #005450 深松绿。",
    "首屏与症状轮播标题采用圆润舒展的人文衬线（开源平替 Fraunces 72px～88px），正文配宽松 1.75 倍行高几何无衬线（Plus Jakarta Sans），大幅降低就医焦虑。",
    "在深松绿全幅底板上严格使用 #FFC776 暖蜜琥珀满圆胶囊主按钮，浅色底板则回归 #005450 深绿胶囊与 #068466 翠绿箭头链接。",
    "以自然光实拍医患摄影搭配清爽手绘线稿小图标与充裕留白，避免传统医院网站密密麻麻的表格入口。"
  ],
  antiAiRulesEn: [
    "NEVER default to cold hospital cyan (#00BCD4), stethoscope clip-art, or harsh pure #000000 body copy.",
    "NEVER replace the warm GT Super Display / Fraunces editorial serifs with cramped condensed tech sans-serifs.",
    "NEVER wrap 3-column care cards in heavy drop shadows or glowing hover borders; keep edges clean at 4px radius on warm #F5F3EF stone.",
    "NEVER place low-contrast green text directly over dark #005450 emerald bands; reserve #FFFFFF and #FFC776 honey amber for dark chapters."
  ],
  antiAiRulesZh: [
    "严禁退回冰冷医院青蓝配听诊器矢量素材与生硬 #000000 纯黑长文。",
    "严禁将温润的 GT Super Display / Fraunces 人文衬线替换成生硬紧凑的科技感无衬线标题。",
    "严禁给三列服务卡添加厚重阴影或霓虹悬停发光边框，保持 4px 克制圆角与 #F5F3EF 暖亚麻基底。",
    "严禁在深松绿 #005450 章节直接使用低对比深绿字，暗底统一采用纯白文字配 #FFC776 暖蜜琥珀主按钮。"
  ],
  scraped: oneMedicalScrapedData
};
