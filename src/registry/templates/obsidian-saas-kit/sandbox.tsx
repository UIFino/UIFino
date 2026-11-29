"use client";

import "./project/src/styles/tokens.css";
import type { ThemeMode } from "@/core/tokens";
import { ObsidianChangelogView } from "./project/src/app/changelog/page";
import { ObsidianDocsView } from "./project/src/app/docs/page";
import { ObsidianLoginView } from "./project/src/app/login/page";
import { ObsidianHomeView } from "./project/src/app/page";
import { ObsidianPricingView } from "./project/src/app/pricing/page";

export function ObsidianSaasSandbox({
  activePath,
  mode,
  isZh,
  onSelectRoute
}: {
  readonly activePath: string;
  readonly mode: ThemeMode;
  readonly isZh: boolean;
  readonly onSelectRoute?: (path: string) => void;
}) {
  switch (activePath) {
    case "/pricing":
      return <ObsidianPricingView mode={mode} isZh={isZh} onNavigate={onSelectRoute} />;
    case "/changelog":
      return <ObsidianChangelogView mode={mode} isZh={isZh} onNavigate={onSelectRoute} />;
    case "/docs":
      return <ObsidianDocsView mode={mode} isZh={isZh} onNavigate={onSelectRoute} />;
    case "/login":
      return <ObsidianLoginView mode={mode} isZh={isZh} onNavigate={onSelectRoute} />;
    default:
      return <ObsidianHomeView mode={mode} isZh={isZh} onNavigate={onSelectRoute} />;
  }
}
