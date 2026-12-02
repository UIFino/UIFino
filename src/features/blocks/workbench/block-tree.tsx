"use client";

import { useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import type { BlockCategory, BlockMeta } from "@/registry/blocks";

export interface BlockTreeGroup {
  readonly category: BlockCategory;
  readonly blocks: readonly BlockMeta[];
}

export function BlockTree({ groups, current }: { readonly groups: readonly BlockTreeGroup[]; readonly current: string }) {
  const isZh = useLocale() === "zh";
  return (
    <aside className="border-hairline order-2 hidden min-w-0 border-r px-4 pt-6 pb-12 lg:order-1 lg:block">
      <nav className="sticky top-20 grid gap-5">
        {groups.map(({ category, blocks }) => (
          <div key={category.id} className="grid gap-1">
            <Link href={`/components/${category.id}`} className="text-muted hover:text-ink text-xs font-medium">
              {isZh ? category.title.zh : category.title.en}
            </Link>
            {blocks.map((block) => (
              <Link
                key={block.name}
                href={`/components/${block.category}/${block.name}`}
                className={cn(
                  "truncate py-1 text-sm",
                  block.name === current ? "text-ink font-medium" : "text-body hover:text-ink"
                )}
              >
                {isZh ? block.title.zh : block.title.en}
              </Link>
            ))}
          </div>
        ))}
      </nav>
    </aside>
  );
}
