import fs from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";

export const WEBP_MAX_DIMENSION = 16383;
export const WEBP_QUALITY = 88;
export const WEBP_EFFORT = 4;
export const TALL_JPEG_QUALITY = 84;

let cachedSharp = null;

export function loadSharp() {
  if (cachedSharp) return cachedSharp;
  const fromNext = createRequire(createRequire(import.meta.url).resolve("next/package.json"));
  cachedSharp = fromNext("sharp");
  return cachedSharp;
}

/**
 * Optimizes a single catalog asset file without mutating the source on disk.
 * - `.jpg`/`.jpeg` <= 16,383 px in both dimensions -> WebP (quality 88, effort 4)
 * - `.jpg`/`.jpeg` >  16,383 px in either dimension -> progressive MozJPEG (quality 84)
 * - `.webp`, `.png`, `.svg` -> kept verbatim
 *
 * Returns { targetRelPath, buffer, origBytes, outBytes, mode, width, height }.
 */
export async function optimizeCatalogFile(absPath, relPath) {
  const ext = path.extname(absPath).toLowerCase();
  const origBuf = fs.readFileSync(absPath);
  const origBytes = origBuf.byteLength;

  if (ext !== ".jpg" && ext !== ".jpeg") {
    return {
      targetRelPath: relPath,
      buffer: origBuf,
      origBytes,
      outBytes: origBytes,
      mode: "passthrough",
      width: 0,
      height: 0
    };
  }

  const sharp = loadSharp();
  const meta = await sharp(origBuf, { limitInputPixels: false }).metadata();
  const width = meta.width ?? 0;
  const height = meta.height ?? 0;

  if (width > 0 && height > 0 && width <= WEBP_MAX_DIMENSION && height <= WEBP_MAX_DIMENSION) {
    const webpBuf = await sharp(origBuf, { limitInputPixels: false })
      .webp({ quality: WEBP_QUALITY, effort: WEBP_EFFORT })
      .toBuffer();
    const targetRelPath = relPath.replace(/\.jpe?g$/i, ".webp");
    return {
      targetRelPath,
      buffer: webpBuf,
      origBytes,
      outBytes: webpBuf.byteLength,
      mode: "webp",
      width,
      height
    };
  }

  // Tall full-page screenshot exceeding WebP 16,383 px limit: progressive MozJPEG
  const mozBuf = await sharp(origBuf, { limitInputPixels: false })
    .jpeg({ quality: TALL_JPEG_QUALITY, progressive: true, mozjpeg: true })
    .toBuffer();

  if (mozBuf.byteLength < origBytes) {
    return {
      targetRelPath: relPath,
      buffer: mozBuf,
      origBytes,
      outBytes: mozBuf.byteLength,
      mode: "mozjpeg",
      width,
      height
    };
  }

  return {
    targetRelPath: relPath,
    buffer: origBuf,
    origBytes,
    outBytes: origBytes,
    mode: "jpg-kept",
    width,
    height
  };
}
