import { NextResponse } from "next/server";
import type { ThemeMode } from "@/core/tokens";
import {
  buildVideoProjectFiles,
  parseMotionParamsParam,
  parseSlotOverridesParam,
  resolveVideoSkin
} from "@/core/video-delivery";
import { buildVideoZipArchive } from "@/core/video-delivery/zip";
import {
  isVideoAspectRatio,
  isVideoExportFormat,
  type VideoExportFormat
} from "@/core/video-engine";
import { ALL_WORKBENCH_SKINS } from "@/registry/skins";
import { findVideoById } from "@/registry/videos";

export const runtime = "nodejs";

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const video = findVideoById(id);

  if (!video) {
    return NextResponse.json(
      { error: `Video asset "${id}" not found.` },
      { status: 404 }
    );
  }

  const { searchParams } = new URL(request.url);
  const formatParam = searchParams.get("format")?.trim();
  const format: VideoExportFormat = isVideoExportFormat(formatParam) ? formatParam : "native";
  const requestedSkin = searchParams.get("skin")?.trim() || undefined;
  const modeParam = searchParams.get("mode")?.trim();
  const mode: ThemeMode =
    modeParam === "light" || modeParam === "dark" ? modeParam : video.defaultMode;
  const aspectParam = searchParams.get("aspect")?.trim();
  const aspect = isVideoAspectRatio(aspectParam) ? aspectParam : video.defaultAspect;
  const locale = searchParams.get("locale")?.trim() === "en" ? "en" : "zh";
  const slotOverrides = parseSlotOverridesParam(video, searchParams.get("slots"));
  const motionParams = parseMotionParamsParam(video, searchParams.get("params"));

  const resolvedSkin = resolveVideoSkin(video, ALL_WORKBENCH_SKINS, requestedSkin);
  const files = buildVideoProjectFiles({
    video,
    skin: resolvedSkin,
    mode,
    format,
    aspect,
    slotOverrides,
    motionParams,
    locale
  });

  const parts = [video.id];
  if (format !== "native") parts.push(format);
  if (!resolvedSkin.isDefault) parts.push(resolvedSkin.id);
  const archiveName = parts.join("-");
  const archive = buildVideoZipArchive(archiveName, files);

  return new NextResponse(Buffer.from(archive), {
    status: 200,
    headers: {
      "Content-Type": "application/zip",
      "Content-Disposition": `attachment; filename="${archiveName}.zip"`,
      "Content-Length": String(archive.byteLength),
      "Cache-Control": "public, max-age=300"
    }
  });
}
