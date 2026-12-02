import { MCP_ENDPOINT_URL, SITE_NAME } from "@/core/site";
import { MCP_SERVER_NAME } from "../tool-names";
import type { McpClientConfigFile } from "./types";

export const SERVER = MCP_SERVER_NAME;
export const URL_VALUE = MCP_ENDPOINT_URL;

function toBase64(text: string): string {
  return btoa(String.fromCharCode(...new TextEncoder().encode(text)));
}

/** JSON config file whose servers live under one or two nested keys. */
export function jsonConfig(
  path: string,
  scope: McpClientConfigFile["scope"],
  keys: readonly string[],
  server: Readonly<Record<string, unknown>>,
  extraRoot: Readonly<Record<string, unknown>> = {}
): McpClientConfigFile {
  const nested = keys.reduceRight<Record<string, unknown>>(
    (inner, key) => ({ [key]: inner }),
    { [SERVER]: server }
  );
  const jsonMerge = { ...extraRoot, ...nested };
  return {
    path,
    scope,
    lang: "json",
    snippet: `${JSON.stringify(jsonMerge, null, 2)}\n`,
    jsonMerge
  };
}

export function tomlConfig(path: string, scope: McpClientConfigFile["scope"]): McpClientConfigFile {
  const header = `[mcp_servers.${SERVER}]`;
  const body = `url = "${URL_VALUE}"`;
  return { path, scope, lang: "toml", snippet: `${header}\n${body}\n`, tomlTable: { header, body } };
}

/** Opens the "add custom connector" dialog of claude.ai with name and URL filled in. */
export function claudeConnectorLink(): string {
  return `https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=${SITE_NAME}&connectorUrl=${encodeURIComponent(URL_VALUE)}`;
}

/** Grok Build kept the Cursor deeplink scheme after the rename. */
export function grokBuildInstallLink(): string {
  const config = toBase64(JSON.stringify({ url: URL_VALUE }));
  return `cursor://anysphere.cursor-deeplink/mcp/install?name=${SERVER}&config=${encodeURIComponent(config)}`;
}

export function vscodeInstallLink(): string {
  const config = JSON.stringify({ name: SERVER, type: "http", url: URL_VALUE });
  return `vscode:mcp/install?${encodeURIComponent(config)}`;
}
