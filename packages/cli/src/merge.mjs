export function stripJsonComments(text) {
  const source = text.replace(/^﻿/, "");
  const out = [];
  let pendingComma = -1;
  let index = 0;
  while (index < source.length) {
    const char = source[index];
    const next = source[index + 1];
    if (char === '"') {
      pendingComma = -1;
      let end = index + 1;
      while (end < source.length && source[end] !== '"') end += source[end] === "\\" ? 2 : 1;
      out.push(source.slice(index, end + 1));
      index = end + 1;
      continue;
    }
    if (char === "/" && next === "/") {
      while (index < source.length && source[index] !== "\n") index += 1;
      continue;
    }
    if (char === "/" && next === "*") {
      const end = source.indexOf("*/", index + 2);
      index = end === -1 ? source.length : end + 2;
      continue;
    }
    if (char === ",") {
      pendingComma = out.length;
    } else if (char === "}" || char === "]") {
      if (pendingComma !== -1) out[pendingComma] = "";
      pendingComma = -1;
    } else if (!/\s/.test(char)) {
      pendingComma = -1;
    }
    out.push(char);
    index += 1;
  }
  return out.join("");
}

function isPlainObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function deepMerge(target, source) {
  const result = { ...target };
  for (const [key, value] of Object.entries(source)) {
    result[key] = isPlainObject(value) && isPlainObject(result[key]) ? deepMerge(result[key], value) : value;
  }
  return result;
}

export function mergeJsonFile(existingText, patch) {
  let parsed;
  try {
    parsed = JSON.parse(stripJsonComments(existingText));
  } catch {
    return { ok: false };
  }
  if (!isPlainObject(parsed)) return { ok: false };
  const merged = deepMerge(parsed, patch);
  if (JSON.stringify(merged) === JSON.stringify(parsed)) return { ok: true, text: existingText };
  return { ok: true, text: `${JSON.stringify(merged, null, 2)}\n` };
}

export function appendTomlTable(existingText, { header, body }) {
  const wanted = header.trim();
  if (existingText.split(/\r?\n/).some((line) => line.trim() === wanted)) return existingText;
  const table = `${wanted}\n${body.trimEnd()}\n`;
  const base = existingText.trimEnd();
  return base === "" ? table : `${base}\n\n${table}`;
}

export function upsertMarkedSection(existingText, { start, end, content }) {
  const section = content.replace(/\s+$/, "");
  const startIndex = existingText.indexOf(start);
  const endIndex = startIndex === -1 ? -1 : existingText.indexOf(end, startIndex + start.length);
  let result;
  if (startIndex !== -1 && endIndex !== -1) {
    result = existingText.slice(0, startIndex) + section + existingText.slice(endIndex + end.length);
  } else {
    const base = existingText.trimEnd();
    result = base === "" ? section : `${base}\n\n${section}`;
  }
  return `${result.trimEnd()}\n`;
}
