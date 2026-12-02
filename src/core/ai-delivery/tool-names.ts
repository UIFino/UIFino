/**
 * Names of the MCP tools. The MCP server, the skill text, llms.txt and the
 * connect page all read them from here so a rename can never leave a channel
 * teaching a tool that no longer exists.
 */
export const AI_TOOL_NAMES = {
  search: "search_assets",
  get: "get_asset",
  files: "get_asset_files",
  preview: "get_preview_image",
  tokens: "compute_tokens",
  rules: "get_design_rules"
} as const;

export type AiToolName = (typeof AI_TOOL_NAMES)[keyof typeof AI_TOOL_NAMES];

/** Server name clients show and namespace tools with, e.g. `mcp__uifino__search_assets`. */
export const MCP_SERVER_NAME = "uifino";

/** Tools of the first server generation, mapped to the call that replaces each one. */
export const RETIRED_TOOL_HINTS: Readonly<Record<string, string>> = {
  search_catalog: `Use ${AI_TOOL_NAMES.search} with kind "brand", then ${AI_TOOL_NAMES.get} with ref "brand/<id>".`,
  match_ui_style: `Use ${AI_TOOL_NAMES.search} with kind "style", then ${AI_TOOL_NAMES.get} with ref "style/<id>".`,
  get_component_code: `Use ${AI_TOOL_NAMES.search} with kind "component", then ${AI_TOOL_NAMES.get} with ref "component/<id>".`,
  scaffold_template: `Use ${AI_TOOL_NAMES.search} with kind "template", then ${AI_TOOL_NAMES.get} with ref "template/<id>".`,
  scaffold_video: `Use ${AI_TOOL_NAMES.search} with kind "video", then ${AI_TOOL_NAMES.get} with ref "video/<id>".`,
  compute_surface_tokens: `Use ${AI_TOOL_NAMES.tokens}.`
};
