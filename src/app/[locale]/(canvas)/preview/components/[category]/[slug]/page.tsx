import { notFound } from "next/navigation";
import type { ViewportSize } from "@/components/patterns/viewport-frame";
import { resolveWorkbenchTokens } from "@/core/tokens";
import { AssetStage, findComponentAsset } from "@/registry/components";
import { ALL_WORKBENCH_SKINS } from "@/registry/skins";

export default async function IsolatedComponentPreviewPage({
  params,
  searchParams
}: {
  readonly params: Promise<{ locale: string; category: string; slug: string }>;
  readonly searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { locale, category: categoryId, slug } = await params;
  const query = await searchParams;
  const found = findComponentAsset(categoryId, slug);
  if (!found) {
    notFound();
  }

  const radiusRaw = typeof query.radius === "string" ? query.radius : "";
  const parsedRadius = radiusRaw.trim() !== "" ? Number(radiusRaw) : 8;
  const vpRaw = typeof query.vp === "string" ? query.vp : "desktop";
  const viewport: ViewportSize = vpRaw === "mobile" || vpRaw === "tablet" ? vpRaw : "desktop";
  const isZh = locale === "zh";

  const tokens = resolveWorkbenchTokens({
    radius: Number.isFinite(parsedRadius) ? parsedRadius : 8,
    density: typeof query.density === "string" ? query.density : "default",
    skinId: typeof query.skin === "string" ? query.skin : "linear",
    mode: typeof query.mode === "string" ? query.mode : "dark",
    brands: ALL_WORKBENCH_SKINS
  });

  const frameWidthClass =
    viewport === "mobile"
      ? "mx-auto w-full max-w-[390px]"
      : viewport === "tablet"
        ? "mx-auto w-full max-w-[768px]"
        : "w-full";

  return (
    <div className="min-h-dvh" style={{ backgroundColor: tokens.canvas }}>
      <div className={frameWidthClass}>
        <AssetStage item={found.item} tokens={tokens} viewport={viewport} isZh={isZh} />
      </div>
    </div>
  );
}
