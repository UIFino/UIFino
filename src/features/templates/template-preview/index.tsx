"use client";

import { useState } from "react";
import { useLocale } from "next-intl";
import { parseAsString, useQueryState } from "nuqs";
import type { ThemeMode } from "@/core/tokens";
import {
  findTemplateById,
  getTemplateDetailBundle,
  TemplateLiveSandbox
} from "@/registry/templates";

export function TemplatePurePreview({ slug }: { readonly slug: string }) {
  const locale = useLocale();
  const isZh = locale === "zh";
  const template = findTemplateById(slug);

  const [routeParam] = useQueryState("route", parseAsString.withDefault(""));
  const [modeParam] = useQueryState("mode", parseAsString.withDefault(""));
  const [skinParam] = useQueryState("skin", parseAsString.withDefault(""));
  const [vpParam] = useQueryState("vp", parseAsString.withDefault("desktop"));

  const fallbackBundle = template ? getTemplateDetailBundle(template, skinParam || undefined) : null;
  const initialPath =
    fallbackBundle?.routePages.find((rp) => rp.path === routeParam)?.path ??
    fallbackBundle?.routePages[0]?.path ??
    "/";

  const [activePath, setActivePath] = useState(initialPath);

  if (!template || !fallbackBundle) {
    return null;
  }

  const resolvedPath =
    routeParam && fallbackBundle.routePages.some((rp) => rp.path === routeParam)
      ? routeParam
      : activePath;
  const mode: ThemeMode =
    modeParam === "light" || modeParam === "dark" ? modeParam : (template.defaultMode ?? "dark");
  const viewport = vpParam === "mobile" || vpParam === "tablet" ? vpParam : "desktop";

  return (
    <div
      className="min-h-screen w-full overflow-x-hidden"
      style={{
        backgroundColor:
          mode === "light" ? fallbackBundle.activeSkin.light.canvas : fallbackBundle.activeSkin.dark.canvas
      }}
    >
      <TemplateLiveSandbox
        template={template}
        routes={fallbackBundle.routePages}
        activePath={resolvedPath}
        mode={mode}
        viewport={viewport}
        isZh={isZh}
        activeSkin={fallbackBundle.activeSkin}
        onSelectRoute={setActivePath}
      />
    </div>
  );
}
