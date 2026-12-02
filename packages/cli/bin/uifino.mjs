#!/usr/bin/env node
// Usage: uifino <init|add|create|search> [options]   (uifino --help for details)
import { readFile } from "node:fs/promises";
import path from "node:path";
import { parseArgs } from "../src/args.mjs";
import { runAdd } from "../src/commands/add.mjs";
import { runCreate } from "../src/commands/create.mjs";
import { runInit } from "../src/commands/init.mjs";
import { runSearch } from "../src/commands/search.mjs";
import { CliError } from "../src/errors.mjs";
import { COMMAND_HELP, MAIN_HELP } from "../src/help.mjs";
import { resolveOrigin } from "../src/origin.mjs";

const COMMANDS = { init: runInit, add: runAdd, create: runCreate, search: runSearch };

async function readVersion() {
  const file = new URL("../package.json", import.meta.url);
  return JSON.parse(await readFile(file, "utf8")).version;
}

async function main() {
  const { flags, positionals } = parseArgs(process.argv.slice(2));
  const [command, ...rest] = positionals;
  if (flags.version) {
    console.log(await readVersion());
    return;
  }
  if (!command || command === "help") {
    console.log(COMMAND_HELP[rest[0]] ?? MAIN_HELP);
    process.exitCode = command || flags.help ? 0 : 1;
    return;
  }
  const run = COMMANDS[command];
  if (!run) {
    console.error(`Unknown command "${command}".\n`);
    console.error(MAIN_HELP);
    process.exitCode = 1;
    return;
  }
  if (flags.help) {
    console.log(COMMAND_HELP[command]);
    return;
  }
  await run({ flags, positionals: rest, origin: resolveOrigin(flags), root: path.resolve(flags.dir ?? process.cwd()) });
}

main().catch((error) => {
  if (error instanceof CliError) {
    console.error(`Error: ${error.message}`);
    if (error.hint) console.error(error.hint);
  } else {
    console.error(`Unexpected error: ${error?.message ?? error}`);
  }
  process.exitCode = 1;
});
