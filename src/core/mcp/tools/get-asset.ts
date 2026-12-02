import { AI_TOOL_NAMES, renderDelivery, renderFiles } from "@/core/ai-delivery";
import { errorResult, type McpToolDefinition, textResult } from "../types";
import {
  type AiToolContext,
  DELIVERY_OPTION_PROPERTIES,
  READ_ONLY_ANNOTATIONS,
  readInteger,
  REF_PROPERTY,
  resolveDelivery
} from "./shared";

const MAX_PATHS_PER_CALL = 20;

export const getAssetTool: McpToolDefinition<AiToolContext> = {
  name: AI_TOOL_NAMES.get,
  title: "Get a UIFino asset",
  description: `Fetch one asset by ref. A brand or style returns its full DESIGN.md and CSS tokens. A component returns its source code, dependencies and install command. A template or code video returns a manifest: routes or scenes, the file list with sizes, dependencies and install commands. Projects are large, so install them from a shell with the returned command, or read single files with ${AI_TOOL_NAMES.files}.`,
  inputSchema: {
    type: "object",
    properties: { ref: REF_PROPERTY, ...DELIVERY_OPTION_PROPERTIES },
    required: ["ref"],
    additionalProperties: false
  },
  annotations: READ_ONLY_ANNOTATIONS,
  async execute(args, context) {
    const resolved = await resolveDelivery(context, args);
    if (!resolved.ok) {
      return resolved.result;
    }
    return textResult(renderDelivery(resolved.delivery, { audience: "tool" }));
  }
};

export const getAssetFilesTool: McpToolDefinition<AiToolContext> = {
  name: AI_TOOL_NAMES.files,
  title: "Get files of a UIFino asset",
  description: `Read specific source files of a component, template or code video. Take the paths from the Files table that ${AI_TOOL_NAMES.get} returns. Answers are capped in size: files that do not fit are named so you can ask for them next, and a single long file is returned in line ranges (continue with start_line). With shell access, prefer the install command from ${AI_TOOL_NAMES.get} over reading a whole project this way.`,
  inputSchema: {
    type: "object",
    properties: {
      ref: REF_PROPERTY,
      paths: {
        type: "array",
        items: { type: "string" },
        minItems: 1,
        maxItems: MAX_PATHS_PER_CALL,
        description: 'File paths exactly as listed by get_asset, e.g. ["src/app/page.tsx"].'
      },
      start_line: {
        type: "integer",
        minimum: 1,
        description: "First line to return. Only used when exactly one path is requested."
      },
      ...DELIVERY_OPTION_PROPERTIES
    },
    required: ["ref", "paths"],
    additionalProperties: false
  },
  annotations: READ_ONLY_ANNOTATIONS,
  async execute(args, context) {
    const resolved = await resolveDelivery(context, args);
    if (!resolved.ok) {
      return resolved.result;
    }
    const rawPaths = Array.isArray(args.paths) ? args.paths : [args.paths];
    const paths = rawPaths.filter((path): path is string => typeof path === "string");
    if (paths.length === 0) {
      const sample = resolved.delivery.files
        .slice(0, 8)
        .map((file) => `"${file.path}"`)
        .join(", ");
      return errorResult(`Missing "paths". Pass an array of file paths, e.g. [${sample}].`);
    }
    if (paths.length > MAX_PATHS_PER_CALL) {
      return errorResult(`Too many paths. Request at most ${MAX_PATHS_PER_CALL} per call.`);
    }
    const startLine = readInteger(args, "start_line");
    return textResult(
      renderFiles(resolved.delivery, {
        paths,
        ...(startLine !== undefined ? { startLine } : {})
      })
    );
  }
};
