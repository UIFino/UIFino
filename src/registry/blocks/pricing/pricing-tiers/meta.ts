import type { BlockMeta } from "../../types";

export const meta: BlockMeta = {
  name: "pricing-tiers",
  category: "pricing",
  title: { en: "Pricing tiers with billing switch", zh: "带计费周期切换的价格方案" },
  description: {
    en: "Four plan cards for an email API: monthly or annual switch with computed annual prices, a ringed highlighted plan, volume and overage lines, and a feature list that differs per plan.",
    zh: "邮件 API 的四档价格卡：按月 / 按年切换（年付价格实时计算）、带描边的推荐方案、用量与超量计费，以及每档各不相同的功能清单。"
  },
  tags: ["pricing", "plans", "billing", "tabs", "saas"],
  reference: {
    url: "https://resend.com/pricing",
    note: "Centered large title, segmented switch, four equal bordered cards with plan name, big price, hairline, volume line and check list. Plans and copy are our own."
  },
  defaultSkin: "linear",
  defaultMode: "dark"
};
