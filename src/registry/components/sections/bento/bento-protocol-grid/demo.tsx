"use client";

import type { CSSProperties } from "react";
import {
  BentoProtocolGrid,
  type BentoAccessMember,
  type BentoAuditEntry,
  type BentoGuardrailPreset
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

const AUDIT_ZH: readonly BentoAuditEntry[] = [
  {
    id: "zh-a1",
    label: "更新简报",
    statusKind: "duration",
    statusText: "15s",
    summary: "已向 240 位团队订阅者推送 v4.2 发布摘要",
    iconTone: "blue"
  },
  {
    id: "zh-a2",
    label: "同行评审",
    statusKind: "failed",
    statusText: "待复核",
    summary: "账单抽屉深色对比度尚缺二次确认记录",
    iconTone: "rose"
  },
  {
    id: "zh-a3",
    label: "方案起草",
    statusKind: "processing",
    statusText: "处理中",
    summary: "正在汇总季度产品路线图与发布排期说明",
    iconTone: "amber"
  },
  {
    id: "zh-a4",
    label: "终审签发",
    statusKind: "processing",
    statusText: "处理中",
    summary: "等待安全负责人签署企业单点登录策略变更",
    iconTone: "ink"
  },
  {
    id: "zh-a5",
    label: "周度归档",
    statusKind: "verified",
    statusText: "已签发",
    summary: "已将 14 条通过门禁的评审快照归档入库",
    iconTone: "violet"
  }
];

const AUDIT_EN: readonly BentoAuditEntry[] = [
  {
    id: "en-a1",
    label: "Release Mail",
    statusKind: "duration",
    statusText: "15s",
    summary: "Digest delivered to 240 workspace subscribers",
    iconTone: "blue"
  },
  {
    id: "en-a2",
    label: "Peer Review",
    statusKind: "failed",
    statusText: "FAILED",
    summary: "Missing contrast verification on billing drawer diff",
    iconTone: "rose"
  },
  {
    id: "en-a3",
    label: "Spec Drafting",
    statusKind: "processing",
    statusText: "PROCESSING",
    summary: "Generated draft launch brief from Q4 roadmap",
    iconTone: "amber"
  },
  {
    id: "en-a4",
    label: "Admin Sign-off",
    statusKind: "processing",
    statusText: "PROCESSING",
    summary: "Final approval for enterprise SSO policy update",
    iconTone: "ink"
  },
  {
    id: "en-a5",
    label: "Weekly Digest",
    statusKind: "verified",
    statusText: "VERIFIED",
    summary: "Archived 14 approved reviews into release ledger",
    iconTone: "violet"
  }
];

const MEMBERS_ZH: readonly BentoAccessMember[] = [
  {
    id: "zh-m1",
    name: "林清禾",
    role: "工作区管理员",
    initials: "林",
    avatarUrl: "/components/bento-protocol-grid/avatar-1.jpg"
  },
  {
    id: "zh-m2",
    name: "陈明远",
    role: "发版签发人",
    initials: "陈",
    avatarUrl: "/components/bento-protocol-grid/avatar-2.jpg"
  },
  {
    id: "zh-m3",
    name: "周安宁",
    role: "设计系统负责人",
    initials: "周",
    avatarUrl: "/components/bento-protocol-grid/avatar-3.jpg"
  },
  {
    id: "zh-m4",
    name: "苏见山",
    role: "规范复核员",
    initials: "苏",
    avatarUrl: "/components/bento-protocol-grid/avatar-4.jpg"
  },
  {
    id: "zh-m5",
    name: "许知夏",
    role: "安全审计专员",
    initials: "许",
    avatarUrl: "/components/bento-protocol-grid/avatar-5.jpg"
  },
  {
    id: "zh-m6",
    name: "顾言深",
    role: "研发运维主管",
    initials: "顾",
    avatarUrl: "/components/bento-protocol-grid/avatar-6.jpg"
  }
];

const MEMBERS_EN: readonly BentoAccessMember[] = [
  {
    id: "en-m1",
    name: "Maya Lin",
    role: "Workspace Owner",
    initials: "ML",
    avatarUrl: "/components/bento-protocol-grid/avatar-1.jpg"
  },
  {
    id: "en-m2",
    name: "Daniel Park",
    role: "Release Approver",
    initials: "DP",
    avatarUrl: "/components/bento-protocol-grid/avatar-2.jpg"
  },
  {
    id: "en-m3",
    name: "Claire Zhou",
    role: "Design Lead",
    initials: "CZ",
    avatarUrl: "/components/bento-protocol-grid/avatar-3.jpg"
  },
  {
    id: "en-m4",
    name: "Evan Brooks",
    role: "Policy Reviewer",
    initials: "EB",
    avatarUrl: "/components/bento-protocol-grid/avatar-4.jpg"
  },
  {
    id: "en-m5",
    name: "Hannah Wu",
    role: "Security Auditor",
    initials: "HW",
    avatarUrl: "/components/bento-protocol-grid/avatar-5.jpg"
  },
  {
    id: "en-m6",
    name: "Noah Patel",
    role: "Operations Lead",
    initials: "NP",
    avatarUrl: "/components/bento-protocol-grid/avatar-6.jpg"
  }
];

const GUARDRAILS_ZH: readonly BentoGuardrailPreset[] = [
  {
    id: "brand",
    label: "品牌与语调",
    tone: "blue",
    guidelineTitle: "表达与术语规范",
    ruleBody: "对外文案统一沿用团队术语表，确保标题精炼、语气克制且避免夸大宣传。",
    integrations: ["Notion", "Figma", "Slack"]
  },
  {
    id: "compliance",
    label: "合规与制度",
    tone: "emerald",
    guidelineTitle: "数据留痕核验",
    ruleBody: "发布前自动筛查脱敏字段、数据保留声明与区域合规条款，缺项即阻断。",
    integrations: ["Linear", "GitHub", "Jira"]
  },
  {
    id: "safety",
    label: "内容安全过滤",
    tone: "indigo",
    guidelineTitle: "自动风险拦截",
    ruleBody: "在进入人工评审前预检失效链接、未证实数据与敏感词，减少无效返工。",
    integrations: ["Slack", "Linear", "Notion"]
  },
  {
    id: "approval",
    label: "审批触发条件",
    tone: "neutral",
    guidelineTitle: "分级签发路由",
    ruleBody: "涉及计费策略、权限变更与公开日志的改动自动分派至对应领域负责人。",
    integrations: ["GitHub", "Slack", "Linear"]
  },
  {
    id: "quality",
    label: "输出质量核验",
    tone: "violet",
    guidelineTitle: "语调与交付准则",
    ruleBody: "按预设验收规则自动触发人工复核与门禁签发，保障每次交付及时合规。",
    integrations: ["Figma", "Linear", "Slack"]
  }
];

const GUARDRAILS_EN: readonly BentoGuardrailPreset[] = [
  {
    id: "brand",
    label: "Brand & Style",
    tone: "blue",
    guidelineTitle: "Voice & Terminology",
    ruleBody:
      "Enforce approved product naming and concise sentence cadence across every customer-facing draft.",
    integrations: ["Notion", "Figma", "Slack"]
  },
  {
    id: "compliance",
    label: "Compliance & Policy",
    tone: "emerald",
    guidelineTitle: "Policy Verification",
    ruleBody:
      "Check customer data redaction and regional retention disclosures before external publication.",
    integrations: ["Linear", "GitHub", "Jira"]
  },
  {
    id: "safety",
    label: "Content Safety Filters",
    tone: "indigo",
    guidelineTitle: "Automated Screening",
    ruleBody:
      "Flag unverified claims, broken links, or missing disclaimers prior to reviewer assignment.",
    integrations: ["Slack", "Linear", "Notion"]
  },
  {
    id: "approval",
    label: "Approval Triggers",
    tone: "neutral",
    guidelineTitle: "Escalation Routing",
    ruleBody:
      "Route billing, security, and public changelog updates to designated domain owners automatically.",
    integrations: ["GitHub", "Slack", "Linear"]
  },
  {
    id: "quality",
    label: "Output Quality Checks",
    tone: "violet",
    guidelineTitle: "Tone Guidelines",
    ruleBody:
      "Automatically trigger approvals based on predefined criteria, ensuring timely review and compliance.",
    integrations: ["Figma", "Linear", "Slack"]
  }
];

export function BentoProtocolGridDemo({
  tokens,
  viewport = "desktop",
  compact = false,
  isZh = true
}: BentoProtocolGridDemoProps) {
  const isMobile = !compact && viewport === "mobile";

  const tokenStyle = {
    "--ui-canvas": tokens?.canvas ?? "#FAFAFA",
    "--ui-surface": tokens?.surface ?? "#FFFFFF",
    "--ui-elevated": tokens?.elevated ?? "#F2F2F2",
    "--ui-border": tokens?.border ?? "#EBEBEB",
    "--ui-ink": tokens?.ink ?? "#171717",
    "--ui-muted": tokens?.muted ?? "#525252",
    "--ui-accent": tokens?.accent ?? "#171717",
    "--ui-accent-fg": tokens?.accentFg ?? "#FFFFFF",
    "--ui-radius-card": tokens?.card ?? "8px",
    "--ui-radius-ctrl": tokens?.ctrl ?? "6px",
    "--ui-radius-badge": tokens?.badge ?? "6px",
    "--ui-pad-stage": compact ? "10px" : isMobile ? "16px" : (tokens?.padStage ?? "32px"),
    "--ui-pad-card": compact ? "10px" : isMobile ? "14px" : (tokens?.padCard ?? "20px"),
    "--ui-gap": compact ? "8px" : (tokens?.gap ?? "16px"),
    "--ui-btn-h": compact ? "28px" : (tokens?.btnH ?? "36px"),
    "--ui-font-display": tokens?.fontDisplay ?? "var(--font-sans, inherit)",
    "--ui-shadow-card":
      tokens?.shadowCard ??
      "0 1px 2px rgba(15, 23, 42, 0.05), 0 12px 32px -12px rgba(15, 23, 42, 0.08)",
    "--ui-highlight": tokens?.highlight ?? "inset 0 1px 0 rgba(255, 255, 255, 0.8)"
  } as CSSProperties;

  return (
    <div style={tokenStyle} className={compact ? "h-full" : undefined}>
      <BentoProtocolGrid
        key={isZh ? "zh" : "en"}
        auditTitle={isZh ? "审计追踪流" : "Audit Trail"}
        auditDescription={
          isZh
            ? "完整记录每一次自动化协作执行轨迹，保留输入输出摘要与精确耗时。"
            : "Tracks every workflow action with full input-output visibility and timestamps."
        }
        auditPanelTitle={isZh ? "近期动态" : "Recent Activity"}
        auditEntries={isZh ? AUDIT_ZH : AUDIT_EN}
        accessTitle={isZh ? "角色权限矩阵" : "Role-Based Access"}
        accessDescription={
          isZh
            ? "按团队职责精细控制谁可以发起流程、复核内容与最终签发上线。"
            : "Controls who can launch, review, or approve workflows based on roles."
        }
        accessMembers={isZh ? MEMBERS_ZH : MEMBERS_EN}
        orchestrationTitle={isZh ? "多流程智能编排" : "Multi-Flow Orchestration"}
        orchestrationDescription={
          isZh
            ? "借助共享上下文、审批断点与条件分支，让多条协作流顺畅接力。"
            : "Coordinate specialized workflows across tools using memory, gates, and rules."
        }
        orbitalCards={
          isZh
            ? [
                { id: "zh-o1", title: "发版编排器", subtitle: "自动对齐里程碑与评审清单" },
                { id: "zh-o2", title: "开箱即用方案", subtitle: "预置团队验证过的协作模板" }
              ]
            : [
                { id: "en-o1", title: "Release Planner", subtitle: "Align milestones & review gates" },
                { id: "en-o2", title: "Ready-made playbooks", subtitle: "Verified workflow templates" }
              ]
        }
        guardrailTitle={isZh ? "质量护栏引擎" : "Guardrail Engine"}
        guardrailDescription={
          isZh
            ? "在内容正式对外发布前，自动完成品牌语调、合规政策与质量核验。"
            : "Applies brand, tone, and policy checks before output goes live."
        }
        guardrails={isZh ? GUARDRAILS_ZH : GUARDRAILS_EN}
        compact={compact}
      />
    </div>
  );
}
