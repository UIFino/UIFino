"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type InlineDisclosureBadgeTone = "neutral" | "positive" | "warning" | "destructive";
export type InlineDisclosureTrailingTone = "default" | "positive" | "muted";

export interface InlineDisclosureDetail {
  readonly label: string;
  readonly value: string;
  readonly mono?: boolean;
}

export interface InlineDisclosureAction {
  readonly label: string;
  readonly href?: string;
  readonly onClick?: () => void;
  readonly disabled?: boolean;
}

export interface InlineDisclosureItem {
  readonly id: string;
  readonly title: string;
  readonly subtitle?: string;
  readonly trailing?: string;
  readonly trailingTone?: InlineDisclosureTrailingTone;
  readonly badge?: string;
  readonly badgeTone?: InlineDisclosureBadgeTone;
  readonly details: readonly InlineDisclosureDetail[];
  readonly note?: string;
  readonly action?: InlineDisclosureAction;
  readonly disabled?: boolean;
}

export interface InlineDisclosureListProps {
  readonly items: readonly InlineDisclosureItem[];
  readonly openIds?: readonly string[];
  readonly defaultOpenIds?: readonly string[];
  readonly onOpenChange?: (openIds: string[]) => void;
  readonly multiple?: boolean;
  readonly className?: string;
}

const BADGE_STYLES: Readonly<Record<InlineDisclosureBadgeTone, string>> = {
  neutral: "border-transparent bg-secondary text-secondary-foreground",
  positive: "border-chart-2/35 bg-chart-2/12 text-foreground",
  warning: "border-chart-4/45 bg-chart-4/15 text-foreground",
  destructive: "border-destructive/45 bg-destructive/12 text-foreground"
};

const BADGE_DOT: Readonly<Record<InlineDisclosureBadgeTone, string | null>> = {
  neutral: null,
  positive: "bg-chart-2",
  warning: "bg-chart-4",
  destructive: "bg-destructive"
};

const TRAILING_STYLES: Readonly<Record<InlineDisclosureTrailingTone, string>> = {
  default: "text-foreground",
  positive: "text-chart-2",
  muted: "text-muted-foreground"
};

export function InlineDisclosureList({
  items,
  openIds,
  defaultOpenIds = [],
  onOpenChange,
  multiple = false,
  className
}: InlineDisclosureListProps) {
  const reduceMotion = useReducedMotion();
  const baseId = useId();
  const [internalOpen, setInternalOpen] = useState<readonly string[]>(defaultOpenIds);

  if (items.length === 0) return null;

  const currentOpen = openIds ?? internalOpen;

  function toggleItem(id: string) {
    const isOpen = currentOpen.includes(id);
    let next: string[];
    if (isOpen) {
      next = currentOpen.filter((entry) => entry !== id);
    } else {
      next = multiple ? [...currentOpen, id] : [id];
    }
    if (openIds === undefined) setInternalOpen(next);
    onOpenChange?.(next);
  }

  return (
    <div
      className={cn(
        "@container divide-y divide-border overflow-hidden rounded-xl border border-border bg-card text-card-foreground",
        className
      )}
    >
      {items.map((item) => {
        const hasDetails = item.details.length > 0;
        const hasPanel = hasDetails || Boolean(item.note) || Boolean(item.action);
        const isOpen = hasPanel && currentOpen.includes(item.id);
        const triggerId = `${baseId}-trigger-${item.id}`;
        const panelId = `${baseId}-panel-${item.id}`;
        const tone = item.badgeTone ?? "neutral";
        const dotClass = BADGE_DOT[tone];
        const trailingTone = item.trailingTone ?? "default";
        const inlineAction = hasDetails && !item.note && Boolean(item.action);

        const actionButton = item.action ? (
          item.action.href && !item.action.disabled ? (
            <Button variant="outline" size="xs" className="w-fit shrink-0" asChild>
              <a href={item.action.href}>{item.action.label}</a>
            </Button>
          ) : (
            <Button
              variant="outline"
              size="xs"
              disabled={item.action.disabled}
              className="w-fit shrink-0"
              onClick={item.action.onClick}
            >
              {item.action.label}
            </Button>
          )
        ) : null;

        const headerContent = (
          <>
            <div className="min-w-0 flex-1 space-y-0.5">
              <div className="flex flex-wrap items-center gap-2 text-sm font-medium text-foreground">
                <span className="truncate">{item.title}</span>
                {item.badge ? (
                  <Badge
                    variant="outline"
                    className={cn("inline-flex gap-1 text-xs font-normal", BADGE_STYLES[tone])}
                  >
                    {dotClass ? (
                      <span aria-hidden="true" className={cn("size-1.5 rounded-full", dotClass)} />
                    ) : null}
                    <span>{item.badge}</span>
                  </Badge>
                ) : null}
              </div>
              {item.subtitle ? (
                <p className="truncate text-xs text-muted-foreground">{item.subtitle}</p>
              ) : null}
            </div>

            <div className="flex shrink-0 items-center gap-2.5">
              {item.trailing ? (
                <span
                  className={cn(
                    "text-sm font-medium tabular-nums",
                    TRAILING_STYLES[trailingTone]
                  )}
                >
                  {item.trailing}
                </span>
              ) : null}
              {hasPanel ? (
                <motion.span
                  aria-hidden="true"
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={
                    reduceMotion
                      ? { duration: 0 }
                      : { duration: 0.2, ease: [0.22, 1, 0.36, 1] }
                  }
                  className="text-muted-foreground"
                >
                  <ChevronDown className="size-4" />
                </motion.span>
              ) : null}
            </div>
          </>
        );

        return (
          <div
            key={item.id}
            className={cn("flex flex-col transition-colors duration-150", isOpen && "bg-muted/30")}
          >
            {hasPanel ? (
              <button
                id={triggerId}
                type="button"
                disabled={item.disabled}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => {
                  if (!item.disabled) toggleItem(item.id);
                }}
                className={cn(
                  "flex w-full items-center justify-between gap-3 px-4 py-3 text-left outline-none @sm:px-5",
                  "transition-colors duration-150 hover:bg-muted/50 focus-visible:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
                  "disabled:pointer-events-none disabled:opacity-50"
                )}
              >
                {headerContent}
              </button>
            ) : (
              <div
                className={cn(
                  "flex w-full items-center justify-between gap-3 px-4 py-3 text-left @sm:px-5",
                  item.disabled && "opacity-50"
                )}
              >
                {headerContent}
              </div>
            )}

            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                  animate={{
                    height: "auto",
                    opacity: 1,
                    transition: reduceMotion
                      ? { duration: 0 }
                      : {
                          height: { duration: 0.24, ease: [0.22, 1, 0.36, 1] },
                          opacity: { duration: 0.18, delay: 0.03 }
                        }
                  }}
                  exit={
                    reduceMotion
                      ? undefined
                      : {
                          height: 0,
                          opacity: 0,
                          transition: {
                            opacity: { duration: 0.11 },
                            height: { duration: 0.18, ease: [0.32, 0, 0.67, 0] }
                          }
                        }
                  }
                  className="overflow-hidden px-4 @sm:px-5"
                >
                  <motion.div
                    initial={reduceMotion ? false : { y: -4 }}
                    animate={{ y: 0 }}
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { duration: 0.2, delay: 0.03, ease: [0.22, 1, 0.36, 1] }
                    }
                    className="space-y-3 border-t border-border/60 py-3"
                  >
                    {inlineAction ? (
                      <div className="flex flex-col gap-3 @sm:flex-row @sm:items-center @sm:justify-between">
                        <dl className="grid min-w-0 flex-1 grid-cols-2 gap-x-4 gap-y-2.5 @sm:grid-cols-3">
                          {item.details.map((detail, detailIndex) => (
                            <div key={`${detail.label}-${detailIndex}`} className="min-w-0 space-y-0.5">
                              <dt className="text-xs text-muted-foreground">{detail.label}</dt>
                              <dd
                                className={cn(
                                  "truncate text-xs font-medium text-foreground tabular-nums",
                                  detail.mono && "font-mono"
                                )}
                              >
                                {detail.value}
                              </dd>
                            </div>
                          ))}
                        </dl>
                        {actionButton}
                      </div>
                    ) : (
                      <>
                        {hasDetails ? (
                          <dl
                            className={cn(
                              "grid grid-cols-2 gap-x-4 gap-y-2.5",
                              item.details.length <= 3 ? "@sm:grid-cols-3" : "@xl:grid-cols-4"
                            )}
                          >
                            {item.details.map((detail, detailIndex) => (
                              <div key={`${detail.label}-${detailIndex}`} className="min-w-0 space-y-0.5">
                                <dt className="text-xs text-muted-foreground">{detail.label}</dt>
                                <dd
                                  className={cn(
                                    "truncate text-xs font-medium text-foreground tabular-nums",
                                    detail.mono && "font-mono"
                                  )}
                                >
                                  {detail.value}
                                </dd>
                              </div>
                            ))}
                          </dl>
                        ) : null}

                        {item.note || item.action ? (
                          <div
                            className={cn(
                              "flex flex-col gap-2.5 @sm:flex-row @sm:items-center @sm:justify-between",
                              hasDetails && "border-t border-border/60 pt-3"
                            )}
                          >
                            {item.note ? (
                              <p className="text-xs text-pretty text-muted-foreground">{item.note}</p>
                            ) : (
                              <span />
                            )}
                            {actionButton}
                          </div>
                        ) : null}
                      </>
                    )}
                  </motion.div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
