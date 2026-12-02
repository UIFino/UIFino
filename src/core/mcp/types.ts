/**
 * Wire-level and tool-level contracts of the MCP server. The server is
 * hand-written and dependency-free: it is public, read-only, stateless and
 * tools-only, which leaves three methods to implement, and a framework would
 * cost more bundle and cold-start time than the code it replaces.
 */

export type JsonObject = Readonly<Record<string, unknown>>;

export type JsonRpcId = string | number;

export interface JsonRpcError {
  readonly code: number;
  readonly message: string;
  readonly data?: unknown;
}

export type McpContentBlock =
  | { readonly type: "text"; readonly text: string }
  | { readonly type: "image"; readonly data: string; readonly mimeType: string };

export interface McpToolResult {
  readonly content: readonly McpContentBlock[];
  readonly structuredContent?: JsonObject;
  readonly isError?: boolean;
}

export interface McpToolAnnotations {
  readonly readOnlyHint?: boolean;
  readonly destructiveHint?: boolean;
  readonly idempotentHint?: boolean;
  readonly openWorldHint?: boolean;
}

export interface McpToolDefinition<Context> {
  readonly name: string;
  readonly title: string;
  readonly description: string;
  readonly inputSchema: JsonObject;
  readonly outputSchema?: JsonObject;
  readonly annotations: McpToolAnnotations;
  execute(args: JsonObject, context: Context): McpToolResult | Promise<McpToolResult>;
}

export interface McpServerInfo {
  readonly name: string;
  readonly title: string;
  readonly version: string;
  readonly websiteUrl: string;
  readonly description: string;
}

export interface McpServerDefinition<Context> {
  readonly info: McpServerInfo;
  /** Usage guidance clients may place in the model's context. */
  readonly instructions: string;
  readonly tools: readonly McpToolDefinition<Context>[];
  /** Guidance for tool names that no longer exist, keyed by the retired name. */
  readonly retiredTools?: Readonly<Record<string, string>>;
}

export interface McpHttpRequest {
  readonly method: string;
  /** Case-insensitive header lookup. */
  header(name: string): string | null;
  /** Raw request body; only read for POST. */
  readonly body: string;
}

export type McpEra = "modern" | "legacy";

/** What the transport layer needs to log and meter one request. */
export interface McpCallSummary {
  readonly era?: McpEra;
  readonly protocolVersion?: string;
  readonly rpcMethod?: string;
  readonly toolName?: string;
  readonly clientName?: string;
  readonly outcome: "ok" | "tool_error" | "protocol_error" | "rejected";
  readonly errorCode?: number;
  /** Name of the error a tool threw, for server logs. Never sent to the client. */
  readonly detail?: string;
}

export interface McpHttpResponse {
  readonly status: number;
  readonly headers: Readonly<Record<string, string>>;
  readonly body: string | null;
  readonly summary: McpCallSummary;
}

export function textResult(text: string, extra: Partial<McpToolResult> = {}): McpToolResult {
  return { content: [{ type: "text", text }], ...extra };
}

/** A failed tool run. The message goes to the model so it can correct the call. */
export function errorResult(text: string): McpToolResult {
  return { content: [{ type: "text", text }], isError: true };
}
