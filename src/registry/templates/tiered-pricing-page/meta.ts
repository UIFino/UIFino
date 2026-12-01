import type { StarterTemplateSpec } from "../_taxonomy";
import { TieredPricingSandbox } from "./sandbox";
import { filesSource } from "./source";

export const tieredPricingPage: StarterTemplateSpec = {
  id: "tiered-pricing-page",
  kind: "page",
  scene: "pricing",
  category: "Pricing",
  name: "Tiered Pricing",
  nameZh: "三档定价方案页",
  stack: "Single Page · TSX",
  defaultMode: "light",
  skinId: "stripe",
  skinLabel: "Stripe DESIGN.md",
  compatibleSkinIds: [
    "stripe",
    "clean-saas",
    "linear",
    "vercel",
    "monochrome-minimal"
  ],
  references: ["stripe.com/pricing", "linear.app/pricing", "vercel.com/pricing"],
  covers: {
    dark: "/templates/tiered-pricing-page/cover-dark.jpg",
    light: "/templates/tiered-pricing-page/cover-light.jpg",
    enDark: "/templates/tiered-pricing-page/cover-en-dark.jpg",
    enLight: "/templates/tiered-pricing-page/cover-en-light.jpg"
  },
  accent: "#5850EC",
  canvas: "#F6F9FC",
  surface: "#FFFFFF",
  border: "#DFE5EE",
  pagesCount: 1,
  routes: ["Billing Switch", "3-Tier Cards", "Comparison", "FAQ"],
  dependencies: ["lucide-react"],
  descEn:
    "Drop-in fintech pricing page featuring annual/currency toggles, metered usage pack slider, filterable comparison matrix, and procurement FAQ.",
  descZh:
    "面向 SaaS 与金融账务产品的可嵌入单页定价模板，内置月/年与双币种切换、按量事件滑块、三档套餐选中摘要、分组能力对比表与采购问答。",
  filesSource,
  SandboxComponent: TieredPricingSandbox,
  detailOverride: {
    goodForZh: [
      "基础平台费 + 按量事件附加包混合计费的 SaaS / 金融科技定价页",
      "希望 3 步无痛拷入现有 Next.js 老项目并自动继承浅深主题的独立单页"
    ],
    goodForEn: [
      "Hybrid subscription + metered usage add-on SaaS and fintech pricing pages",
      "Drop-in App Router pricing section inheriting host Light/Dark tokens cleanly"
    ],
    notForZh: ["零交互单品海报宣传页", "不公开价表的线下纯手工报价业务"],
    notForEn: ["Opaque quote-only agency pages", "Single-SKU flash retail landing pages"],
    fontDisplay: "Inter Variable",
    fontBody: "Inter Variable",
    fontMono: "JetBrains Mono",
    licenseNoteZh:
      "纯 React + 统一 --tpl-* CSS 变量模块化拆件，无专有 UI 库运行时依赖，可免费商用。",
    licenseNoteEn:
      "Standalone React + unified --tpl-* CSS tokens with zero proprietary UI runtime lock-in.",
    routePages: [
      {
        path: "/pricing",
        labelZh: "年付 / 双币种与按量滑块",
        labelEn: "Billing Switch",
        summaryZh:
          "顶部月/年立省 20% 切换、USD/EUR 双币种换算与按量事件附加包实时算价控制条。",
        summaryEn:
          "Monthly/annual 20% toggle, USD/EUR currency switch, and live metered add-on pack slider.",
        kind: "pricing",
        thumbDark: "/templates/tiered-pricing-page/route-pricing-dark.jpg",
        thumbLight: "/templates/tiered-pricing-page/route-pricing-light.jpg"
      },
      {
        path: "/pricing#tiers",
        labelZh: "三档阶梯方案卡",
        labelEn: "3-Tier Cards",
        summaryZh:
          "标准版 / 成长版 / 规模企业版 1px 细线三列卡片，点击任意方案弹出实时报价确认摘要条。",
        summaryEn:
          "Three hairline-separated plans with live totals and an interactive selected-plan quote summary bar.",
        kind: "pricing",
        thumbDark: "/templates/tiered-pricing-page/route-pricing-tiers-dark.jpg",
        thumbLight: "/templates/tiered-pricing-page/route-pricing-tiers-light.jpg"
      },
      {
        path: "/pricing#comparison",
        labelZh: "分组能力对比矩阵",
        labelEn: "Comparison",
        summaryZh:
          "支持按收单计量、风控合规、团队治理筛选的能力对比矩阵，390px 手机端自动卡片化。",
        summaryEn:
          "Category-filterable capability matrix that adapts into clean per-feature cards on mobile.",
        kind: "pricing",
        thumbDark: "/templates/tiered-pricing-page/route-pricing-comparison-dark.jpg",
        thumbLight: "/templates/tiered-pricing-page/route-pricing-comparison-light.jpg"
      },
      {
        path: "/pricing#faq",
        labelZh: "计费常见问答与咨询",
        labelEn: "FAQ",
        summaryZh:
          "四条可折叠采购计费问答手风琴，搭配带邮箱格式校验的企业定制报价预约条。",
        summaryEn:
          "Collapsible procurement FAQ accordion paired with a validated enterprise quote inquiry strip.",
        kind: "pricing",
        thumbDark: "/templates/tiered-pricing-page/route-pricing-faq-dark.jpg",
        thumbLight: "/templates/tiered-pricing-page/route-pricing-faq-light.jpg"
      }
    ],
    includedBlocks: [
      {
        id: "pricing-3tier-divided",
        href: "/components/pricing/pricing-3tier-divided",
        nameZh: "1px 分割三档定价",
        nameEn: "Three-Tier Divided Pricing",
        roleZh: "主力套餐卡片",
        roleEn: "Tier Cards"
      },
      {
        id: "pricing-usage-ledger",
        href: "/components/pricing/pricing-usage-ledger",
        nameZh: "按量账单与滑块矩阵",
        nameEn: "Usage Ledger & Add-on Slider",
        roleZh: "增量计费器",
        roleEn: "Metered Slider"
      },
      {
        id: "faq-hairline-list",
        href: "/components/faq/faq-hairline-list",
        nameZh: "极简分割线问答表",
        nameEn: "Hairline FAQ Accordion",
        roleZh: "疑虑解答区",
        roleEn: "Pricing FAQ"
      },
      {
        id: "cta-cli-launchpad",
        href: "/components/cta/cta-cli-launchpad",
        nameZh: "底部转化行动带",
        nameEn: "Bottom Conversion Strip",
        roleZh: "企业定制咨询",
        roleEn: "Enterprise Inquiry"
      }
    ]
  }
};
