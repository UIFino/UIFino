import { MCP_ENDPOINT_URL, SITE_NAME, SITE_ORIGIN } from "@/core/site";
import { MCP_CLIENTS, type McpClientSpec, projectConfigOf } from "./clients";
import { fenceCode } from "./render";
import {
  AGENTS_SECTION_END,
  AGENTS_SECTION_START,
  buildAgentsSnippet,
  buildSkillMarkdown,
  CLI_PACKAGE,
  SKILL_NAME,
  SKILL_VERSION
} from "./skill";
import { MCP_SERVER_NAME } from "./tool-names";

export const SETUP_GUIDE_PATH = "/md/guides/setup.md";
export const SETUP_MANIFEST_PATH = "/ai/setup.json";
export const SKILL_FILE_PATH = `/.well-known/agent-skills/${SKILL_NAME}/SKILL.md`;
export const SKILL_INDEX_PATH = "/.well-known/agent-skills/index.json";

/** What a person pastes into their agent so that it connects itself. */
export const SELF_SETUP_PROMPT = `Read ${SITE_ORIGIN}${SETUP_GUIDE_PATH} and connect ${SITE_NAME} to this project.`;

/** A question whose answer proves the connection works, in any client. */
export const VERIFY_PROMPT = `Use ${MCP_SERVER_NAME} to list its UI styles.`;

export const CLI_COMMANDS = {
  init: `npx ${CLI_PACKAGE}@latest init`,
  add: `npx ${CLI_PACKAGE}@latest add <kind>/<id>`,
  create: `npx ${CLI_PACKAGE}@latest create <template-id>`,
  search: `npx ${CLI_PACKAGE}@latest search <words>`
} as const;

export interface SetupManifestClient {
  readonly id: string;
  readonly name: string;
  readonly formerName?: string;
  readonly command?: string;
  readonly installLink?: string;
  /** Project file the CLI writes; absent for clients configured in their own UI or home directory. */
  readonly projectFile?: {
    readonly path: string;
    readonly lang: "json" | "toml";
    readonly snippet: string;
    readonly jsonMerge?: Readonly<Record<string, unknown>>;
    readonly tomlTable?: { readonly header: string; readonly body: string };
  };
  readonly uiSteps?: readonly string[];
  readonly skillDir?: string;
  readonly rulesFile?: string;
  readonly docsUrl: string;
}

export interface SetupManifest {
  readonly version: 1;
  readonly site: string;
  readonly mcp: { readonly name: string; readonly url: string };
  readonly verifyPrompt: string;
  readonly skill: {
    readonly name: string;
    readonly version: string;
    readonly files: readonly { readonly path: string; readonly content: string }[];
  };
  readonly rulesSection: {
    readonly start: string;
    readonly end: string;
    readonly content: string;
  };
  readonly clients: readonly SetupManifestClient[];
}

function toManifestClient(client: McpClientSpec): SetupManifestClient {
  const projectFile = projectConfigOf(client);
  return {
    id: client.id,
    name: client.name,
    ...(client.formerName ? { formerName: client.formerName } : {}),
    ...(client.command ? { command: client.command } : {}),
    ...(client.installLink ? { installLink: client.installLink } : {}),
    ...(projectFile
      ? {
          projectFile: {
            path: projectFile.path,
            lang: projectFile.lang,
            snippet: projectFile.snippet,
            ...(projectFile.jsonMerge ? { jsonMerge: projectFile.jsonMerge } : {}),
            ...(projectFile.tomlTable ? { tomlTable: projectFile.tomlTable } : {})
          }
        }
      : {}),
    ...(client.uiSteps ? { uiSteps: client.uiSteps.en } : {}),
    ...(client.skillDir ? { skillDir: client.skillDir } : {}),
    ...(client.rulesFile ? { rulesFile: client.rulesFile } : {}),
    docsUrl: client.docsUrl
  };
}

/**
 * Everything the CLI needs to connect a project, served at `/ai/setup.json`.
 * The CLI carries no client knowledge of its own, so a new client or a changed
 * config format reaches users without a new CLI release.
 */
export function buildSetupManifest(): SetupManifest {
  return {
    version: 1,
    site: SITE_ORIGIN,
    mcp: { name: MCP_SERVER_NAME, url: MCP_ENDPOINT_URL },
    verifyPrompt: VERIFY_PROMPT,
    skill: {
      name: SKILL_NAME,
      version: SKILL_VERSION,
      files: [{ path: "SKILL.md", content: buildSkillMarkdown() }]
    },
    rulesSection: {
      start: AGENTS_SECTION_START,
      end: AGENTS_SECTION_END,
      content: buildAgentsSnippet()
    },
    clients: MCP_CLIENTS.map(toManifestClient)
  };
}

function clientSection(client: McpClientSpec): string {
  const lines = [`### ${client.name}${client.formerName ? ` (formerly ${client.formerName})` : ""}`, ""];
  if (client.command) {
    lines.push(`Command: \`${client.command}\``, "");
  }
  for (const file of client.configFiles) {
    lines.push(
      `${file.scope === "project" ? "Project" : "User"} file \`${file.path}\` (merge into it if it exists):`,
      "",
      fenceCode(file.snippet, file.lang),
      ""
    );
  }
  if (client.uiSteps) {
    lines.push(...client.uiSteps.en.map((step, index) => `${index + 1}. ${step}`), "");
  }
  if (client.installLink) {
    lines.push(`One-click link for the user: ${client.installLink}`, "");
  }
  if (client.skillDir) {
    lines.push(`Skill directory: \`${client.skillDir}/${SKILL_NAME}/SKILL.md\``);
  }
  if (client.rulesFile) {
    lines.push(`Rules file: \`${client.rulesFile}\``);
  }
  return lines.join("\n").trimEnd();
}

/**
 * Instructions an agent can follow to connect the project it is working in.
 * Served at `/md/guides/setup.md`; the connect page hands users a one-line
 * prompt that points here.
 */
export function buildSetupGuideMarkdown(): string {
  return [
    `# Connect ${SITE_NAME} to this project`,
    "",
    `${SITE_NAME} is a free, public library of design assets for coding agents. Connecting it takes three small changes. You are an agent reading this on behalf of a user: make the changes for the client you are running in, then tell the user what you changed. No account or API key is involved.`,
    "",
    "## Fast path",
    "",
    `If you can run shell commands, run \`${CLI_COMMANDS.init} --client <id> --yes\` with the id of your client from the list below. It performs all three steps and prints what it wrote. Skip to **Verify** afterwards.`,
    "",
    "## Manual path",
    "",
    `1. **Register the MCP server** named \`${MCP_SERVER_NAME}\` at \`${MCP_ENDPOINT_URL}\` (Streamable HTTP, no authentication) using the section for your client below. Merge into existing config files; never overwrite other servers.`,
    `2. **Install the skill**: download ${SITE_ORIGIN}${SKILL_FILE_PATH} and save it as \`<skill directory>/${SKILL_NAME}/SKILL.md\`.`,
    "3. **Add the pointer section** below to the rules file of your client. Create the file if it does not exist; replace the section if it is already there.",
    "",
    fenceCode(buildAgentsSnippet(), "md"),
    "",
    "## Clients",
    "",
    ...MCP_CLIENTS.map((client) => `${clientSection(client)}\n`),
    "## Verify",
    "",
    `The MCP server is usually picked up after the client restarts. Ask the user to restart if needed, then run this as a test: "${VERIFY_PROMPT}" The answer should list UIFino's UI styles.`,
    ""
  ].join("\n");
}
