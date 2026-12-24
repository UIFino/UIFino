#!/usr/bin/env node
/**
 * Smoke test of every AI delivery channel against a running site.
 *
 *   node scripts/ai/smoke.mjs [baseUrl]        default http://127.0.0.1:3000
 *
 * Checks both MCP protocol generations, calls every tool, verifies that the
 * answers stay inside the context budget, and confirms that the Markdown
 * twins, the registry, the setup manifest and the skill discovery index agree
 * with each other. Prints a size table and exits 1 when a check fails.
 */
import { createHash } from "node:crypto";

const base = (process.argv[2] ?? "http://127.0.0.1:3000").replace(/\/$/, "");
const endpoint = `${base}/api/mcp`;
const MODERN = "2026-07-28";
const BYTE_CEILING = 60_000;
const ALL_KINDS = ["brand", "style", "component", "template", "video"];
/** Kinds that must stay on the shelf. Components were delisted on 2026-12-13 and may be absent. */
const REQUIRED_KINDS = ["brand", "style", "template", "video"];
/** A block taken off the shelf: its ref and Markdown twin must keep working for old links. */
const DELISTED_SAMPLE = "component/inline-disclosure-list";
const failures = [];
const rows = [];

function check(condition, message) {
  if (!condition) {
    failures.push(message);
  }
}

function estimateTokens(text) {
  const cjk = text.match(/[㐀-鿿]/g)?.length ?? 0;
  return Math.ceil(cjk + (Buffer.byteLength(text) - cjk * 3) / 4);
}

async function post(body, headers = {}) {
  const started = performance.now();
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json, text/event-stream", ...headers },
    body: JSON.stringify(body)
  });
  const raw = await response.text();
  let json;
  try {
    json = raw ? JSON.parse(raw) : undefined;
  } catch {
    json = undefined;
  }
  return { status: response.status, raw, json, ms: performance.now() - started };
}

const modernMeta = {
  "io.modelcontextprotocol/protocolVersion": MODERN,
  "io.modelcontextprotocol/clientInfo": { name: "uifino-smoke", version: "1" },
  "io.modelcontextprotocol/clientCapabilities": {}
};

function modern(method, params = {}, name) {
  return post(
    { jsonrpc: "2.0", id: 1, method, params: { ...params, _meta: modernMeta } },
    { "mcp-protocol-version": MODERN, "mcp-method": method, ...(name ? { "mcp-name": name } : {}) }
  );
}

function legacy(method, params = {}, version = "2025-11-25") {
  return post({ jsonrpc: "2.0", id: 1, method, params }, { "mcp-protocol-version": version });
}

async function callTool(label, name, args) {
  const response = await modern("tools/call", { name, arguments: args }, name);
  const result = response.json?.result;
  const text = (result?.content ?? [])
    .filter((block) => block.type === "text")
    .map((block) => block.text)
    .join("\n");
  const images = (result?.content ?? []).filter((block) => block.type === "image").length;
  rows.push({
    label,
    status: response.status,
    kb: (Buffer.byteLength(response.raw) / 1024).toFixed(1),
    tokens: estimateTokens(text),
    ms: Math.round(response.ms),
    note: result?.isError ? "tool error" : images ? `${images} image` : ""
  });
  check(response.status === 200 && result, `${label}: no result (HTTP ${response.status})`);
  check(result?.resultType === "complete", `${label}: resultType is not "complete"`);
  return { text, result, bytes: Buffer.byteLength(response.raw) };
}

async function get(path) {
  const response = await fetch(`${base}${path}`, { redirect: "manual" });
  return { status: response.status, text: await response.text(), type: response.headers.get("content-type") ?? "" };
}

// --- protocol: legacy handshake -------------------------------------------------
const init = await post({
  jsonrpc: "2.0",
  id: 1,
  method: "initialize",
  params: { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "uifino-smoke", version: "1" } }
});
check(init.json?.result?.protocolVersion === "2025-06-18", "legacy initialize does not echo a supported version");
check((await post({ jsonrpc: "2.0", method: "notifications/initialized" })).status === 202, "notification is not acknowledged with 202");
const legacyList = await legacy("tools/list");
const toolNames = (legacyList.json?.result?.tools ?? []).map((tool) => tool.name);
check(toolNames.length === 6, `expected 6 tools, got ${toolNames.length}`);
check(!("resultType" in (legacyList.json?.result ?? {})), "legacy result carries modern fields");
check((await legacy("ping")).json?.result !== undefined, "legacy ping failed");

// --- protocol: stateless revision ----------------------------------------------
const discover = await modern("server/discover");
check(discover.json?.result?.supportedVersions?.includes(MODERN), "server/discover does not list the modern version");
check(discover.json?.result?.cacheScope === "public" && discover.json?.result?.ttlMs > 0, "server/discover lacks cache hints");
const modernList = await modern("tools/list");
check(modernList.json?.result?.resultType === "complete", "modern tools/list lacks resultType");
check((await modern("ping")).status === 404, "removed method ping is not answered with 404");
const mismatch = await post(
  { jsonrpc: "2.0", id: 1, method: "tools/list", params: { _meta: modernMeta } },
  { "mcp-protocol-version": MODERN, "mcp-method": "tools/call" }
);
check(mismatch.status === 400 && mismatch.json?.error?.code === -32020, "header mismatch is not rejected with -32020");
const probe = await fetch(endpoint, { headers: { accept: "text/event-stream" } });
check(probe.status === 405, `GET probe answered ${probe.status}, expected 405`);

// --- tools ----------------------------------------------------------------------
const overview = await callTool("search_assets (shelf overview)", "search_assets", {});
const search = await callTool('search_assets "dark fintech dashboard"', "search_assets", { query: "dark fintech dashboard" });
const refs = (search.result?.structuredContent?.items ?? []).map((item) => item.ref);
check(refs.length > 0, "search returned no items");
const overviewData = overview.result?.structuredContent ?? {};
const overviewItems = overviewData.items ?? [];
const kindMode = overviewData.mode === "kinds";
check(!overview.result?.isError, "shelf overview returned a tool error");
check(Buffer.byteLength(overview.text) <= 24_000, "shelf overview is over 24 KB");
if (kindMode) {
  check(overviewItems.length === 0, "kind overview must not dump assets into the structured twin");
  const counts = overviewData.kindCounts ?? {};
  check(Object.keys(counts).length === ALL_KINDS.length && ALL_KINDS.every((kind) => Number.isInteger(counts[kind]) && counts[kind] >= 0), "kind overview has invalid counts");
  check(ALL_KINDS.reduce((sum, kind) => sum + (counts[kind] ?? 0), 0) === overviewData.total, "kind counts do not sum to shelf total");
  check(overview.text.includes("nextCursor"), "kind overview does not explain how to continue browsing");
} else {
  check(overviewData.mode === undefined, "unknown shelf overview mode");
  check(overviewItems.length === overviewData.total, "full shelf list does not carry every asset");
}

// Traverse every kind via its public cursor. Keep the first page as the
// get_asset smoke sample, rather than fetching a growing shelf's full specs
// in one run (the latter can exhaust the MCP request-rate limit).
const perKind = {};
const allRefs = [];
for (const kind of ALL_KINDS) {
  const kindRefs = [];
  const seenCursors = new Set();
  let cursor;
  let total;
  for (let page = 0; page < 100; page += 1) {
    const listing = await callTool(`search_assets kind=${kind}${cursor ? ` page=${page + 1}` : ""}`, "search_assets", { kind, limit: 25, ...(cursor ? { cursor } : {}) });
    const data = listing.result?.structuredContent ?? {};
    const items = data.items ?? [];
    check(!listing.result?.isError && Number.isInteger(data.total), `invalid kind response ${kind}`);
    check(Buffer.byteLength(listing.text) <= 41_000, `kind page ${kind} exceeds its text budget`);
    if (page === 0) {
      total = data.total;
      if (items.length > 0) perKind[kind] = items.map((item) => item.ref);
    }
    check(data.total === total, `kind ${kind} total changed across pages`);
    check(items.every((item) => item.kind === kind && item.ref.startsWith(`${kind}/`)), `kind ${kind} returned wrong refs`);
    kindRefs.push(...items.map((item) => item.ref));
    cursor = data.nextCursor;
    if (!cursor) break;
    if (seenCursors.has(cursor) || items.length === 0) {
      check(false, `kind ${kind} cursor did not advance`);
      break;
    }
    seenCursors.add(cursor);
  }
  check(!cursor, `kind ${kind} pagination did not finish`);
  check(kindRefs.length === total && new Set(kindRefs).size === kindRefs.length, `kind ${kind} pagination has omissions or duplicates`);
  check(kindRefs.length > 0 || !REQUIRED_KINDS.includes(kind), `no ${kind} on the shelf`);
  if (kindMode) {
    check(overviewData.kindCounts?.[kind] === kindRefs.length, `overview ${kind} count does not match paginated listing`);
  } else {
    const fullRefs = overviewItems.filter((item) => item.kind === kind).map((item) => item.ref).sort();
    check(JSON.stringify(fullRefs) === JSON.stringify([...kindRefs].sort()), `full shelf ${kind} does not match paginated listing`);
    check(kindRefs.every((ref) => overview.text.includes(`- ${ref}: `) || overview.text.split("\n").includes(`- ${ref}`)), `full shelf text is missing a ${kind} ref`);
  }
  allRefs.push(...kindRefs);
}
check(allRefs.length === overviewData.total && new Set(allRefs).size === allRefs.length, "paginated kinds do not match unique shelf total");
const componentRef = perKind.component?.[0] ?? DELISTED_SAMPLE;
if (!perKind.component) {
  const delisted = await callTool(`get_asset ${DELISTED_SAMPLE} (delisted)`, "get_asset", { ref: DELISTED_SAMPLE });
  check(delisted.result && !delisted.result.isError, `delisted ${DELISTED_SAMPLE} no longer resolves by ref`);
}

let largest = { ref: "", bytes: 0 };
for (const kind of Object.keys(perKind)) {
  for (const ref of perKind[kind]) {
    const response = await modern("tools/call", { name: "get_asset", arguments: { ref } }, "get_asset");
    const bytes = Buffer.byteLength(response.raw);
    check(response.json?.result && !response.json.result.isError, `get_asset ${ref} failed`);
    check(bytes <= BYTE_CEILING, `get_asset ${ref} is ${(bytes / 1024).toFixed(1)} KB, over the ceiling`);
    if (bytes > largest.bytes) {
      largest = { ref, bytes };
    }
  }
}
for (const kind of Object.keys(perKind)) {
  await callTool(`get_asset ${perKind[kind][0]}`, "get_asset", { ref: perKind[kind][0] });
}

const template = perKind.template[0];
const manifest = await callTool(`get_asset ${template} (manifest)`, "get_asset", { ref: template });
const firstSource = /\| (src\/[^ |]+\.tsx) \|/.exec(manifest.text)?.[1];
check(Boolean(firstSource), "template manifest lists no source file");
if (firstSource) {
  const file = await callTool(`get_asset_files ${firstSource}`, "get_asset_files", { ref: template, paths: [firstSource] });
  check(file.text.includes(`### ${firstSource}`), "get_asset_files did not return the requested file");
}
const preview = await callTool("get_preview_image brand/stripe", "get_preview_image", { ref: "brand/stripe" });
check(preview.result?.content?.[0]?.type === "image", "get_preview_image returned no image block");
await callTool("compute_tokens colors", "compute_tokens", { type: "colors", seedHex: "#5E6AD2" });
await callTool("get_design_rules", "get_design_rules", {});
const retired = await legacy("tools/call", { name: "search_catalog", arguments: {} });
check(/search_assets/.test(retired.json?.error?.message ?? ""), "retired tool name does not point at its successor");

// --- other channels ----------------------------------------------------------------
const manifestJson = await get("/ai/setup.json");
check(manifestJson.status === 200, `/ai/setup.json answered ${manifestJson.status}`);
const setup = manifestJson.status === 200 ? JSON.parse(manifestJson.text) : { clients: [], skill: { files: [] } };
check(setup.clients.length >= 10, "setup manifest lists fewer than 10 clients");

const index = await get("/.well-known/agent-skills/index.json");
const skillEntry = index.status === 200 ? JSON.parse(index.text).skills?.[0] : undefined;
check(Boolean(skillEntry), "skill discovery index is missing");
if (skillEntry) {
  const skill = await get(skillEntry.url);
  const digest = `sha256:${createHash("sha256").update(skill.text).digest("hex")}`;
  check(digest === skillEntry.digest, "skill digest does not match the served SKILL.md");
  check(skill.text === setup.skill.files[0]?.content, "the CLI manifest and the discovery endpoint serve different SKILL.md files");
  for (const name of toolNames) {
    check(skill.text.includes(name), `SKILL.md does not mention the tool ${name}`);
  }
}

const twins = [
  ["/md/catalog/stripe.md", "DESIGN.md"],
  [`/md/components/${componentRef.split("/")[1]}.md`, "## Files"],
  [`/md/templates/${template.split("/")[1]}.md`, "## Files"],
  [`/md/videos/${perKind.video[0].split("/")[1]}.md`, "## Files"],
  ["/md/guides/setup.md", "Verify"],
  ["/md/guides/design-rules.md", "Why."]
];
for (const [path, marker] of twins) {
  const twin = await get(path);
  check(twin.status === 200 && twin.text.includes(marker), `${path} is missing or incomplete (HTTP ${twin.status})`);
  check(twin.type.includes("text/markdown"), `${path} is not served as Markdown`);
}

const llms = await get("/llms.txt");
for (const name of toolNames) {
  check(llms.text.includes(name), `llms.txt does not mention the tool ${name}`);
}
const registryIndex = await get("/r/registry.json");
const registryNames = registryIndex.status === 200 ? JSON.parse(registryIndex.text).items.map((item) => item.name) : [];
check(registryNames.some((name) => name.startsWith("style-")), "registry index lists no styles");
check(registryNames.includes(`tpl-${template.split("/")[1]}`), "registry index lists no templates");
for (const name of [registryNames[0], "design-stripe", `tpl-${template.split("/")[1]}`]) {
  const item = await get(`/r/${name}.json`);
  check(item.status === 200 && JSON.parse(item.text).files?.length > 0, `/r/${name}.json is missing or has no files`);
}

// --- report -----------------------------------------------------------------------
const pad = (value, width) => String(value).padStart(width);
console.log(`${"call".padEnd(48)} ${pad("HTTP", 4)} ${pad("KB", 7)} ${pad("~tokens", 8)} ${pad("ms", 6)}  note`);
for (const row of rows) {
  console.log(`${row.label.slice(0, 48).padEnd(48)} ${pad(row.status, 4)} ${pad(row.kb, 7)} ${pad(row.tokens, 8)} ${pad(row.ms, 6)}  ${row.note}`);
}
const assetCount = Object.values(perKind).reduce((sum, list) => sum + list.length, 0);
console.log(`\nget_asset checked for ${assetCount} assets; largest answer ${largest.ref} at ${(largest.bytes / 1024).toFixed(1)} KB (ceiling ${BYTE_CEILING / 1000} KB).`);
if (failures.length > 0) {
  console.error(`\n${failures.length} check(s) failed:`);
  for (const failure of failures) {
    console.error(`- ${failure}`);
  }
  process.exit(1);
}
console.log("\nAll channels consistent.");
