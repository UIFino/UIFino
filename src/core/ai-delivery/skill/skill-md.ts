import { MCP_ENDPOINT_URL, SITE_NAME, SITE_ORIGIN } from "@/core/site";
import { AI_TOOL_NAMES, MCP_SERVER_NAME } from "../tool-names";
import { buildDesignRulesList } from "./design-rules";

export const SKILL_NAME = "uifino";
export const SKILL_VERSION = "1.0.0";
export const CLI_PACKAGE = "uifino";

export const SKILL_DESCRIPTION =
  "Design-system-first frontend work with UIFino. Use when building or restyling any web UI (landing page, dashboard, docs site, pricing, auth, a single component) or a product launch video, and the result should look deliberately designed instead of generic. Pulls real brand DESIGN.md specs, UI styles, React + Tailwind components, page templates and code-video projects from uifino.com through its MCP server, CLI or plain URLs, then applies a concrete pre-delivery checklist.";

export const GUIDE_PATHS = {
  designRules: "/md/guides/design-rules.md",
  videoRules: "/md/guides/video-rules.md"
} as const;

/** The line a project needs so that agents actually open its DESIGN.md. */
export const DESIGN_MD_POINTER = "Read ./DESIGN.md before any UI work.";

/**
 * SKILL.md of the `uifino` skill. One file on purpose: every client can install
 * it, and the long-form rules stay on the site where they update without a
 * reinstall.
 */
export function buildSkillMarkdown(): string {
  return `---
name: ${SKILL_NAME}
description: ${SKILL_DESCRIPTION}
license: MIT
metadata:
  version: "${SKILL_VERSION}"
  homepage: ${SITE_ORIGIN}
---

# ${SITE_NAME}

${SITE_NAME} is a free library of design assets made for coding agents: DESIGN.md specs measured from real products, UI style systems, React + Tailwind components, page templates and code-video projects. No account, no API key.

## When to use

- Any task that creates or restyles user-facing UI.
- The user names a product to take after ("like Linear", "Stripe-style pricing").
- The user asks for a landing page, dashboard, docs site, pricing section, auth screen or a launch video.

## Workflow

1. **Find the design contract.** Look for \`DESIGN.md\` at the project root. If it exists, read it and follow it; it overrides everything below. If it does not, pick one: a brand spec when the user named a product or an industry, otherwise a UI style that fits the product type. Save it as \`./DESIGN.md\` and add the line \`${DESIGN_MD_POINTER}\` to \`AGENTS.md\` (or \`CLAUDE.md\`). No coding tool opens a root DESIGN.md on its own.
2. **Reuse before writing.** List ${SITE_NAME}'s assets and pick a component or template that covers the request. Install it with the command the result gives you instead of pasting large files through the conversation.
3. **Build with tokens.** Colors, radii, spacing and type sizes come from the tokens in DESIGN.md.
4. **Check before handing over.** Run the checklist at the end. Fix what fails; a known violation is not a caveat to report.

## Getting assets

With the MCP server \`${MCP_SERVER_NAME}\` connected:

| Need | Tool |
| :--- | :--- |
| Browse the shelf and pick | \`${AI_TOOL_NAMES.search}\` with no arguments; for a large shelf use \`kind\` and follow its \`nextCursor\` to list that kind with one-line summaries |
| The spec, the code or a project manifest | \`${AI_TOOL_NAMES.get}\` (\`ref\`) |
| Single files of a template or video | \`${AI_TOOL_NAMES.files}\` |
| Look at a real screenshot | \`${AI_TOOL_NAMES.preview}\` |
| Color scale, type scale, shadows, backgrounds | \`${AI_TOOL_NAMES.tokens}\` |
| The full rule set with reasons | \`${AI_TOOL_NAMES.rules}\` |

Without MCP, everything is a public URL:

- Index of every asset: ${SITE_ORIGIN}/llms.txt
- Brand or style spec: \`${SITE_ORIGIN}/md/catalog/<id>.md\`, \`${SITE_ORIGIN}/md/styles/<id>.md\`
- Component, template or video brief: \`${SITE_ORIGIN}/md/components/<id>.md\`, \`.../md/templates/<id>.md\`, \`.../md/videos/<id>.md\`
- Install into a project: \`npx shadcn@latest add "${SITE_ORIGIN}/r/<name>.json"\` or \`npx ${CLI_PACKAGE}@latest add <kind>/<id>\`
- Connect the MCP server (${MCP_ENDPOINT_URL}): \`npx ${CLI_PACKAGE}@latest init\`

## Rules

${buildDesignRulesList()}

Reasons, checks and exceptions for each rule: \`${AI_TOOL_NAMES.rules}\` or ${SITE_ORIGIN}${GUIDE_PATHS.designRules}
Editing a code-video project: ${SITE_ORIGIN}${GUIDE_PATHS.videoRules}

## Pre-delivery checklist

- [ ] No raw hex colors or arbitrary sizes outside the token files.
- [ ] Every radius maps to a token; nested corners follow outer minus padding.
- [ ] Body, muted and placeholder text pass 4.5:1 in light and in dark.
- [ ] Nothing decorative remains that a user learns nothing from.
- [ ] No invented numbers, logos or quotes.
- [ ] Keyboard reaches every action and the focus ring is always visible.
- [ ] Empty, loading, error and long-text cases are handled.
- [ ] Works at 360px wide, zoom is not disabled.
- [ ] Animated properties are listed explicitly and reduced motion is honored.
`;
}
