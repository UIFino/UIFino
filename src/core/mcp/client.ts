import { estimateTokens } from "@/core/ai-delivery/budget";
import type { McpContentBlock } from "./types";
import { META_KEYS, MODERN_PROTOCOL_VERSION } from "./versions";

/**
 * Minimal browser-side MCP client for the live sandbox on the connect page. It
 * speaks the stateless revision, so one POST per call is all there is.
 */

export interface McpToolCallOutcome {
  readonly ok: boolean;
  /** Text blocks joined; exactly what a model would read. */
  readonly text: string;
  readonly images: readonly { readonly src: string; readonly mimeType: string }[];
  readonly structured?: Readonly<Record<string, unknown>>;
  /** Size of the whole HTTP response body. */
  readonly bytes: number;
  /** Estimated tokens of the text a model receives. */
  readonly tokens: number;
  readonly durationMs: number;
  readonly status: number;
}

interface RpcEnvelope {
  readonly result?: {
    readonly content?: readonly McpContentBlock[];
    readonly structuredContent?: Readonly<Record<string, unknown>>;
    readonly isError?: boolean;
  };
  readonly error?: { readonly code: number; readonly message: string };
}

export async function callMcpTool(
  endpoint: string,
  name: string,
  args: Readonly<Record<string, unknown>> = {},
  signal?: AbortSignal
): Promise<McpToolCallOutcome> {
  const startedAt = performance.now();
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json, text/event-stream",
      "MCP-Protocol-Version": MODERN_PROTOCOL_VERSION,
      "Mcp-Method": "tools/call",
      "Mcp-Name": name
    },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      method: "tools/call",
      params: {
        name,
        arguments: args,
        _meta: {
          [META_KEYS.protocolVersion]: MODERN_PROTOCOL_VERSION,
          [META_KEYS.clientInfo]: { name: "uifino-sandbox", version: "1" },
          [META_KEYS.clientCapabilities]: {}
        }
      }
    }),
    ...(signal ? { signal } : {})
  });

  const raw = await response.text();
  const durationMs = performance.now() - startedAt;
  let envelope: RpcEnvelope = {};
  try {
    envelope = JSON.parse(raw) as RpcEnvelope;
  } catch {
    envelope = { error: { code: response.status, message: raw.slice(0, 200) } };
  }

  const blocks = envelope.result?.content ?? [];
  const text = envelope.error
    ? envelope.error.message
    : blocks
        .filter((block): block is Extract<McpContentBlock, { type: "text" }> => block.type === "text")
        .map((block) => block.text)
        .join("\n");
  const images = blocks
    .filter((block): block is Extract<McpContentBlock, { type: "image" }> => block.type === "image")
    .map((block) => ({ src: `data:${block.mimeType};base64,${block.data}`, mimeType: block.mimeType }));

  return {
    ok: response.ok && !envelope.error && envelope.result?.isError !== true,
    text,
    images,
    ...(envelope.result?.structuredContent ? { structured: envelope.result.structuredContent } : {}),
    bytes: new TextEncoder().encode(raw).byteLength,
    tokens: estimateTokens(text),
    durationMs,
    status: response.status
  };
}
