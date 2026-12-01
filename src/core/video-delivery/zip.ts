import { buildTemplateZipArchive } from "@/core/template-delivery/zip";

/**
 * Builds a pure-JS PKZIP archive for a video project (Cloudflare Workers compatible).
 */
export function buildVideoZipArchive(
  rootDir: string,
  files: Readonly<Record<string, string>>
): Uint8Array {
  return buildTemplateZipArchive(rootDir, files);
}
