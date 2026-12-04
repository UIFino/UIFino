"use client";

import { useFormatter, useLocale, useTranslations } from "next-intl";
import { parseAsString, useQueryStates } from "nuqs";
import { FilterToolbar } from "@/components/patterns/filter-bar";
import { EmptyState } from "@/components/patterns/state-views";
import { SearchInput } from "@/components/primitives/input";
import { SegmentedControl } from "@/components/primitives/segmented";
import type { ToolCardItem, ToolCategorySpec } from "@/registry/tools";
import { ToolCard } from "./tool-card";

type WallCategory = ToolCategorySpec & { readonly count: number };

interface ToolWallProps {
  readonly cards: readonly ToolCardItem[];
  readonly categories: readonly WallCategory[];
}

const wallFilters = {
  c: parseAsString.withDefault("all"),
  q: parseAsString.withDefault("")
};

function matchesSearch(card: ToolCardItem, query: string): boolean {
  return [card.title.zh, card.title.en, card.toolName.zh, card.toolName.en, ...card.tags].some(
    (text) => text.toLowerCase().includes(query)
  );
}

export function ToolWall({ cards, categories }: ToolWallProps) {
  const t = useTranslations("tools");
  const language = useLocale() === "zh" ? "zh" : "en";
  const format = useFormatter();
  const [{ c, q }, setFilters] = useQueryStates(wallFilters);
  const category = categories.some(({ id }) => id === c) ? c : "all";
  const search = q.trim().toLowerCase();
  const filtered = cards.filter(
    (card) =>
      (category === "all" || card.category === category) && (!search || matchesSearch(card, search))
  );
  const segments = [
    { value: "all", name: t("wall.all"), count: cards.length },
    ...categories.map(({ id, name, count }) => ({ value: id, name: name[language], count }))
  ];
  const searchLabel = t("wall.searchPlaceholder");

  return (
    <div className="band-full">
      <div className="shell-wrap">
        <FilterToolbar
          className="flex-col items-stretch sm:flex-row sm:flex-nowrap sm:items-center [&>div:first-child]:min-w-0 [&>div:last-child]:justify-between sm:[&>div:last-child]:shrink-0"
          left={
            <div className="max-w-full overflow-x-auto">
              <SegmentedControl
                ariaLabel={t("wall.title")}
                className="w-max max-w-none flex-nowrap"
                options={segments.map(({ value, name, count }) => ({
                  value,
                  label: (
                    <>
                      {name}
                      <span className="font-mono text-[11.5px] font-normal text-subtle">
                        {format.number(count)}
                      </span>
                    </>
                  )
                }))}
                value={category}
                onChange={(value) => void setFilters({ c: value })}
              />
            </div>
          }
          right={
            <>
              <SearchInput
                aria-label={searchLabel}
                className="min-w-0"
                wrapperClassName="w-[210px] max-w-full"
                placeholder={searchLabel}
                value={q}
                onChange={(event) => void setFilters({ q: event.target.value })}
              />
              <span role="status" className="font-mono-ui shrink-0 text-xs text-muted">
                {format.number(filtered.length)}
              </span>
            </>
          }
        />

        {filtered.length === 0 ? (
          <EmptyState
            title={t("wall.empty")}
            actionLabel={t("wall.clear")}
            onReset={() => void setFilters({ c: null, q: null })}
          />
        ) : (
          <div className="grid grid-cols-2 gap-x-[22px] gap-y-7 px-6 py-7 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
            {filtered.map((card) => (
              <ToolCard key={card.key} card={card} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
