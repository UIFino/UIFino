import { fetchText } from "../http.mjs";

/** The Markdown twin lists a downloadable project as a `- ZIP: <url>` line under Install. */
export function findZipUrl(markdown) {
  return /^- ZIP: (\S+)\s*$/m.exec(markdown)?.[1];
}

/**
 * A video is a reference to copy (beats, SPEC.md, PROMPT.md), not files to drop
 * into a project, so `add` points at where to read it and, when there is one,
 * at the project ZIP. Breakdowns of other people's films have no ZIP.
 */
export async function runAddVideo({ origin, id }) {
  const markdownUrl = `${origin}/md/videos/${encodeURIComponent(id)}.md`;
  let markdown;
  try {
    markdown = await fetchText(markdownUrl);
  } catch (error) {
    if (error.status === 404) {
      error.hint = `Nothing named video/${id}. Try: uifino search <words> --kind video`;
    }
    throw error;
  }
  const zipUrl = findZipUrl(markdown);
  console.log("A video is a reference to copy, so nothing is written to the project.");
  console.log(`Read it (beats, SPEC.md, PROMPT.md): ${markdownUrl}`);
  if (zipUrl) {
    console.log(`Project ZIP to start from: ${zipUrl}`);
  }
}
