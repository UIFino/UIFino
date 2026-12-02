import { chatgptClient, claudeClient } from "./chat";
import {
  clineClient,
  devinDesktopClient,
  grokBuildClient,
  jetbrainsClient,
  vscodeClient,
  zedClient
} from "./editors";
import { claudeCodeClient, codexClient, geminiCliClient, opencodeClient } from "./terminal";
import type { McpClientSpec } from "./types";

export * from "./types";

/** Most used first; the connect page and the CLI both follow this order. */
export const MCP_CLIENTS: readonly McpClientSpec[] = [
  claudeCodeClient,
  grokBuildClient,
  vscodeClient,
  codexClient,
  claudeClient,
  chatgptClient,
  geminiCliClient,
  devinDesktopClient,
  clineClient,
  zedClient,
  opencodeClient,
  jetbrainsClient
];

export function findMcpClient(id: string): McpClientSpec | undefined {
  return MCP_CLIENTS.find((client) => client.id === id);
}

/** First project-scoped config file: the one a setup script can write without touching the home directory. */
export function projectConfigOf(client: McpClientSpec) {
  return client.configFiles.find((file) => file.scope === "project");
}
