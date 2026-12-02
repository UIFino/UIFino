/**
 * Server-side access to the full library (includes SPEC.md / PROMPT.md text).
 * Do not import this from client components: it would ship every entry's text to the browser.
 * Client code uses the slim cards from `@/registry/videos` instead.
 */
import { BREAKDOWN_LIBRARY, VIDEO_LIBRARY } from "./library.generated";
import type { BreakdownEntry, VideoLibraryEntry } from "./types";

export const VIDEO_ITEMS: readonly VideoLibraryEntry[] = VIDEO_LIBRARY;

export function findVideoById(id: string): VideoLibraryEntry | undefined {
  return VIDEO_ITEMS.find((v) => v.id === id);
}

/** Previous / next entry in library order, wrapping around. */
export function getVideoNeighbors(id: string): {
  readonly prev: VideoLibraryEntry | undefined;
  readonly next: VideoLibraryEntry | undefined;
} {
  const idx = VIDEO_ITEMS.findIndex((v) => v.id === id);
  if (idx < 0 || VIDEO_ITEMS.length < 2) return { prev: undefined, next: undefined };
  return {
    prev: VIDEO_ITEMS[(idx - 1 + VIDEO_ITEMS.length) % VIDEO_ITEMS.length],
    next: VIDEO_ITEMS[(idx + 1) % VIDEO_ITEMS.length]
  };
}

/** Entries referenced by `ids` that exist in the library, in the given order. */
export function resolveVideoRefs(ids: readonly string[]): {
  readonly found: readonly VideoLibraryEntry[];
  readonly missing: readonly string[];
} {
  const found: VideoLibraryEntry[] = [];
  const missing: string[] = [];
  for (const id of ids) {
    const hit = findVideoById(id);
    if (hit) found.push(hit);
    else missing.push(id);
  }
  return { found, missing };
}

export interface VideoPromptSections {
  readonly copy: string;
  readonly learn: string;
}

/**
 * PROMPT.md has two sections: "照抄复刻" (copy it) and "只学手法" (learn the technique).
 * Splits on `## ` headings; a missing section comes back empty.
 */
export function splitVideoPrompt(markdown: string): VideoPromptSections {
  const parts = markdown.split(/^## +/m).slice(1);
  let copy = "";
  let learn = "";
  for (const part of parts) {
    const nl = part.indexOf("\n");
    const heading = (nl < 0 ? part : part.slice(0, nl)).trim();
    const body = (nl < 0 ? "" : part.slice(nl + 1)).trim();
    if (/照抄|复刻|copy|replicate/i.test(heading)) copy = body;
    else if (/手法|technique|learn/i.test(heading)) learn = body;
  }
  return { copy, learn };
}

export const BREAKDOWN_ITEMS: readonly BreakdownEntry[] = BREAKDOWN_LIBRARY;

export function findBreakdownById(id: string): BreakdownEntry | undefined {
  return BREAKDOWN_ITEMS.find((b) => b.id === id);
}

/** Breakdowns that point at `id` from a beat or a technique. */
export function findBreakdownsUsing(id: string): readonly BreakdownEntry[] {
  return BREAKDOWN_ITEMS.filter(
    (b) => b.beats.some((beat) => beat.uses?.includes(id)) || b.techniques.some((t) => t.uses === id)
  );
}

/** Previous / next breakdown, wrapping around. */
export function getBreakdownNeighbors(id: string): {
  readonly prev: BreakdownEntry | undefined;
  readonly next: BreakdownEntry | undefined;
} {
  const idx = BREAKDOWN_ITEMS.findIndex((v) => v.id === id);
  if (idx < 0 || BREAKDOWN_ITEMS.length < 2) return { prev: undefined, next: undefined };
  return {
    prev: BREAKDOWN_ITEMS[(idx - 1 + BREAKDOWN_ITEMS.length) % BREAKDOWN_ITEMS.length],
    next: BREAKDOWN_ITEMS[(idx + 1) % BREAKDOWN_ITEMS.length]
  };
}
