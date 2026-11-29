import { NextResponse } from "next/server";
import { getTemplateFiles } from "@/core/template-delivery";
import { buildTemplateZipArchive } from "@/core/template-delivery/zip";
import { findTemplateById } from "@/registry/templates";

export const runtime = "nodejs";

export async function GET(
  _request: Request,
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

  const files = getTemplateFiles(template);
  const archive = buildTemplateZipArchive(template.id, files);

  return new NextResponse(Buffer.from(archive), {
    status: 200,
    headers: {
      "Content-Type": "application/zip",
      "Content-Disposition": `attachment; filename="${template.id}.zip"`,
      "Content-Length": String(archive.byteLength),
      "Cache-Control": "public, max-age=300"
    }
  });
}
