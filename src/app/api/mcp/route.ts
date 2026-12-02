import { getCloudflareContext } from "@opennextjs/cloudflare";
import {
  type AiToolContext,
  buildUsageEvent,
  createMemoryRateLimiter,
  handleMcpRequest,
  type LoadedImage,
  MCP_CORS_HEADERS,
  MCP_RATE_LIMIT,
  MCP_SERVER,
  type McpHttpResponse,
  type RateLimiter
} from "@/core/mcp";
import { getAiAssetCatalog } from "@/registry/ai";

/**
 * Streamable HTTP endpoint of the MCP server. All protocol logic lives in
 * `@/core/mcp`; this file only adapts the platform: bindings, rate limiting,
 * image loading and the usage log.
 */

export const dynamic = "force-dynamic";

interface AssetFetcher {
  fetch(input: string): Promise<Response>;
}

interface McpBindings {
  readonly MCP_RATE_LIMITER?: RateLimiter;
  readonly ASSETS?: AssetFetcher;
}

const RATE_LIMIT_ERROR_CODE = -32000;
const ASSET_ORIGIN = "https://assets.local";

const fallbackLimiter = createMemoryRateLimiter({
  limit: MCP_RATE_LIMIT.limit,
  periodMs: MCP_RATE_LIMIT.periodSeconds * 1000
});

/** Platform bindings exist on Cloudflare only; `next dev` and tests run without them. */
function readBindings(): McpBindings {
  try {
    return getCloudflareContext().env as unknown as McpBindings;
  } catch {
    return {};
  }
}

function callerKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return request.headers.get("cf-connecting-ip") ?? forwarded ?? "anonymous";
}

function createImageLoader(request: Request, bindings: McpBindings) {
  return async (path: string): Promise<LoadedImage | undefined> => {
    try {
      const response = bindings.ASSETS
        ? await bindings.ASSETS.fetch(`${ASSET_ORIGIN}${path}`)
        : await fetch(new URL(path, request.url));
      if (!response.ok) {
        return undefined;
      }
      const buffer = Buffer.from(await response.arrayBuffer());
      return {
        data: buffer.toString("base64"),
        mimeType: response.headers.get("content-type")?.split(";")[0] ?? "image/jpeg",
        bytes: buffer.byteLength
      };
    } catch {
      return undefined;
    }
  };
}

function toResponse(result: McpHttpResponse): Response {
  return new Response(result.body, { status: result.status, headers: result.headers });
}

function rateLimited(): Response {
  return new Response(
    JSON.stringify({
      jsonrpc: "2.0",
      error: {
        code: RATE_LIMIT_ERROR_CODE,
        message: `Rate limit exceeded: ${MCP_RATE_LIMIT.limit} requests per minute. Wait and retry.`
      }
    }),
    {
      status: 429,
      headers: {
        ...MCP_CORS_HEADERS,
        "Content-Type": "application/json",
        "Retry-After": String(MCP_RATE_LIMIT.periodSeconds)
      }
    }
  );
}

function readToolArguments(body: string): unknown {
  try {
    const parsed = JSON.parse(body) as { params?: { arguments?: unknown } };
    return parsed.params?.arguments;
  } catch {
    return undefined;
  }
}

function logUsage(result: McpHttpResponse, request: Request, body: string, startedAt: number) {
  if (process.env.NODE_ENV === "test" || !result.summary.rpcMethod) {
    return;
  }
  console.log(
    buildUsageEvent(result.summary, {
      status: result.status,
      bytes: result.body?.length ?? 0,
      durationMs: Date.now() - startedAt,
      userAgent: request.headers.get("user-agent"),
      toolArguments: result.summary.toolName ? readToolArguments(body) : undefined
    })
  );
}

async function serve(request: Request): Promise<Response> {
  const startedAt = Date.now();
  const bindings = readBindings();

  if (request.method === "POST") {
    const limiter = bindings.MCP_RATE_LIMITER ?? fallbackLimiter;
    const { success } = await limiter.limit({ key: callerKey(request) });
    if (!success) {
      return rateLimited();
    }
  }

  const body = request.method === "POST" ? await request.text() : "";
  const context: AiToolContext = {
    catalog: getAiAssetCatalog(),
    loadImage: createImageLoader(request, bindings)
  };
  const result = await handleMcpRequest(
    { method: request.method, header: (name) => request.headers.get(name), body },
    MCP_SERVER,
    context
  );
  logUsage(result, request, body, startedAt);
  return toResponse(result);
}

export async function POST(request: Request) {
  return serve(request);
}

export async function OPTIONS(request: Request) {
  return serve(request);
}

export async function DELETE(request: Request) {
  return serve(request);
}

/**
 * MCP clients probe GET for an event stream and expect 405. A person opening
 * the endpoint in a browser is sent to the setup page instead.
 */
export async function GET(request: Request) {
  if (request.headers.get("accept")?.includes("text/html")) {
    return Response.redirect(new URL("/mcp", request.url), 303);
  }
  return serve(request);
}
