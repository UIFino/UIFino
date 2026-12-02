import path from "node:path";
import { pathExists } from "./files.mjs";

const MARKERS = [
  ["claude-code", [".claude", "CLAUDE.md"]],
  ["grok-build", [".cursor"]],
  ["vscode", [".vscode"]],
  ["codex", [".codex"]],
  ["gemini-cli", [".gemini", "GEMINI.md"]],
  ["devin-desktop", [".devin", ".windsurf"]],
  ["opencode", ["opencode.json"]],
  ["jetbrains", [".junie"]]
];

export async function detectClients(root) {
  const found = [];
  for (const [id, files] of MARKERS) {
    for (const file of files) {
      if (await pathExists(path.join(root, file))) {
        found.push(id);
        break;
      }
    }
  }
  return found;
}
