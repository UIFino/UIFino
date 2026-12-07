"use client";

import { useEffect, useRef } from "react";
import { Check, CircleX, Clock, TriangleAlert } from "lucide-react";
import { motion, useAnimationControls, useInView, useReducedMotion } from "motion/react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export type StagedStatusTone = "done" | "warning" | "error" | "pending";
export type StagedRevealTrigger = "manual" | "mount" | "inView";

export interface StagedStatusItem {
  readonly id: string;
  readonly title: string;
  readonly detail?: string;
  readonly meta?: string;
  readonly monoMeta?: boolean;
  readonly statusLabel: string;
  readonly tone: StagedStatusTone;
}

export interface StagedStatusRevealProps {
  readonly items: readonly StagedStatusItem[];
  readonly replayKey?: number | string;
  readonly trigger?: StagedRevealTrigger;
  readonly stagger?: number;
  readonly className?: string;
}

const ICON_WELL_STYLES: Readonly<Record<StagedStatusTone, string>> = {
  done: "border-chart-2/35 bg-chart-2/12",
  warning: "border-chart-4/45 bg-chart-4/15",
  error: "border-destructive/45 bg-destructive/12",
  pending: "border-border bg-muted/60"
};

const BADGE_TONE_STYLES: Readonly<Record<StagedStatusTone, string>> = {
  done: "border-chart-2/35 bg-chart-2/10 text-foreground",
  warning: "border-chart-4/45 bg-chart-4/15 text-foreground",
  error: "border-destructive/45 bg-destructive/12 text-foreground",
  pending: "border-border bg-muted/50 text-muted-foreground"
};

function StatusIcon({ tone }: { readonly tone: StagedStatusTone }) {
  if (tone === "done") {
    return <Check aria-hidden="true" className="size-3.5 shrink-0 text-chart-2" />;
  }
  if (tone === "warning") {
    return <TriangleAlert aria-hidden="true" className="size-3.5 shrink-0 text-chart-4" />;
  }
  if (tone === "error") {
    return <CircleX aria-hidden="true" className="size-3.5 shrink-0 text-destructive" />;
  }
  return <Clock aria-hidden="true" className="size-3.5 shrink-0 text-muted-foreground" />;
}

function computeDelays(items: readonly StagedStatusItem[], stagger: number): number[] {
  const out: number[] = [];
  let cursor = 0;
  for (let i = 0; i < items.length; i += 1) {
    out.push(cursor);
    const current = items[i];
    const extraPause = current && (current.tone === "warning" || current.tone === "error") ? 0.035 : 0;
    cursor += (i < 7 ? stagger : 0.02) + extraPause;
  }
  return out;
}

export function StagedStatusReveal({
  items,
  replayKey,
  trigger = "manual",
  stagger = 0.055,
  className
}: StagedStatusRevealProps) {
  const reduceMotion = useReducedMotion();
  const listRef = useRef<HTMLOListElement | null>(null);
  const inView = useInView(listRef, { once: true, amount: 0.2 });
  const controls = useAnimationControls();
  const signature = `${String(replayKey ?? "")}::${items.map((i) => i.id).join(",")}`;
  const prevSigRef = useRef<string>(signature);
  const hasPlayedInitialRef = useRef<boolean>(trigger === "manual");

  useEffect(() => {
    if (reduceMotion) {
      hasPlayedInitialRef.current = true;
      prevSigRef.current = signature;
      controls.set("visible");
      return;
    }

    if (prevSigRef.current !== signature) {
      prevSigRef.current = signature;
      hasPlayedInitialRef.current = true;
      controls.set("hidden");
      void controls.start("visible");
      return;
    }

    if (!hasPlayedInitialRef.current && (trigger === "mount" || (trigger === "inView" && inView))) {
      hasPlayedInitialRef.current = true;
      void controls.start("visible");
    }
  }, [signature, reduceMotion, trigger, inView, controls]);

  if (items.length === 0) return null;

  const initialVariant =
    !reduceMotion && (trigger !== "manual" || prevSigRef.current !== signature) ? "hidden" : false;
  const delays = computeDelays(items, stagger);

  return (
    <motion.ol
      ref={listRef}
      initial={initialVariant}
      animate={controls}
      className={cn(
        "@container divide-y divide-border overflow-hidden rounded-xl border border-border bg-card text-card-foreground",
        className
      )}
    >
      {items.map((item, index) => {
        const rowDelay = delays[index] ?? 0;
        const hasDetail = Boolean(item.detail);

        return (
          <motion.li
            key={item.id}
            variants={{
              hidden: { opacity: 0, y: 8 },
              visible: {
                opacity: 1,
                y: 0,
                transition: reduceMotion
                  ? { duration: 0 }
                  : { duration: 0.22, delay: rowDelay, ease: [0.22, 1, 0.36, 1] }
              }
            }}
            className={cn(
              "px-4 py-3 @sm:px-5",
              hasDetail
                ? "flex flex-col gap-2 @sm:flex-row @sm:items-center @sm:justify-between @sm:gap-4"
                : "flex items-center justify-between gap-3"
            )}
          >
            <div
              className={cn(
                "flex min-w-0 gap-2.5",
                hasDetail ? "items-start @sm:items-center" : "items-center"
              )}
            >
              <motion.span
                variants={{
                  hidden: { scale: 0.88, opacity: 0 },
                  visible: {
                    scale: 1,
                    opacity: 1,
                    transition: reduceMotion
                      ? { duration: 0 }
                      : { duration: 0.18, delay: rowDelay + 0.04, ease: [0.22, 1, 0.36, 1] }
                  }
                }}
                className={cn(
                  "flex size-6 shrink-0 items-center justify-center rounded-full border",
                  hasDetail && "mt-0.5 @sm:mt-0",
                  ICON_WELL_STYLES[item.tone]
                )}
              >
                <StatusIcon tone={item.tone} />
              </motion.span>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-foreground">{item.title}</p>
                {item.detail ? (
                  <p className="truncate text-xs text-muted-foreground">{item.detail}</p>
                ) : null}
              </div>
            </div>

            <motion.div
              variants={{
                hidden: { opacity: 0, scale: 0.96 },
                visible: {
                  opacity: 1,
                  scale: 1,
                  transition: reduceMotion
                    ? { duration: 0 }
                    : { duration: 0.18, delay: rowDelay + 0.05, ease: [0.22, 1, 0.36, 1] }
                }
              }}
              className={cn(
                "flex shrink-0 items-center gap-2.5",
                hasDetail ? "justify-between pl-8 @sm:justify-end @sm:pl-0" : "justify-end"
              )}
            >
              {item.meta ? (
                <span
                  className={cn(
                    "text-xs text-muted-foreground tabular-nums",
                    item.monoMeta && "font-mono"
                  )}
                >
                  {item.meta}
                </span>
              ) : null}
              <Badge
                variant="outline"
                className={cn(
                  "text-xs font-normal @sm:min-w-20 @sm:justify-center",
                  BADGE_TONE_STYLES[item.tone]
                )}
              >
                {item.statusLabel}
              </Badge>
            </motion.div>
          </motion.li>
        );
      })}
    </motion.ol>
  );
}
