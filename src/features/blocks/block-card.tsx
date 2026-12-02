"use client";

import { useState } from "react";
import Image from "next/image";
import { useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { blockCoverPath, type BlockMeta } from "@/registry/blocks";

/** Gallery card: the block's static cover in its native mode, title and one line. */
export function BlockCard({ meta }: { readonly meta: BlockMeta }) {
  const isZh = useLocale() === "zh";
  const [missing, setMissing] = useState(false);
  return (
    <Link
      href={`/components/${meta.category}/${meta.name}`}
      className="border-hairline bg-surface hover:border-strong group grid content-start border transition-colors"
    >
      <div className="bg-canvas relative aspect-[16/10] overflow-hidden">
        {missing ? null : (
          <Image
            src={blockCoverPath(meta.name, meta.defaultMode ?? "dark")}
            alt=""
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover object-top"
            onError={() => setMissing(true)}
          />
        )}
      </div>
      <div className="border-hairline grid gap-1 border-t px-4 py-3">
        <span className="text-ink text-sm font-medium">{isZh ? meta.title.zh : meta.title.en}</span>
        <span className="text-muted line-clamp-1 text-xs">{isZh ? meta.description.zh : meta.description.en}</span>
      </div>
    </Link>
  );
}
