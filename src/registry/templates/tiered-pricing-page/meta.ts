import type { StarterTemplateSpec } from "../_taxonomy";
import { TieredPricingSandbox } from "./sandbox";
import { filesSource } from "./source";
import { TieredPricingThumbnail } from "./thumbnail";

export const tieredPricingPage: StarterTemplateSpec = {
  id: "tiered-pricing-page",
  kind: "page",
  scene: "pricing",
  category: "Pricing",
  name: "Tiered Pricing",
  nameZh: "三档定价方案页",
  stack: "Single Page · TSX",
  defaultMode: "dark",
  skinId: "stripe",
  skinLabel: "Stripe DESIGN.md",
  compatibleSkinIds: ["stripe", "clean-saas", "linear", "vercel", "hairline-grid"],
  references: ["stripe.com/pricing", "linear.app/pricing", "vercel.com/pricing"],
  accent: "#635BFF",
  canvas: "#0A2540",
  surface: "#112F4E",
  border: "#1E3F63",
  pagesCount: 1,
  routes: ["Billing Switch", "3-Tier Cards", "Comparison", "FAQ"],
  dependencies: ["lucide-react"],
  descEn: "Complete SaaS pricing page featuring annual toggle, metered slider, comparison matrix, and FAQ.",
  descZh: "集成年付切换、按量事件滑块、三档套餐卡、分组对比矩阵与常见问答的单页定价模板。",
  filesSource,
  SandboxComponent: TieredPricingSandbox,
  ThumbnailComponent: TieredPricingThumbnail,
  detailOverride: {
    goodForZh: [
      "含基础席位费 + 按量附加包混合计费的 SaaS 定价页面",
      "需要清晰金融级对比表与折叠常见问答直接嵌入现有 App Router"
    ],
    goodForEn: [
      "Hybrid subscription + metered usage add-on SaaS pricing pages",
      "Stripe-grade fintech typography & tabular alignment in existing React apps"
    ],
    notForZh: ["零交互单品落地宣传页", "无透明公开价表的线下纯手工报价业务"],
    notForEn: ["Quote-only opaque agency pages", "Single-SKU flash landing pages"],
    fontDisplay: "Sohne",
    fontBody: "Inter",
    fontMono: "JetBrains Mono",
    licenseNoteZh: "纯 React + Tailwind CSS 变量模块化拆件，无专有 UI 库运行时依赖。",
    licenseNoteEn: "Standalone React + CSS token sections free of proprietary UI runtime lock-in.",
    routePages: [
      {
        path: "/pricing",
        labelZh: "年付 / 按量滑块切换",
        labelEn: "Billing Switch",
        summaryZh: "顶部月/年预付 20% 折扣切换与按量事件扩容实时联动估算条。",
        summaryEn: "Monthly vs annual rebate switch synced live with metered event add-on capacity.",
        kind: "pricing"
      },
      {
        path: "/pricing#tiers",
        labelZh: "三档阶梯方案卡",
        labelEn: "3-Tier Cards",
        summaryZh: "Standard / Growth / Scale 三列等宽卡片，高亮主力 Growth 方案与实时合计价。",
        summaryEn: "Three hairline-separated plans highlighting Growth recommendation and calculated totals.",
        kind: "pricing"
      },
      {
        path: "/pricing#comparison",
        labelZh: "分组能力对比矩阵",
        labelEn: "Comparison",
        summaryZh: "按“收单与计量”、“风控与合规”分组排列的跨套餐特性差异对照表。",
        summaryEn: "Categorized feature comparison table with tabular retention windows and checkmarks.",
        kind: "pricing"
      },
      {
        path: "/pricing#faq",
        labelZh: "计费常见问答",
        labelEn: "FAQ",
        summaryZh: "单栏可折叠问答列表，覆盖中途升降级折算、突发峰值与对账单导出。",
        summaryEn: "Collapsible billing & proration accordion resolving enterprise procurement objections.",
        kind: "pricing"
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
        roleZh: "底部收口",
        roleEn: "Footer CTA"
      }
    ]
  }
};
