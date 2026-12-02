import {
  AI_TOOL_NAMES,
  buildDesignRulesMarkdown,
  buildVideoRulesMarkdown
} from "@/core/ai-delivery";
import { type McpToolDefinition, textResult } from "../types";
import { type AiToolContext, READ_ONLY_ANNOTATIONS, readString } from "./shared";

const TOPICS = ["web", "video", "all"] as const;

export const getDesignRulesTool: McpToolDefinition<AiToolContext> = {
  name: AI_TOOL_NAMES.rules,
  title: "Get the UIFino design rules",
  description:
    "Return the design rule set to check UI work against before handing it over: one radius scale, neutral-first color, real contrast, no filler decoration, real content, real controls, handled states, purposeful motion. Each rule comes with its reason, a concrete check and its exception. Call it once before a UI task, or when reviewing finished work.",
  inputSchema: {
    type: "object",
    properties: {
      topic: {
        type: "string",
        enum: TOPICS,
        default: "web",
        description: '"web" for interfaces, "video" for code-video projects, "all" for both.'
      }
    },
    additionalProperties: false
  },
  annotations: READ_ONLY_ANNOTATIONS,
  execute(args) {
    const topic = TOPICS.find((candidate) => candidate === readString(args, "topic")) ?? "web";
    const sections = [
      ...(topic === "video" ? [] : [buildDesignRulesMarkdown()]),
      ...(topic === "web" ? [] : [buildVideoRulesMarkdown()])
    ];
    return textResult(sections.join("\n"));
  }
};
