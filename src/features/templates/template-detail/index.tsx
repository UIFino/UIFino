"use client";

import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Maximize2,
  Minimize2,
  Monitor,
  Smartphone,
  Tablet
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { parseAsString, useQueryState } from "nuqs";
import type { ViewportSize } from "@/components/patterns/viewport-frame";
import { ViewportFrame } from "@/components/patterns/viewport-frame";
import { DualSwatch } from "@/components/primitives/dual-swatch";
import { SearchInput } from "@/components/primitives/input";
import { SegmentedControl } from "@/components/primitives/segmented";
import { SITE_ORIGIN } from "@/core/site";
import type { ThemeMode } from "@/core/tokens";
import { AiActions } from "@/features/ai-actions";
import { useClipboard } from "@/hooks/use-clipboard";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import {
  findTemplateById,
  getActiveTemplateScenes,
  getTemplateDetailBundle,
  type StarterTemplateSpec,
  TEMPLATE_ITEMS,
  TEMPLATE_SCENE_LABELS,
  TemplateLiveSandbox,
  type TemplateSceneFilter
} from "@/registry/templates";
import { TemplateBreakdownSections } from "./breakdown-sections";
import { TemplateRightInspector } from "./right-inspector";
import { TemplateSourceCodeView } from "./source-code-view";

type TemplateDetailTab = "preview" | "source" | "breakdown";

export function TemplateDetailView({ templateId }: { readonly templateId: string }) {
  const template = findTemplateById(templateId) ?? TEMPLATE_ITEMS[0]!;
  const t = useTranslations("templates");
  const locale = useLocale();
  const isZh = locale === "zh";
  const { copy } = useClipboard();

  const [tabParam, setTabParam] = useQueryState("tab", parseAsString);
  const [routeParam, setRouteParam] = useQueryState("route", parseAsString);
  const [modeParam, setModeParam] = useQueryState("mode", parseAsString);
  const [skinParam, setSkinParam] = useQueryState("skin", parseAsString);
  const [vpParam, setVpParam] = useQueryState("vp", parseAsString);
  const [focusParam, setFocusParam] = useQueryState("focus", parseAsString);

  const [origin, setOrigin] = useState<string>(SITE_ORIGIN);
  useEffect(() => {
    if (typeof window !== "undefined" && window.location?.origin) {
      setOrigin(window.location.origin);
    }
  }, []);

  const bundle = getTemplateDetailBundle(template, skinParam || undefined);
  const activeSkin = bundle.activeSkin;
  const files = bundle.files;
  const fileCount = Object.keys(files).length;

  const tab: TemplateDetailTab =
    tabParam === "source" || tabParam === "breakdown" ? tabParam : "preview";
  const mode: ThemeMode =
    modeParam === "light" || modeParam === "dark" ? modeParam : (template.defaultMode ?? "dark");
  const viewport: ViewportSize =
    vpParam === "mobile" || vpParam === "tablet" ? vpParam : "desktop";
  const isFocusStage = focusParam === "1";

  const activePath =
    bundle.routePages.find((rp) => rp.path === routeParam)?.path ??
    bundle.routePages[0]?.path ??
    "/";

  // Left template rail search, scene filter & collapsible directory state
  const [railSearch, setRailSearch] = useState("");
  const [railScene, setRailScene] = useState<TemplateSceneFilter>("all");
  const [openGroups, setOpenGroups] = useState<{ starter: boolean; page: boolean }>({
    starter: true,
    page: true
  });

  const starterItems = TEMPLATE_ITEMS.filter((item) => item.kind === "starter");
  const pageItems = TEMPLATE_ITEMS.filter((item) => item.kind === "page");
  const sceneOptions = getActiveTemplateScenes(TEMPLATE_ITEMS, "all");

  const q = railSearch.trim().toLowerCase();
  const matchesRail = (item: StarterTemplateSpec) => {
    const sceneOk = railScene === "all" || item.scene === railScene;
    const qOk =
      !q ||
      `${item.name} ${item.nameZh} ${item.id} ${item.category} ${item.routes.join(" ")}`
        .toLowerCase()
        .includes(q);
    return sceneOk && qOk;
  };

  const filteredStarters = starterItems.filter(matchesRail);
  const filteredPages = pageItems.filter(matchesRail);

  const currentIdx = Math.max(
    0,
    TEMPLATE_ITEMS.findIndex((it) => it.id === template.id)
  );
  const prevTpl =
    TEMPLATE_ITEMS[(currentIdx - 1 + TEMPLATE_ITEMS.length) % TEMPLATE_ITEMS.length] ?? template;
  const nextTpl = TEMPLATE_ITEMS[(currentIdx + 1) % TEMPLATE_ITEMS.length] ?? template;

  const skinQuery = activeSkin.isDefault ? "" : `?skin=${encodeURIComponent(activeSkin.id)}`;
  const downloadHref = `/api/templates/${template.id}/download${skinQuery}`;
  const shadcnCommand = `npx shadcn@latest add ${origin}/r/tpl-${template.id}.json${skinQuery}`;
  const isolatedHref = `/preview/templates/${template.id}?route=${encodeURIComponent(activePath)}&mode=${mode}${activeSkin.isDefault ? "" : `&skin=${encodeURIComponent(activeSkin.id)}`}`;

  const activeCanvasColor =
    mode === "light" ? activeSkin.light.canvas : activeSkin.dark.canvas;

  const viewTabs: readonly { readonly id: TemplateDetailTab; readonly label: string }[] = [
    { id: "preview", label: t("tabPreview") },
    { id: "source", label: `${t("tabSource")} (${fileCount})` },
    { id: "breakdown", label: t("tabBreakdown") }
  ];

  const handleSelectSkin = (nextSkinId: string) => {
    void setSkinParam(nextSkinId === template.skinId ? null : nextSkinId);
  };

  const handleSelectRoute = (nextPath: string) => {
    void setRouteParam(nextPath === bundle.routePages[0]?.path ? null : nextPath);
  };

  const handlePickRouteCard = (nextPath: string) => {
    void setRouteParam(nextPath === bundle.routePages[0]?.path ? null : nextPath);
    void setTabParam(null);
  };

  return (
    <div className="band-full">
      <div
        className={cn(
          "shell-wrap grid grid-cols-1",
          isFocusStage ? "lg:grid-cols-1" : "lg:grid-cols-[208px_minmax(0,1fr)]"
        )}
      >
        {/* Left Sticky Templates Tree Rail (Aligned 1:1 with Catalog & Styles) */}
        {!isFocusStage ? (
          <aside className="border-hairline bg-canvas order-2 border-t pb-3 lg:sticky lg:top-[var(--header-h)] lg:order-1 lg:h-[calc(100dvh-var(--header-h))] lg:overflow-y-auto lg:border-t-0 lg:border-r">
            <div className="border-hairline flex min-h-[44px] items-center border-b px-3">
              <Link
                href="/templates"
                className="group border-hairline bg-surface text-ink hover:border-strong flex h-7 w-full items-center justify-between border px-2.5 text-xs font-medium transition-colors hover:bg-gray-100"
              >
                <span className="flex items-center gap-1.5">
                  <ArrowLeft className="text-muted group-hover:text-ink h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
                  <span>{t("allTemplates")}</span>
                </span>
                <span className="text-subtle group-hover:text-muted font-mono text-[10.5px]">
                  {TEMPLATE_ITEMS.length}
                </span>
              </Link>
            </div>

            <div className="my-3 grid gap-1.5 px-3">
              <SearchInput
                value={railSearch}
                onChange={(e) => setRailSearch(e.target.value)}
                placeholder={isZh ? "搜模板 / 路由…" : "Filter kits…"}
                wrapperClassName="h-7 px-2"
                className="text-[11.5px]"
              />

              {sceneOptions.length > 2 ? (
                <select
                  aria-label={isZh ? "按模板场景筛选" : "Filter by scene"}
                  value={railScene}
                  onChange={(e) => setRailScene(e.target.value as TemplateSceneFilter)}
                  className="border-hairline bg-surface text-ink h-7 w-full cursor-pointer border px-2 text-[11px]"
                >
                  {sceneOptions.map((sc) => (
                    <option key={sc} value={sc}>
                      {isZh ? TEMPLATE_SCENE_LABELS[sc].zh : TEMPLATE_SCENE_LABELS[sc].en}
                    </option>
                  ))}
                </select>
              ) : null}
            </div>

            {filteredStarters.length === 0 && filteredPages.length === 0 ? (
              <div className="text-muted px-3 py-4 text-center text-[11.5px]">
                <div>{isZh ? "没有匹配模板" : "No matches"}</div>
                <button
                  type="button"
                  onClick={() => {
                    setRailSearch("");
                    setRailScene("all");
                  }}
                  className="text-accent-text mt-1.5 cursor-pointer font-mono text-[11px] hover:underline"
                >
                  {isZh ? "重置筛选" : "Reset"}
                </button>
              </div>
            ) : null}

            {[
              {
                id: "starter" as const,
                label: isZh ? "整站工程" : "Starters",
                items: filteredStarters
              },
              {
                id: "page" as const,
                label: isZh ? "单页模板" : "Pages",
                items: filteredPages
              }
            ].map((group) => {
              if (group.items.length === 0) return null;
              const expanded = Boolean(q || railScene !== "all" || openGroups[group.id]);

              return (
                <div key={group.id} className="mb-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenGroups((prev) => ({ ...prev, [group.id]: !prev[group.id] }))
                    }
                    aria-expanded={expanded}
                    className="hover:bg-surface-hover flex w-full cursor-pointer items-center justify-between px-3 py-1.5 text-left text-[12.5px] transition-colors"
                  >
                    <span
                      className={cn(
                        "flex items-center gap-1.5",
                        expanded ? "text-ink font-semibold" : "text-muted font-medium"
                      )}
                    >
                      {expanded ? (
                        <ChevronDown className="text-muted h-3.5 w-3.5 shrink-0" />
                      ) : (
                        <ChevronRight className="text-subtle h-3.5 w-3.5 shrink-0" />
                      )}
                      <span>{group.label}</span>
                    </span>
                    <span className="text-subtle font-mono text-[11px]">{group.items.length}</span>
                  </button>

                  {expanded ? (
                    <div className="border-hairline ml-[19px] border-l py-0.5">
                      {group.items.map((item) => {
                        const active = item.id === template.id;
                        return (
                          <Link
                            key={item.id}
                            href={`/templates/${item.id}`}
                            className={cn(
                              "flex items-center gap-2 border-r-2 py-1.5 pr-3 pl-3.5 text-[12.5px] transition-colors",
                              active
                                ? "border-r-accent-text bg-elevated text-ink font-semibold"
                                : "text-muted hover:bg-surface-hover hover:text-ink border-r-transparent"
                            )}
                          >
                            <DualSwatch swatch={[item.canvas, item.accent]} />
                            <span className="truncate">{isZh ? item.nameZh : item.name}</span>
                          </Link>
                        );
                      })}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </aside>
        ) : null}

        {/* Center + Right Golden Workbench */}
        <div className="order-1 min-w-0 lg:order-2">
          {/* Top 44px Sticky Control Strip */}
          <div className="border-hairline bg-canvas sticky top-[var(--header-h)] z-20 flex min-h-[44px] flex-wrap items-center justify-between gap-2 border-b px-4">
            <div className="flex flex-wrap items-center gap-1">
              {isFocusStage ? (
                <div className="border-hairline mr-2 flex items-center gap-2 border-r pr-3">
                  <DualSwatch swatch={activeSkin.swatch} />
                  <span className="text-ink text-xs font-semibold">
                    {isZh ? template.nameZh : template.name}
                  </span>
                </div>
              ) : null}

              {viewTabs.map((vt) => {
                const active = tab === vt.id;
                return (
                  <button
                    key={vt.id}
                    type="button"
                    onClick={() => void setTabParam(vt.id === "preview" ? null : vt.id)}
                    className={cn(
                      "relative inline-flex h-[43px] cursor-pointer items-center px-2.5 text-xs transition-colors",
                      active
                        ? "text-ink after:bg-accent-text font-semibold after:absolute after:inset-x-2 after:bottom-0 after:h-[2px]"
                        : "text-muted hover:text-ink"
                    )}
                  >
                    {vt.label}
                  </button>
                );
              })}

              {tab === "preview" ? (
                <div className="border-hairline ml-2 flex flex-wrap items-center gap-1 border-l pl-3">
                  {bundle.routePages.map((rp) => {
                    const active = rp.path === activePath;
                    return (
                      <button
                        key={rp.path}
                        type="button"
                        onClick={() => handleSelectRoute(rp.path)}
                        className={cn(
                          "inline-flex h-[28px] cursor-pointer items-center gap-1 border px-2 font-mono text-[11px] transition-colors",
                          active
                            ? "border-accent-border bg-accent-soft text-accent-text font-semibold"
                            : "border-hairline bg-surface text-muted hover:text-ink"
                        )}
                      >
                        <span>{isZh ? rp.labelZh : rp.labelEn}</span>
                      </button>
                    );
                  })}
                </div>
              ) : null}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {tab === "preview" ? (
                <>
                  <SegmentedControl
                    ariaLabel={isZh ? "设备视口" : "Viewport"}
                    options={[
                      {
                        value: "desktop" as ViewportSize,
                        label: <Monitor className="h-3.5 w-3.5" />
                      },
                      {
                        value: "tablet" as ViewportSize,
                        label: <Tablet className="h-3.5 w-3.5" />
                      },
                      {
                        value: "mobile" as ViewportSize,
                        label: <Smartphone className="h-3.5 w-3.5" />
                      }
                    ]}
                    value={viewport}
                    onChange={(nextVp) => void setVpParam(nextVp === "desktop" ? null : nextVp)}
                    itemClassName="h-[28px] px-2"
                  />

                  <SegmentedControl
                    ariaLabel={isZh ? "明暗主题" : "Theme Mode"}
                    options={[
                      { value: "dark" as ThemeMode, label: "Dark" },
                      { value: "light" as ThemeMode, label: "Light" }
                    ]}
                    value={mode}
                    onChange={(nextMode) => void setModeParam(nextMode)}
                    itemClassName="h-[28px] px-2 text-[11.5px]"
                  />
                </>
              ) : null}

              <button
                type="button"
                onClick={() => void setFocusParam(isFocusStage ? null : "1")}
                title={isFocusStage ? t("exitExpand") : t("expandStage")}
                className={cn(
                  "border-hairline inline-flex h-[30px] cursor-pointer items-center gap-1.5 border px-2.5 text-[11.5px] font-medium transition-colors",
                  isFocusStage
                    ? "border-accent-border bg-elevated text-ink"
                    : "bg-code text-muted hover:bg-surface-hover hover:text-ink"
                )}
              >
                {isFocusStage ? (
                  <Minimize2 className="h-3.5 w-3.5" />
                ) : (
                  <Maximize2 className="h-3.5 w-3.5" />
                )}
                <span className="hidden sm:inline">
                  {isFocusStage ? t("exitExpand") : t("expandStage")}
                </span>
              </button>

              <Link
                href={isolatedHref}
                target="_blank"
                rel="noreferrer"
                title={isZh ? "新窗口全屏试玩" : "Open isolated preview"}
                aria-label={isZh ? "新窗口全屏试玩" : "Open isolated preview"}
                className="border-hairline bg-code text-muted hover:border-accent-border hover:text-ink inline-flex h-[30px] w-[30px] items-center justify-center border transition-colors"
              >
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>

              {TEMPLATE_ITEMS.length > 1 ? (
                <div className="border-hairline bg-code inline-flex items-stretch border">
                  <Link
                    href={`/templates/${prevTpl.id}`}
                    title={isZh ? `上一套：${prevTpl.nameZh}` : `Previous: ${prevTpl.name}`}
                    aria-label={`Previous: ${prevTpl.name}`}
                    className="border-hairline text-muted hover:bg-surface-hover hover:text-ink inline-flex h-[30px] w-[30px] items-center justify-center border-r transition-colors"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href={`/templates/${nextTpl.id}`}
                    title={isZh ? `下一套：${nextTpl.nameZh}` : `Next: ${nextTpl.name}`}
                    aria-label={`Next: ${nextTpl.name}`}
                    className="text-muted hover:bg-surface-hover hover:text-ink inline-flex h-[30px] w-[30px] items-center justify-center transition-colors"
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ) : null}
              <AiActions kind="template" id={template.id} name={template.name} />
            </div>
          </div>

          {/* Main Full-Height Center Stage + Optional 340px Sticky Inspector */}
          <div
            className={cn(
              "grid grid-cols-1 items-stretch",
              isFocusStage ? "xl:grid-cols-1" : "xl:grid-cols-[minmax(0,1fr)_340px]"
            )}
          >
            <div
              className={cn(
                "flex min-w-0 flex-col",
                tab === "preview"
                  ? isFocusStage
                    ? "min-h-[calc(100dvh-var(--header-h)-44px)]"
                    : "min-h-[calc(100dvh-var(--header-h)-44px)] xl:h-[calc(100dvh-var(--header-h)-44px)] xl:overflow-y-auto"
                  : "p-5"
              )}
              style={tab === "preview" ? { backgroundColor: activeCanvasColor } : undefined}
            >
              {tab === "preview" ? (
                viewport === "desktop" ? (
                  <TemplateLiveSandbox
                    template={template}
                    routes={bundle.routePages}
                    activePath={activePath}
                    mode={mode}
                    viewport={viewport}
                    isZh={isZh}
                    activeSkin={activeSkin}
                    onSelectRoute={handleSelectRoute}
                  />
                ) : (
                  <div className="p-4">
                    <ViewportFrame viewport={viewport}>
                      <TemplateLiveSandbox
                        template={template}
                        routes={bundle.routePages}
                        activePath={activePath}
                        mode={mode}
                        viewport={viewport}
                        isZh={isZh}
                        activeSkin={activeSkin}
                        onSelectRoute={handleSelectRoute}
                      />
                    </ViewportFrame>
                  </div>
                )
              ) : tab === "source" ? (
                <TemplateSourceCodeView
                  template={template}
                  files={files}
                  downloadHref={downloadHref}
                  activeSkinLabel={isZh ? activeSkin.nameZh : activeSkin.name}
                  isZh={isZh}
                />
              ) : (
                <TemplateBreakdownSections
                  template={template}
                  bundle={bundle}
                  activePath={activePath}
                  mode={mode}
                  isZh={isZh}
                  onPickRouteCard={handlePickRouteCard}
                />
              )}
            </div>

            {!isFocusStage ? (
              <TemplateRightInspector
                template={template}
                bundle={bundle}
                stageMode={mode}
                isZh={isZh}
                isolatedHref={isolatedHref}
                downloadHref={downloadHref}
                shadcnCommand={shadcnCommand}
                onSelectSkin={handleSelectSkin}
                onCopyAiPrompt={() =>
                  void copy(
                    bundle.aiPrompt,
                    isZh ? "已复制整站 AI 施工指令" : "Copied AI build prompt"
                  )
                }
              />
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
