import { NextResponse } from "next/server";
import { buildShadcnTheme, toShadcnRegistryTheme } from "@/core/tokens";
import { ALL_WORKBENCH_SKINS } from "@/registry/skins";

/** `npx shadcn add <origin>/r/themes/<skin>.json?radius=8` writes a full shadcn theme for a UIFino skin. */
export async function GET(request: Request, context: { readonly params: Promise<{ name: string }> }) {
  const { name } = await context.params;
  const id = name.replace(/\.json$/i, "");
  const skin = ALL_WORKBENCH_SKINS.find((s) => s.id === id);
  if (!skin && id !== "default") {
    return NextResponse.json({ error: `Unknown skin "${id}".` }, { status: 404, headers: { "Access-Control-Allow-Origin": "*" } });
  }
  const radius = Number(new URL(request.url).searchParams.get("radius") ?? 8);
  const item = toShadcnRegistryTheme(buildShadcnTheme({ skin, radius }));
  return NextResponse.json(item, {
    headers: { "Access-Control-Allow-Origin": "*", "Cache-Control": "public, max-age=300" }
  });
}
