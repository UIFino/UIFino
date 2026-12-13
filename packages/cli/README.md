# uifino

Connects your project to the [UIFino](https://uifino.com/mcp) MCP server and pulls design assets into it. Node.js 18 or newer, no dependencies.

```bash
npx uifino init                      # register the MCP server, install the skill, add the rules section
npx uifino add brand/stripe          # write a brand's DESIGN.md and tokens into the project
npx uifino create kestrel-agent-marketing my-site   # start a project from a template
npx uifino search dark fintech dashboard --kind brand
```

Kinds for `add`: `brand`, `style`, `component`, `template`, `video`. `--skin` re-skins a template, `--radius` sets a style's corner radius. A video is a reference to copy rather than files for your project, so `add video/<id>` prints where to read it and the link to its project ZIP.

Existing files are merged or kept: other MCP servers in your config stay, differing files are only replaced after you confirm (or with `--overwrite`). `--dry-run` shows what would change without writing.

Which clients exist and how each is configured comes from the site (`/ai/setup.json`), so new clients need no CLI update.

## Another server

```bash
npx uifino init --url http://localhost:3000
UIFINO_URL=http://localhost:3000 npx uifino add style/hairline-grid
```

## Privacy

The CLI sends no telemetry. It only requests the URLs of the commands you run.
