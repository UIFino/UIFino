import type { BlockMeta } from "../../types";

export const meta: BlockMeta = {
  name: "command-palette",
  category: "command",
  title: { en: "Command palette", zh: "命令面板" },
  description: {
    en: "Keyboard-first ⌘K palette on shadcn Command: grouped results, shortcut keys, loading, empty and error states.",
    zh: "基于 shadcn Command 的 ⌘K 命令面板：分组结果、快捷键、加载 / 空结果 / 出错三种状态。"
  },
  tags: ["cmdk", "command", "search", "keyboard"],
  reference: { url: "https://www.raycast.com", note: "Footer with open / actions hints" },
  defaultSkin: "vercel",
  defaultMode: "dark"
};
