"use client";

import { useState, type KeyboardEvent } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/primitives/dialog";
import { SegmentedControl } from "@/components/primitives/segmented";
import {
  CATALOG_APP_SCREEN_TYPES,
  type CatalogAppCapture,
  type CatalogAppScreen,
  type CatalogAppScreenType
} from "@/core/design-md";
import { cn } from "@/lib/cn";
import { APP_SCREEN_TYPE_LABELS } from "@/registry/catalog";

type ScreenFilter = "all" | CatalogAppScreenType;

const PARTIAL_FADE = "[mask-image:linear-gradient(to_bottom,black_82%,transparent)]";

function ScreenImage({
  screen,
  className,
  eager = false
}: {
  readonly screen: CatalogAppScreen;
  readonly className?: string;
  readonly eager?: boolean;
}) {
  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src={screen.img}
      alt={screen.titleEn}
      width={screen.width}
      height={screen.height}
      loading={eager ? "eager" : "lazy"}
      className={cn("block border border-hairline bg-elevated", screen.partial && PARTIAL_FADE, className)}
    />
  );
}

export function CatalogScreensTab({
  capture,
  isZh
}: {
  readonly capture: CatalogAppCapture;
  readonly isZh: boolean;
}) {
  const [filter, setFilter] = useState<ScreenFilter>("all");
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const presentTypes = CATALOG_APP_SCREEN_TYPES.filter((type) =>
    capture.screens.some((s) => s.type === type)
  );
  const visible = filter === "all" ? capture.screens : capture.screens.filter((s) => s.type === filter);
  const label = (type: CatalogAppScreenType) =>
    isZh ? APP_SCREEN_TYPE_LABELS[type].zh : APP_SCREEN_TYPE_LABELS[type].en;

  const current = openIdx === null ? undefined : visible[openIdx];
  const step = (delta: number) =>
    setOpenIdx((idx) => (idx === null ? idx : (idx + delta + visible.length) % visible.length));

  const handleKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  };

  return (
    <div className="grid gap-5 p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SegmentedControl
          ariaLabel={isZh ? "按页面类型筛选" : "Filter by screen type"}
          options={[
            { value: "all" as ScreenFilter, label: isZh ? "全部" : "All" },
            ...presentTypes.map((type) => ({ value: type as ScreenFilter, label: label(type) }))
          ]}
          value={filter}
          onChange={(next) => {
            setFilter(next);
            setOpenIdx(null);
          }}
        />
        <a
          href={capture.storeUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-w-0 items-center gap-1 text-[11.5px] text-muted transition-colors hover:text-ink"
        >
          <span className="truncate">App Store · {capture.developer}</span>
          <ArrowUpRight className="h-3 w-3 shrink-0" />
        </a>
      </div>

      <div className="grid grid-cols-2 items-start gap-x-5 gap-y-6 md:grid-cols-3 2xl:grid-cols-4">
        {visible.map((screen, idx) => (
          <button
            key={screen.id}
            type="button"
            onClick={() => setOpenIdx(idx)}
            className="group grid min-w-0 cursor-zoom-in gap-2 text-left"
          >
            <ScreenImage
              screen={screen}
              className="h-auto w-full transition-colors duration-160 group-hover:border-accent-border"
            />
            <span className="truncate text-[12.5px] text-ink">{isZh ? screen.titleZh : screen.titleEn}</span>
          </button>
        ))}
      </div>

      <Dialog open={current !== undefined} onOpenChange={(open) => !open && setOpenIdx(null)}>
        {current ? (
          <DialogContent className="w-auto max-w-[min(92vw,560px)] p-3" onKeyDown={handleKey}>
            <DialogTitle className="sr-only">{isZh ? current.titleZh : current.titleEn}</DialogTitle>
            <ScreenImage screen={current} eager className="mx-auto h-auto max-h-[72vh] w-auto max-w-full" />
            <div className="mt-3 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label={isZh ? "上一张" : "Previous screen"}
                className="inline-flex h-[30px] w-[30px] shrink-0 cursor-pointer items-center justify-center border border-hairline text-muted transition-colors hover:bg-surface-hover hover:text-ink"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <span className="min-w-0 truncate text-center text-[12.5px] text-ink">
                {isZh ? current.titleZh : current.titleEn}
                <span className="text-muted"> · {label(current.type)}</span>
              </span>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label={isZh ? "下一张" : "Next screen"}
                className="inline-flex h-[30px] w-[30px] shrink-0 cursor-pointer items-center justify-center border border-hairline text-muted transition-colors hover:bg-surface-hover hover:text-ink"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </DialogContent>
        ) : null}
      </Dialog>
    </div>
  );
}
