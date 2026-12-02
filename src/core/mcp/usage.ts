import { isAssetKind, parseAssetRef } from "@/core/ai-delivery";
import type { JsonObject, McpCallSummary } from "./types";

/**
 * One line per MCP request, written to the platform log. It answers "which
 * tool, which asset, which client, how big, how slow" and nothing else: search
 * text and any other free-form argument never leave the request.
 */
export interface McpUsageEvent {
  readonly event: "mcp_request";
  readonly era: string;
  readonly protocolVersion: string;
  readonly method: string;
  readonly tool: string;
  readonly client: string;
  readonly assetKind: string;
  readonly assetId: string;
  readonly outcome: McpCallSummary["outcome"];
  readonly errorCode: number;
  readonly status: number;
  readonly bytes: number;
  readonly durationMs: number;
  readonly detail?: string;
}

const CLIENT_SIGNATURES: readonly (readonly [RegExp, string])[] = [
  [/claude-code|claude code/i, "claude-code"],
  [/claude/i, "claude"],
  [/grok/i, "grok-build"],
  [/cursor/i, "cursor"],
  [/vscode|visual studio code|copilot/i, "vscode"],
  [/codex/i, "codex"],
  [/gemini/i, "gemini-cli"],
  [/devin|windsurf|codeium/i, "devin"],
  [/cline/i, "cline"],
  [/chatgpt|openai/i, "chatgpt"],
  [/zed/i, "zed"],
  [/opencode/i, "opencode"],
  [/junie|jetbrains|intellij/i, "jetbrains"],
  [/inspector/i, "mcp-inspector"],
  [/conformance/i, "mcp-conformance"]
];

/** Folds client names and user agents into a small, stable set of labels. */
export function classifyClient(clientName: string | undefined, userAgent: string | null): string {
  for (const candidate of [clientName, userAgent ?? undefined]) {
    if (!candidate) {
      continue;
    }
    const match = CLIENT_SIGNATURES.find(([pattern]) => pattern.test(candidate));
    if (match) {
      return match[1];
    }
  }
  return clientName ? "other-named" : "unknown";
}

/** Which asset a tool call touched, taken from the `ref` argument only. */
export function readAssetTarget(args: unknown): { kind: string; id: string } {
  const ref =
    typeof args === "object" && args !== null && "ref" in args ? (args as JsonObject).ref : undefined;
  if (typeof ref !== "string" || ref.length === 0 || ref.length > 120) {
    return { kind: "", id: "" };
  }
  const parsed = parseAssetRef(ref);
  const id = /^[a-z0-9][a-z0-9._-]{0,80}$/i.test(parsed.id) ? parsed.id : "";
  return { kind: isAssetKind(parsed.kind) ? parsed.kind : "", id };
}

export interface UsageMeasurements {
  readonly status: number;
  readonly bytes: number;
  readonly durationMs: number;
  readonly userAgent: string | null;
  readonly toolArguments?: unknown;
}

export function buildUsageEvent(summary: McpCallSummary, measured: UsageMeasurements): McpUsageEvent {
  const target = readAssetTarget(measured.toolArguments);
  return {
    event: "mcp_request",
    era: summary.era ?? "",
    protocolVersion: summary.protocolVersion ?? "",
    method: summary.rpcMethod ?? "",
    tool: summary.toolName ?? "",
    client: classifyClient(summary.clientName, measured.userAgent),
    assetKind: target.kind,
    assetId: target.id,
    outcome: summary.outcome,
    errorCode: summary.errorCode ?? 0,
    status: measured.status,
    bytes: measured.bytes,
    durationMs: Math.round(measured.durationMs),
    ...(summary.detail ? { detail: summary.detail.slice(0, 300) } : {})
  };
}

export interface RateLimiter {
  limit(input: { readonly key: string }): Promise<{ readonly success: boolean }>;
}

export interface MemoryRateLimiterOptions {
  readonly limit: number;
  readonly periodMs: number;
  readonly now?: () => number;
  /** Upper bound on tracked keys so a flood of distinct keys cannot grow memory. */
  readonly maxKeys?: number;
}

/**
 * Fixed-window limiter kept in instance memory. It is the fallback for
 * environments without the platform rate-limit binding (local dev, tests) and
 * only protects one server instance.
 */
export function createMemoryRateLimiter(options: MemoryRateLimiterOptions): RateLimiter {
  const now = options.now ?? Date.now;
  const maxKeys = options.maxKeys ?? 5000;
  const windows = new Map<string, { start: number; count: number }>();

  return {
    async limit({ key }) {
      const current = now();
      const window = windows.get(key);
      if (!window || current - window.start >= options.periodMs) {
        if (windows.size >= maxKeys) {
          windows.clear();
        }
        windows.set(key, { start: current, count: 1 });
        return { success: true };
      }
      if (window.count >= options.limit) {
        return { success: false };
      }
      window.count += 1;
      return { success: true };
    }
  };
}

/** Requests per minute allowed for one caller. Mirrors the binding in wrangler.jsonc. */
export const MCP_RATE_LIMIT = { limit: 240, periodSeconds: 60 } as const;
