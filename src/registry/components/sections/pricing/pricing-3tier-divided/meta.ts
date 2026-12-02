import type { ComponentAssetMeta } from "@/core/codegen";
import { Pricing3tierDividedDemo } from "./demo";
import { filesSource as pricing3tierDividedFiles } from "./source";

export const pricing3TierDividedMeta: ComponentAssetMeta = {
  id: "pricing-3tier-divided",
  name: "Three-Tier Hairline Pricing",
  nameZh: "三档细线分割定价表",
  subcat: "Tier Cards",
  layout: "3-tier-divided",
  archetype: "pricing-tiers",
  tags: ["pricing", "fintech", "saas", "clean", "toggle", "shadcn"],
  descEn:
    "Unified 3-column hairline pricing matrix with quiet pill billing toggle, smooth tabular price transitions, subtle featured top-light gradient, and balanced checklists.",
  descZh:
    "对标 Stripe 与 Linear 的通栏三档细线定价矩阵，内置胶囊月/年付折扣切换、无跳位数字过渡、主推档柔和顶光层次与清晰权益清单。",
  contract: [
    "Render currency amounts in clean sans-serif with tabular-nums so toggling annual billing never shifts layout.",
    "Highlight the featured tier via subtle top-edge gradient light and a high-contrast neutral CTA rather than aggressive scale overflow.",
    "Use translucent dividers that switch cleanly between vertical (desktop) and horizontal (mobile) without double borders.",
    "Respect prefers-reduced-motion: reduce by snapping prices immediately."
  ],
  contractZh: [
    "金额统一采用清晰现代无衬线字体并开启等宽数字对齐，切换月付/年付时布局零抖动。",
    "推荐方案通过顶部柔和微光与高反差中性实心按钮建立视觉重心，不强行放大破坏对称高度。",
    "采用低透明度柔和分隔线，桌面端竖分、移动端横分，彻底消除双线重叠。",
    "响应系统减弱动态偏好，需要时直接切换终值不拖沓。"
  ],
  DemoComponent: Pricing3tierDividedDemo,
  filesSource: pricing3tierDividedFiles,
  dependencies: ["lucide-react"],
  propsSpec: [
    {
      name: "title",
      type: "string",
      defaultValue: "required",
      descEn: "Centered pricing section headline.",
      descZh: "定价区块居中主标题。"
    },
    {
      name: "subtitle",
      type: "string",
      defaultValue: "undefined",
      descEn: "Optional supporting copy beneath the headline.",
      descZh: "主标题下方简明说明文案。"
    },
    {
      name: "tiers",
      type: "readonly PricingTierSpec[]",
      defaultValue: "required",
      descEn: "Three-tier plan matrix including monthly/annual pricing and featured highlight flag.",
      descZh: "三档定价方案配置数组，含月/年价与主推标记。"
    },
    {
      name: "defaultCycle",
      type: '"monthly" | "yearly"',
      defaultValue: '"yearly"',
      descEn: "Initial selected billing cycle.",
      descZh: "默认选中的计费周期（按月 / 按年）。"
    },
    {
      name: "currencySymbol",
      type: "string",
      defaultValue: '"$"',
      descEn: "Currency prefix rendered beside numeric prices.",
      descZh: "金额前展示的货币符号（如 ¥、$）。"
    },
    {
      name: "onSelectTier",
      type: "(tierId: string, cycle: PricingBillingCycle) => void",
      defaultValue: "undefined",
      descEn: "Callback fired when a user clicks a tier call-to-action button.",
      descZh: "用户点击某档方案行动按钮时的回调。"
    }
  ]
};
