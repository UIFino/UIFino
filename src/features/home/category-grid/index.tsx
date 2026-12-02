"use client";

import { useState } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Badge } from "@/components/primitives/badge";
import { Button } from "@/components/primitives/button";
import { SegmentedControl } from "@/components/primitives/segmented";
import { Link } from "@/i18n/navigation";
import {
  BLOCK_KIND_LABELS,
  blockCoverPath,
  type BlockKind,
  listBlockCategoryGroups
} from "@/registry/blocks";

type KindFilter = "all" | BlockKind;

export function HomeCategoryGrid() {
  const t = useTranslations("home");
  const isZh = useLocale() === "zh";
  const [kind, setKind] = useState<KindFilter>("all");
  const groups = listBlockCategoryGroups();
  const kinds = (Object.keys(BLOCK_KIND_LABELS) as BlockKind[]).filter((k) =>
    groups.some((group) => group.category.kind === k)
  );
  const visible = groups.filter((group) => kind === "all" || group.category.kind === kind).slice(0, 8);

  return (
    <div className="band-full">
      <section className="shell-wrap">
        <div className="border-hairline flex flex-wrap items-center justify-between gap-3 border-b px-6 py-[18px]">
          <div className="flex flex-wrap items-center gap-3.5">
            <h2 className="heading-section">{t("homeLibTitle")}</h2>
            {kinds.length > 1 && (
              <SegmentedControl
                options={[
                  { value: "all" as KindFilter, label: isZh ? "全部" : "All" },
                  ...kinds.map((k) => ({
                    value: k as KindFilter,
                    label: isZh ? BLOCK_KIND_LABELS[k].zh : BLOCK_KIND_LABELS[k].en
                  }))
                ]}
                value={kind}
                onChange={setKind}
              />
            )}
          </div>
          <Link href="/components">
            <Button variant="hairline">{t("homeLibAll")}</Button>
          </Link>
        </div>

        <div className="lined-grid-4">
          {visible.map(({ category, blocks }) => {
            const cover = blocks[0];
            return (
              <div key={category.id} className="lined-cell">
                <Link
                  href={`/components/${category.id}`}
                  className="group/cat flex h-[214px] w-full flex-col gap-3 overflow-hidden px-[18px] pt-[18px] text-left"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-ink truncate text-sm font-semibold">
                      {isZh ? category.title.zh : category.title.en}
                    </span>
                    <Badge>
                      {isZh ? BLOCK_KIND_LABELS[category.kind].zh : BLOCK_KIND_LABELS[category.kind].en}
                    </Badge>
                  </div>
                  {cover ? (
                    <div className="border-hairline relative min-h-0 flex-1 overflow-hidden border border-b-0">
                      <Image
                        src={blockCoverPath(cover.name, cover.defaultMode ?? "dark")}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 25vw, 50vw"
                        className="object-cover object-top"
                      />
                    </div>
                  ) : null}
                </Link>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
