import {
  grokBuildInstallLink,
  jsonConfig,
  SERVER,
  URL_VALUE,
  vscodeInstallLink
} from "./snippets";
import type { McpClientSpec } from "./types";

export const grokBuildClient: McpClientSpec = {
  id: "grok-build",
  name: "Grok Build",
  formerName: "Cursor",
  kind: "editor",
  installLink: grokBuildInstallLink(),
  command: `grok mcp add --transport http ${SERVER} ${URL_VALUE}`,
  configFiles: [
    jsonConfig(".cursor/mcp.json", "project", ["mcpServers"], { url: URL_VALUE }),
    jsonConfig("~/.cursor/mcp.json", "user", ["mcpServers"], { url: URL_VALUE })
  ],
  skillDir: ".agents/skills",
  rulesFile: "AGENTS.md",
  docsUrl: "https://docs.grok.com/build/agents-window/mcp",
  note: {
    zh: "改名后配置目录仍是 .cursor，一键链接也仍用 cursor:// 开头。",
    en: "The config folder is still .cursor after the rename, and the one-click link still starts with cursor://."
  }
};

export const vscodeClient: McpClientSpec = {
  id: "vscode",
  name: "VS Code",
  kind: "editor",
  installLink: vscodeInstallLink(),
  command: `code --add-mcp '${JSON.stringify({ name: SERVER, type: "http", url: URL_VALUE })}'`,
  configFiles: [
    jsonConfig(".mcp.json", "project", ["mcpServers"], { type: "http", url: URL_VALUE }),
    jsonConfig(".vscode/mcp.json", "project", ["servers"], { type: "http", url: URL_VALUE })
  ],
  skillDir: ".github/skills",
  rulesFile: "AGENTS.md",
  docsUrl: "https://code.visualstudio.com/docs/agents/reference/mcp-configuration",
  note: {
    zh: ".mcp.json 是现在推荐的写法，和 Claude Code 共用同一个文件；.vscode/mcp.json 是旧写法。",
    en: ".mcp.json is the current format and is shared with Claude Code. .vscode/mcp.json is the older one."
  }
};

export const devinDesktopClient: McpClientSpec = {
  id: "devin-desktop",
  name: "Devin Desktop",
  formerName: "Windsurf",
  kind: "editor",
  command: `devin mcp add ${SERVER} ${URL_VALUE}`,
  configFiles: [
    jsonConfig(".devin/mcp_config.json", "project", ["mcpServers"], {
      url: URL_VALUE,
      transport: "http"
    })
  ],
  uiSteps: {
    zh: ["打开 Customize", "进入 MCPs", "添加服务并填入上面的地址"],
    en: ["Open Customize", "Go to MCPs", "Add a server and paste the address above"]
  },
  skillDir: ".agents/skills",
  rulesFile: "AGENTS.md",
  docsUrl: "https://docs.devin.ai/desktop/devin-desktop-faq",
  note: {
    zh: "官方文档里配置文件的位置有几种说法，以应用内的 MCP 面板为准。",
    en: "The vendor docs name several config locations. The in-app MCP panel is the reliable route."
  }
};

export const clineClient: McpClientSpec = {
  id: "cline",
  name: "Cline",
  kind: "editor",
  configFiles: [
    jsonConfig("~/.cline/data/settings/cline_mcp_settings.json", "user", ["mcpServers"], {
      type: "streamableHttp",
      url: URL_VALUE,
      disabled: false,
      autoApprove: []
    })
  ],
  uiSteps: {
    zh: ["点 MCP Servers 图标", "切到 Remote Servers", "填名称和地址，传输方式选 Streamable HTTP", "点 Add Server"],
    en: [
      "Click the MCP Servers icon",
      "Open Remote Servers",
      "Enter the name and address, pick Streamable HTTP",
      "Click Add Server"
    ]
  },
  skillDir: ".claude/skills",
  rulesFile: "AGENTS.md",
  docsUrl: "https://docs.cline.bot/mcp/connecting-to-a-remote-server"
};

export const zedClient: McpClientSpec = {
  id: "zed",
  name: "Zed",
  kind: "editor",
  configFiles: [
    jsonConfig("settings.json", "user", ["context_servers"], { url: URL_VALUE })
  ],
  uiSteps: {
    zh: ["运行命令 zed: open settings", "把下面的内容并入 settings.json"],
    en: ["Run the command zed: open settings", "Merge the snippet below into settings.json"]
  },
  skillDir: ".agents/skills",
  rulesFile: "AGENTS.md",
  docsUrl: "https://zed.dev/docs/ai/mcp"
};

export const jetbrainsClient: McpClientSpec = {
  id: "jetbrains",
  name: "JetBrains",
  kind: "editor",
  configFiles: [
    jsonConfig(".junie/mcp/mcp.json", "project", ["mcpServers"], { url: URL_VALUE })
  ],
  uiSteps: {
    zh: [
      "Junie 读取上面的项目文件",
      "AI Assistant：Settings → Tools → AI Assistant → Model Context Protocol (MCP)",
      "点 Add，连接方式选 HTTP，粘贴同样的 JSON"
    ],
    en: [
      "Junie reads the project file above",
      "AI Assistant: Settings → Tools → AI Assistant → Model Context Protocol (MCP)",
      "Click Add, choose HTTP and paste the same JSON"
    ]
  },
  skillDir: ".junie/skills",
  rulesFile: "AGENTS.md",
  docsUrl: "https://www.jetbrains.com/help/ai-assistant/configure-an-mcp-server.html"
};
