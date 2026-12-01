"use client";

import type { CSSProperties } from "react";
import {
  BentoProtocolGrid,
  type BentoArchiveEntry,
  type BentoDiffLine,
  type BentoGuardrailRule,
  type BentoReviewStage,
  type BentoShortcutItem
} from "./component";

export interface BentoProtocolGridDemoTokens {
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

export interface BentoProtocolGridDemoProps {
  readonly tokens?: BentoProtocolGridDemoTokens;
  readonly viewport?: "desktop" | "tablet" | "mobile";
  readonly compact?: boolean;
  readonly stateView?: boolean;
  readonly replayKey?: number;
  readonly isZh?: boolean;
}

const STAGES_ZH: readonly BentoReviewStage[] = [
  {
    id: "review",
    label: "评审队列",
    items: [
      {
        id: "r1",
        code: "DES-418",
        title: "账单抽屉留白与同心圆角",
        owner: "林清禾",
        ownerInitials: "林",
        statusLabel: "评审中",
        diffAdded: 48,
        diffRemoved: 12,
        note: "已完成移动端横向滚动与深浅双模对比度核验。"
      },
      {
        id: "r2",
        code: "ENG-926",
        title: "弹窗与菜单键盘焦点环",
        owner: "陈明远",
        ownerInitials: "陈",
        statusLabel: "待签发",
        diffAdded: 31,
        diffRemoved: 9,
        note: "覆盖 12 类高频表单控件，焦点轮廓对比度均高于 4.8:1。"
      },
      {
        id: "r3",
        code: "DOC-204",
        title: "双模设计变量升级清单",
        owner: "周安宁",
        ownerInitials: "周",
        statusLabel: "已通过",
        diffAdded: 64,
        diffRemoved: 18,
        note: "附带双模主题样式表自动迁移脚本与回滚说明。"
      },
      {
        id: "r4",
        code: "PRF-310",
        title: "主题切换零闪烁重绘优化",
        owner: "苏见山",
        ownerInitials: "苏",
        statusLabel: "评审中",
        diffAdded: 22,
        diffRemoved: 15,
        note: "消除深浅模式切换瞬间的边框闪动与排版抖动。"
      }
    ]
  },
  {
    id: "checks",
    label: "自动检查",
    items: [
      {
        id: "c1",
        code: "CHK-112",
        title: "双模正文与徽章对比度巡检",
        owner: "规范机器人",
        ownerInitials: "检",
        statusLabel: "已通过",
        diffAdded: 14,
        diffRemoved: 0,
        note: "42 组表面配色组合全部满足无障碍可读标准。"
      },
      {
        id: "c2",
        code: "CHK-119",
        title: "390px 窄屏容器零溢出核验",
        owner: "版式校验",
        ownerInitials: "版",
        statusLabel: "已通过",
        diffAdded: 8,
        diffRemoved: 4,
        note: "五个特性分格在手机视口下均平滑重排为单列。"
      },
      {
        id: "c3",
        code: "CHK-124",
        title: "大圆角同心裁切回归测试",
        owner: "视觉门禁",
        ownerInitials: "视",
        statusLabel: "已通过",
        diffAdded: 11,
        diffRemoved: 3,
        note: "16px 极值圆角下内嵌面板与卡片边缘严丝合缝。"
      }
    ]
  },
  {
    id: "release",
    label: "灰度签发",
    items: [
      {
        id: "s1",
        code: "REL-308",
        title: "工作区 v3.8 评审协作归档",
        owner: "许知夏",
        ownerInitials: "许",
        statusLabel: "排期中",
        diffAdded: 192,
        diffRemoved: 61,
        note: "更新日志已自动生成并同步至团队发布日历。"
      },
      {
        id: "s2",
        code: "REL-309",
        title: "快捷键面板键盘无障碍增强",
        owner: "陈明远",
        ownerInitials: "陈",
        statusLabel: "已就绪",
        diffAdded: 54,
        diffRemoved: 19,
        note: "通过读屏软件与纯键盘焦点循环全链路实测。"
      }
    ]
  }
];

const STAGES_EN: readonly BentoReviewStage[] = [
  {
    id: "review",
    label: "Review Queue",
    items: [
      {
        id: "r1",
        code: "DES-418",
        title: "Billing drawer concentric radii",
        owner: "Maya Lin",
        ownerInitials: "ML",
        statusLabel: "In Review",
        diffAdded: 48,
        diffRemoved: 12,
        note: "Verified concentric radii and narrow-screen scroll padding."
      },
      {
        id: "r2",
        code: "ENG-926",
        title: "Dialog & menu focus rings",
        owner: "Daniel Park",
        ownerInitials: "DP",
        statusLabel: "Ready",
        diffAdded: 31,
        diffRemoved: 9,
        note: "Checked ring visibility across paper light and dark surfaces."
      },
      {
        id: "r3",
        code: "DOC-204",
        title: "Dual-mode token migration",
        owner: "Claire Zhou",
        ownerInitials: "CZ",
        statusLabel: "Approved",
        diffAdded: 64,
        diffRemoved: 18,
        note: "Includes dual-theme stylesheet snippets and rollback notes."
      },
      {
        id: "r4",
        code: "PRF-310",
        title: "Zero-flash theme repaint",
        owner: "Evan Brooks",
        ownerInitials: "EB",
        statusLabel: "In Review",
        diffAdded: 22,
        diffRemoved: 15,
        note: "Removed border flicker when toggling light and dark modes."
      }
    ]
  },
  {
    id: "checks",
    label: "Auto Checks",
    items: [
      {
        id: "c1",
        code: "CHK-112",
        title: "WCAG AA surface contrast sweep",
        owner: "Spec Bot",
        ownerInitials: "SB",
        statusLabel: "Passed",
        diffAdded: 14,
        diffRemoved: 0,
        note: "All 42 surface combinations verified above 4.8:1 ratio."
      },
      {
        id: "c2",
        code: "CHK-119",
        title: "390px narrow container audit",
        owner: "Layout CI",
        ownerInitials: "LC",
        statusLabel: "Passed",
        diffAdded: 8,
        diffRemoved: 4,
        note: "All five bento cells collapse smoothly to a single column."
      },
      {
        id: "c3",
        code: "CHK-124",
        title: "16px corner clipping check",
        owner: "Visual Gate",
        ownerInitials: "VG",
        statusLabel: "Passed",
        diffAdded: 11,
        diffRemoved: 3,
        note: "Inner containers track card radius with zero corner bleed."
      }
    ]
  },
  {
    id: "release",
    label: "Staged",
    items: [
      {
        id: "s1",
        code: "REL-308",
        title: "Workspace v3.8 review release",
        owner: "Hannah Wu",
        ownerInitials: "HW",
        statusLabel: "Scheduled",
        diffAdded: 192,
        diffRemoved: 61,
        note: "Release notes drafted and synced to the team calendar."
      },
      {
        id: "s2",
        code: "REL-309",
        title: "Palette keyboard navigation",
        owner: "Daniel Park",
        ownerInitials: "DP",
        statusLabel: "Ready",
        diffAdded: 54,
        diffRemoved: 19,
        note: "Verified screen-reader announcements and arrow key loops."
      }
    ]
  }
];

const RULES_ZH: readonly BentoGuardrailRule[] = [
  { id: "contrast", label: "正文对比度 AA 校验", detail: "深浅主题正文可读性 ≥ 4.5:1", defaultEnabled: true },
  { id: "radii", label: "同心圆角一致性检查", detail: "内嵌控件圆角跟随外层卡片联动", defaultEnabled: true },
  { id: "i18n", label: "多语言文案溢出保护", detail: "防止窄屏按钮换行或标题裁切", defaultEnabled: true },
  { id: "motion", label: "减弱动态效果兜底", detail: "自动响应系统无障碍动效偏好", defaultEnabled: false }
];

const RULES_EN: readonly BentoGuardrailRule[] = [
  { id: "contrast", label: "AA Contrast Verification", detail: "Body copy >= 4.5:1 across themes", defaultEnabled: true },
  { id: "radii", label: "Concentric Corner Sync", detail: "Inner control radii track outer card", defaultEnabled: true },
  { id: "i18n", label: "Bilingual Length Guard", detail: "Prevents narrow-screen button wraps", defaultEnabled: true },
  { id: "motion", label: "Reduced-Motion Fallback", detail: "Honors system accessibility setting", defaultEnabled: false }
];

const SHORTCUTS_ZH: readonly BentoShortcutItem[] = [
  { id: "cmdk", keys: ["⌘", "K"], label: "快速切换评审单", description: "跨项目直达任意设计稿、变更记录与规范文档。" },
  { id: "approve", keys: ["G", "A"], label: "签发当前版本", description: "确认差异无误后一键推进至下一协作环节。" },
  { id: "diff", keys: ["⇧", "D"], label: "切换双模对比", description: "并排对照浅色与深色皮肤下的细节表现。" }
];

const SHORTCUTS_EN: readonly BentoShortcutItem[] = [
  { id: "cmdk", keys: ["⌘", "K"], label: "Jump to review", description: "Open quick switcher across active specs and PRs." },
  { id: "approve", keys: ["G", "A"], label: "Approve iteration", description: "Sign off the active diff and advance the queue." },
  { id: "diff", keys: ["⇧", "D"], label: "Split theme diff", description: "Compare light and dark surfaces side by side." }
];

const DIFF_LINES: readonly BentoDiffLine[] = [
  { id: "d1", kind: "context", content: "surface.card.border: var(--ui-border)" },
  { id: "d2", kind: "remove", content: "surface.card.radius: 4px" },
  { id: "d3", kind: "add", content: "surface.card.radius: var(--ui-radius-card)" },
  { id: "d4", kind: "add", content: "surface.card.shadow: var(--ui-shadow-card)" }
];

const ARCHIVES_ZH: readonly BentoArchiveEntry[] = [
  { id: "a1", version: "v3.8", title: "评审流转队列", dateLabel: "11/28", countLabel: "14 项变更" },
  { id: "a2", version: "v3.7", title: "设计变量比对", dateLabel: "11/14", countLabel: "11 项变更" },
  { id: "a3", version: "v3.6", title: "快捷指令工作流", dateLabel: "10/30", countLabel: "9 项变更" }
];

const ARCHIVES_EN: readonly BentoArchiveEntry[] = [
  { id: "a1", version: "v3.8", title: "Review Queues", dateLabel: "Nov 28", countLabel: "14 items" },
  { id: "a2", version: "v3.7", title: "Token Diffing", dateLabel: "Nov 14", countLabel: "11 items" },
  { id: "a3", version: "v3.6", title: "Quick Actions", dateLabel: "Oct 30", countLabel: "9 items" }
];

export function BentoProtocolGridDemo({
  tokens,
  viewport = "desktop",
  compact = false,
  isZh = true
}: BentoProtocolGridDemoProps) {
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
    "--ui-pad-card": compact ? "10px" : (tokens?.padCard ?? "18px"),
    "--ui-gap": compact ? "8px" : (tokens?.gap ?? "16px"),
    "--ui-btn-h": compact ? "28px" : (tokens?.btnH ?? "36px"),
    "--ui-font-display": tokens?.fontDisplay ?? "var(--font-sans, inherit)",
    "--ui-shadow-card":
      tokens?.shadowCard ??
      "0 20px 50px -24px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.06)",
    "--ui-highlight": tokens?.highlight ?? "inset 0 1px 0 rgba(255, 255, 255, 0.07)"
  } as CSSProperties;

  return (
    <div style={tokenStyle}>
      <BentoProtocolGrid
        key={isZh ? "zh" : "en"}
        eyebrow={isZh ? "产品研发与设计评审协作" : "Product Collaboration System"}
        title={
          isZh
            ? "把评审流转、规范校验与版本归档收进同一块画布"
            : "One calm grid for specs, reviews, diffs, and releases"
        }
        subtitle={
          isZh
            ? "不对称五宫格承载真实可交互的评审队列与实时检查开关，自然适配任意品牌皮肤与圆角密度。"
            : "Asymmetric five-tile bento pairing live review queues and guardrail switches with full semantic token theming."
        }
        queueTitle={isZh ? "评审流转队列" : "Review Flow"}
        queueDescription={
          isZh
            ? "按阶段切换待评审任务，点选条目即刻核对改动摘要。"
            : "Switch workflow stages and inspect active review notes in place."
        }
        stages={isZh ? STAGES_ZH : STAGES_EN}
        guardrailsTitle={isZh ? "实时规范校验" : "Live Spec Guardrails"}
        guardrailsDescription={
          isZh
            ? "按需启停团队质量门禁，实时更新生效覆盖率。"
            : "Toggle workspace quality gates and track active rule coverage."
        }
        guardrailsPassLabel={isZh ? "门禁覆盖率" : "Active Coverage"}
        rules={isZh ? RULES_ZH : RULES_EN}
        shortcutsTitle={isZh ? "快捷键工作流" : "Keyboard First"}
        shortcutsDescription={
          isZh
            ? "双手不离主键区完成切换、对比与版本签发。"
            : "Jump across reviews and approve specs without leaving home row."
        }
        shortcuts={isZh ? SHORTCUTS_ZH : SHORTCUTS_EN}
        diffTitle={isZh ? "版本变量对比" : "Visual Token Diff"}
        diffDescription={
          isZh
            ? "合并前精准审阅圆角、阴影与描边变量改动。"
            : "Review exact radius, border, and elevation deltas before merge."
        }
        diffBranch="main ← feat/card-surface"
        diffSummary="+2 -1"
        diffLines={DIFF_LINES}
        archiveTitle={isZh ? "自动版本归档" : "Release Archive"}
        archiveDescription={
          isZh
            ? "每次签发自动沉淀版本快照与更新日志条目。"
            : "Every signed-off milestone is versioned and ready for changelog."
        }
        archives={isZh ? ARCHIVES_ZH : ARCHIVES_EN}
        compact={compact}
      />
    </div>
  );
}
