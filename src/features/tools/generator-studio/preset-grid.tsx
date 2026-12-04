import { useLocale, useTranslations } from "next-intl";
import { useMemo } from "react";
import { EmptyState } from "@/components/patterns/state-views";
import { resolveParams } from "@/core/tools/params";
import type { ToolEngine, ToolRender } from "@/core/tools/types";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import type { GeneratorToolSpec } from "@/registry/tools/types";
import { RenderSurface } from "./preview-stage";

interface PresetGridProps {
  readonly tool: GeneratorToolSpec;
  readonly engine: ToolEngine;
  readonly presetId: string;
  readonly render: ToolRender;
  readonly layout: string | null;
}

export function PresetGrid({ tool, engine, presetId, render, layout }: PresetGridProps) {
  const t = useTranslations("tools");
  const lang = useLocale() === "zh" ? "zh" : "en";
  const covers = useMemo(
    () => tool.presets.map((preset) =>
      preset.id === presetId ? undefined : engine.render(resolveParams(engine.params, preset.values))
    ),
    [engine, presetId, tool.presets]
  );
  const layoutQuery = layout === null ? "" : `?${new URLSearchParams({ layout })}`;

  if (tool.presets.length === 0) return <EmptyState title={t("wall.empty")} />;

  return (
    <section className="min-w-0 p-5" aria-label={t("generator.presets")}>
      <h2 className="mb-4 text-xs font-semibold text-muted">{t("generator.presets")}</h2>
      <div className={cn(
        "grid grid-cols-3 gap-3",
        layout === "split"
          ? "sm:max-[1240px]:grid-cols-6 min-[1240px]:max-h-64 min-[1240px]:grid-cols-3 min-[1240px]:overflow-y-auto"
          : "sm:grid-cols-6"
      )}>
        {tool.presets.map((preset, index) => {
          const current = preset.id === presetId;
          const href = index === 0 ? `/tools/${tool.id}` : `/tools/${tool.id}/${preset.id}`;
          const name = preset.name[lang];
          return (
            <Link
              key={preset.id}
              href={`${href}${layoutQuery}`}
              prefetch={false}
              aria-current={current ? "page" : undefined}
              title={name}
              className="group grid min-w-0 content-start gap-1.5"
            >
              <RenderSurface
                render={covers[index] ?? render}
                decorative
                className={cn(
                  "aspect-square border transition-colors duration-150",
                  current ? "border-accent-text" : "border-hairline group-hover:border-accent-border"
                )}
              />
              <span className="truncate text-xs font-medium text-ink">{name}</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
