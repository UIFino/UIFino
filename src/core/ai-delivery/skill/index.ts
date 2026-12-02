import { MCP_ENDPOINT_URL, SITE_NAME, SITE_ORIGIN } from "@/core/site";
import { AI_TOOL_NAMES, MCP_SERVER_NAME } from "../tool-names";
import { buildSkillMarkdown, DESIGN_MD_POINTER, GUIDE_PATHS, SKILL_NAME } from "./skill-md";

export * from "./design-rules";
export * from "./skill-md";
export * from "./video-rules";

/** Marker pair that lets the CLI update its own section of a rules file in place. */
export const AGENTS_SECTION_START = "<!-- uifino:start -->";
export const AGENTS_SECTION_END = "<!-- uifino:end -->";

/**
 * Section appended to `AGENTS.md` / `CLAUDE.md`. It is short on purpose: these
 * files are loaded into every conversation, so they only carry the pointers and
 * leave the rules to the skill.
 */
export function buildAgentsSnippet(): string {
  return `${AGENTS_SECTION_START}
## UI work

- ${DESIGN_MD_POINTER}
- Reuse before writing: search ${SITE_NAME} for a component or template first. MCP server \`${MCP_SERVER_NAME}\` (${MCP_ENDPOINT_URL}), tools \`${AI_TOOL_NAMES.search}\` and \`${AI_TOOL_NAMES.get}\`. Without MCP: ${SITE_ORIGIN}/llms.txt
- Before handing over UI, run the checklist of the \`${SKILL_NAME}\` skill (${SITE_ORIGIN}${GUIDE_PATHS.designRules}).
${AGENTS_SECTION_END}
`;
}

export type AiRulePackId = "skill" | "agents-md";

export interface AiRulePack {
  readonly id: AiRulePackId;
  readonly label: string;
  /** Where the file lives inside a project. */
  readonly targetPath: string;
  readonly descZh: string;
  readonly descEn: string;
  readonly content: string;
}

/** The text packs shown on the connect page and written by the CLI. */
export function getAiRulePacks(): readonly AiRulePack[] {
  return [
    {
      id: "skill",
      label: "SKILL.md",
      targetPath: `.agents/skills/${SKILL_NAME}/SKILL.md`,
      descZh: "写界面前自动加载的技能：先找设计规范，再复用资产，交付前自检",
      descEn: "Loaded before UI work: find the design contract, reuse assets, check before delivery",
      content: buildSkillMarkdown()
    },
    {
      id: "agents-md",
      label: "AGENTS.md",
      targetPath: "AGENTS.md",
      descZh: "贴进 AGENTS.md 或 CLAUDE.md 的三行指引",
      descEn: "Three pointer lines for AGENTS.md or CLAUDE.md",
      content: buildAgentsSnippet()
    }
  ];
}
