import { CliError } from "./errors.mjs";

const BOOLEAN_FLAGS = new Set(["yes", "dry-run", "no-skill", "no-rules", "overwrite", "force", "help", "version"]);
const REPEATABLE_FLAGS = new Set(["client"]);
const SHORT_FLAGS = { y: "yes", h: "help", v: "version" };

export function parseArgs(argv) {
  const flags = {};
  const positionals = [];
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === "--") {
      positionals.push(...argv.slice(index + 1));
      break;
    }
    if (!arg.startsWith("-") || arg === "-") {
      positionals.push(arg);
      continue;
    }
    let name;
    let value;
    if (arg.startsWith("--")) {
      const equals = arg.indexOf("=");
      name = equals === -1 ? arg.slice(2) : arg.slice(2, equals);
      value = equals === -1 ? undefined : arg.slice(equals + 1);
    } else {
      name = SHORT_FLAGS[arg.slice(1)];
      if (!name) throw new CliError(`Unknown option ${arg}.`, { hint: "Run uifino --help." });
    }
    if (BOOLEAN_FLAGS.has(name)) {
      flags[name] = value === undefined ? true : value !== "false";
      continue;
    }
    if (value === undefined) {
      value = argv[index + 1];
      if (value === undefined || value.startsWith("--")) {
        throw new CliError(`Option --${name} needs a value.`);
      }
      index += 1;
    }
    if (REPEATABLE_FLAGS.has(name)) {
      flags[name] = [...(flags[name] ?? []), value];
    } else {
      flags[name] = value;
    }
  }
  return { flags, positionals };
}
