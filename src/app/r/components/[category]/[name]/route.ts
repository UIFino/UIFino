import { NextResponse } from "next/server";
import { buildShadcnRegistryItem, type ShadcnRegistryItemOptions } from "@/core/ai-delivery";

function parseRegistryOptions(urlString: string): ShadcnRegistryItemOptions {
  const { searchParams } = new URL(urlString);
  const skinId = searchParams.get("skin")?.trim() || undefined;
  const radiusRaw = searchParams.get("radius");
  const parsedRadius =
    radiusRaw !== null && radiusRaw.trim() !== "" ? Number(radiusRaw) : undefined;
  const radius =
    parsedRadius !== undefined && Number.isFinite(parsedRadius) ? parsedRadius : undefined;
  const density = searchParams.get("density")?.trim() || undefined;
  const mode = searchParams.get("mode")?.trim() || undefined;
  return { skinId, radius, density, mode };
}

export async function GET(
  request: Request,
  context: { readonly params: Promise<{ category: string; name: string }> }
) {
  const { category, name } = await context.params;
  const options = parseRegistryOptions(request.url);
  const item = buildShadcnRegistryItem(name, {
    ...options,
    expectedKind: "component",
    expectedCategory: category
  });

  if (!item) {
    return NextResponse.json(
      {
        error: `Component registry item "${category}/${name}" not found. Inspect /r/registry.json for valid entries.`
      },
      { status: 404, headers: { "Access-Control-Allow-Origin": "*" } }
    );
  }

  return NextResponse.json(item, {
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "public, max-age=60"
    }
  });
}
