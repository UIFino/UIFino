import type { ComponentAssetMeta } from "@/core/codegen";
import { AiChatAgentThreadDemo } from "./demo";
import { filesSource as aiChatAgentThreadFiles } from "./source";

export const aiChatAgentThreadMeta: ComponentAssetMeta = {
  id: "ai-chat-agent-thread",
  name: "Agent Tool-Call Thread",
  nameZh: "智能体工具调用对话流",
  subcat: "Agent UI",
  layout: "auth-card",
  archetype: "ai-chat-thread",
  tags: ["ai", "chat", "agent", "streaming", "tool-call", "prompt"],
  descEn:
    "Interactive AI agent conversation thread featuring collapsible reasoning traces, expandable tool-call logs, copyable code artifacts, and a docked multimodal prompt composer.",
  descZh:
    "内置思考折叠块、可展开工具执行日志行、一键复制代码产物卡与吸底多模态输入台的智能体对话流，完备支持加载、空会话与报错重试三态。",
  contract: [
    "Keep the multimodal prompt composer anchored at the bottom without obscuring the latest messages.",
    "Render tool-call JSON payloads and code artifacts in monospace containers with horizontal scroll.",
    "Expose explicit loading skeleton, empty quick-prompt, and error-retry states via the status prop.",
    "Ensure collapsible reasoning and tool disclosure triggers carry aria-expanded and keyboard focus rings."
  ],
  contractZh: [
    "底部多模态指令输入台保持固定吸底，不遮挡最新流式输出的对话消息。",
    "工具执行输出与代码产物统一放入等宽容器并开启横向滚动，避免长代码行撑破布局。",
    "通过状态属性完整覆盖骨架加载、空会话快捷启动与连接中断重试三种真实业务边界。",
    "思考折叠块与工具展开行均具备语义化展开状态（aria-expanded）与清晰键盘焦点环。"
  ],
  DemoComponent: AiChatAgentThreadDemo,
  filesSource: aiChatAgentThreadFiles,
  dependencies: ["lucide-react"],
  propsSpec: [
    {
      name: "title",
      type: "string",
      defaultValue: "required",
      descEn: "Session title displayed in the thread header.",
      descZh: "对话流顶栏展示的会话标题。"
    },
    {
      name: "modelLabel",
      type: "string",
      defaultValue: "undefined",
      descEn: "Optional model identifier pill rendered on the top right.",
      descZh: "顶栏右侧展示的当前模型标识徽章。"
    },
    {
      name: "messages",
      type: "readonly AgentMessage[]",
      defaultValue: "required",
      descEn: "Ordered conversation entries with optional reasoning steps, tool calls, and code artifacts.",
      descZh: "按时间排序的对话记录数组，支持携带思考步骤、工具调用与代码产物。"
    },
    {
      name: "status",
      type: '"ready" | "loading" | "empty" | "error"',
      defaultValue: '"ready"',
      descEn: "Controls normal thread rendering, loading skeleton, empty starter prompts, or error recovery.",
      descZh: "控制对话流的正常渲染、加载骨架、空会话或报错恢复状态。"
    },
    {
      name: "quickPrompts",
      type: "readonly AgentQuickPrompt[]",
      defaultValue: "[]",
      descEn: "Suggested starter prompt chips displayed when status is empty.",
      descZh: "空会话状态下展示的可点击快捷指令卡片。"
    },
    {
      name: "attachments",
      type: "readonly string[]",
      defaultValue: "[]",
      descEn: "Context file chips displayed above the composer input.",
      descZh: "输入框上方已关联的上下文文件胶囊列表。"
    },
    {
      name: "onSendMessage",
      type: "(prompt: string) => void",
      defaultValue: "undefined",
      descEn: "Callback fired when the user submits a prompt or clicks a starter chip.",
      descZh: "用户提交指令或点击快捷提示词时触发的回调。"
    },
    {
      name: "onRetry",
      type: "() => void",
      defaultValue: "undefined",
      descEn: "Recovery callback wired to the retry button in error state.",
      descZh: "报错状态下点击重新连接按钮时触发的恢复回调。"
    },
    {
      name: "compact",
      type: "boolean",
      defaultValue: "false",
      descEn: "Condensed card preview layout for gallery thumbnails.",
      descZh: "紧凑预览布局，适配画廊缩略图卡片。"
    }
  ]
};
