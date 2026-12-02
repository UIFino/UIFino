import { describe, expect, it } from "vitest";
import {
  errorResult,
  handleMcpRequest,
  type McpServerDefinition,
  MODERN_PROTOCOL_VERSION,
  RPC_ERROR,
  textResult
} from "@/core/mcp";

const SERVER: McpServerDefinition<null> = {
  info: {
    name: "test",
    title: "Test",
    version: "1.0.0",
    websiteUrl: "https://example.com",
    description: "Test server"
  },
  instructions: "Use echo.",
  tools: [
    {
      name: "echo",
      title: "Echo",
      description: "Echo text back.",
      inputSchema: { type: "object", properties: { text: { type: "string" } } },
      outputSchema: { type: "object", properties: { text: { type: "string" } } },
      annotations: { readOnlyHint: true },
      execute(args) {
        return typeof args.text === "string"
          ? textResult(args.text, { structuredContent: { text: args.text } })
          : errorResult('Missing "text".');
      }
    },
    {
      name: "explode",
      title: "Explode",
      description: "Always throws.",
      inputSchema: { type: "object" },
      annotations: {},
      execute() {
        throw new Error("boom");
      }
    }
  ],
  retiredTools: { old_echo: "Use echo." }
};

const MODERN_META = {
  "io.modelcontextprotocol/protocolVersion": MODERN_PROTOCOL_VERSION,
  "io.modelcontextprotocol/clientInfo": { name: "ExampleClient", version: "1.0.0" },
  "io.modelcontextprotocol/clientCapabilities": {}
};

interface Exchange {
  readonly status: number;
  readonly json: {
    readonly id?: unknown;
    readonly result?: Record<string, unknown>;
    readonly error?: { readonly code: number; readonly message: string; readonly data?: unknown };
  } | null;
  readonly outcome: string;
}

async function post(
  message: unknown,
  headers: Record<string, string> = {},
  rawBody?: string
): Promise<Exchange> {
  const lower = Object.fromEntries(Object.entries(headers).map(([k, v]) => [k.toLowerCase(), v]));
  const response = await handleMcpRequest(
    {
      method: "POST",
      header: (name) => lower[name.toLowerCase()] ?? null,
      body: rawBody ?? JSON.stringify(message)
    },
    SERVER,
    null
  );
  return {
    status: response.status,
    json: response.body === null ? null : (JSON.parse(response.body) as Exchange["json"]),
    outcome: response.summary.outcome
  };
}

function modern(method: string, params: Record<string, unknown> = {}, name?: string) {
  return post(
    { jsonrpc: "2.0", id: 1, method, params: { ...params, _meta: MODERN_META } },
    {
      "MCP-Protocol-Version": MODERN_PROTOCOL_VERSION,
      "Mcp-Method": method,
      ...(name ? { "Mcp-Name": name } : {})
    }
  );
}

function legacy(method: string, params: Record<string, unknown> = {}, version?: string) {
  return post(
    { jsonrpc: "2.0", id: 7, method, params },
    version ? { "MCP-Protocol-Version": version } : {}
  );
}

describe("legacy clients (initialize handshake)", () => {
  it("echoes a supported version and falls back to the latest legacy one", async () => {
    const same = await legacy("initialize", { protocolVersion: "2025-06-18", clientInfo: { name: "c" } });
    expect(same.json?.result?.protocolVersion).toBe("2025-06-18");
    expect(same.json?.result?.capabilities).toEqual({ tools: { listChanged: false } });
    expect(same.json?.result).not.toHaveProperty("resultType");

    const unknown = await legacy("initialize", { protocolVersion: "1999-01-01" });
    expect(unknown.json?.result?.protocolVersion).toBe("2025-11-25");
  });

  it("acknowledges notifications with 202 and no body", async () => {
    const response = await post({ jsonrpc: "2.0", method: "notifications/initialized" });
    expect(response.status).toBe(202);
    expect(response.json).toBeNull();
  });

  it("lists and calls tools without the modern envelope", async () => {
    const list = await legacy("tools/list", {}, "2025-11-25");
    const tools = list.json?.result?.tools as { name: string; title?: string }[];
    expect(tools.map((tool) => tool.name)).toEqual(["echo", "explode"]);
    expect(tools[0]?.title).toBe("Echo");
    expect(list.json?.result).not.toHaveProperty("ttlMs");

    const call = await legacy("tools/call", { name: "echo", arguments: { text: "hi" } }, "2025-11-25");
    expect(call.json?.result?.structuredContent).toEqual({ text: "hi" });
    expect(call.json?.result).not.toHaveProperty("resultType");
  });

  it("assumes 2025-03-26 without a version header and hides fields that revision lacks", async () => {
    const list = await legacy("tools/list");
    const tools = list.json?.result?.tools as Record<string, unknown>[];
    expect(tools[0]).not.toHaveProperty("title");
    expect(tools[0]).not.toHaveProperty("outputSchema");

    const call = await legacy("tools/call", { name: "echo", arguments: { text: "hi" } });
    expect(call.json?.result).not.toHaveProperty("structuredContent");
    expect((call.json?.result?.content as { text: string }[])[0]?.text).toBe("hi");
  });

  it("answers ping and rejects an unsupported header version", async () => {
    expect((await legacy("ping", {}, "2025-06-18")).json?.result).toEqual({});
    const rejected = await legacy("tools/list", {}, "1999-01-01");
    expect(rejected.status).toBe(400);
    expect(rejected.json?.error?.code).toBe(RPC_ERROR.unsupportedProtocolVersion);
  });
});

describe("stateless clients (2026-07-28)", () => {
  it("serves server/discover with cache hints and server info", async () => {
    const response = await modern("server/discover");
    expect(response.status).toBe(200);
    expect(response.json?.result).toMatchObject({
      resultType: "complete",
      supportedVersions: [MODERN_PROTOCOL_VERSION],
      capabilities: { tools: {} },
      cacheScope: "public"
    });
    expect(response.json?.result?.ttlMs).toBeGreaterThan(0);
    expect(response.json?.result?._meta).toMatchObject({
      "io.modelcontextprotocol/serverInfo": { name: "test" }
    });
  });

  it("lists tools with resultType and cache hints, and calls them", async () => {
    const list = await modern("tools/list");
    expect(list.json?.result).toMatchObject({ resultType: "complete", cacheScope: "public" });

    const call = await modern("tools/call", { name: "echo", arguments: { text: "hi" } }, "echo");
    expect(call.json?.result).toMatchObject({
      resultType: "complete",
      structuredContent: { text: "hi" }
    });
    expect(call.outcome).toBe("ok");
  });

  it("rejects missing or mismatched routing headers with -32020", async () => {
    const body = { jsonrpc: "2.0", id: 1, method: "tools/list", params: { _meta: MODERN_META } };
    const noMethod = await post(body, { "MCP-Protocol-Version": MODERN_PROTOCOL_VERSION });
    expect(noMethod.status).toBe(400);
    expect(noMethod.json?.error?.code).toBe(RPC_ERROR.headerMismatch);

    const wrongMethod = await post(body, {
      "MCP-Protocol-Version": MODERN_PROTOCOL_VERSION,
      "Mcp-Method": "tools/call"
    });
    expect(wrongMethod.json?.error?.code).toBe(RPC_ERROR.headerMismatch);

    const wrongName = await modern("tools/call", { name: "echo", arguments: {} }, "other");
    expect(wrongName.status).toBe(400);
    expect(wrongName.json?.error?.code).toBe(RPC_ERROR.headerMismatch);

    const noVersionHeader = await post(body, { "Mcp-Method": "tools/list" });
    expect(noVersionHeader.json?.error?.code).toBe(RPC_ERROR.headerMismatch);
  });

  it("rejects a request without the required _meta fields with -32602", async () => {
    const response = await post(
      { jsonrpc: "2.0", id: 1, method: "tools/list", params: {} },
      { "MCP-Protocol-Version": MODERN_PROTOCOL_VERSION, "Mcp-Method": "tools/list" }
    );
    expect(response.status).toBe(400);
    expect(response.json?.error?.code).toBe(RPC_ERROR.invalidParams);
  });

  it("names the supported versions when the version is unknown", async () => {
    const response = await post(
      {
        jsonrpc: "2.0",
        id: 1,
        method: "tools/list",
        params: { _meta: { ...MODERN_META, "io.modelcontextprotocol/protocolVersion": "2030-01-01" } }
      },
      { "MCP-Protocol-Version": "2030-01-01", "Mcp-Method": "tools/list" }
    );
    expect(response.status).toBe(400);
    expect(response.json?.error?.code).toBe(RPC_ERROR.unsupportedProtocolVersion);
    expect(response.json?.error?.data).toMatchObject({ requested: "2030-01-01" });
  });

  it("answers removed and unknown methods with 404 and -32601", async () => {
    for (const method of ["ping", "initialize", "resources/list"]) {
      const response = await modern(method);
      expect(response.status).toBe(404);
      expect(response.json?.error?.code).toBe(RPC_ERROR.methodNotFound);
    }
  });

  it("decodes a base64 Mcp-Name header before comparing", async () => {
    const encoded = `=?base64?${Buffer.from("echo").toString("base64")}?=`;
    const response = await modern("tools/call", { name: "echo", arguments: { text: "x" } }, encoded);
    expect(response.status).toBe(200);
  });
});

describe("tool calls and malformed input", () => {
  it("reports an unknown tool as a protocol error and points retired names at their successor", async () => {
    const unknown = await legacy("tools/call", { name: "nope" }, "2025-11-25");
    expect(unknown.json?.error?.code).toBe(RPC_ERROR.invalidParams);
    expect(unknown.json?.error?.message).toContain("echo");

    const retired = await legacy("tools/call", { name: "old_echo" }, "2025-11-25");
    expect(retired.json?.error?.message).toContain("Use echo.");
  });

  it("returns bad arguments and crashes as tool errors the model can read", async () => {
    const invalid = await modern("tools/call", { name: "echo", arguments: {} }, "echo");
    expect(invalid.json?.result?.isError).toBe(true);
    expect(invalid.outcome).toBe("tool_error");

    const crashed = await modern("tools/call", { name: "explode" }, "explode");
    expect(crashed.status).toBe(200);
    expect(crashed.json?.result?.isError).toBe(true);
    expect(JSON.stringify(crashed.json)).not.toContain("boom");
  });

  it("rejects invalid JSON, batches and null ids", async () => {
    expect((await post(null, {}, "{oops")).json?.error?.code).toBe(RPC_ERROR.parse);
    expect((await post([{ jsonrpc: "2.0", id: 1, method: "ping" }])).json?.error?.code).toBe(
      RPC_ERROR.invalidRequest
    );
    const nullId = await post({ jsonrpc: "2.0", id: null, method: "tools/list" });
    expect(nullId.status).toBe(400);
  });

  it("refuses GET and DELETE with 405 and answers preflight", async () => {
    for (const method of ["GET", "DELETE"]) {
      const response = await handleMcpRequest({ method, header: () => null, body: "" }, SERVER, null);
      expect(response.status).toBe(405);
      expect(response.headers.Allow).toContain("POST");
    }
    const preflight = await handleMcpRequest(
      { method: "OPTIONS", header: () => null, body: "" },
      SERVER,
      null
    );
    expect(preflight.status).toBe(204);
    expect(preflight.headers["Access-Control-Allow-Headers"]).toContain("Mcp-Method");
  });
});
