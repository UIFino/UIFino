import type { CatalogBrandSpec } from "@/core/design-md";
import { ensDomainsScrapedData } from "./scraped";

export const ensDomainsSpec: CatalogBrandSpec = {
  id: "ens-domains",
  slug: "ens.domains",
  siteUrl: "https://docs.ens.domains/dao/constitution/",
  name: "ENS Governance Docs",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/ens-domains/cover.jpg",
  logoSvg: "<svg width=\"202\" height=\"231\" viewBox=\"0 0 202 231\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n<path d=\"M98.3592 2.80337L34.8353 107.327C34.3371 108.147 33.1797 108.238 32.5617 107.505C26.9693 100.864 6.13478 72.615 31.9154 46.8673C55.4403 23.3726 85.4045 6.62129 96.5096 0.831705C97.7695 0.174847 99.0966 1.59007 98.3592 2.80337Z\" fill=\"#0080BC\"/>\n<path d=\"M94.8459 230.385C96.1137 231.273 97.6758 229.759 96.8261 228.467C82.6374 206.886 35.4713 135.081 28.9559 124.302C22.5295 113.67 9.88976 96.001 8.83534 80.8842C8.7301 79.3751 6.64332 79.0687 6.11838 80.4879C5.27178 82.7767 4.37045 85.5085 3.53042 88.6292C-7.07427 128.023 8.32698 169.826 41.7753 193.238L94.8459 230.386V230.385Z\" fill=\"#0080BC\"/>\n<path d=\"M103.571 228.526L167.095 124.003C167.593 123.183 168.751 123.092 169.369 123.825C174.961 130.465 195.796 158.715 170.015 184.463C146.49 207.957 116.526 224.709 105.421 230.498C104.161 231.155 102.834 229.74 103.571 228.526Z\" fill=\"#0080BC\"/>\n<path d=\"M107.154 0.930762C105.886 0.0433954 104.324 1.5567 105.174 2.84902C119.363 24.4301 166.529 96.2354 173.044 107.014C179.471 117.646 192.11 135.315 193.165 150.432C193.27 151.941 195.357 152.247 195.882 150.828C196.728 148.539 197.63 145.808 198.47 142.687C209.074 103.293 193.673 61.4905 160.225 38.078L107.154 0.930762Z\" fill=\"#0080BC\"/>\n</svg>\n",
  platformLabel: "Web · Governance documentation",
  category: "Crypto",
  tags: [
    "public governance",
    "reading rails",
    "native outline",
    "fine section dividers"
  ],
  shortTagsZh: [
    "治理文档",
    "暖白正文",
    "折叠索引",
    "细线分段"
  ],
  shortTagsEn: [
    "Governance docs",
    "Paper canvas",
    "Responsive index",
    "Fine dividers"
  ],
  goodForZh: [
    "公共章程",
    "治理概览",
    "规则手册"
  ],
  goodForEn: [
    "Public charters",
    "Governance overview",
    "Rulebooks"
  ],
  notForZh: [
    "交易面板",
    "营销首屏",
    "实时监控"
  ],
  notForEn: [
    "Trading panels",
    "Sales heroes",
    "Live monitoring"
  ],
  summaryZh: "ENS™ 官方治理文档的独立视觉参考：章程、概览与工作组规则。浅色实拍，深色适配；不代表官方背书。归因：/catalog/ens-domains/ATTRIBUTION.txt。",
  summaryEn: "Independent UI reference to ENS™ governance docs: constitution, overview, and working group rules. Light captured, dark adapted. No endorsement. Attribution: /catalog/ens-domains/ATTRIBUTION.txt.",
  openFontAlt: "Inter + Geist Mono",
  fonts: {
    display: "Geist",
    body: "Geist",
    mono: "Geist Mono",
    tracking: "0.08px",
    serif: false
  },
  radiusScale: [
    "0px",
    "4px"
  ],
  defaultRadius: "4px",
  spacingScale: [
    12,
    16,
    24,
    28,
    32,
    48,
    60
  ],
  archetype: "governance-reading",
  ctaLabel: "Search",
  light: {
    canvas: "#F9F9F7",
    surface: "#F6F6F6",
    elevated: "#FFFFFF",
    border: "#ECECEC",
    ink: "#191919",
    muted: "#646464",
    accent: "#0082BB",
    accentFg: "#000000"
  },
  dark: {
    canvas: "#181A1D",
    surface: "#21242A",
    elevated: "#2B3039",
    border: "#485362",
    ink: "#F4F6F9",
    muted: "#A8B2BF",
    accent: "#79C9EF",
    accentFg: "#112235"
  },
  rulesZh: [
    "桌面顶栏 60px；手机用 48px 主栏，下面另加 40px 的章节工具栏。",
    "桌面正文阅读宽约 770px，手机正文左右各留 16px。",
    "正文以 16px／28px 行距铺陈，32px 主标题与 24px 小节标题明确分层。",
    "以 1px 细顶线切分编号条款，桌面右侧索引只呈现阅读位置。"
  ],
  rules: [
    "Use a 60px desktop toolbar; phones use a 48px toolbar plus a separate 40px chapter row.",
    "Keep a roughly 770px desktop reading measure and 16px side gutters on phones.",
    "Set prose at 16px/28px; use 32px article and 24px section headings.",
    "Use 1px rules above numbered sections; let the right rail indicate location."
  ],
  antiAiRulesZh: [
    "不要用巨型渐变海报盖住章程首屏。",
    "不要把桌面两条索引硬塞进手机正文宽度。",
    "不要把每条规则包装成带重阴影的营销卡片。",
    "不要把普通说明文字和链接统一染成高饱和蓝。"
  ],
  antiAiRulesEn: [
    "Do not cover the charter with a huge gradient hero.",
    "Do not squeeze both desktop rails beside the mobile article.",
    "Do not turn every provision into a shadow-heavy marketing card.",
    "Do not recolor ordinary prose and links into one loud blue slab."
  ],
  scraped: ensDomainsScrapedData
};
