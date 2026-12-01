"use client";

import "./project/src/styles/tokens.css";
import type { ThemeMode } from "@/core/tokens";
import { PasskeyAuthView } from "./project/src/app/auth/page";
import type { AuthMode } from "./project/src/components/auth-card";

function resolveAuthState(activePath: string): {
  readonly authMode: AuthMode;
  readonly highlightedSection?: string;
} {
  const clean = activePath.toLowerCase();
  if (clean.includes("#sso") || clean.includes("sso")) {
    return { authMode: "sso" };
  }
  if (clean.includes("#otp") || clean.includes("otp")) {
    return { authMode: "otp" };
  }
  if (clean.includes("#trust") || clean.includes("trust")) {
    return { authMode: "passkey", highlightedSection: "trust" };
  }
  return { authMode: "passkey" };
}

export function PasskeyAuthSandbox({
  activePath,
  mode,
  isZh
}: {
  readonly activePath: string;
  readonly mode: ThemeMode;
  readonly isZh: boolean;
  readonly onSelectRoute?: (path: string) => void;
}) {
  const { authMode, highlightedSection } = resolveAuthState(activePath);

  return (
    <PasskeyAuthView
      mode={mode}
      isZh={isZh}
      initialAuthMode={authMode}
      highlightedSection={highlightedSection}
    />
  );
}
