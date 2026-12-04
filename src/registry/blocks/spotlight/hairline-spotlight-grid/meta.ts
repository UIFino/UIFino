import type { BlockMeta } from "../../types";

export const meta: BlockMeta = {
  name: "hairline-spotlight-grid",
  category: "spotlight",
  title: { en: "Hairline spotlight grid", zh: "细框邻近聚光网格" },
  description: {
    en: "Interactive tile grid where pointer proximity illuminates nearby 1px borders across shared coordinates, remaining crisp when idle or under reduced motion.",
    zh: "共享网格坐标系照亮指针邻近卡片的 1px 细边框与极淡表面，闲置或减弱动态下保持清晰规整。"
  },
  tags: ["spotlight", "proximity", "border", "grid", "hover", "motion"],
  reference: { url: "https://www.raycast.com", note: "Shared-coordinate hairline proximity highlight across adjacent tiles" },
  defaultSkin: "linear",
  defaultMode: "dark"
};
