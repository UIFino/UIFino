/**
 * Protocol revisions the server speaks. `2026-07-28` is stateless: every
 * request carries its own version and there is no handshake. Earlier revisions
 * open with `initialize`. Both eras are served from the same endpoint.
 */
export const MODERN_PROTOCOL_VERSION = "2026-07-28";

/** Newest first. */
export const LEGACY_PROTOCOL_VERSIONS = ["2025-11-25", "2025-06-18", "2025-03-26"] as const;
export type LegacyProtocolVersion = (typeof LEGACY_PROTOCOL_VERSIONS)[number];

export const LATEST_LEGACY_VERSION: LegacyProtocolVersion = "2025-11-25";

/** Assumed when a legacy client omits the version header, as the legacy transport prescribes. */
export const LEGACY_FALLBACK_VERSION: LegacyProtocolVersion = "2025-03-26";

export const SUPPORTED_PROTOCOL_VERSIONS: readonly string[] = [
  MODERN_PROTOCOL_VERSION,
  ...LEGACY_PROTOCOL_VERSIONS
];

export function isLegacyVersion(value: string | null | undefined): value is LegacyProtocolVersion {
  return (LEGACY_PROTOCOL_VERSIONS as readonly string[]).includes(value ?? "");
}

/** Structured tool output and tool titles arrived with `2025-06-18`. */
export function supportsStructuredOutput(version: string): boolean {
  return version !== "2025-03-26";
}

export const META_KEYS = {
  protocolVersion: "io.modelcontextprotocol/protocolVersion",
  clientCapabilities: "io.modelcontextprotocol/clientCapabilities",
  clientInfo: "io.modelcontextprotocol/clientInfo",
  serverInfo: "io.modelcontextprotocol/serverInfo"
} as const;

export const RPC_ERROR = {
  parse: -32700,
  invalidRequest: -32600,
  methodNotFound: -32601,
  invalidParams: -32602,
  internal: -32603,
  headerMismatch: -32020,
  unsupportedProtocolVersion: -32022
} as const;

/** How long clients may reuse discovery and tool-list answers; they only change on deploy. */
export const LIST_TTL_MS = 3_600_000;
