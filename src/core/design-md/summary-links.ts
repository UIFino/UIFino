/** Keep authored copy intact while making explicit HTTPS attribution URLs accessible. */
export function splitSummaryLinks(text: string): { text: string; href?: string }[] {
  const parts: { text: string; href?: string }[] = [];
  let end = 0;

  for (const match of text.matchAll(/https:\/\/[^\s<>"'，。！？；：、（）【】「」“”‘’]+/gu)) {
    const label = match[0].replace(/[.,!?:;\])]+$/u, "");
    if (!URL.canParse(label)) continue;
    const url = new URL(label);
    if (url.protocol !== "https:" || url.username || url.password) continue;

    if (end < match.index) parts.push({ text: text.slice(end, match.index) });
    parts.push({ text: label, href: label });
    end = match.index + label.length;
  }

  if (end < text.length) parts.push({ text: text.slice(end) });
  return parts;
}
