"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";

export interface SlidingPillNavItem {
  readonly id: string;
  readonly label: string;
  readonly count?: number;
  readonly icon?: ReactNode;
  readonly disabled?: boolean;
}

export interface SlidingPillNavProps {
  readonly items: readonly SlidingPillNavItem[];
  readonly value?: string;
  readonly defaultValue?: string;
  readonly onValueChange?: (id: string) => void;
  readonly ariaLabel: string;
  readonly className?: string;
}

export function SlidingPillNav({
  items,
  value,
  defaultValue,
  onValueChange,
  ariaLabel,
  className
}: SlidingPillNavProps) {
  const reduceMotion = useReducedMotion();
  const instanceId = useId();
  const firstEnabled = items.find((item) => !item.disabled)?.id ?? items[0]?.id ?? "";
  const [internalValue, setInternalValue] = useState<string>(defaultValue ?? firstEnabled);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const activeId = value ?? internalValue;
  const focusableId = items.some((item) => item.id === activeId && !item.disabled)
    ? activeId
    : firstEnabled;

  function selectItem(id: string) {
    if (value === undefined) setInternalValue(id);
    onValueChange?.(id);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, currentIndex: number) {
    const enabledIndices = items
      .map((item, index) => (item.disabled ? -1 : index))
      .filter((index) => index >= 0);
    if (enabledIndices.length === 0) return;

    const pos = enabledIndices.indexOf(currentIndex);
    let nextIndex = -1;

    if (event.key === "ArrowRight") {
      nextIndex = enabledIndices[(pos + 1) % enabledIndices.length] ?? -1;
    } else if (event.key === "ArrowLeft") {
      nextIndex = enabledIndices[(pos - 1 + enabledIndices.length) % enabledIndices.length] ?? -1;
    } else if (event.key === "Home") {
      nextIndex = enabledIndices[0] ?? -1;
    } else if (event.key === "End") {
      nextIndex = enabledIndices[enabledIndices.length - 1] ?? -1;
    }

    if (nextIndex >= 0) {
      event.preventDefault();
      const target = items[nextIndex];
      if (target) {
        selectItem(target.id);
        tabRefs.current[target.id]?.focus();
      }
    }
  }

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      onPointerLeave={() => setHoveredId(null)}
      className={cn(
        "inline-flex w-fit max-w-full items-center gap-0.5 overflow-x-auto rounded-lg border border-border/70 bg-muted/75 p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        className
      )}
    >
      {items.map((item, index) => {
        const isActive = item.id === activeId;
        const showHover = item.id === hoveredId && !item.disabled;

        return (
          <button
            key={item.id}
            ref={(el) => {
              tabRefs.current[item.id] = el;
            }}
            type="button"
            role="tab"
            aria-selected={isActive}
            disabled={item.disabled}
            tabIndex={item.id === focusableId ? 0 : -1}
            onClick={() => {
              if (!item.disabled) selectItem(item.id);
            }}
            onPointerEnter={() => {
              if (!item.disabled) setHoveredId(item.id);
            }}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className={cn(
              "relative inline-flex shrink-0 items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap outline-none select-none @sm:gap-1.5 @sm:px-3 @sm:text-sm",
              "transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring",
              "disabled:pointer-events-none disabled:opacity-45",
              isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
            )}
          >
            <AnimatePresence>
              {showHover ? (
                <motion.span
                  key="hover-pill"
                  layoutId={`${instanceId}-hover`}
                  aria-hidden="true"
                  initial={reduceMotion ? false : { opacity: 0 }}
                  animate={{ opacity: isActive ? 0 : 1 }}
                  exit={reduceMotion ? undefined : { opacity: 0 }}
                  className="pointer-events-none absolute inset-0 z-0 rounded-md bg-foreground/8"
                  transition={
                    reduceMotion
                      ? { duration: 0 }
                      : {
                          layout: { type: "spring", stiffness: 520, damping: 38, mass: 0.6 },
                          opacity: { duration: 0.14 }
                        }
                  }
                />
              ) : null}
            </AnimatePresence>

            {isActive ? (
              <motion.span
                layoutId={`${instanceId}-active`}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 rounded-md bg-card shadow-xs ring-1 ring-input"
                transition={
                  reduceMotion
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 420, damping: 34, mass: 0.85 }
                }
              />
            ) : null}

            {item.icon ? (
              <span
                aria-hidden="true"
                className="contents [&>*]:pointer-events-none [&>*]:relative [&>*]:z-20 [&>*]:shrink-0 [&_svg]:size-3.5 @sm:[&_svg]:size-4"
              >
                {item.icon}
              </span>
            ) : null}

            <span className="relative z-20">{item.label}</span>

            {item.count !== undefined ? (
              <span
                className={cn(
                  "relative z-20 text-xs tabular-nums",
                  isActive ? "text-muted-foreground" : "text-muted-foreground/80"
                )}
              >
                {item.count}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
