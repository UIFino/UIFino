import { getBlockRegistryItem } from "@/registry/blocks/server";

const CORS = { "Access-Control-Allow-Origin": "*" } as const;

/**
 * Category-scoped component address kept for links handed out before the
 * component library moved to blocks. New links use `/r/blocks/<name>.json`.
 */
export async function GET(
  _request: Request,
  context: { readonly params: Promise<{ category: string; name: string }> }
) {
  const { category, name } = await context.params;
  const item = getBlockRegistryItem(name);

  if (!item || !item.categories.includes(category)) {
    return Response.json(
      {
        error: `Component registry item "${category}/${name}" not found. Inspect /r/registry.json for valid entries.`
      },
      { status: 404, headers: CORS }
    );
  }
  return Response.json(item, { headers: { ...CORS, "Cache-Control": "public, max-age=300" } });
}
