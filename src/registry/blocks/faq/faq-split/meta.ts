import type { BlockMeta } from "../../types";

export const meta: BlockMeta = {
  name: "faq-split",
  category: "faq",
  title: { en: "Split FAQ with a contact card", zh: "左右分栏的常见问题与联系卡片" },
  description: {
    en: "Business banking FAQ: heading and a human contact card stay on the left while an accordion of questions scrolls on the right. Supports optional topic groups.",
    zh: "企业账户的常见问题：左侧是标题和真人联系卡片，右侧是可展开的问题列表，可选按主题分组。"
  },
  tags: ["faq", "accordion", "support", "fintech", "contact"],
  reference: {
    url: "https://linear.app/pricing",
    note: "Borrowed the split layout: heading column on the left, hairline-divided question list on the right. Questions, contact card and copy are our own."
  },
  defaultSkin: "mercury",
  defaultMode: "light"
};
