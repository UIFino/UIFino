import type { BlockMeta } from "../../types";

export const meta: BlockMeta = {
  name: "learning-empty",
  category: "empty",
  title: { en: "Course library empty states", zh: "课程库空状态" },
  description: {
    en: "First-run, no-results and offline views for a craft-learning course library, each with a next step.",
    zh: "手艺学习平台课程库的三种空状态：还没有课程、搜不到结果、离线同步失败，每种都给出下一步。"
  },
  tags: ["empty", "empty-state", "learning", "offline", "search"],
  defaultSkin: "claude",
  defaultMode: "light"
};
