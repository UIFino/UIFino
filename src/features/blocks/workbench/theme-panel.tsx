"use client";

import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { DualSwatch } from "@/components/primitives/dual-swatch";
import { SearchInput } from "@/components/primitives/input";
import { SegmentedControl } from "@/components/primitives/segmented";
import { type DensityMode, RADIUS_STOP_VALUES, type RadiusStop } from "@/core/tokens";
import { cn } from "@/lib/cn";
import { CATALOG_ITEMS } from "@/registry/catalog";
import { STYLE_ITEMS } from "@/registry/styles";

export interface ThemePanelProps {
  readonly skin: string;
  readonly skinName: string;
  readonly accent: string;
  readonly radius: RadiusStop;
  readonly density: DensityMode;
  readonly onSkinChange: (skin: string) => void;
  readonly onRadiusChange: (radius: RadiusStop) => void;
  readonly onDensityChange: (density: DensityMode) => void;
  readonly onReset: () => void;
}

const COLLAPSED_BRANDS = 6;

const DENSITY_LABEL: Record<DensityMode, { en: string; zh: string }> = {
  compact: { en: "Compact", zh: "紧凑" },
  default: { en: "Default", zh: "标准" },
  spacious: { en: "Spacious", zh: "舒展" }
};

/** Right rail of the block workbench: skin, radius and density. */
export function ThemePanel({
  skin,
  skinName,
  accent,
  radius,
  density,
  onSkinChange,
  onRadiusChange,
  onDensityChange,
  onReset
}: ThemePanelProps) {
  const t = useTranslations("library");
  const isZh = useLocale() === "zh";
  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState("");

  const brands = useMemo(
    () => [
      { id: "default", name: "uifino", swatch: ["#111318", "#9EFF00"] as const },
      ...CATALOG_ITEMS.map((b) => ({ id: b.id, name: b.name, swatch: [b.dark.canvas, b.dark.accent] as const }))
    ],
    []
  );
  const q = query.trim().toLowerCase();
  const visibleBrands = q
    ? brands.filter((b) => b.name.toLowerCase().includes(q) || b.id.includes(q))
    : expanded
      ? brands
      : brands.filter((b, i) => i < COLLAPSED_BRANDS || b.id === skin);

  const chip = (active: boolean) =>
    cn(
      "flex h-7 cursor-pointer items-center gap-1.5 border px-2 text-[11.5px] font-medium transition-colors",
      active ? "border-accent-border bg-accent-soft text-accent-text" : "border-hairline bg-surface text-ink hover:bg-gray-100"
    );

  return (
    <aside className="border-hairline bg-canvas order-2 grid content-start gap-3.5 border-t px-4 py-[18px] lg:sticky lg:top-[var(--header-h)] lg:order-3 lg:h-[calc(100dvh-var(--header-h))] lg:overflow-y-auto lg:border-t-0 lg:border-l">
      <div className="flex items-center justify-between">
        <span className="eyebrow-mono text-accent-text">{t("wbParamsTitle")}</span>
        <button type="button" onClick={onReset} className="font-mono-ui text-subtle hover:text-ink cursor-pointer text-[11px] underline">
          {t("wbReset")}
        </button>
      </div>

      <div className="border-hairline bg-surface flex items-center justify-between border px-2.5 py-1.5 text-xs">
        <span className="text-muted">{isZh ? "当前皮肤" : "Skin"}</span>
        <span className="text-ink inline-flex items-center gap-1.5 text-[11.5px] font-semibold">
          <span className="border-hairline inline-block size-2.5 border" style={{ backgroundColor: accent }} />
          {skinName}
        </span>
      </div>

      <div>
        <div className="mb-1.5 flex justify-between text-xs">
          <span className="text-muted">{t("wbRadius")}</span>
          <span className="font-mono-ui text-ink">{radius}px</span>
        </div>
        <SegmentedControl
          options={RADIUS_STOP_VALUES.map((r) => ({ value: r, label: String(r) }))}
          value={radius}
          onChange={onRadiusChange}
          className="grid w-full grid-cols-5"
          itemClassName="justify-center px-0"
        />
      </div>

      <div>
        <div className="mb-1.5 flex justify-between text-xs">
          <span className="text-muted">{t("wbDensity")}</span>
        </div>
        <SegmentedControl
          options={(Object.keys(DENSITY_LABEL) as DensityMode[]).map((d) => ({
            value: d,
            label: isZh ? DENSITY_LABEL[d].zh : DENSITY_LABEL[d].en
          }))}
          value={density}
          onChange={onDensityChange}
          className="grid w-full grid-cols-3"
          itemClassName="justify-center px-0 text-[11.5px]"
        />
      </div>

      <div>
        <div className="mb-1.5 flex items-center justify-between text-xs">
          <span className="text-muted">
            {t("wbBrandSkin")} ({brands.length})
          </span>
          <button
            type="button"
            onClick={() => (q ? setQuery("") : setExpanded((v) => !v))}
            className="text-accent-text cursor-pointer text-[11px] hover:underline"
          >
            {q ? (isZh ? "清空" : "Clear") : expanded ? (isZh ? "收起" : "Less") : isZh ? "全部" : "All"}
          </button>
        </div>
        <SearchInput
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={isZh ? "搜索品牌" : "Search brands"}
          aria-label={isZh ? "搜索品牌皮肤" : "Search brand skins"}
          wrapperClassName="mb-1.5 h-7 px-2"
          className="text-[11.5px]"
        />
        {visibleBrands.length === 0 ? (
          <p className="text-muted py-2 text-center text-[11px]">{isZh ? "没有匹配的品牌" : "No matching brands"}</p>
        ) : (
          <div className="grid max-h-[164px] grid-cols-2 gap-[5px] overflow-y-auto pr-0.5">
            {visibleBrands.map((b) => (
              <button key={b.id} type="button" onClick={() => onSkinChange(b.id)} className={chip(skin === b.id)}>
                <DualSwatch swatch={b.swatch} />
                <span className="truncate">{b.name}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <div>
        <div className="text-muted mb-1.5 text-xs">{isZh ? `风格流派 (${STYLE_ITEMS.length})` : `Styles (${STYLE_ITEMS.length})`}</div>
        <div className="grid grid-cols-2 gap-[5px]">
          {STYLE_ITEMS.map((st) => (
            <button key={st.id} type="button" onClick={() => onSkinChange(st.id)} className={chip(skin === st.id)}>
              <DualSwatch swatch={st.swatch} />
              <span className="truncate">{isZh ? st.nameZh : st.name}</span>
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}
