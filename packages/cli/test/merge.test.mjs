import assert from "node:assert/strict";
import { test } from "node:test";
import { appendTomlTable, deepMerge, mergeJsonFile, stripJsonComments, upsertMarkedSection } from "../src/merge.mjs";

const patch = { mcpServers: { uifino: { type: "http", url: "https://uifino.com/api/mcp" } } };

test("stripJsonComments removes comments and trailing commas but keeps strings", () => {
  const text = '{\n // c\n "a": "http://x//y", /* b */ "b": [1, 2,],\n}\n';
  assert.deepEqual(JSON.parse(stripJsonComments(text)), { a: "http://x//y", b: [1, 2] });
});

test("stripJsonComments keeps a comma inside a string before a bracket", () => {
  assert.deepEqual(JSON.parse(stripJsonComments('{"a": ",}"}')), { a: ",}" });
});

test("deepMerge merges objects and replaces leaves", () => {
  assert.deepEqual(deepMerge({ a: { b: 1, c: 2 }, d: 1 }, { a: { b: 9 } }), { a: { b: 9, c: 2 }, d: 1 });
});

test("mergeJsonFile keeps other servers and keys", () => {
  const existing = '{\n // keep\n "mcpServers": { "other": { "command": "x" } },\n "theme": 1,\n}\n';
  const result = mergeJsonFile(existing, patch);
  assert.equal(result.ok, true);
  const parsed = JSON.parse(result.text);
  assert.equal(parsed.mcpServers.other.command, "x");
  assert.equal(parsed.mcpServers.uifino.type, "http");
  assert.equal(parsed.theme, 1);
  assert.ok(result.text.endsWith("}\n"));
});

test("mergeJsonFile is idempotent and leaves the file text untouched", () => {
  const first = mergeJsonFile("{}", patch).text;
  const second = mergeJsonFile(first, patch);
  assert.equal(second.text, first);
});

test("mergeJsonFile reports unparsable files", () => {
  assert.equal(mergeJsonFile("{ nope", patch).ok, false);
  assert.equal(mergeJsonFile("[]", patch).ok, false);
});

const table = { header: "[mcp_servers.uifino]", body: 'url = "https://uifino.com/api/mcp"' };

test("appendTomlTable appends after a blank line", () => {
  const result = appendTomlTable('model = "x"\n', table);
  assert.equal(result, 'model = "x"\n\n[mcp_servers.uifino]\nurl = "https://uifino.com/api/mcp"\n');
});

test("appendTomlTable leaves a file that has the header", () => {
  const existing = '[mcp_servers.uifino]\nurl = "other"\n';
  assert.equal(appendTomlTable(existing, table), existing);
});

const section = { start: "<!-- a -->", end: "<!-- /a -->", content: "<!-- a -->\nnew\n<!-- /a -->\n" };

test("upsertMarkedSection appends when markers are missing", () => {
  assert.equal(upsertMarkedSection("# Title\n", section), "# Title\n\n<!-- a -->\nnew\n<!-- /a -->\n");
});

test("upsertMarkedSection creates content for an empty file", () => {
  assert.equal(upsertMarkedSection("", section), "<!-- a -->\nnew\n<!-- /a -->\n");
});

test("upsertMarkedSection replaces the marked block only", () => {
  const existing = "top\n\n<!-- a -->\nold\n<!-- /a -->\n\nbottom\n";
  assert.equal(upsertMarkedSection(existing, section), "top\n\n<!-- a -->\nnew\n<!-- /a -->\n\nbottom\n");
});

test("upsertMarkedSection is idempotent and ends with one newline", () => {
  const once = upsertMarkedSection("x\n\n\n", section);
  assert.equal(upsertMarkedSection(once, section), once);
  assert.ok(once.endsWith("\n") && !once.endsWith("\n\n"));
});
