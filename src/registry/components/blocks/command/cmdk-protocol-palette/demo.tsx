"use client";

import type { CSSProperties } from "react";
import { useState } from "react";
import {
  CmdkProtocolPalette,
  type CommandPaletteGroup,
  type CommandPaletteItem
} from "./component";

export interface CmdkProtocolPaletteDemoTokens {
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
  readonly shadowCard?: string;
  readonly highlight?: string;
}

export interface CmdkProtocolPaletteDemoProps {
  readonly tokens?: CmdkProtocolPaletteDemoTokens;
  readonly viewport?: "desktop" | "tablet" | "mobile";
  readonly compact?: boolean;
  readonly stateView?: boolean;
  readonly replayKey?: number;
  readonly isZh?: boolean;
}

const GROUPS_ZH: readonly CommandPaletteGroup[] = [
  { id: "pages", label: "页面跳转" },
  { id: "actions", label: "快捷操作" },
  { id: "team", label: "协作成员" }
];

const GROUPS_EN: readonly CommandPaletteGroup[] = [
  { id: "pages", label: "Jump to" },
  { id: "actions", label: "Workspace Actions" },
  { id: "team", label: "Teammates" }
];

const ITEMS_ZH: readonly CommandPaletteItem[] = [
  {
    id: "go-reviews",
    groupId: "pages",
    label: "进入设计评审队列",
    description: "查看待签发的界面差异与规范检查记录",
    shortcut: ["G", "R"],
    keywords: ["评审", "队列", "review"],
    icon: "review",
    badge: "4 待处理"
  },
  {
    id: "go-roadmap",
    groupId: "pages",
    label: "查看季度路线图",
    description: "核对当前迭代里程碑与发布排期",
    shortcut: ["G", "M"],
    keywords: ["计划", "里程碑", "roadmap"],
    icon: "navigate"
  },
  {
    id: "act-new-review",
    groupId: "actions",
    label: "新建设计评审与发布任务",
    description: "按模板创建包含对照截图的评审工单",
    shortcut: ["⌘", "⇧", "N"],
    keywords: ["新建", "发布", "create"],
    icon: "create"
  },
  {
    id: "act-theme",
    groupId: "actions",
    label: "切换工作区明暗主题",
    description: "在浅色纸面与深色工作室皮肤之间即时切换",
    shortcut: ["⌘", "J"],
    keywords: ["主题", "皮肤", "theme"],
    icon: "theme"
  },
  {
    id: "act-export",
    groupId: "actions",
    label: "导出双模设计变量样式表",
    description: "打包当前工作区的浅色与深色样式变量文件",
    shortcut: ["⌘", "E"],
    keywords: ["导出", "变量", "css", "export"],
    icon: "export"
  },
  {
    id: "mem-lin",
    groupId: "team",
    label: "林清禾",
    description: "资深产品设计师 · 设计系统负责人",
    keywords: ["设计", "评审", "lin"],
    icon: "member",
    badge: "评审人"
  },
  {
    id: "mem-chen",
    groupId: "team",
    label: "陈明远",
    description: "前端架构师 · 交互体验与无障碍",
    keywords: ["前端", "无障碍", "chen"],
    icon: "member",
    badge: "负责人"
  }
];

const ITEMS_EN: readonly CommandPaletteItem[] = [
  {
    id: "go-reviews",
    groupId: "pages",
    label: "Open Design Reviews",
    description: "Inspect pending visual diffs and guardrail checks",
    shortcut: ["G", "R"],
    keywords: ["review", "specs", "diff"],
    icon: "review",
    badge: "4 open"
  },
  {
    id: "go-roadmap",
    groupId: "pages",
    label: "Product Roadmap",
    description: "Track active quarterly milestones and ship dates",
    shortcut: ["G", "M"],
    keywords: ["milestone", "plan", "roadmap"],
    icon: "navigate"
  },
  {
    id: "act-new-review",
    groupId: "actions",
    label: "Create Release Spec",
    description: "Open a structured design & engineering review ticket",
    shortcut: ["⌘", "⇧", "N"],
    keywords: ["new", "create", "release"],
    icon: "create"
  },
  {
    id: "act-theme",
    groupId: "actions",
    label: "Switch Workspace Theme",
    description: "Toggle between light paper and dark studio tokens",
    shortcut: ["⌘", "J"],
    keywords: ["theme", "dark", "light", "skin"],
    icon: "theme"
  },
  {
    id: "act-export",
    groupId: "actions",
    label: "Export Dual-Mode Tokens",
    description: "Download light & dark CSS variables for active skin",
    shortcut: ["⌘", "E"],
    keywords: ["export", "css", "tokens"],
    icon: "export"
  },
  {
    id: "mem-maya",
    groupId: "team",
    label: "Maya Lin",
    description: "Staff Product Designer · Design Systems",
    keywords: ["design", "maya", "reviewer"],
    icon: "member",
    badge: "Reviewer"
  },
  {
    id: "mem-daniel",
    groupId: "team",
    label: "Daniel Park",
    description: "Frontend Architect · Motion & Accessibility",
    keywords: ["frontend", "a11y", "daniel"],
    icon: "member",
    badge: "Owner"
  }
];

type PalettePreviewState = "loading" | "empty" | "error";

export function CmdkProtocolPaletteDemo({
  tokens,
  viewport = "desktop",
  compact = false,
  stateView = false,
  isZh = true
}: CmdkProtocolPaletteDemoProps) {
  const [previewState, setPreviewState] = useState<PalettePreviewState>("loading");
  const isMobile = !compact && viewport === "mobile";

  const tokenStyle = {
    "--ui-canvas": tokens?.canvas ?? "#08090A",
    "--ui-surface": tokens?.surface ?? "#0F1011",
    "--ui-elevated": tokens?.elevated ?? "#1A1C20",
    "--ui-border": tokens?.border ?? "#23252A",
    "--ui-ink": tokens?.ink ?? "#F7F8F8",
    "--ui-muted": tokens?.muted ?? "#8A8F98",
    "--ui-accent": tokens?.accent ?? "#5E6AD2",
    "--ui-accent-fg": tokens?.accentFg ?? "#FFFFFF",
    "--ui-radius-card": tokens?.card ?? "8px",
    "--ui-radius-ctrl": tokens?.ctrl ?? "6px",
    "--ui-radius-badge": tokens?.badge ?? "4px",
    "--ui-pad-stage": compact ? "12px" : isMobile ? "16px" : (tokens?.padStage ?? "32px"),
    "--ui-pad-card": compact ? "10px" : (tokens?.padCard ?? "16px"),
    "--ui-gap": compact ? "8px" : (tokens?.gap ?? "14px"),
    "--ui-btn-h": compact ? "28px" : (tokens?.btnH ?? "36px"),
    "--ui-font-display": tokens?.fontDisplay ?? "var(--font-sans, inherit)",
    "--ui-shadow-card":
      tokens?.shadowCard ??
      "0 20px 50px -24px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.06)",
    "--ui-highlight": tokens?.highlight ?? "inset 0 1px 0 rgba(255, 255, 255, 0.07)"
  } as CSSProperties;

  return (
    <div style={tokenStyle}>
      {stateView && !compact ? (
        <div
          className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5"
          style={{
            backgroundColor: "var(--ui-canvas)",
            borderColor: "var(--ui-border)",
            color: "var(--ui-ink)"
          }}
        >
          <span className="text-[12px]" style={{ color: "var(--ui-muted)" }}>
            {isZh ? "命令面板边界态预览" : "Command Palette States"}
          </span>
          <div
            className="inline-flex border p-0.5 text-[11.5px]"
            style={{
              borderColor: "var(--ui-border)",
              backgroundColor: "var(--ui-surface)",
              borderRadius: "var(--ui-radius-ctrl)"
            }}
          >
            {(
              [
                ["loading", isZh ? "加载骨架" : "Loading"],
                ["empty", isZh ? "空结果态" : "Empty"],
                ["error", isZh ? "报错重试" : "Error"]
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
                    borderRadius: "var(--ui-radius-badge)",
                    backgroundColor: active ? "var(--ui-accent)" : "transparent",
                    color: active ? "var(--ui-accent-fg)" : "var(--ui-muted)"
                  }}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      <CmdkProtocolPalette
        key={isZh ? "zh" : "en"}
        workspaceLabel={isZh ? "Atelier 协作工作区" : "Atelier Workspace"}
        groups={isZh ? GROUPS_ZH : GROUPS_EN}
        items={stateView && previewState === "empty" ? [] : isZh ? ITEMS_ZH : ITEMS_EN}
        status={stateView ? previewState : "ready"}
        placeholder={
          isZh
            ? "搜索页面、快捷操作或成员…"
            : "Search pages, actions, or team…"
        }
        allGroupsLabel={isZh ? "全部" : "All"}
        loadingLabel={isZh ? "正在同步工作区快捷指令索引…" : "Syncing workspace command index…"}
        emptyTitle={isZh ? "未找到匹配的快捷指令" : "No matching commands"}
        emptySubtitle={
          isZh
            ? "尝试更换关键词，或点击下方按钮清空当前分组筛选。"
            : "Try another keyword or clear active scope filters."
        }
        resetLabel={isZh ? "清空搜索与筛选" : "Reset search"}
        errorTitle={isZh ? "无法拉取工作区指令索引" : "Command index unavailable"}
        errorSubtitle={
          isZh
            ? "本地索引缓存已过期，请点击下方按钮重新拉取。"
            : "Local command directory failed to refresh. Retry below."
        }
        retryLabel={isZh ? "重新加载索引" : "Retry sync"}
        executedPrefix={isZh ? "已执行" : "Executed"}
        footerHints={
          isZh
            ? { navigate: "上下切换", execute: "执行指令", clear: "清空" }
            : { navigate: "Navigate", execute: "Run", clear: "Clear" }
        }
        compact={compact}
        onRetry={() => setPreviewState("loading")}
      />
    </div>
  );
}
