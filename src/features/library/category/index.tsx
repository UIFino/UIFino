"use client";

import { useState } from "react";
import { useLocale } from "next-intl";
import { useTheme } from "next-themes";
import { FilterToolbar } from "@/components/patterns/filter-bar";
import { Badge } from "@/components/primitives/badge";
import { SegmentedControl } from "@/components/primitives/segmented";
import { resolveWorkbenchTokens } from "@/core/tokens";
import { Link } from "@/i18n/navigation";
import { AssetStage, type RegisteredComponentCategory } from "@/registry/components";
import { ALL_WORKBENCH_SKINS } from "@/registry/skins";
import { useWorkbenchPresetStore } from "@/stores/workbench-preset.store";

export function LibraryCategoryView({
  category
}: {
  readonly category: RegisteredComponentCategory;
}) {
  const locale = useLocale();
  const isZh = locale === "zh";
  const { resolvedTheme } = useTheme();
  const presetRadius = useWorkbenchPresetStore((s) => s.radius);
  const presetSkin = useWorkbenchPresetStore((s) => s.skin);

  const [subfilter, setSubfilter] = useState<string>("All");
  const [cols, setCols] = useState<2 | 3>(2);

  const subcats = ["All", ...Array.from(new Set(category.items.map((item) => item.subcat)))];
  const visibleItems = category.items.filter(
    (item) => subfilter === "All" || item.subcat === subfilter
  );

  const globalMode = resolvedTheme === "light" ? "light" : "dark";
  const resolveItemTokens = (item: (typeof visibleItems)[number]) => {
    const resolvedSkin =
      presetSkin === "linear" && item.defaultSkin ? item.defaultSkin : presetSkin;
    const resolvedMode = item.defaultStageMode ?? globalMode;
    return resolveWorkbenchTokens({
      radius: presetRadius,
      density: "compact",
      skinId: resolvedSkin,
      mode: resolvedMode,
      brands: ALL_WORKBENCH_SKINS
    });
  };

  return (
    <div className="band-full">
      <section className="shell-wrap">
        <FilterToolbar
          left={
            <SegmentedControl
              options={subcats.map((sc) => ({
                value: sc,
                label: sc === "All" && isZh ? "全部" : sc
              }))}
              value={subfilter}
              onChange={setSubfilter}
            />
          }
          right={
            <>
              <span className="font-mono-ui text-muted text-xs">
                {isZh
                  ? `${visibleItems.length} 项展示 · 分类共 ${category.totalCount} 套`
                  : `${visibleItems.length} shown · ${category.totalCount} in registry`}
              </span>
              <SegmentedControl
                options={[
                  { value: 2 as const, label: isZh ? "双列" : "2-Col" },
                  { value: 3 as const, label: isZh ? "三列" : "3-Col" }
                ]}
                value={cols}
                onChange={setCols}
              />
            </>
          }
        />

        <div className={cols === 2 ? "lined-grid-2" : "lined-grid-3"}>
          {visibleItems.map((item) => {
            const itemTokens = resolveItemTokens(item);
            return (
              <div key={item.id} className="lined-cell">
                <Link
                  href={`/components/${category.id}/${item.id}`}
                  className="group flex w-full flex-col p-5 text-left sm:p-6"
                >
                  <div className="border-hairline bg-code/70 group-hover:border-accent-border group-hover:bg-code rounded-2xl border p-2.5 transition-all duration-200">
                    <div
                      className="border-hairline relative aspect-[16/10] w-full overflow-hidden rounded-xl border opacity-95 transition-all duration-200 group-hover:opacity-100"
                      style={{ backgroundColor: itemTokens.canvas }}
                    >
                      <div className="flex h-full w-full flex-col justify-center">
                        <AssetStage
                          item={item}
                          tokens={itemTokens}
                          viewport="desktop"
                          compact
                          isZh={isZh}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 w-full">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-ink truncate text-[15px] font-semibold">
                        {isZh && item.nameZh ? item.nameZh : item.name}
                      </span>
                      <Badge>{item.subcat}</Badge>
                    </div>
                    <p className="text-muted mt-[6px] line-clamp-2 text-[13px] leading-[1.5]">
                      {isZh ? item.descZh : item.descEn}
                    </p>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
