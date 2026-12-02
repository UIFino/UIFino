import { SITE_ORIGIN } from "@/core/site";
import { LLMS_TXT_PATH } from "./llms-txt";

/**
 * Cloudflare Content Signals (https://contentsignals.org): the site opts in to
 * search indexing, live AI answers and AI training to maximize exposure.
 */
export const CONTENT_SIGNAL = "search=yes, ai-input=yes, ai-train=yes";

/** Paths with no crawlable content (JSON APIs, ZIP downloads). */
export const CRAWL_DISALLOWED_PATHS: readonly string[] = ["/api/"];

/**
 * AI crawlers welcomed explicitly. They are already covered by `User-agent: *`;
 * naming them makes the opt-in unambiguous for operators that look for their
 * own token first.
 */
export const AI_CRAWLER_USER_AGENTS: readonly string[] = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Amazonbot",
  "Meta-ExternalAgent",
  "DuckAssistBot",
  "MistralAI-User",
  "CCBot",
  "Bytespider"
];

function policyGroup(userAgents: readonly string[]): string[] {
  return [
    ...userAgents.map((agent) => `User-agent: ${agent}`),
    `Content-Signal: ${CONTENT_SIGNAL}`,
    "Allow: /",
    ...CRAWL_DISALLOWED_PATHS.map((path) => `Disallow: ${path}`)
  ];
}

/** Builds `/robots.txt` (RFC 9309) with Content Signals and the sitemap location. */
export function buildRobotsTxt(): string {
  return [
    "# Search engines and AI crawlers are welcome.",
    `# AI-readable site index: ${SITE_ORIGIN}${LLMS_TXT_PATH}`,
    "",
    ...policyGroup(["*"]),
    "",
    ...policyGroup(AI_CRAWLER_USER_AGENTS),
    "",
    `Sitemap: ${SITE_ORIGIN}/sitemap.xml`,
    ""
  ].join("\n");
}
