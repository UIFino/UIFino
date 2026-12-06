import type { BlockMeta } from "../../types";

export const meta: BlockMeta = {
  name: "prompt-composer",
  category: "ai-chat",
  title: { en: "Multimodal prompt composer", zh: "多模态指令输入台" },
  description: {
    en: "Multimodal prompt workbench with model selector, removable file attachment chips, citation mode switch, starter prompts and loading, empty and error states.",
    zh: "支持模型切换、附件胶囊管理、规范引注开关与快捷提示词的多模态指令输入台，含加载、空态与报错恢复四态。"
  },
  tags: ["ai-chat", "prompt", "composer", "attachments", "multimodal", "input"],
  reference: {
    url: "https://claude.ai",
    note: "Unified prompt surface with inline attachment pills, compact model picker and starter prompts below"
  },
  defaultSkin: "claude",
  defaultMode: "light"
};
