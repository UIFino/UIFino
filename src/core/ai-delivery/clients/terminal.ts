import { jsonConfig, SERVER, tomlConfig, URL_VALUE } from "./snippets";
import type { McpClientSpec } from "./types";

export const claudeCodeClient: McpClientSpec = {
  id: "claude-code",
  name: "Claude Code",
  kind: "terminal",
  command: `claude mcp add --transport http ${SERVER} ${URL_VALUE}`,
  configFiles: [
    jsonConfig(".mcp.json", "project", ["mcpServers"], { type: "http", url: URL_VALUE })
  ],
  verify: {
    zh: "在 Claude Code 里输入 /mcp，列表里应出现 uifino 且状态为已连接。",
    en: "Run /mcp inside Claude Code. uifino should be listed as connected."
  },
  skillDir: ".claude/skills",
  rulesFile: "CLAUDE.md",
  docsUrl: "https://code.claude.com/docs/en/mcp"
};

export const codexClient: McpClientSpec = {
  id: "codex",
  name: "Codex",
  kind: "terminal",
  command: `codex mcp add ${SERVER} --url ${URL_VALUE}`,
  configFiles: [
    tomlConfig(".codex/config.toml", "project"),
    tomlConfig("~/.codex/config.toml", "user")
  ],
  skillDir: ".agents/skills",
  rulesFile: "AGENTS.md",
  docsUrl: "https://learn.chatgpt.com/docs/extend/mcp?surface=cli",
  note: {
    zh: "项目级配置只在你信任过的项目里生效。",
    en: "The project-level file only applies to projects you have marked as trusted."
  }
};

export const geminiCliClient: McpClientSpec = {
  id: "gemini-cli",
  name: "Gemini CLI",
  kind: "terminal",
  command: `gemini mcp add --transport http ${SERVER} ${URL_VALUE}`,
  configFiles: [
    jsonConfig(".gemini/settings.json", "project", ["mcpServers"], { httpUrl: URL_VALUE }),
    jsonConfig("~/.gemini/settings.json", "user", ["mcpServers"], { httpUrl: URL_VALUE })
  ],
  skillDir: ".agents/skills",
  rulesFile: "GEMINI.md",
  docsUrl: "https://geminicli.com/docs/tools/mcp-server/",
  note: {
    zh: "地址要写在 httpUrl 里；写成 url 会被当成旧的 SSE 方式。",
    en: "The address goes in httpUrl. Gemini CLI treats a plain url as the legacy SSE transport."
  }
};

export const opencodeClient: McpClientSpec = {
  id: "opencode",
  name: "opencode",
  kind: "terminal",
  command: `opencode mcp add ${SERVER} --url ${URL_VALUE}`,
  configFiles: [
    jsonConfig(
      "opencode.json",
      "project",
      ["mcp", "servers"],
      { type: "remote", url: URL_VALUE, oauth: false },
      { $schema: "https://opencode.ai/config.json" }
    )
  ],
  skillDir: ".agents/skills",
  rulesFile: "AGENTS.md",
  docsUrl: "https://opencode.ai/docs/mcp-servers"
};
