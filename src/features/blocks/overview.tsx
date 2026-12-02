"use client";

import { useLocale } from "next-intl";
import { parseAsString, useQueryState } from "nuqs";
import { SegmentedControl } from "@/components/primitives/segmented";
import { Link } from "@/i18n/navigation";
import { BLOCK_KIND_LABELS, type BlockCategoryGroup, type BlockKind } from "@/registry/blocks";
import { BlockGallery } from "./gallery";

type KindFilter = "all" | BlockKind;

/** /components: every block, grouped by category, filterable by kind. */
export function BlocksOverview({ groups }: { readonly groups: readonly BlockCategoryGroup[] }) {
  const isZh = useLocale() === "zh";
  const [kindQ, setKind] = useQueryState("type", parseAsString.withDefault("all"));
  const kinds = (Object.keys(BLOCK_KIND_LABELS) as BlockKind[]).filter((kind) =>
    groups.some((group) => group.category.kind === kind)
  );
  const kind: KindFilter = kinds.includes(kindQ as BlockKind) ? (kindQ as BlockKind) : "all";
  const visible = groups.filter((group) => kind === "all" || group.category.kind === kind);

  return (
    <div className="band-full">
      <section className="shell-wrap grid gap-10 px-6 py-6">
        {kinds.length > 1 && (
          <SegmentedControl
            ariaLabel={isZh ? "类型" : "Type"}
            value={kind}
            onChange={(next) => void setKind(next === "all" ? null : next)}
            options={[
              { value: "all" as KindFilter, label: isZh ? "全部" : "All" },
              ...kinds.map((k) => ({ value: k as KindFilter, label: isZh ? BLOCK_KIND_LABELS[k].zh : BLOCK_KIND_LABELS[k].en }))
            ]}
            className="w-fit"
          />
        )}
        {visible.map(({ category, blocks }) => (
          <section key={category.id} className="grid gap-4">
            <header className="flex items-baseline justify-between gap-4">
              <Link href={`/components/${category.id}`} className="text-ink hover:text-accent-text text-lg font-semibold">
                {isZh ? category.title.zh : category.title.en}
              </Link>
              <span className="text-muted text-xs">{isZh ? `${blocks.length} 个` : `${blocks.length}`}</span>
            </header>
            <BlockGallery blocks={blocks} />
          </section>
        ))}
      </section>
    </div>
  );
}
