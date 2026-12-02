import type { BlockMeta } from "../../types";

export const meta: BlockMeta = {
  name: "store-settings",
  category: "forms",
  title: { en: "Store settings", zh: "店铺设置" },
  description: {
    en: "Settings page for a small online shop: store details, currency and tax, shipping zones and order notifications, with a save bar that appears on change.",
    zh: "小型网店的设置页：店铺资料、币种与税费、配送区域、订单通知，有改动时出现保存栏。"
  },
  tags: ["settings", "form", "ecommerce", "shipping", "notifications", "save-bar"],
  defaultSkin: "medusa",
  defaultMode: "light"
};
