"use client";

import type { CSSProperties } from "react";
import { useState } from "react";
import { AuthPasskeyCard } from "./component";

export interface AuthPasskeyCardDemoTokens {
  readonly canvas?: string;
  readonly surface?: string;
  readonly elevated?: string;
  readonly border?: string;
  readonly ink?: string;
  readonly muted?: string;
  readonly accent?: string;
  readonly accentFg?: string;
  readonly card?: string;
  readonly ctrl?: string;
  readonly badge?: string;
  readonly padStage?: string;
  readonly padCard?: string;
  readonly gap?: string;
  readonly btnH?: string;
  readonly fontDisplay?: string;
  readonly mode?: "dark" | "light";
}

export interface AuthPasskeyCardDemoProps {
  readonly tokens?: AuthPasskeyCardDemoTokens;
  readonly viewport?: "desktop" | "tablet" | "mobile";
  readonly compact?: boolean;
  readonly stateView?: boolean;
  readonly replayKey?: number;
}

type AuthPreviewState = "loading" | "error" | "sent";

export function AuthPasskeyCardDemo({
  tokens,
  compact = false,
  stateView = false
}: AuthPasskeyCardDemoProps) {
  const [liveStatus, setLiveStatus] = useState<"idle" | "loading" | "sent">("idle");
  const [previewState, setPreviewState] = useState<AuthPreviewState>("error");
  const isDark = (tokens?.mode ?? "dark") === "dark";

  const tokenStyle = {
    "--ui-canvas": tokens?.canvas ?? "#09090B",
    "--ui-surface": tokens?.surface ?? "#111113",
    "--ui-elevated": tokens?.elevated ?? "#1C1C1F",
    "--ui-border": tokens?.border ?? "#27272A",
    "--ui-ink": tokens?.ink ?? "#FAFAFA",
    "--ui-muted": tokens?.muted ?? "#A1A1AA",
    "--ui-accent": tokens?.accent ?? "#5E6AD2",
    "--ui-accent-fg": tokens?.accentFg ?? "#FFFFFF",
    "--ui-radius-card": tokens?.card ?? "8px",
    "--ui-radius-ctrl": tokens?.ctrl ?? "6px",
    "--ui-radius-badge": tokens?.badge ?? "4px",
    "--ui-font-display": tokens?.fontDisplay ?? "var(--font-sans, inherit)"
  } as CSSProperties;

  const triggerSimulatedAuth = () => {
    setLiveStatus("loading");
    window.setTimeout(() => {
      setLiveStatus("sent");
    }, 650);
  };

  return (
    <div style={tokenStyle}>
      {stateView && !compact ? (
        <div
          className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5"
          style={{
            backgroundColor: "var(--ui-canvas)",
            borderColor: "color-mix(in srgb, var(--ui-ink) 10%, transparent)",
            color: "var(--ui-ink)"
          }}
        >
          <span className="text-[12px]" style={{ color: "var(--ui-muted)" }}>
            认证边界状态预览
          </span>
          <div
            className="inline-flex p-0.5 text-[12px]"
            style={{
              backgroundColor: "color-mix(in srgb, var(--ui-ink) 6%, transparent)",
              borderRadius: "var(--ui-radius-ctrl)"
            }}
          >
            {(
              [
                ["error", "邮箱校验报错"],
                ["loading", "验证锁定中"],
                ["sent", "链接已发送"]
              ] as const
            ).map(([kind, label]) => {
              const active = previewState === kind;
              return (
                <button
                  key={kind}
                  type="button"
                  onClick={() => setPreviewState(kind)}
                  className="cursor-pointer px-2.5 py-1 font-medium transition-colors"
                  style={{
                    borderRadius: "calc(var(--ui-radius-ctrl) - 2px)",
                    backgroundColor: active ? "var(--ui-surface)" : "transparent",
                    color: active ? "var(--ui-ink)" : "var(--ui-muted)"
                  }}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      <AuthPasskeyCard
        key={stateView ? `state-${previewState}` : "live"}
        brandName="Northstar Workspace"
        title="登录 Northstar 工作区"
        subtitle="优先使用设备通行密钥，秒级免密安全登录"
        passkeyLabel={
          (stateView ? previewState : liveStatus) === "loading"
            ? "正在验证生物识别密钥…"
            : "使用通行密钥登录"
        }
        dividerLabel="或使用工作邮箱"
        emailLabel="工作邮箱"
        emailPlaceholder="lin.chen@northstar.io"
        submitLabel="发送一次性登录链接"
        initialEmail={stateView && previewState === "error" ? "lin.chen@northstar" : ""}
        status={stateView ? previewState : liveStatus}
        errorMessage="请输入完整的企业邮箱地址（例如 name@company.com）"
        sentTitle="登录链接已发至收件箱"
        sentSubtitle="请在 10 分钟内点击邮件中的安全验证链接完成登录。"
        changeEmailLabel="更换其他邮箱"
        footerNote="首次登录将自动为你创建个人工作空间 · 支持 SAML 单点登录"
        dark={isDark}
        compact={compact}
        onPasskeyLogin={triggerSimulatedAuth}
        onProviderLogin={triggerSimulatedAuth}
        onEmailSubmit={() => triggerSimulatedAuth()}
        onResetStatus={() => setLiveStatus("idle")}
      />
    </div>
  );
}
