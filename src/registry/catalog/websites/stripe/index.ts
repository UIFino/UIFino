import type { CatalogBrandSpec } from "@/core/design-md";
import { stripeScrapedData } from "./scraped";

export const stripeSpec: CatalogBrandSpec = {
  id: "stripe",
  slug: "stripe.com",
  siteUrl: "https://stripe.com",
  name: "Stripe",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/stripe/cover.webp",
  logoSvg: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"60\" height=\"25\" fill=\"currentColor\" viewBox=\"0 0 60 25\" aria-label=\"Stripe logo\"><path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M59.6444 14.2813h-8.062c.1843 1.9296 1.5983 2.5476 3.2032 2.5476 1.6352 0 2.9534-.3656 4.0453-.9506v3.3179c-1.1186.7115-2.5964 1.1068-4.5645 1.1068-4.011 0-6.8218-2.5122-6.8218-7.4783 0-4.19441 2.3837-7.52509 6.3017-7.52509 3.912 0 5.9537 3.28038 5.9537 7.49819 0 .3982-.0372 1.261-.0556 1.4835Zm-5.9241-5.62407c-1.0294 0-2.1739.72812-2.1739 2.58387h4.2573c0-1.85362-1.0721-2.58387-2.0834-2.58387ZM40.9547 20.303c-1.4411 0-2.322-.6087-2.9133-1.0417l-.0088 4.6271-4.1181.8755-.0014-19.19053h3.7543l.0864 1.01784c.6035-.52914 1.6114-1.29157 3.2256-1.29162 2.8925 0 5.6162 2.6052 5.6162 7.39971 0 5.2327-2.6948 7.6037-5.6409 7.6037Zm-.959-11.35573c-.9453 0-1.5376.34559-1.9669.81586l.0245 6.11967c.3997.433.9763.7813 1.9424.7813 1.5231 0 2.5437-1.6575 2.5437-3.8745 0-2.1544-1.037-3.84233-2.5437-3.84233Zm-11.7602-3.3739h4.1341V20.0088h-4.1341V5.57337Zm0-4.694699L32.3696 0v3.35821l-4.1341.87868V.878671ZM23.9198 10.2223v9.7861h-4.1156V5.57296h3.6867l.1317 1.21751c1.0035-1.7722 3.0722-1.41321 3.6209-1.21594v3.78524c-.5242-.16908-2.2894-.42779-3.3237.86253Zm-8.5525 4.7221c0 2.4275 2.5988 1.6719 3.1263 1.4609v3.3522c-.5492.3013-1.5437.5458-2.8901.5458-2.4441 0-4.2773-1.7999-4.2773-4.2379l.0173-13.17658 4.0206-.85464.0032 3.5395h3.1278V9.0857h-3.1278v5.8588-.0001Zm-4.9069.7026c0 2.9645-2.31051 4.6562-5.73464 4.6562-1.41958 0-2.92289-.2761-4.453935-.9347v-3.9319c1.382085.7516 3.093705 1.315 4.457755 1.315.91864 0 1.53106-.2459 1.53106-1.0069C6.26064 13.7786 0 14.5192 0 9.95995 0 7.04457 2.27622 5.2998 5.61655 5.2998c1.36404 0 2.72806.20934 4.09208.75351V9.9317c-1.25265-.67618-2.84332-1.05979-4.09588-1.05979-.86296 0-1.44753.24965-1.44753.8924.0001 1.85329 6.29518.97249 6.29518 5.88279v-.0001Z\" clip-rule=\"evenodd\"/></svg>",
  platformLabel: "Web · Financial Infrastructure",
  category: "Fintech",
  tags: [
    "fintech",
    "light",
    "blurple",
    "grid-hairlines",
    "payments"
  ],
  shortTagsZh: [
    "桌面网站",
    "金融支付",
    "电光蓝紫",
    "精密网格"
  ],
  shortTagsEn: [
    "Website",
    "Fintech",
    "Electric Blurple",
    "Precision Grid"
  ],
  goodForZh: [
    "支付结算",
    "账单计费",
    "金融基础设施",
    "开发者平台"
  ],
  goodForEn: [
    "Payment APIs",
    "Billing Platforms",
    "Fintech Infra",
    "Developer Cloud"
  ],
  notForZh: [
    "复古手绘",
    "慢节奏杂志",
    "纯黑游戏"
  ],
  notForEn: [
    "Hand-Drawn Craft",
    "Slow Magazines",
    "Dark Gaming"
  ],
  summaryZh: "纯白（#FFFFFF 占 56.8%）与冰灰网格（#F8FAFD / #E5EDF5 细线）承托标志性彩虹丝带与电光蓝紫 4px 锐角按钮（#533AFD），搭配 Söhne Variable 300 轻字重超大标题与深海蓝墨色（#061B31），全球金融基础设施设计标杆。",
  summaryEn: "Crisp white (#FFFFFF at 56.8%) and ice-slate architectural gridlines (#F8FAFD / #E5EDF5) framing Stripe's silk rainbow ribbon, 4px electric-blurple CTAs (#533AFD), deep navy ink (#061B31), and light-300 Söhne Variable display typography.",
  openFontAlt: "Inter + Plus Jakarta Sans + JetBrains Mono",
  fonts: {
    display: "sohne-var",
    body: "sohne-var",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: [
    "4px",
    "6px",
    "8px",
    "12px"
  ],
  defaultRadius: "4px",
  spacingScale: [
    4,
    8,
    12,
    16,
    24,
    36,
    48,
    76
  ],
  archetype: "enterprise-fintech",
  ctaLabel: "Get started",
  light: {
    canvas: "#FFFFFF",
    surface: "#F8FAFD",
    elevated: "#F2F7FE",
    border: "#E5EDF5",
    ink: "#061B31",
    muted: "#50617A",
    accent: "#533AFD",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0D1738",
    surface: "#122054",
    elevated: "#1A2C44",
    border: "#2C2484",
    ink: "#FFFFFF",
    muted: "#B9B9F9",
    accent: "#533AFD",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Enforce crisp 4px border-radius on primary #533AFD buttons and #B9B9F9 outlined secondary actions—Stripe's 2026 visual refresh favors architectural sharpness over rounded pills.",
    "Use visible 1px #E5EDF5 vertical and horizontal structural gridlines across the 1266px container to anchor financial data and logo rails.",
    "Pair deep navy ink (#061B31) and muted steel (#50617A) with 300-weight light display headings (48px hero / 56px H2, -0.02em tracking).",
    "Alternate crisp white sections with #F8FAFD ice-tint surfaces and #0D1738 midnight-navy developer/global-scale bands."
  ],
  rulesZh: [
    "核心电光蓝紫主按钮（#533AFD）与淡紫描边次级按钮（#B9B9F9）统一采用利落 4px 小圆角，强调金融基础设施的严谨建筑感。",
    "在 1266px 居中容器外沿与区块衔接处贯穿 1px #E5EDF5 纵横辅助参考线，精准对齐全局 GDP 计数器与客户徽标带。",
    "正文与标题采用深海蓝黑（#061B31）配钢青灰（#50617A），大标题使用 300 轻字重紧字距（-0.02em）消除笨重感。",
    "白底（#FFFFFF）、冰灰（#F8FAFD）与深夜蓝（#0D1738）三层背景按叙事节奏交替，区分商业方案与开发者模块。"
  ],
  antiAiRulesEn: [
    "NEVER replace Stripe's sharp 4px button radius with bloated 9999px rounded pills.",
    "NEVER use flat pure #000000 black ink—Stripe's warmth and precision come from #061B31 deep navy and #50617A steel slate.",
    "NEVER let colorful gradients flood text cards; confine the multi-hue silk ribbon strictly to the hero canvas edge.",
    "NEVER omit visible 1px #E5EDF5 structural column hairlines when laying out enterprise metrics and customer logo grids."
  ],
  antiAiRulesZh: [
    "严禁把 Stripe 标志性的 4px 锐利小圆角按钮改成臃肿的全圆角胶囊。",
    "严禁使用生硬纯黑（#000000）排字，必须保留 #061B31 深海蓝与 #50617A 钢灰的金融质感。",
    "严禁让炫彩渐变侵入正文或定价卡片底色，彩带只作为首屏右翼的视觉动势点缀。",
    "严禁省去 1266px 容器内外的 1px #E5EDF5 纵横建筑网格线，避免卡片悬浮失重。"
  ],
  scraped: stripeScrapedData
};
