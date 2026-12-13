import { CliError } from "./errors.mjs";

const TIMEOUT_MS = 20_000;

async function request(url, init) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  let response;
  try {
    response = await fetch(url, { ...init, signal: controller.signal });
  } catch (error) {
    if (error?.name === "AbortError") {
      throw new CliError(`Request to ${url} timed out after ${TIMEOUT_MS / 1000}s.`);
    }
    const reason = error?.cause?.code ?? error?.cause?.message ?? error?.message ?? "network error";
    throw new CliError(`Could not reach ${url} (${reason}).`);
  } finally {
    clearTimeout(timer);
  }
  let text;
  try {
    text = await response.text();
  } catch {
    throw new CliError(`Connection to ${url} dropped while reading the answer.`);
  }
  if (!response.ok) {
    const error = new CliError(`${init.method} ${url} answered ${response.status} ${response.statusText}`.trim() + ".");
    error.status = response.status;
    throw error;
  }
  return { text, contentType: response.headers.get("content-type") ?? "" };
}

function parseJson(text, url) {
  try {
    return JSON.parse(text);
  } catch {
    const dataLine = text.split("\n").find((line) => line.startsWith("data:"));
    if (dataLine) {
      try {
        return JSON.parse(dataLine.slice(5).trim());
      } catch {}
    }
    throw new CliError(`${url} did not answer with JSON.`);
  }
}

export async function fetchJson(url) {
  const { text } = await request(url, { method: "GET", headers: { Accept: "application/json" } });
  return parseJson(text, url);
}

export async function fetchText(url) {
  const { text } = await request(url, { method: "GET", headers: { Accept: "text/markdown, text/plain" } });
  return text;
}

export async function postJson(url, body) {
  const { text } = await request(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json, text/event-stream",
      "MCP-Protocol-Version": "2025-11-25"
    },
    body: JSON.stringify(body)
  });
  return parseJson(text, url);
}
