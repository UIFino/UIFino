import { notFound } from "next/navigation";
import { buildShadcnTheme, serializeShadcnThemeCss } from "@/core/tokens";
import { findBlock, type BlockLang } from "@/registry/blocks";
import { ALL_WORKBENCH_SKINS } from "@/registry/skins";
import { ThemeBridge, VIEW_THEME_STYLE_ID } from "../theme-bridge";

type Query = Record<string, string | string[] | undefined>;

function pick(query: Query, key: string): string | undefined {
  const value = query[key];
  return typeof value === "string" && value.trim() ? value : undefined;
}

/**
 * /view/<block>?example=default&skin=linear&mode=dark&radius=8&density=default&lang=zh
 * The iframe target for the workbench, gallery covers and screenshot scripts.
 */
export default async function BlockViewPage({
  params,
  searchParams
}: {
  readonly params: Promise<{ name: string }>;
  readonly searchParams: Promise<Query>;
}) {
  const { name } = await params;
  const query = await searchParams;
  const block = findBlock(name);
  const load = block?.examples[pick(query, "example") ?? "default"];
  if (!block || !load) notFound();

  const { default: Example } = await load();
  const skinId = pick(query, "skin") ?? block.meta.defaultSkin;
  const theme = buildShadcnTheme({
    skin: ALL_WORKBENCH_SKINS.find((skin) => skin.id === skinId),
    radius: Number(pick(query, "radius") ?? 8),
    density: pick(query, "density")
  });
  const mode = (pick(query, "mode") ?? block.meta.defaultMode ?? "dark") === "light" ? "light" : "dark";
  const lang: BlockLang = pick(query, "lang") === "zh" ? "zh" : "en";

  return (
    <>
      <style id={VIEW_THEME_STYLE_ID}>{serializeShadcnThemeCss(theme)}</style>
      <script
        dangerouslySetInnerHTML={{
          __html: `document.documentElement.classList.toggle("dark",${mode === "dark"});document.documentElement.lang=${JSON.stringify(lang === "zh" ? "zh-CN" : "en")};`
        }}
      />
      <ThemeBridge />
      <Example lang={lang} />
    </>
  );
}
