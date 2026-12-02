/**
 * Response size budgeting. AI clients cap tool output (Claude Code warns at
 * 10k tokens and rejects past 25k by default), so every channel that feeds a
 * model plans its payload against a byte budget instead of dumping whole
 * projects into the context window.
 */

/** Default ceiling for one tool answer, about 12k tokens of mixed code and prose. */
export const DELIVERY_BYTE_BUDGET = 48_000;

/** Files larger than this are listed in the first answer but not inlined. */
export const INLINE_FILE_BYTE_LIMIT = 24_000;

const encoder = new TextEncoder();

export function byteLength(text: string): number {
  return encoder.encode(text).byteLength;
}

/**
 * Rough token estimate good enough for budgeting and for the sandbox readout:
 * Latin text averages about four bytes per token, CJK about one token per
 * character (three UTF-8 bytes).
 */
export function estimateTokens(text: string): number {
  const cjkChars = text.match(/[㐀-鿿]/g)?.length ?? 0;
  const otherBytes = byteLength(text) - cjkChars * 3;
  return Math.ceil(cjkChars + otherBytes / 4);
}

export interface SizedItem<T> {
  readonly item: T;
  readonly bytes: number;
}

export interface BudgetPlan<T> {
  readonly included: readonly T[];
  readonly deferred: readonly T[];
  readonly usedBytes: number;
}

/**
 * Takes items in order until the budget is spent. The first item is always
 * included so a caller asking for one oversized file still gets an answer.
 */
export function planWithinBudget<T>(items: readonly SizedItem<T>[], budget: number): BudgetPlan<T> {
  const included: T[] = [];
  const deferred: T[] = [];
  let usedBytes = 0;
  for (const { item, bytes } of items) {
    if (included.length === 0 || usedBytes + bytes <= budget) {
      included.push(item);
      usedBytes += bytes;
    } else {
      deferred.push(item);
    }
  }
  return { included, deferred, usedBytes };
}

export interface TextSlice {
  readonly text: string;
  readonly startLine: number;
  readonly endLine: number;
  readonly totalLines: number;
  /** 1-based line to request next, or undefined when the slice reaches the end. */
  readonly nextLine?: number;
}

/** Cuts a window of whole lines out of a text so that it fits a byte budget. */
export function sliceLines(text: string, startLine: number, budget: number): TextSlice {
  const lines = text.split("\n");
  const totalLines = lines.length;
  const first = Math.min(Math.max(1, Math.floor(startLine)), totalLines);
  const picked: string[] = [];
  let used = 0;
  for (let index = first - 1; index < totalLines; index += 1) {
    const line = lines[index] ?? "";
    const cost = byteLength(line) + 1;
    if (picked.length > 0 && used + cost > budget) {
      break;
    }
    picked.push(line);
    used += cost;
  }
  const endLine = first + picked.length - 1;
  return {
    text: picked.join("\n"),
    startLine: first,
    endLine,
    totalLines,
    ...(endLine < totalLines ? { nextLine: endLine + 1 } : {})
  };
}

export function formatBytes(bytes: number): string {
  return bytes < 1024 ? `${bytes} B` : `${(bytes / 1024).toFixed(1)} KB`;
}
