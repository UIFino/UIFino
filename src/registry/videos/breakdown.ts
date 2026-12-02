import type { BreakdownSource } from "./types";

/**
 * Link into the original film at `seconds`. YouTube and Bilibili accept a start time;
 * for other hosts the plain link is returned, since a guessed parameter would be ignored.
 */
export function buildSourceLink(source: Pick<BreakdownSource, "url" | "platform">, seconds: number): string {
  const whole = Math.max(0, Math.floor(seconds));
  try {
    const url = new URL(source.url);
    if (source.platform === "youtube") {
      url.searchParams.set("t", `${whole}s`);
      return url.toString();
    }
    if (source.platform === "bilibili") {
      url.searchParams.set("t", String(whole));
      return url.toString();
    }
  } catch {
    // fall through to the plain link
  }
  return source.url;
}

const PROMPT_HEADING = /^##\s*(照这个结构|Write your own)/m;

/**
 * BREAKDOWN.md ends with a "## 照这个结构写你自己的片" section holding the prompt as a
 * blockquote. Returns the prompt without the quote markers, or "" when the section is missing.
 */
export function extractBreakdownPrompt(markdown: string): string {
  const match = PROMPT_HEADING.exec(markdown);
  if (!match) return "";
  const rest = markdown.slice(match.index).split("\n").slice(1);
  const lines: string[] = [];
  for (const line of rest) {
    if (/^##\s/.test(line)) break;
    if (line.startsWith(">")) lines.push(line.replace(/^>\s?/, ""));
  }
  return lines.join("\n").trim();
}

/** "中文 / English" strings from the entry data: pick the half for the page language. */
export function pickBilingual(value: string | undefined, isZh: boolean): string | undefined {
  if (!value) return value;
  const parts = value.split(" / ");
  if (parts.length < 2) return value;
  const hasCjk = (text: string) => /[㐀-鿿]/.test(text);
  const zhPart = parts.find(hasCjk);
  const enPart = parts.find((p) => !hasCjk(p));
  if (isZh) return zhPart ?? value;
  return enPart ?? value;
}
