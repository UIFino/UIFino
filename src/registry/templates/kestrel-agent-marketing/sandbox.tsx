"use client";

import "./project/src/styles/tokens.css";
import type { ThemeMode } from "@/core/tokens";
import { KestrelHomeView } from "./project/src/app/page";
import { KestrelPricingView } from "./project/src/app/pricing/page";
import { KestrelLoginView } from "./project/src/app/login/page";
import { KestrelSignupView } from "./project/src/app/signup/page";

export interface KestrelAgentMarketingSandboxProps {
  readonly activePath: string;
  readonly mode: ThemeMode;
  readonly isZh: boolean;
  readonly onSelectRoute?: (path: string) => void;
}

export function KestrelAgentMarketingSandbox({
  activePath,
  mode,
  isZh,
  onSelectRoute
}: KestrelAgentMarketingSandboxProps) {
  if (activePath === "/pricing") {
    return (
      <KestrelPricingView
        mode={mode}
        isZh={isZh}
        onNavigate={onSelectRoute}
      />
    );
  }

  if (activePath === "/login") {
    return (
      <KestrelLoginView
        mode={mode}
        isZh={isZh}
        onNavigate={onSelectRoute}
      />
    );
  }

  if (activePath === "/signup") {
    return (
      <KestrelSignupView
        mode={mode}
        isZh={isZh}
        onNavigate={onSelectRoute}
      />
    );
  }

  return (
    <KestrelHomeView
      mode={mode}
      isZh={isZh}
      onNavigate={onSelectRoute}
    />
  );
}
