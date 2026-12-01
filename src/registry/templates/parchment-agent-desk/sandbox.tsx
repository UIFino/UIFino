"use client";

import "./project/src/styles/tokens.css";
import type { ThemeMode } from "@/core/tokens";
import { ParchmentArtifactsView } from "./project/src/app/artifacts/page";
import { ParchmentChatView } from "./project/src/app/page";
import { ParchmentPromptsView } from "./project/src/app/prompts/page";
import { ParchmentSettingsView } from "./project/src/app/settings/page";

export function ParchmentAgentDeskSandbox({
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
    case "/artifacts":
      return <ParchmentArtifactsView mode={mode} isZh={isZh} onNavigate={onSelectRoute} />;
    case "/prompts":
      return <ParchmentPromptsView mode={mode} isZh={isZh} onNavigate={onSelectRoute} />;
    case "/settings":
      return <ParchmentSettingsView mode={mode} isZh={isZh} onNavigate={onSelectRoute} />;
    default:
      return <ParchmentChatView mode={mode} isZh={isZh} onNavigate={onSelectRoute} />;
  }
}
