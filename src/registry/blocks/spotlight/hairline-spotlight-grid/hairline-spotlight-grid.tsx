"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { useReducedMotion } from "motion/react";

import { Badge } from "@/components/ui/badge";
import { Kbd } from "@/components/ui/kbd";
import { cn } from "@/lib/utils";

export interface HairlineSpotlightItem {
  readonly id: string;
  readonly title: string;
  readonly description?: string;
  readonly meta?: string;
  readonly statusLabel?: string;
  readonly shortcut?: string;
  readonly icon?: ReactNode;
}

export interface HairlineSpotlightGridProps {
  readonly items: readonly HairlineSpotlightItem[];
  readonly selectedIds?: readonly string[];
  readonly defaultSelectedIds?: readonly string[];
  readonly onSelectItem?: (id: string, nextActive: boolean) => void;
  readonly columns?: 2 | 3;
  readonly className?: string;
}

interface CachedTile {
  readonly el: HTMLElement;
  readonly offsetX: number;
  readonly offsetY: number;
}

export function HairlineSpotlightGrid({
  items,
  selectedIds,
  defaultSelectedIds,
  onSelectItem,
  columns = 3,
  className
}: HairlineSpotlightGridProps) {
  const reduceMotion = useReducedMotion();
  const gridRef = useRef<HTMLDivElement | null>(null);
  const cachedTilesRef = useRef<readonly CachedTile[]>([]);
  const [pointerInside, setPointerInside] = useState(false);
  const [internalSelected, setInternalSelected] = useState<readonly string[]>(
    () => defaultSelectedIds ?? []
  );

  useEffect(() => {
    cachedTilesRef.current = [];
  }, [items, columns]);

  const isToggleable = selectedIds !== undefined || defaultSelectedIds !== undefined;
  const activeSet = new Set(selectedIds ?? internalSelected);

  function measureTiles() {
    const container = gridRef.current;
    if (!container) return;
    const nodes = container.querySelectorAll<HTMLElement>("[data-spotlight-tile]");
    cachedTilesRef.current = Array.from(nodes).map((el) => ({
      el,
      offsetX: el.offsetLeft,
      offsetY: el.offsetTop
    }));
  }

  function handlePointerEnter(event: PointerEvent<HTMLDivElement>) {
    if (reduceMotion || event.pointerType === "touch") return;
    measureTiles();
    setPointerInside(true);
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (reduceMotion || event.pointerType === "touch") return;
    const container = gridRef.current;
    if (!container) return;
    if (cachedTilesRef.current.length === 0) measureTiles();
    if (!pointerInside) setPointerInside(true);

    const containerRect = container.getBoundingClientRect();
    const relX = event.clientX - containerRect.left;
    const relY = event.clientY - containerRect.top;
    for (const tile of cachedTilesRef.current) {
      tile.el.style.setProperty("--spot-x", `${relX - tile.offsetX}px`);
      tile.el.style.setProperty("--spot-y", `${relY - tile.offsetY}px`);
    }
  }

  function handleClick(id: string) {
    const currentlyActive = activeSet.has(id);
    const nextActive = isToggleable ? !currentlyActive : true;
    if (selectedIds === undefined && isToggleable) {
      setInternalSelected((prev) =>
        nextActive ? [...prev, id] : prev.filter((entry) => entry !== id)
      );
    }
    onSelectItem?.(id, nextActive);
  }

  const maskRule =
    "radial-gradient(220px circle at var(--spot-x, -999px) var(--spot-y, -999px), var(--foreground), transparent 72%)";
  const overlayStyle: CSSProperties = {
    maskImage: maskRule,
    WebkitMaskImage: maskRule
  };

  const showOverlay = pointerInside && !reduceMotion;

  return (
    <div className={cn("@container w-full", className)}>
      <div
        ref={gridRef}
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setPointerInside(false)}
        className={cn(
          "relative grid grid-cols-1 gap-3 @md:grid-cols-2",
          columns === 3 && "@2xl:grid-cols-3"
        )}
      >
        {items.map((item) => {
          const isActive = activeSet.has(item.id);
          const isMuted = isToggleable && !isActive;
          const hasBody = Boolean(item.description) || Boolean(item.meta);

          return (
            <button
              key={item.id}
              type="button"
              data-spotlight-tile=""
              aria-pressed={isToggleable ? isActive : undefined}
              onClick={() => handleClick(item.id)}
              className={cn(
                "group relative flex flex-col justify-between rounded-xl border p-3.5 text-left text-card-foreground outline-none @sm:p-4",
                hasBody ? "gap-2.5" : "gap-0",
                "transition-colors duration-150 hover:border-foreground/25 active:border-foreground/35 active:bg-muted/50 focus-visible:ring-2 focus-visible:ring-ring",
                isActive
                  ? "border-foreground/30 bg-card shadow-xs"
                  : isMuted
                    ? "border-border/75 bg-card/70"
                    : "border-border bg-card"
              )}
            >
              <span
                aria-hidden="true"
                style={overlayStyle}
                className={cn(
                  "pointer-events-none absolute -inset-px rounded-xl border border-foreground/45 bg-foreground/4 transition-opacity duration-200 motion-reduce:hidden",
                  showOverlay ? "opacity-100" : "opacity-0"
                )}
              />

              <div className="relative z-10 flex w-full items-center justify-between gap-2.5">
                <div className="flex min-w-0 items-center gap-2.5">
                  {item.icon ? (
                    <span
                      aria-hidden="true"
                      className={cn(
                        "flex size-7 shrink-0 items-center justify-center rounded-md border border-border/80 bg-muted text-foreground [&_svg]:size-3.5",
                        isActive && "border-transparent bg-primary text-primary-foreground",
                        isMuted && "opacity-65"
                      )}
                    >
                      {item.icon}
                    </span>
                  ) : null}
                  <span
                    className={cn(
                      "truncate text-sm font-medium",
                      isMuted ? "text-foreground/80" : "text-foreground"
                    )}
                  >
                    {item.title}
                  </span>
                </div>

                {item.statusLabel || item.shortcut ? (
                  <div className="flex shrink-0 items-center gap-1.5">
                    {item.statusLabel ? (
                      <Badge
                        variant={isActive ? "secondary" : "outline"}
                        className={cn(
                          "shrink-0 text-xs font-normal",
                          isMuted && "border-border/70 text-muted-foreground"
                        )}
                      >
                        {item.statusLabel}
                      </Badge>
                    ) : null}
                    {item.shortcut ? <Kbd className="shrink-0">{item.shortcut}</Kbd> : null}
                  </div>
                ) : null}
              </div>

              {hasBody ? (
                <div className="relative z-10 space-y-1">
                  {item.description ? (
                    <p className="truncate text-xs text-muted-foreground">{item.description}</p>
                  ) : null}
                  {item.meta ? (
                    <p
                      className={cn(
                        "truncate font-mono text-xs tabular-nums",
                        isMuted ? "text-muted-foreground" : "text-foreground/90"
                      )}
                    >
                      {item.meta}
                    </p>
                  ) : null}
                </div>
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}
