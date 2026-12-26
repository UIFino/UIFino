import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

export const DEFAULT_ACCOUNT_ID = "cb5d3307349a8fde7637f773906ad340";
export const DEFAULT_BUCKET = "uifino-assets";
export const DEFAULT_CDN_BASE = "https://assets.uifino.com";

const MIME_BY_EXT = {
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml"
};

export function contentTypeForPath(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  return MIME_BY_EXT[ext] ?? "application/octet-stream";
}

function wranglerConfigPath() {
  if (process.platform === "win32" && process.env.APPDATA) {
    return path.join(process.env.APPDATA, "xdg.config", ".wrangler", "config", "default.toml");
  }
  const xdg = process.env.XDG_CONFIG_HOME || path.join(os.homedir(), ".config");
  return path.join(xdg, ".wrangler", "config", "default.toml");
}

function readWranglerOAuthToken() {
  const cfgPath = wranglerConfigPath();
  if (!fs.existsSync(cfgPath)) return null;
  const txt = fs.readFileSync(cfgPath, "utf8");
  const match = txt.match(/oauth_token\s*=\s*"([^"]+)"/);
  return match ? match[1] : null;
}

function refreshWranglerToken() {
  const cmd = process.platform === "win32" ? "pnpm.cmd" : "pnpm";
  execFileSync(cmd, ["exec", "wrangler", "whoami"], { stdio: "ignore", shell: process.platform === "win32" });
  return readWranglerOAuthToken();
}

export class R2Client {
  constructor(options = {}) {
    this.accountId = options.accountId || process.env.CLOUDFLARE_ACCOUNT_ID || DEFAULT_ACCOUNT_ID;
    this.bucket = options.bucket || process.env.CATALOG_R2_BUCKET || DEFAULT_BUCKET;
    this.apiBase = `https://api.cloudflare.com/client/v4/accounts/${this.accountId}/r2/buckets/${this.bucket}`;
    this.envToken = process.env.CLOUDFLARE_API_TOKEN || null;
    this.token = this.envToken || readWranglerOAuthToken();
    this.refreshPromise = null;
    if (!this.token) {
      throw new Error(
        "No Cloudflare credentials found. Set CLOUDFLARE_API_TOKEN or run `pnpm exec wrangler login`."
      );
    }
  }

  async ensureFreshToken() {
    if (this.envToken) return this.envToken;
    if (!this.refreshPromise) {
      this.refreshPromise = Promise.resolve().then(() => {
        const next = refreshWranglerToken();
        if (!next) throw new Error("Failed to refresh Wrangler OAuth token.");
        this.token = next;
        return next;
      }).finally(() => {
        this.refreshPromise = null;
      });
    }
    return this.refreshPromise;
  }

  encodeKey(key) {
    return key
      .split("/")
      .map((seg) => encodeURIComponent(seg))
      .join("/");
  }

  async requestWithRetry(url, init, maxAttempts = 8) {
    let lastError = null;
    for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
      try {
        const headers = { ...(init.headers || {}), Authorization: `Bearer ${this.token}` };
        const res = await fetch(url, {
          ...init,
          headers,
          signal: AbortSignal.timeout(90_000)
        });
        const text = await res.text();
        if ((res.status === 401 || res.status === 403) && !this.envToken && attempt < maxAttempts) {
          await this.ensureFreshToken();
          continue;
        }
        if ((res.status === 429 || res.status >= 500) && attempt < maxAttempts) {
          const retryAfter = Number(res.headers.get("retry-after")) || 0;
          const delayMs = Math.max(retryAfter * 1000, 500 * 2 ** Math.min(attempt - 1, 5));
          await new Promise((r) => setTimeout(r, delayMs));
          continue;
        }
        return { ok: res.ok, status: res.status, text };
      } catch (err) {
        lastError = err;
        if (attempt < maxAttempts) {
          const delayMs = 600 * 2 ** Math.min(attempt - 1, 5);
          await new Promise((r) => setTimeout(r, delayMs));
          continue;
        }
      }
    }
    throw lastError || new Error(`Request failed after ${maxAttempts} attempts: ${url}`);
  }

  /** Returns Map<key, { size: number, etag: string }> for all objects matching prefix. */
  async listObjects(prefix = "catalog/") {
    const map = new Map();
    let cursor = null;
    for (;;) {
      const qs = new URLSearchParams({ per_page: "1000" });
      if (prefix) qs.set("prefix", prefix);
      if (cursor) qs.set("cursor", cursor);
      const res = await this.requestWithRetry(`${this.apiBase}/objects?${qs.toString()}`, { method: "GET" });
      if (!res.ok) {
        throw new Error(`R2 list failed (${res.status}): ${res.text.slice(0, 300)}`);
      }
      const data = JSON.parse(res.text);
      const list = Array.isArray(data.result) ? data.result : data.result?.objects || [];
      for (const obj of list) {
        if (obj && typeof obj.key === "string") {
          map.set(obj.key, {
            size: Number(obj.size ?? 0),
            etag: String(obj.etag ?? "").replace(/^"|"$/g, "")
          });
        }
      }
      const nextCursor = data.result_info?.cursor;
      const truncated = Boolean(data.result_info?.is_truncated ?? nextCursor);
      if (!truncated || !nextCursor || list.length === 0) break;
      cursor = nextCursor;
    }
    return map;
  }

  async uploadObject(key, buffer, contentType) {
    const url = `${this.apiBase}/objects/${this.encodeKey(key)}`;
    const res = await this.requestWithRetry(url, {
      method: "PUT",
      headers: {
        "Content-Type": contentType,
        "Content-Length": String(buffer.byteLength),
        "Cache-Control": "public, max-age=31536000, immutable"
      },
      body: buffer
    });
    if (!res.ok) {
      throw new Error(`R2 PUT ${key} failed (${res.status}): ${res.text.slice(0, 300)}`);
    }
    return res.text ? JSON.parse(res.text) : { success: true };
  }

  async deleteObject(key) {
    const url = `${this.apiBase}/objects/${this.encodeKey(key)}`;
    const res = await this.requestWithRetry(url, { method: "DELETE" });
    if (!res.ok && res.status !== 404) {
      throw new Error(`R2 DELETE ${key} failed (${res.status}): ${res.text.slice(0, 300)}`);
    }
  }
}
