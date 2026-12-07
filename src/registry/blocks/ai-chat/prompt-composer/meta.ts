import type { BlockMeta } from "../../types";

export const meta: BlockMeta = {
  name: "prompt-composer",
  category: "ai-chat",
  title: { en: "AI prompt composer", zh: "AI 对话输入框" },
  description: {
    en: "Focused prompt input with inline file pills, web search toggle, compact model selector and lightweight starter chips.",
    zh: "含附件胶囊、联网开关、紧凑模型选择与轻量快捷词的 AI 输入框，支持就绪、生成中、空态与附件超限四态。"
  },
  tags: ["ai-chat", "prompt", "composer", "attachments", "input"],
  reference: {
    url: "https://claude.ai",
    note: "Unified composer card with inline file chips, single-row toolbar and starter pills below"
  },
  defaultSkin: "claude",
  defaultMode: "light"
};
