"use client";

import "./project/src/styles/tokens.css";
import type { ThemeMode } from "@/core/tokens";
import { TieredPricingView } from "./project/src/app/pricing/page";

function resolveSectionFocus(activePath: string): string | undefined {
  const clean = activePath.toLowerCase();
  if (clean.includes("card") || clean.includes("tier")) return "tiers";
  if (clean.includes("comp")) return "comparison";
  if (clean.includes("faq")) return "faq";
  if (clean === "/" || clean.includes("bill") || clean === "/pricing") return "billing";
  return undefined;
}

export function TieredPricingSandbox({
  activePath,
  mode,
  isZh
}: {
  readonly activePath: string;
  readonly mode: ThemeMode;
  readonly isZh: boolean;
  readonly onSelectRoute?: (path: string) => void;
}) {
  return (
    <TieredPricingView
      mode={mode}
      isZh={isZh}
      highlightedSection={resolveSectionFocus(activePath)}
    />
  );
}
