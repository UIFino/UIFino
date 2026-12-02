import { fetchJson } from "./http.mjs";
import { CliError } from "./errors.mjs";

export async function loadManifest(origin) {
  const url = `${origin}/ai/setup.json`;
  const manifest = await fetchJson(url);
  if (manifest?.version !== 1 || !Array.isArray(manifest.clients)) {
    throw new CliError(`${url} is not a UIFino setup manifest this CLI understands.`, {
      hint: "Update the CLI: npx uifino@latest"
    });
  }
  return manifest;
}
