import { NextResponse } from "next/server";
import { getTemplateFiles, resolveTemplateSkin } from "@/core/template-delivery";
import { buildTemplateZipArchive } from "@/core/template-delivery/zip";
import { ALL_WORKBENCH_SKINS } from "@/registry/skins";
import { findTemplateById } from "@/registry/templates";

export const runtime = "nodejs";

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const template = findTemplateById(id);

  if (!template) {
    return NextResponse.json(
      { error: `Template "${id}" not found.` },
      { status: 404 }
    );
  }

  const { searchParams } = new URL(request.url);
  const requestedSkin = searchParams.get("skin")?.trim() || undefined;
  const resolvedSkin = resolveTemplateSkin(template, ALL_WORKBENCH_SKINS, requestedSkin);
  const files = getTemplateFiles(template, resolvedSkin);
  const archiveName = resolvedSkin.isDefault ? template.id : `${template.id}-${resolvedSkin.id}`;
  const archive = buildTemplateZipArchive(archiveName, files);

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
