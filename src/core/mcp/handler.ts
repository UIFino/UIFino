import type {
  JsonObject,
  JsonRpcError,
  JsonRpcId,
  McpCallSummary,
  McpEra,
  McpHttpRequest,
  McpHttpResponse,
  McpServerDefinition,
  McpToolDefinition,
  McpToolResult
} from "./types";
import {
  isLegacyVersion,
  LATEST_LEGACY_VERSION,
  LEGACY_FALLBACK_VERSION,
  LIST_TTL_MS,
  META_KEYS,
  MODERN_PROTOCOL_VERSION,
  RPC_ERROR,
  SUPPORTED_PROTOCOL_VERSIONS,
  supportsStructuredOutput
} from "./versions";

export const MCP_CORS_HEADERS: Readonly<Record<string, string>> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, GET, DELETE, OPTIONS",
  "Access-Control-Allow-Headers":
    "Content-Type, Accept, Authorization, MCP-Protocol-Version, Mcp-Method, Mcp-Name, Mcp-Session-Id, Last-Event-ID",
  "Access-Control-Max-Age": "86400"
};

const JSON_HEADERS: Readonly<Record<string, string>> = {
  ...MCP_CORS_HEADERS,
  "Content-Type": "application/json",
  "Cache-Control": "no-store"
};

const BASE64_SENTINEL = /^=\?base64\?(.*)\?=$/;

function isObject(value: unknown): value is JsonObject {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function asObject(value: unknown): JsonObject {
  return isObject(value) ? value : {};
}

function isRpcId(value: unknown): value is JsonRpcId {
  return typeof value === "string" || (typeof value === "number" && Number.isFinite(value));
}

/** `Mcp-Name` carries non-ASCII values as `=?base64?…?=`. */
function decodeHeaderValue(value: string): string {
  const match = BASE64_SENTINEL.exec(value);
  if (!match) {
    return value;
  }
  try {
    const binary = atob(match[1] ?? "");
    return new TextDecoder().decode(Uint8Array.from(binary, (char) => char.charCodeAt(0)));
  } catch {
    return value;
  }
}

function respond(
  status: number,
  payload: JsonObject | null,
  summary: McpCallSummary,
  extraHeaders: Readonly<Record<string, string>> = {}
): McpHttpResponse {
  return {
    status,
    headers: payload === null ? { ...MCP_CORS_HEADERS, ...extraHeaders } : { ...JSON_HEADERS, ...extraHeaders },
    body: payload === null ? null : JSON.stringify(payload),
    summary
  };
}

function rpcError(
  status: number,
  id: JsonRpcId | null,
  error: JsonRpcError,
  summary: Omit<McpCallSummary, "outcome" | "errorCode">
): McpHttpResponse {
  return respond(
    status,
    { jsonrpc: "2.0", ...(id === null ? {} : { id }), error },
    { ...summary, outcome: status === 200 ? "protocol_error" : "rejected", errorCode: error.code }
  );
}

function describeTool<Context>(tool: McpToolDefinition<Context>, version: string): JsonObject {
  const structured = supportsStructuredOutput(version);
  return {
    name: tool.name,
    ...(structured ? { title: tool.title } : {}),
    description: tool.description,
    inputSchema: tool.inputSchema,
    ...(structured && tool.outputSchema ? { outputSchema: tool.outputSchema } : {}),
    annotations: { title: tool.title, ...tool.annotations }
  };
}

function serializeToolResult(result: McpToolResult, version: string): JsonObject {
  return {
    content: result.content,
    ...(result.structuredContent && supportsStructuredOutput(version)
      ? { structuredContent: result.structuredContent }
      : {}),
    ...(result.isError ? { isError: true } : {})
  };
}

interface CallContext<Context> {
  readonly server: McpServerDefinition<Context>;
  readonly context: Context;
  readonly id: JsonRpcId;
  readonly params: JsonObject;
  readonly version: string;
  readonly era: McpEra;
  readonly clientName?: string;
}

function baseSummary<Context>(call: CallContext<Context>, rpcMethod: string) {
  return {
    era: call.era,
    protocolVersion: call.version,
    rpcMethod,
    ...(call.clientName ? { clientName: call.clientName } : {})
  };
}

/** Fields the modern revision adds to every result. */
function modernEnvelope<Context>(call: CallContext<Context>, cacheable: boolean): JsonObject {
  if (call.era !== "modern") {
    return {};
  }
  return {
    resultType: "complete",
    ...(cacheable ? { ttlMs: LIST_TTL_MS, cacheScope: "public" } : {}),
    _meta: { [META_KEYS.serverInfo]: call.server.info }
  };
}

function ok<Context>(
  call: CallContext<Context>,
  rpcMethod: string,
  result: JsonObject,
  extra: Partial<McpCallSummary> = {}
): McpHttpResponse {
  return respond(
    200,
    { jsonrpc: "2.0", id: call.id, result },
    { ...baseSummary(call, rpcMethod), outcome: "ok", ...extra }
  );
}

function listTools<Context>(call: CallContext<Context>): McpHttpResponse {
  const cursor = call.params.cursor;
  if (typeof cursor === "string" && cursor.length > 0) {
    return rpcError(
      200,
      call.id,
      { code: RPC_ERROR.invalidParams, message: `Invalid cursor: the tool list has a single page.` },
      baseSummary(call, "tools/list")
    );
  }
  return ok(call, "tools/list", {
    tools: call.server.tools.map((tool) => describeTool(tool, call.version)),
    ...modernEnvelope(call, true)
  });
}

async function callTool<Context>(call: CallContext<Context>): Promise<McpHttpResponse> {
  const name = call.params.name;
  const summary = {
    ...baseSummary(call, "tools/call"),
    ...(typeof name === "string" ? { toolName: name } : {})
  };
  if (typeof name !== "string" || name.length === 0) {
    return rpcError(
      200,
      call.id,
      { code: RPC_ERROR.invalidParams, message: "tools/call requires params.name." },
      summary
    );
  }

  const tool = call.server.tools.find((candidate) => candidate.name === name);
  if (!tool) {
    const hint = call.server.retiredTools?.[name];
    const available = call.server.tools.map((candidate) => candidate.name).join(", ");
    return rpcError(
      200,
      call.id,
      {
        code: RPC_ERROR.invalidParams,
        message: hint
          ? `Unknown tool: ${name}. It was retired. ${hint}`
          : `Unknown tool: ${name}. Available tools: ${available}.`
      },
      summary
    );
  }

  const rawArguments = call.params.arguments;
  if (rawArguments !== undefined && !isObject(rawArguments)) {
    return rpcError(
      200,
      call.id,
      { code: RPC_ERROR.invalidParams, message: "params.arguments must be an object." },
      summary
    );
  }

  let result: McpToolResult;
  let failure: string | undefined;
  try {
    result = await tool.execute(asObject(rawArguments), call.context);
  } catch (error) {
    failure = error instanceof Error ? error.name : "UnknownError";
    result = {
      content: [
        {
          type: "text",
          text: `${name} failed unexpectedly. Retry once; if it fails again, continue without this tool and tell the user.`
        }
      ],
      isError: true
    };
  }

  return respond(
    200,
    {
      jsonrpc: "2.0",
      id: call.id,
      result: { ...serializeToolResult(result, call.version), ...modernEnvelope(call, false) }
    },
    {
      ...summary,
      outcome: result.isError ? "tool_error" : "ok",
      ...(failure ? { detail: failure } : {})
    }
  );
}

function initialize<Context>(
  server: McpServerDefinition<Context>,
  id: JsonRpcId,
  params: JsonObject
): McpHttpResponse {
  const requested = params.protocolVersion;
  const version = isLegacyVersion(typeof requested === "string" ? requested : null)
    ? (requested as string)
    : LATEST_LEGACY_VERSION;
  const clientName = asObject(params.clientInfo).name;
  return respond(
    200,
    {
      jsonrpc: "2.0",
      id,
      result: {
        protocolVersion: version,
        capabilities: { tools: { listChanged: false } },
        serverInfo: server.info,
        instructions: server.instructions
      }
    },
    {
      era: "legacy",
      protocolVersion: version,
      rpcMethod: "initialize",
      ...(typeof clientName === "string" ? { clientName } : {}),
      outcome: "ok"
    }
  );
}

function discover<Context>(call: CallContext<Context>): McpHttpResponse {
  return ok(call, "server/discover", {
    supportedVersions: [MODERN_PROTOCOL_VERSION],
    capabilities: { tools: {} },
    instructions: call.server.instructions,
    ...modernEnvelope(call, true)
  });
}

function unsupportedVersion(id: JsonRpcId | null, requested: string): McpHttpResponse {
  return rpcError(
    400,
    id,
    {
      code: RPC_ERROR.unsupportedProtocolVersion,
      message: "Unsupported protocol version",
      data: { supported: SUPPORTED_PROTOCOL_VERSIONS, requested }
    },
    { protocolVersion: requested }
  );
}

function headerMismatch(id: JsonRpcId, message: string, rpcMethod: string): McpHttpResponse {
  return rpcError(
    400,
    id,
    { code: RPC_ERROR.headerMismatch, message: `Header mismatch: ${message}` },
    { era: "modern", protocolVersion: MODERN_PROTOCOL_VERSION, rpcMethod }
  );
}

/** Per-request validation the stateless revision requires before any work is done. */
function validateModern(
  request: McpHttpRequest,
  id: JsonRpcId,
  method: string,
  params: JsonObject
): McpHttpResponse | undefined {
  const headerVersion = request.header("mcp-protocol-version");
  const meta = asObject(params._meta);
  const bodyVersion = meta[META_KEYS.protocolVersion];

  if (headerVersion === null) {
    return headerMismatch(id, "the MCP-Protocol-Version header is missing", method);
  }
  if (headerVersion !== MODERN_PROTOCOL_VERSION) {
    return SUPPORTED_PROTOCOL_VERSIONS.includes(headerVersion)
      ? headerMismatch(
          id,
          `MCP-Protocol-Version '${headerVersion}' does not use per-request _meta; send ${MODERN_PROTOCOL_VERSION} or drop the _meta version`,
          method
        )
      : unsupportedVersion(id, headerVersion);
  }
  if (typeof bodyVersion !== "string" || !isObject(meta[META_KEYS.clientCapabilities])) {
    return rpcError(
      400,
      id,
      {
        code: RPC_ERROR.invalidParams,
        message: `params._meta must carry "${META_KEYS.protocolVersion}" and "${META_KEYS.clientCapabilities}".`
      },
      { era: "modern", protocolVersion: MODERN_PROTOCOL_VERSION, rpcMethod: method }
    );
  }
  if (bodyVersion !== headerVersion) {
    return headerMismatch(
      id,
      `MCP-Protocol-Version header value '${headerVersion}' does not match body value '${bodyVersion}'`,
      method
    );
  }

  const headerMethod = request.header("mcp-method");
  if (headerMethod === null) {
    return headerMismatch(id, "the Mcp-Method header is missing", method);
  }
  if (headerMethod !== method) {
    return headerMismatch(
      id,
      `Mcp-Method header value '${headerMethod}' does not match body value '${method}'`,
      method
    );
  }

  if (method === "tools/call") {
    const headerName = request.header("mcp-name");
    const bodyName = typeof params.name === "string" ? params.name : "";
    if (headerName === null) {
      return headerMismatch(id, "the Mcp-Name header is missing", method);
    }
    if (decodeHeaderValue(headerName) !== bodyName) {
      return headerMismatch(
        id,
        `Mcp-Name header value '${decodeHeaderValue(headerName)}' does not match body value '${bodyName}'`,
        method
      );
    }
  }
  return undefined;
}

function methodNotAllowed(): McpHttpResponse {
  return respond(
    405,
    {
      jsonrpc: "2.0",
      error: {
        code: RPC_ERROR.invalidRequest,
        message: "This endpoint answers POST only. It offers no event stream and keeps no session."
      }
    },
    { outcome: "rejected", errorCode: RPC_ERROR.invalidRequest },
    { Allow: "POST, OPTIONS" }
  );
}

/**
 * Serves one HTTP exchange of the MCP endpoint. Pure with respect to the
 * transport: the route adapts the platform request, applies rate limiting and
 * logs the returned summary.
 */
export async function handleMcpRequest<Context>(
  request: McpHttpRequest,
  server: McpServerDefinition<Context>,
  context: Context
): Promise<McpHttpResponse> {
  const httpMethod = request.method.toUpperCase();
  if (httpMethod === "OPTIONS") {
    return respond(204, null, { outcome: "ok" });
  }
  if (httpMethod !== "POST") {
    return methodNotAllowed();
  }

  let message: unknown;
  try {
    message = JSON.parse(request.body);
  } catch {
    return rpcError(400, null, { code: RPC_ERROR.parse, message: "Parse error: invalid JSON." }, {});
  }
  if (!isObject(message)) {
    return rpcError(
      400,
      null,
      {
        code: RPC_ERROR.invalidRequest,
        message: "Invalid request: send one JSON-RPC object per POST. Batches are not supported."
      },
      {}
    );
  }

  const method = message.method;
  const hasId = Object.prototype.hasOwnProperty.call(message, "id");
  if (typeof method !== "string" || !hasId) {
    return typeof method === "string" || "result" in message || "error" in message
      ? respond(202, null, { rpcMethod: typeof method === "string" ? method : "response", outcome: "ok" })
      : rpcError(
          400,
          null,
          { code: RPC_ERROR.invalidRequest, message: "Invalid request: method is required." },
          {}
        );
  }

  const id = message.id;
  if (!isRpcId(id)) {
    return rpcError(
      400,
      null,
      { code: RPC_ERROR.invalidRequest, message: "Invalid request: id must be a string or a number." },
      { rpcMethod: method }
    );
  }

  const params = asObject(message.params);
  const headerVersion = request.header("mcp-protocol-version");
  const meta = asObject(params._meta);
  const isModern =
    headerVersion === MODERN_PROTOCOL_VERSION || meta[META_KEYS.protocolVersion] !== undefined;

  if (method === "initialize" && !isModern) {
    return initialize(server, id, params);
  }

  if (isModern) {
    const rejection = validateModern(request, id, method, params);
    if (rejection) {
      return rejection;
    }
    const clientName = asObject(meta[META_KEYS.clientInfo]).name;
    const call: CallContext<Context> = {
      server,
      context,
      id,
      params,
      version: MODERN_PROTOCOL_VERSION,
      era: "modern",
      ...(typeof clientName === "string" ? { clientName } : {})
    };
    switch (method) {
      case "server/discover":
        return discover(call);
      case "tools/list":
        return listTools(call);
      case "tools/call":
        return callTool(call);
      default:
        return rpcError(
          404,
          id,
          { code: RPC_ERROR.methodNotFound, message: `Method not found: ${method}` },
          baseSummary(call, method)
        );
    }
  }

  if (headerVersion !== null && !isLegacyVersion(headerVersion)) {
    return unsupportedVersion(id, headerVersion);
  }

  const call: CallContext<Context> = {
    server,
    context,
    id,
    params,
    version: headerVersion ?? LEGACY_FALLBACK_VERSION,
    era: "legacy"
  };
  switch (method) {
    case "ping":
      return ok(call, "ping", {});
    case "tools/list":
      return listTools(call);
    case "tools/call":
      return callTool(call);
    default:
      return rpcError(
        200,
        id,
        { code: RPC_ERROR.methodNotFound, message: `Method not found: ${method}` },
        baseSummary(call, method)
      );
  }
}
