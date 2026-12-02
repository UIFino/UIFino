"use client";

import { useEffect, useState } from "react";

export interface MotionRollingTickerProps {
  readonly value: number;
  readonly decimals?: number;
  readonly useGrouping?: boolean;
  readonly prefix?: string;
  readonly suffix?: string;
  readonly durationMs?: number;
  readonly staggerMs?: number;
  readonly replayKey?: number;
  readonly ariaLabel?: string;
  readonly className?: string;
}

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] as const;

function formatTickerNumber(value: number, decimals: number, useGrouping: boolean): string {
  const safe = Number.isFinite(value) ? value : 0;
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
    useGrouping
  }).format(safe);
}

export function MotionRollingTicker({
  value,
  decimals = 0,
  useGrouping = true,
  prefix,
  suffix,
  durationMs = 420,
  staggerMs = 26,
  replayKey = 0,
  ariaLabel,
  className = ""
}: MotionRollingTickerProps) {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [replaying, setReplaying] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (replayKey === 0 || reducedMotion) return;
    setReplaying(true);
    let innerFrame = 0;
    const outerFrame = requestAnimationFrame(() => {
      innerFrame = requestAnimationFrame(() => {
        setReplaying(false);
      });
    });
    return () => {
      cancelAnimationFrame(outerFrame);
      cancelAnimationFrame(innerFrame);
    };
  }, [replayKey, reducedMotion]);

  const formatted = formatTickerNumber(value, decimals, useGrouping);
  const chars = Array.from(formatted);
  const digitIndices = chars.reduce<number[]>((acc, ch, index) => {
    if (ch >= "0" && ch <= "9") acc.push(index);
    return acc;
  }, []);

  const accessibleText = ariaLabel ?? `${prefix ?? ""}${formatted}${suffix ?? ""}`;

  return (
    <span
      className={`inline-flex items-center font-mono tabular-nums leading-none text-[var(--ui-ink,#ECECEE)] ${className}`}
      aria-label={accessibleText}
    >
      <span className="sr-only">{accessibleText}</span>

      {prefix ? (
        <span
          aria-hidden="true"
          className="mr-0.5 self-end pb-[0.14em] text-[0.68em] leading-none text-[var(--ui-muted,#A0A0A8)]"
        >
          {prefix}
        </span>
      ) : null}

      <span
        aria-hidden="true"
        className="inline-flex items-center"
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)"
        }}
      >
        {chars.map((char, idx) => {
          const isDigit = char >= "0" && char <= "9";
          if (!isDigit) {
            return (
              <span
                key={`sep-${idx}-${char}`}
                className="inline-flex h-[1.12em] items-center select-none"
              >
                {char}
              </span>
            );
          }

          const targetDigit = replaying ? 0 : Number(char);
          const posFromRight = Math.max(0, digitIndices.length - 1 - digitIndices.indexOf(idx));
          const delay = reducedMotion || replaying ? 0 : posFromRight * staggerMs;

          return (
            <span
              key={`slot-${chars.length - idx}`}
              className="relative inline-block h-[1.12em] w-[0.64em] overflow-hidden"
            >
              <span
                className="flex flex-col will-change-transform motion-reduce:transition-none"
                style={{
                  transform: `translate3d(0, -${targetDigit * 10}%, 0)`,
                  transitionProperty: reducedMotion || replaying ? "none" : "transform",
                  transitionDuration: `${durationMs}ms`,
                  transitionDelay: `${delay}ms`,
                  transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)"
                }}
              >
                {DIGITS.map((digit) => (
                  <span
                    key={digit}
                    className="flex h-[1.12em] items-center justify-center leading-none"
                  >
                    {digit}
                  </span>
                ))}
              </span>
            </span>
          );
        })}
      </span>

      {suffix ? (
        <span
          aria-hidden="true"
          className="ml-1 self-end pb-[0.12em] text-[0.44em] leading-none font-normal text-[var(--ui-muted,#A0A0A8)]"
        >
          {suffix}
        </span>
      ) : null}
    </span>
  );
}
