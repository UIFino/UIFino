import { claudeConnectorLink } from "./snippets";
import type { McpClientSpec } from "./types";

export const claudeClient: McpClientSpec = {
  id: "claude",
  name: "Claude",
  kind: "chat",
  installLink: claudeConnectorLink(),
  configFiles: [],
  uiSteps: {
    zh: [
      "打开 Customize → Connectors",
      "点 Add → Add custom connector",
      "填名称和地址，登录方式选 No sign-in",
      "回到对话，在连接器里启用 UIFino"
    ],
    en: [
      "Open Customize → Connectors",
      "Click Add → Add custom connector",
      "Enter the name and address, choose No sign-in",
      "Back in a chat, enable UIFino under connectors"
    ]
  },
  docsUrl: "https://claude.com/docs/connectors/custom/add-unlisted",
  note: {
    zh: "网页版和桌面版共用这一套；免费账号只能加一个自定义连接器。",
    en: "Works for claude.ai and the desktop app. Free accounts can add one custom connector."
  }
};

export const chatgptClient: McpClientSpec = {
  id: "chatgpt",
  name: "ChatGPT",
  kind: "chat",
  configFiles: [],
  uiSteps: {
    zh: [
      "打开 chatgpt.com/plugins",
      "点加号 → Add custom MCP server",
      "填名称和地址，认证方式选 No authentication",
      "点 Create as a plugin 并安装",
      "对话里输入 @ 选中它"
    ],
    en: [
      "Open chatgpt.com/plugins",
      "Click the plus button → Add custom MCP server",
      "Enter the name and address, choose No authentication",
      "Click Create as a plugin and install it",
      "In a chat, type @ and pick it"
    ]
  },
  docsUrl: "https://developers.openai.com/plugins/deploy/connect-chatgpt"
};
