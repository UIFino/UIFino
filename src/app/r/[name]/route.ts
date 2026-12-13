import { buildShadcnRegistryItem, type ShadcnRegistryItemOptions } from "@/registry/ai/shadcn-registry";
import { getBlockRegistryItem } from "@/registry/blocks/server";

const CORS = { "Access-Control-Allow-Origin": "*" } as const;

function parseRegistryOptions(url: string): ShadcnRegistryItemOptions {
  const { searchParams } = new URL(url);
  const read = (key: string) => searchParams.get(key)?.trim() || undefined;
  const radius = Number(read("radius"));
  return {
    skinId: read("skin"),
    ...(Number.isInteger(radius) ? { radius } : {})
  };
}

/**
 * shadcn registry item by name: a block (also under its pre-migration id), a
 * style, a brand DESIGN.md or a template. Query parameters re-skin
 * templates (`skin`) and set a style's corner radius (`radius`), which is why
 * this route stays dynamic.
 */
export async function GET(
  request: Request,
  context: { readonly params: Promise<{ name: string }> }
) {
  const { name } = await context.params;
  const item =
    getBlockRegistryItem(name) ?? buildShadcnRegistryItem(name, parseRegistryOptions(request.url));

  if (!item) {
    return Response.json(
      { error: `Registry item "${name}" not found. Inspect /r/registry.json for valid entries.` },
      { status: 404, headers: CORS }
    );
  }
  return Response.json(item, { headers: { ...CORS, "Cache-Control": "public, max-age=300" } });
}
