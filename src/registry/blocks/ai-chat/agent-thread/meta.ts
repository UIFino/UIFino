import type { BlockMeta } from "../../types";

export const meta: BlockMeta = {
  name: "agent-thread",
  category: "ai-chat",
  title: { en: "Agent thread", zh: "智能体对话流" },
  description: {
    en: "Agent conversation with collapsible reasoning, expandable tool calls, copyable code results and a docked composer. Loading, empty and error states included.",
    zh: "智能体对话流：可折叠的思考过程、可展开的工具调用、可复制的代码结果和吸底输入框，含加载、空会话、出错三种状态。"
  },
  tags: ["ai", "chat", "agent", "tool-call", "composer"]
};
