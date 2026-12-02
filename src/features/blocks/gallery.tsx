"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { BlockMeta } from "@/registry/blocks";
import { useWorkbenchPresetStore } from "@/stores/workbench-preset.store";
import { blockViewUrl } from "./view-url";

const FRAME_WIDTH = 1280;
const FRAME_HEIGHT = 800;

function BlockThumb({ meta, lang }: { readonly meta: BlockMeta; readonly lang: "en" | "zh" }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.3);
  const skin = useWorkbenchPresetStore((s) => s.skin);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setScale(entry.contentRect.width / FRAME_WIDTH);
    });
    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={boxRef} className="relative overflow-hidden" style={{ aspectRatio: `${FRAME_WIDTH} / ${FRAME_HEIGHT}` }}>
      <iframe
        src={blockViewUrl(meta.name, { lang, skin: meta.defaultSkin ?? skin, mode: meta.defaultMode })}
        title={meta.title.en}
        loading="lazy"
        tabIndex={-1}
        aria-hidden
        className="pointer-events-none absolute top-0 left-0 origin-top-left border-0"
        style={{ width: FRAME_WIDTH, height: FRAME_HEIGHT, transform: `scale(${scale})` }}
      />
    </div>
  );
}

/** Live, scaled-down previews of blocks; each card opens the block's workbench. */
export function BlockGallery({ blocks }: { readonly blocks: readonly BlockMeta[] }) {
  const isZh = useLocale() === "zh";
  if (!blocks.length) return null;
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {blocks.map((meta) => (
        <Link
          key={meta.name}
          href={`/components/${meta.category}/${meta.name}`}
          className="border-hairline bg-surface hover:border-strong group grid border transition-colors"
        >
          <BlockThumb meta={meta} lang={isZh ? "zh" : "en"} />
          <div className="border-hairline grid gap-1 border-t px-4 py-3">
            <span className="text-ink text-sm font-medium">{isZh ? meta.title.zh : meta.title.en}</span>
            <span className="text-muted line-clamp-1 text-xs">{isZh ? meta.description.zh : meta.description.en}</span>
          </div>
        </Link>
      ))}
    </div>
  );
}
