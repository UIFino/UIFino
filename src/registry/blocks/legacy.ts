/**
 * v3 component ids → v4 blocks. Old links, templates and search results resolve through this,
 * and next.config.ts turns it into permanent redirects. Keep it free of imports so the config can load it.
 */
export const LEGACY_COMPONENTS: Readonly<Record<string, { readonly category: string; readonly name: string }>> = {
  "cmdk-protocol-palette": { category: "command", name: "command-palette" },
  "ai-chat-agent-thread": { category: "ai-chat", name: "agent-thread" },
  "auth-passkey-card": { category: "auth", name: "passkey-sign-in" },
  "stats-kpi-strip": { category: "stats", name: "kpi-strip" },
  "table-telemetry-directory": { category: "tables", name: "service-directory" },
  "bento-protocol-grid": { category: "bento", name: "feature-bento" },
  "hero-tilted-showcase": { category: "hero", name: "hero-tilted-panels" },
  "hero-telemetry-counter": { category: "hero", name: "hero-live-metrics" },
  "pricing-3tier-divided": { category: "pricing", name: "pricing-tiers" },
  "motion-rolling-ticker": { category: "counters", name: "rolling-number" }
};

export function legacyComponentRedirects() {
  return Object.entries(LEGACY_COMPONENTS).map(([id, target]) => ({
    source: `/:locale(zh|en)/components/:category/${id}`,
    destination: `/:locale/components/${target.category}/${target.name}`,
    permanent: true
  }));
}
