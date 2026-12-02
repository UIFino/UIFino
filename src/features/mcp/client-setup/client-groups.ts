import { MCP_CLIENTS, type McpClientKind, type McpClientSpec } from "@/core/ai-delivery";

const KIND_ORDER: readonly McpClientKind[] = ["terminal", "editor", "chat"];

export interface ClientGroup {
  readonly kind: McpClientKind;
  readonly clients: readonly McpClientSpec[];
}

export const CLIENT_GROUPS: readonly ClientGroup[] = KIND_ORDER.map((kind) => ({
  kind,
  clients: MCP_CLIENTS.filter((client) => client.kind === kind)
})).filter((group) => group.clients.length > 0);

export const DEFAULT_CLIENT_ID = "claude-code";

export function findClient(id: string): McpClientSpec | undefined {
  return MCP_CLIENTS.find((client) => client.id === id) ?? MCP_CLIENTS[0];
}
