/**
 * How each AI client is connected to the MCP server. One definition feeds the
 * connect page, the setup guide an agent can read, and the manifest the CLI
 * applies, so a config format only ever has to be corrected in one place.
 */

export interface LocalizedText {
  readonly zh: string;
  readonly en: string;
}

export type McpClientKind = "terminal" | "editor" | "chat";

export interface McpClientConfigFile {
  /** Path as the user sees it: project-relative, or starting with `~` for the home directory. */
  readonly path: string;
  readonly scope: "project" | "user";
  readonly lang: "json" | "toml";
  /** Complete file content for a project that has no such file yet. */
  readonly snippet: string;
  /** Object deep-merged into an existing JSON file. */
  readonly jsonMerge?: Readonly<Record<string, unknown>>;
  /** Table appended to an existing TOML file unless its header is already present. */
  readonly tomlTable?: { readonly header: string; readonly body: string };
}

export interface McpClientSpec {
  readonly id: string;
  /** Name the vendor uses today. */
  readonly name: string;
  /** Name people may still know it by after a rename. */
  readonly formerName?: string;
  readonly kind: McpClientKind;
  /** One shell command that registers the server, for clients that ship one. */
  readonly command?: string;
  /** Link that opens the client's own "add server" dialog with the fields filled in. */
  readonly installLink?: string;
  /** Config files in order of preference; the first project-scoped one is what the CLI writes. */
  readonly configFiles: readonly McpClientConfigFile[];
  /** Click path for clients that are configured in their own UI. */
  readonly uiSteps?: { readonly zh: readonly string[]; readonly en: readonly string[] };
  /** Client-specific way to confirm the connection, on top of the universal test prompt. */
  readonly verify?: LocalizedText;
  /** Project directory this client loads Agent Skills from. */
  readonly skillDir?: string;
  /** Project rules file this client loads into every conversation. */
  readonly rulesFile?: string;
  readonly docsUrl: string;
  readonly note?: LocalizedText;
}
