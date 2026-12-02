import type { BlockMeta } from "../../types";

export const meta: BlockMeta = {
  name: "rolling-number",
  category: "counters",
  title: { en: "Rolling number", zh: "滚动数字" },
  description: {
    en: "A number whose digits roll like an odometer when the value changes, formatted with Intl for any locale or currency, with reduced-motion and screen reader support.",
    zh: "数值变化时每一位像里程表一样滚动，按地区和币种格式化，支持减弱动态与读屏。"
  },
  tags: ["counter", "number", "price", "odometer", "motion"],
  defaultSkin: "vercel",
  defaultMode: "light"
};
