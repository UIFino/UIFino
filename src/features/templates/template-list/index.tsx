"use client";

import { ArrowUpRight, Download } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { parseAsString, useQueryState } from "nuqs";
import { FilterToolbar } from "@/components/patterns/filter-bar";
import { EmptyState } from "@/components/patterns/state-views";
import { Badge } from "@/components/primitives/badge";
import { SearchInput } from "@/components/primitives/input";
import { SegmentedControl } from "@/components/primitives/segmented";
import type { ThemeMode } from "@/core/tokens";
import { Link } from "@/i18n/navigation";
import { findCatalogBrandById } from "@/registry/catalog";
import {
  getActiveTemplateScenes,
  TEMPLATE_ITEMS,
  TEMPLATE_KIND_LABELS,
  TEMPLATE_SCENE_LABELS,
  type TemplateKindFilter,
  type TemplateSceneFilter,
  TemplateSpecimen
} from "@/registry/templates";

type TemplatePreviewModeSetting = "auto" | ThemeMode;

export function TemplatesListView() {
  const t = useTranslations("templates");
  const tCommon = useTranslations("common");
  const locale = useLocale();
  const isZh = locale === "zh";

  const [kindRaw, setKind] = useQueryState("kind", parseAsString.withDefault("all"));
  const [sceneRaw, setScene] = useQueryState("scene", parseAsString.withDefault("all"));
  const [search, setSearch] = useQueryState("q", parseAsString.withDefault(""));
  const [modeRaw, setMode] = useQueryState("mode", parseAsString.withDefault("auto"));

  const kind: TemplateKindFilter = kindRaw === "starter" || kindRaw === "page" ? kindRaw : "all";
  const sceneOptions = getActiveTemplateScenes(TEMPLATE_ITEMS, kind);
  const scene: TemplateSceneFilter = sceneOptions.includes(sceneRaw as TemplateSceneFilter)
    ? (sceneRaw as TemplateSceneFilter)
    : "all";
  const modeSetting: TemplatePreviewModeSetting =
    modeRaw === "dark" || modeRaw === "light" ? modeRaw : "auto";

  const q = search.trim().toLowerCase();
  const filtered = TEMPLATE_ITEMS.filter((item) => {
    const kindOk = kind === "all" || item.kind === kind;
    const sceneOk = scene === "all" || item.scene === scene;
    const qOk =
      !q ||
      [
        item.id,
        item.name,
        item.nameZh,
        item.category,
        item.stack,
        item.skinLabel,
        ...(item.compatibleSkinIds ?? []),
        ...item.routes,
        item.descEn,
        item.descZh
      ]
        .join(" ")
        .toLowerCase()
        .includes(q);
    return kindOk && sceneOk && qOk;
  });

  return (
    <div className="band-full">
      <section className="shell-wrap">
        <FilterToolbar
          left={
            <>
              <SegmentedControl
                options={(["all", "starter", "page"] as const).map((k) => ({
                  value: k,
                  label: isZh ? TEMPLATE_KIND_LABELS[k].zh : TEMPLATE_KIND_LABELS[k].en
                }))}
                value={kind}
                onChange={(nextKind) => {
                  void setKind(nextKind);
                  void setScene("all");
                }}
              />
              {sceneOptions.length > 2 ? (
                <SegmentedControl
                  options={sceneOptions.map((s) => ({
                    value: s,
                    label: isZh ? TEMPLATE_SCENE_LABELS[s].zh : TEMPLATE_SCENE_LABELS[s].en
                  }))}
                  value={scene}
                  onChange={(v) => void setScene(v)}
                />
              ) : null}
              <SearchInput
                value={search}
                onChange={(e) => void setSearch(e.target.value)}
                placeholder={t("searchPlaceholder")}
                wrapperClassName="w-[210px]"
              />
            </>
          }
          right={
            <>
              <span className="font-mono-ui text-muted text-xs">
                {t("kitsCount", { count: filtered.length })}
              </span>
              <SegmentedControl
                options={[
                  { value: "auto" as TemplatePreviewModeSetting, label: t("modeAuto") },
                  { value: "dark" as TemplatePreviewModeSetting, label: "Dark" },
                  { value: "light" as TemplatePreviewModeSetting, label: "Light" }
                ]}
                value={modeSetting}
                onChange={(v) => void setMode(v)}
              />
            </>
          }
        />

        {filtered.length === 0 ? (
          <EmptyState
            title={tCommon("emptyResult")}
            actionLabel={tCommon("resetFilter")}
            onReset={() => {
              void setKind("all");
              void setScene("all");
              void setSearch("");
            }}
          />
        ) : (
          <div className="grid grid-cols-1 gap-x-6 gap-y-8 px-6 py-7 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((tpl) => {
              const cardMode: ThemeMode =
                modeSetting === "auto" ? (tpl.defaultMode ?? "dark") : modeSetting;
              const skinHref = findCatalogBrandById(tpl.skinId)
                ? `/catalog/${tpl.skinId}`
                : `/styles/${tpl.skinId}`;
              const compatibleCount = Math.max(1, tpl.compatibleSkinIds?.length ?? 1);

              return (
                <article key={tpl.id} className="group flex min-w-0 flex-col justify-between gap-3.5">
                  <div className="grid gap-3">
                    <Link
                      href={`/templates/${tpl.id}`}
                      className="border-hairline bg-surface group-hover:border-accent-border relative block overflow-hidden border transition-colors duration-160"
                    >
                      <TemplateSpecimen template={tpl} mode={cardMode} isZh={isZh} />
                    </Link>

                    <div className="px-0.5">
                      <div className="flex items-center justify-between gap-2">
                        <Link
                          href={`/templates/${tpl.id}`}
                          className="text-ink group-hover:text-accent-text truncate text-[15px] font-semibold transition-colors"
                        >
                          {isZh ? tpl.nameZh : tpl.name}
                        </Link>
                        <div className="flex shrink-0 items-center gap-1.5">
                          <Badge variant="accent">
                            {tpl.kind === "starter"
                              ? isZh
                                ? `整站 ${tpl.pagesCount} 页`
                                : `Starter · ${tpl.pagesCount}P`
                              : isZh
                                ? "单页模板"
                                : "Single Page"}
                          </Badge>
                        </div>
                      </div>

                      <p className="text-muted mt-1.5 line-clamp-2 text-[12.5px] leading-[1.5]">
                        {isZh ? tpl.descZh : tpl.descEn}
                      </p>

                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {(tpl.detailOverride?.routePages?.length
                          ? tpl.detailOverride.routePages.map((rp) => (isZh ? rp.labelZh : rp.labelEn))
                          : tpl.routes
                        ).map((routeLabel) => (
                          <Badge key={routeLabel} className="text-muted text-[10.5px]">
                            {routeLabel}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="border-hairline flex items-center justify-between gap-2 border-t pt-2.5 px-0.5">
                    <div className="flex min-w-0 items-center gap-2 font-mono text-[11px]">
                      <Link
                        href={skinHref}
                        className="text-muted hover:text-accent-text truncate transition-colors"
                      >
                        {tpl.skinLabel}
                      </Link>
                      {compatibleCount > 1 ? (
                        <span className="text-subtle shrink-0">
                          · {isZh ? `${compatibleCount} 皮肤` : `${compatibleCount} skins`}
                        </span>
                      ) : null}
                    </div>

                    <div className="flex shrink-0 items-center gap-1.5">
                      <a
                        href={`/api/templates/${tpl.id}/download`}
                        download
                        title={t("downloadProjectZip")}
                        className="border-hairline bg-surface text-muted hover:border-accent-border hover:text-ink inline-flex h-7 items-center gap-1 border px-2 font-mono text-[11px] transition-colors"
                      >
                        <Download className="h-3 w-3" />
                        <span>.zip</span>
                      </a>
                      <Link
                        href={`/templates/${tpl.id}`}
                        className="border-hairline bg-canvas text-ink hover:border-accent-border hover:text-accent-text inline-flex h-7 items-center gap-1 border px-2.5 text-[11.5px] font-medium transition-colors"
                      >
                        <span>{isZh ? "预览与源码" : "Inspect"}</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
