import { CliError } from "../errors.mjs";
import { postJson } from "../http.mjs";

export async function runSearch({ flags, positionals, origin }) {
  const query = positionals.join(" ").trim();
  if (!query) throw new CliError("Missing search words.", { hint: "Usage: uifino search <words...> [--kind brand]" });
  const args = { query };
  if (flags.kind) args.kind = flags.kind;
  const url = `${origin}/api/mcp`;
  const answer = await postJson(url, {
    jsonrpc: "2.0",
    id: 1,
    method: "tools/call",
    params: { name: "search_assets", arguments: args }
  });
  if (answer.error) throw new CliError(`Search failed: ${answer.error.message ?? "unknown error"} (${url}).`);
  const text = (answer.result?.content ?? [])
    .map((part) => part.text)
    .filter(Boolean)
    .join("\n");
  console.log(text || "No results.");
  if (answer.result?.isError) process.exitCode = 1;
}
