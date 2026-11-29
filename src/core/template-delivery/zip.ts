import { deflateRawSync } from "node:zlib";

const CRC32_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[i] = c >>> 0;
  }
  return table;
})();

function crc32(bytes: Uint8Array): number {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    const b = bytes[i] ?? 0;
    const lookup = CRC32_TABLE[(crc ^ b) & 0xff] ?? 0;
    crc = (crc >>> 8) ^ lookup;
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function sanitizeArchiveSegment(segment: string): string {
  return segment.replace(/[^a-zA-Z0-9._-]/g, "-").replace(/^-+|-+$/g, "") || "template";
}

function sanitizeRelativePath(relPath: string): string | null {
  const segments = relPath
    .replace(/\\/g, "/")
    .split("/")
    .map((s) => s.trim())
    .filter((s) => s.length > 0 && s !== "." && s !== "..");
  return segments.length > 0 ? segments.join("/") : null;
}

function getDosTimestamp(date: Date): { readonly time: number; readonly day: number } {
  const year = Math.max(1980, date.getUTCFullYear());
  const month = date.getUTCMonth() + 1;
  const day = date.getUTCDate();
  const hours = date.getUTCHours();
  const minutes = date.getUTCMinutes();
  const seconds = Math.floor(date.getUTCSeconds() / 2);

  return {
    time: ((hours & 0x1f) << 11) | ((minutes & 0x3f) << 5) | (seconds & 0x1f),
    day: (((year - 1980) & 0x7f) << 9) | ((month & 0x0f) << 5) | (day & 0x1f)
  };
}

function concatUint8Arrays(chunks: readonly Uint8Array[]): Uint8Array {
  const total = chunks.reduce((sum, chunk) => sum + chunk.byteLength, 0);
  const out = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    out.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return out;
}

interface CentralEntry {
  readonly nameBytes: Uint8Array;
  readonly method: number;
  readonly crc: number;
  readonly compressedSize: number;
  readonly uncompressedSize: number;
  readonly localHeaderOffset: number;
  readonly dosTime: number;
  readonly dosDate: number;
}

/**
 * Builds a standard PKZIP archive containing all template files under `<rootDir>/`.
 */
export function buildTemplateZipArchive(
  rootDir: string,
  files: Readonly<Record<string, string>>
): Uint8Array {
  const encoder = new TextEncoder();
  const safeRoot = sanitizeArchiveSegment(rootDir);
  const { time: dosTime, day: dosDate } = getDosTimestamp(new Date("2026-01-01T00:00:00Z"));
  const sortedPaths = Object.keys(files).sort((a, b) => a.localeCompare(b));

  const localChunks: Uint8Array[] = [];
  const centralEntries: CentralEntry[] = [];
  let currentOffset = 0;

  for (const rawPath of sortedPaths) {
    const cleanRel = sanitizeRelativePath(rawPath);
    if (!cleanRel) continue;

    const fullEntryName = `${safeRoot}/${cleanRel}`;
    const nameBytes = encoder.encode(fullEntryName);
    const rawBytes = encoder.encode(files[rawPath] ?? "");
    const checksum = crc32(rawBytes);

    const deflated = deflateRawSync(rawBytes);
    const useDeflate = deflated.byteLength < rawBytes.byteLength && rawBytes.byteLength > 0;
    const payload = useDeflate ? deflated : rawBytes;
    const method = useDeflate ? 8 : 0;

    const localHeader = new Uint8Array(30 + nameBytes.byteLength);
    const lv = new DataView(localHeader.buffer);
    lv.setUint32(0, 0x04034b50, true); // Local file header signature
    lv.setUint16(4, 20, true); // Version needed to extract (2.0)
    lv.setUint16(6, 0x0800, true); // UTF-8 filename flag
    lv.setUint16(8, method, true);
    lv.setUint16(10, dosTime, true);
    lv.setUint16(12, dosDate, true);
    lv.setUint32(14, checksum, true);
    lv.setUint32(18, payload.byteLength, true);
    lv.setUint32(22, rawBytes.byteLength, true);
    lv.setUint16(26, nameBytes.byteLength, true);
    lv.setUint16(28, 0, true); // Extra field length
    localHeader.set(nameBytes, 30);

    localChunks.push(localHeader, payload);
    centralEntries.push({
      nameBytes,
      method,
      crc: checksum,
      compressedSize: payload.byteLength,
      uncompressedSize: rawBytes.byteLength,
      localHeaderOffset: currentOffset,
      dosTime,
      dosDate
    });

    currentOffset += localHeader.byteLength + payload.byteLength;
  }

  const centralChunks: Uint8Array[] = [];
  let centralSize = 0;

  for (const entry of centralEntries) {
    const cdr = new Uint8Array(46 + entry.nameBytes.byteLength);
    const cv = new DataView(cdr.buffer);
    cv.setUint32(0, 0x02014b50, true); // Central directory file header signature
    cv.setUint16(4, 0x0314, true); // Version made by (Unix / 2.0)
    cv.setUint16(6, 20, true); // Version needed
    cv.setUint16(8, 0x0800, true); // UTF-8 flag
    cv.setUint16(10, entry.method, true);
    cv.setUint16(12, entry.dosTime, true);
    cv.setUint16(14, entry.dosDate, true);
    cv.setUint32(16, entry.crc, true);
    cv.setUint32(20, entry.compressedSize, true);
    cv.setUint32(24, entry.uncompressedSize, true);
    cv.setUint16(28, entry.nameBytes.byteLength, true);
    cv.setUint16(30, 0, true); // Extra field length
    cv.setUint16(32, 0, true); // File comment length
    cv.setUint16(34, 0, true); // Disk number start
    cv.setUint16(36, 0, true); // Internal attributes
    cv.setUint32(38, 0o100644 << 16, true); // External attributes
    cv.setUint32(42, entry.localHeaderOffset, true);
    cdr.set(entry.nameBytes, 46);

    centralChunks.push(cdr);
    centralSize += cdr.byteLength;
  }

  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  ev.setUint32(0, 0x06054b50, true); // End of central directory signature
  ev.setUint16(4, 0, true);
  ev.setUint16(6, 0, true);
  ev.setUint16(8, centralEntries.length, true);
  ev.setUint16(10, centralEntries.length, true);
  ev.setUint32(12, centralSize, true);
  ev.setUint32(16, currentOffset, true);
  ev.setUint16(20, 0, true);

  return concatUint8Arrays([...localChunks, ...centralChunks, eocd]);
}
