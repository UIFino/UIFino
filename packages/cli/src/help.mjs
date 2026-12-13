export const MAIN_HELP = `uifino - connect a project to UIFino and pull design assets into it

Usage
  uifino init [--client <id> ...] [--yes] [--dry-run] [--no-skill] [--no-rules] [--dir <path>]
  uifino add <kind>/<id> [--skin x] [--radius n] [--overwrite] [--yes] [--dry-run] [--no-rules] [--dir <path>]
  uifino create <template-id> [dir] [--skin x] [--force] [--dry-run]
  uifino search <words...> [--kind <kind>]

Kinds: brand, style, component, template, video
Every command takes --url <origin> (or env UIFINO_URL); default https://uifino.com.
Run uifino <command> --help for one command.`;

export const COMMAND_HELP = {
  init: `uifino init - register the MCP server, install the skill and add the rules section

  --client <id>   client to set up; repeat for several (default: detected in the project)
  --yes           take the detected clients without asking
  --dry-run       show what would change, write nothing
  --no-skill      skip the skill files
  --no-rules      skip the rules file section
  --dir <path>    project directory (default: current)`,
  add: `uifino add <kind>/<id> - write a brand, style, component, template or video into the project

  Aliases: design, catalog = brand; styles = style; components, block, blocks = component;
           tpl, templates = template; vid, videos = video. A bare registry name also works.
  --skin <id>          template only: re-skin with a brand or style id
  --radius <px>        style only: corner radius, one of 0, 4, 8, 12, 16
  A video is a reference to copy, not files for the project: add prints where to read it
  and the link to its project ZIP.
  --overwrite, --yes   replace differing files without asking
  --dry-run            show what would change, write nothing
  --no-rules           do not touch AGENTS.md after a brand or style
  --dir <path>         destination directory (default: current)`,
  create: `uifino create <template-id> [dir] - start a new project from a template

  --skin <x>    template skin
  --force       write into a non-empty directory
  --dry-run     show what would be written`,
  search: `uifino search <words...> - search the library

  --kind <kind>   limit to brand, style, component, template or video`
};
