"use client";

import { useState } from "react";
import type { ThemeMode } from "@/core/tokens";
import {
  findTemplateById,
  getTemplateDetailBundle,
  TEMPLATE_ITEMS,
  TemplateLiveSandbox
} from "@/registry/templates";

export function IsolatedTemplateCanvas({
  templateId,
  initialRoute,
  initialMode,
  initialSkin,
  isZh
}: {
  readonly templateId: string;
  readonly initialRoute?: string;
  readonly initialMode?: ThemeMode;
  readonly initialSkin?: string;
  readonly isZh: boolean;
}) {
  const template = findTemplateById(templateId) ?? TEMPLATE_ITEMS[0]!;
  const [skinId, setSkinId] = useState(initialSkin || template.skinId);
  const bundle = getTemplateDetailBundle(template, skinId);
  const validInitial =
    bundle.routePages.find((rp) => rp.path === initialRoute)?.path ??
    bundle.routePages[0]?.path ??
    "/";

  const [activePath, setActivePath] = useState(validInitial);
  const [mode, setMode] = useState<ThemeMode>(initialMode ?? template.defaultMode ?? "dark");
  const activeCanvas =
    mode === "light" ? bundle.activeSkin.light.canvas : bundle.activeSkin.dark.canvas;

  return (
    <div className="min-h-dvh p-4 sm:p-6" style={{ backgroundColor: activeCanvas }}>
      <div className="border-hairline mx-auto max-w-[1440px] border">
        <div className="border-hairline bg-canvas flex flex-wrap items-center justify-between gap-3 border-b px-4 py-2 text-xs">
          <div className="flex flex-wrap items-center gap-1.5">
            {bundle.routePages.map((rp) => {
              const active = rp.path === activePath;
              return (
                <button
                  key={rp.path}
                  type="button"
                  onClick={() => setActivePath(rp.path)}
                  className={`cursor-pointer border px-2 py-0.5 font-mono text-[11px] transition-colors ${
                    active
                      ? "border-accent-border bg-accent-soft text-accent-text"
                      : "border-hairline bg-surface text-muted hover:text-ink"
                  }`}
                >
                  {rp.path}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {bundle.compatibleSkins.length > 1 ? (
              <select
                aria-label={isZh ? "切换兼容皮肤" : "Switch compatible skin"}
                value={bundle.activeSkin.id}
                onChange={(e) => setSkinId(e.target.value)}
                className="border-hairline bg-surface text-ink h-[26px] cursor-pointer border px-2 font-mono text-[11px]"
              >
                {bundle.compatibleSkins.map((sk) => (
                  <option key={sk.id} value={sk.id}>
                    {isZh ? sk.nameZh : sk.name}
                  </option>
                ))}
              </select>
            ) : null}

            <div className="border-hairline bg-code inline-flex border">
              {(["dark", "light"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMode(m)}
                  className={`cursor-pointer px-2.5 py-0.5 text-[11px] font-medium ${
                    mode === m ? "text-ink bg-gray-100" : "text-muted hover:text-ink"
                  }`}
                >
                  {m === "dark" ? (isZh ? "深色" : "Dark") : isZh ? "浅色" : "Light"}
                </button>
              ))}
            </div>
          </div>
        </div>

        <TemplateLiveSandbox
          template={template}
          routes={bundle.routePages}
          activePath={activePath}
          mode={mode}
          viewport="desktop"
          isZh={isZh}
          activeSkin={bundle.activeSkin}
          onSelectRoute={setActivePath}
        />
      </div>
    </div>
  );
}
