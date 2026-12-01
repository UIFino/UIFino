"use client";

import type { CSSProperties } from "react";
import { HeroTiltedShowcase, type HeroShowcaseScene } from "./component";

export interface HeroTiltedShowcaseDemoTokens {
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

export interface HeroTiltedShowcaseDemoProps {
  readonly tokens?: HeroTiltedShowcaseDemoTokens;
  readonly viewport?: "desktop" | "tablet" | "mobile";
  readonly compact?: boolean;
  readonly stateView?: boolean;
  readonly replayKey?: number;
  readonly isZh?: boolean;
}

const SCENES_ZH: readonly HeroShowcaseScene[] = [
  {
    id: "board",
    label: "项目看板",
    breadcrumb: "科瓦核心 › 全部事项",
    teamName: "科瓦核心",
    tabs: ["全部事项", "进行中", "待规划"],
    filterLabel: "筛选条件",
    hiddenTitle: "已折叠列",
    hiddenItems: ["已完成", "已取消", "重复事项"],
    columns: [
      {
        id: "backlog",
        title: "待规划",
        count: 33,
        statusKind: "backlog",
        tasks: [
          {
            id: "zh-k1",
            code: "KOV-179",
            title: "梳理双模对比度清单",
            tag: "规范文档",
            tagTone: "amber",
            assigneeInitials: "林",
            assigneeTone: "blue"
          },
          {
            id: "zh-k2",
            code: "KOV-148",
            title: "精简客户初始化引导",
            tag: "协作流",
            tagTone: "rose",
            assigneeInitials: "陈",
            assigneeTone: "emerald"
          },
          {
            id: "zh-k3",
            code: "KOV-213",
            title: "调整团队席位计费阶梯",
            tag: "计费方案",
            tagTone: "violet",
            assigneeInitials: "周",
            assigneeTone: "amber"
          }
        ]
      },
      {
        id: "todo",
        title: "待处理",
        count: 4,
        statusKind: "todo",
        tasks: [
          {
            id: "zh-k4",
            code: "KOV-228",
            title: "优化快捷键模糊排序",
            tag: "体验优化",
            tagTone: "blue",
            assigneeInitials: "林",
            assigneeTone: "blue"
          },
          {
            id: "zh-k5",
            code: "KOV-199",
            title: "录制季度版本演示片",
            tag: "内容资产",
            tagTone: "amber",
            assigneeInitials: "苏",
            assigneeTone: "violet"
          },
          {
            id: "zh-k6",
            code: "KOV-235",
            title: "上线按角色签发模板",
            tag: "权限治理",
            tagTone: "emerald",
            assigneeInitials: "许",
            assigneeTone: "rose"
          },
          {
            id: "zh-k7",
            code: "KOV-225",
            title: "客户案例筛选权限同步",
            tag: "长期演进",
            tagTone: "neutral",
            assigneeInitials: "陈",
            assigneeTone: "emerald"
          }
        ]
      },
      {
        id: "progress",
        title: "进行中",
        count: 5,
        statusKind: "progress",
        tasks: [
          {
            id: "zh-k8",
            code: "KOV-243",
            title: "构建界面差异评审抽屉",
            tag: "设计评审",
            tagTone: "amber",
            assigneeInitials: "陈",
            assigneeTone: "emerald"
          },
          {
            id: "zh-k9",
            code: "KOV-250",
            title: "自动同步每周发版日志",
            tag: "自动化",
            tagTone: "blue",
            assigneeInitials: "周",
            assigneeTone: "amber"
          },
          {
            id: "zh-k10",
            code: "KOV-249",
            title: "核对季度发布上线门禁",
            tag: "发版门禁",
            tagTone: "violet",
            assigneeInitials: "许",
            assigneeTone: "rose"
          },
          {
            id: "zh-k11",
            code: "KOV-245",
            title: "补齐双语说明与参数表",
            tag: "文档完善",
            tagTone: "emerald",
            assigneeInitials: "林",
            assigneeTone: "blue"
          }
        ]
      }
    ]
  },
  {
    id: "approvals",
    label: "审批流",
    breadcrumb: "科瓦治理 › 签发审批",
    teamName: "科瓦治理",
    tabs: ["待审批", "合规校验", "已签发"],
    filterLabel: "筛选审批单",
    hiddenTitle: "已归档",
    hiddenItems: ["已通过", "已驳回", "已过期"],
    columns: [
      {
        id: "pending",
        title: "待人工复核",
        count: 6,
        statusKind: "todo",
        tasks: [
          {
            id: "zh-a1",
            code: "APR-084",
            title: "发布计费迁移通知与对照文档",
            tag: "法务复核",
            tagTone: "amber",
            assigneeInitials: "林",
            assigneeTone: "blue"
          },
          {
            id: "zh-a2",
            code: "APR-089",
            title: "签署企业单点登录策略变更单",
            tag: "安全审批",
            tagTone: "rose",
            assigneeInitials: "陈",
            assigneeTone: "emerald"
          },
          {
            id: "zh-a3",
            code: "APR-092",
            title: "确认春季官网首页文案定稿",
            tag: "品牌语调",
            tagTone: "violet",
            assigneeInitials: "周",
            assigneeTone: "amber"
          }
        ]
      },
      {
        id: "checking",
        title: "自动护栏",
        count: 3,
        statusKind: "progress",
        tasks: [
          {
            id: "zh-a4",
            code: "APR-091",
            title: "自动核验品牌措辞与敏感词准则",
            tag: "质量门禁",
            tagTone: "violet",
            assigneeInitials: "周",
            assigneeTone: "amber"
          },
          {
            id: "zh-a5",
            code: "APR-094",
            title: "校验移动端对比度与键盘焦点环",
            tag: "无障碍",
            tagTone: "emerald",
            assigneeInitials: "苏",
            assigneeTone: "blue"
          }
        ]
      },
      {
        id: "signed",
        title: "准予发布",
        count: 9,
        statusKind: "done",
        tasks: [
          {
            id: "zh-a6",
            code: "APR-077",
            title: "签发工作区 v4.2 正式版本说明",
            tag: "已签发",
            tagTone: "emerald",
            assigneeInitials: "许",
            assigneeTone: "rose"
          },
          {
            id: "zh-a7",
            code: "APR-075",
            title: "归档权限矩阵角色配置快照",
            tag: "审计留痕",
            tagTone: "blue",
            assigneeInitials: "陈",
            assigneeTone: "emerald"
          }
        ]
      }
    ]
  }
];

const SCENES_EN: readonly HeroShowcaseScene[] = [
  {
    id: "board",
    label: "Project Board",
    breadcrumb: "Kova Core › All issues",
    teamName: "Kova Core",
    tabs: ["All issues", "Active", "Backlog"],
    filterLabel: "Filter",
    hiddenTitle: "Hidden columns",
    hiddenItems: ["Done", "Canceled", "Duplicate"],
    columns: [
      {
        id: "backlog",
        title: "Backlog",
        count: 33,
        statusKind: "backlog",
        tasks: [
          {
            id: "en-k1",
            code: "KOV-179",
            title: "Audit design system token contrast",
            tag: "Document",
            tagTone: "amber",
            assigneeInitials: "ML",
            assigneeTone: "blue"
          },
          {
            id: "en-k2",
            code: "KOV-148",
            title: "Streamline customer onboarding flow",
            tag: "Workflow",
            tagTone: "rose",
            assigneeInitials: "DP",
            assigneeTone: "emerald"
          },
          {
            id: "en-k3",
            code: "KOV-213",
            title: "Refine team seat billing tiers",
            tag: "Pricing",
            tagTone: "violet",
            assigneeInitials: "CZ",
            assigneeTone: "amber"
          }
        ]
      },
      {
        id: "todo",
        title: "Todo",
        count: 4,
        statusKind: "todo",
        tasks: [
          {
            id: "en-k4",
            code: "KOV-228",
            title: "Improve keyboard command ranking",
            tag: "Improvement",
            tagTone: "blue",
            assigneeInitials: "ML",
            assigneeTone: "blue"
          },
          {
            id: "en-k5",
            code: "KOV-199",
            title: "Record quarterly product walkthrough",
            tag: "Content",
            tagTone: "amber",
            assigneeInitials: "EB",
            assigneeTone: "violet"
          },
          {
            id: "en-k6",
            code: "KOV-235",
            title: "Ship role-based approval templates",
            tag: "Governance",
            tagTone: "emerald",
            assigneeInitials: "HW",
            assigneeTone: "rose"
          },
          {
            id: "en-k7",
            code: "KOV-225",
            title: "Sync enterprise case study filters",
            tag: "Long term",
            tagTone: "neutral",
            assigneeInitials: "DP",
            assigneeTone: "emerald"
          }
        ]
      },
      {
        id: "progress",
        title: "In Progress",
        count: 5,
        statusKind: "progress",
        tasks: [
          {
            id: "en-k8",
            code: "KOV-243",
            title: "Build visual diff review drawer",
            tag: "Design Review",
            tagTone: "amber",
            assigneeInitials: "DP",
            assigneeTone: "emerald"
          },
          {
            id: "en-k9",
            code: "KOV-250",
            title: "Automate weekly release digest",
            tag: "Automation",
            tagTone: "blue",
            assigneeInitials: "CZ",
            assigneeTone: "amber"
          },
          {
            id: "en-k10",
            code: "KOV-249",
            title: "Finalize Q4 launch readiness gate",
            tag: "Release",
            tagTone: "violet",
            assigneeInitials: "HW",
            assigneeTone: "rose"
          },
          {
            id: "en-k11",
            code: "KOV-245",
            title: "Complete bilingual props reference",
            tag: "Docs",
            tagTone: "emerald",
            assigneeInitials: "ML",
            assigneeTone: "blue"
          }
        ]
      }
    ]
  },
  {
    id: "approvals",
    label: "Approval Queue",
    breadcrumb: "Kova Policy › Approvals",
    teamName: "Kova Policy",
    tabs: ["Pending", "Policy", "Signed off"],
    filterLabel: "Filter approvals",
    hiddenTitle: "Archived",
    hiddenItems: ["Approved", "Rejected", "Expired"],
    columns: [
      {
        id: "pending",
        title: "Needs Review",
        count: 6,
        statusKind: "todo",
        tasks: [
          {
            id: "en-a1",
            code: "APR-084",
            title: "Publish billing migration guide",
            tag: "Legal Check",
            tagTone: "amber",
            assigneeInitials: "ML",
            assigneeTone: "blue"
          },
          {
            id: "en-a2",
            code: "APR-089",
            title: "Approve enterprise SSO rollout",
            tag: "Security",
            tagTone: "rose",
            assigneeInitials: "DP",
            assigneeTone: "emerald"
          },
          {
            id: "en-a3",
            code: "APR-092",
            title: "Sign off spring launch headline copy",
            tag: "Brand Tone",
            tagTone: "violet",
            assigneeInitials: "CZ",
            assigneeTone: "amber"
          }
        ]
      },
      {
        id: "checking",
        title: "Auto Checks",
        count: 3,
        statusKind: "progress",
        tasks: [
          {
            id: "en-a4",
            code: "APR-091",
            title: "Verify brand tone guidelines",
            tag: "Quality Gate",
            tagTone: "violet",
            assigneeInitials: "CZ",
            assigneeTone: "amber"
          },
          {
            id: "en-a5",
            code: "APR-094",
            title: "Validate mobile contrast tokens",
            tag: "A11y Pass",
            tagTone: "emerald",
            assigneeInitials: "EB",
            assigneeTone: "blue"
          }
        ]
      },
      {
        id: "signed",
        title: "Ready to Ship",
        count: 9,
        statusKind: "done",
        tasks: [
          {
            id: "en-a6",
            code: "APR-077",
            title: "Release workspace v4.2 notes",
            tag: "Signed Off",
            tagTone: "emerald",
            assigneeInitials: "HW",
            assigneeTone: "rose"
          },
          {
            id: "en-a7",
            code: "APR-075",
            title: "Archive role access policy snapshot",
            tag: "Audit Trail",
            tagTone: "blue",
            assigneeInitials: "DP",
            assigneeTone: "emerald"
          }
        ]
      }
    ]
  }
];

export function HeroTiltedShowcaseDemo({
  tokens,
  viewport = "desktop",
  compact = false,
  isZh = true
}: HeroTiltedShowcaseDemoProps) {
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
    "--ui-radius-badge": tokens?.badge ?? "4px",
    "--ui-pad-stage": compact ? "16px" : isMobile ? "18px" : (tokens?.padStage ?? "32px"),
    "--ui-pad-card": compact ? "10px" : (tokens?.padCard ?? "18px"),
    "--ui-gap": compact ? "10px" : (tokens?.gap ?? "16px"),
    "--ui-btn-h": compact ? "26px" : (tokens?.btnH ?? "40px"),
    "--ui-font-display": tokens?.fontDisplay ?? "var(--font-sans, inherit)",
    "--ui-shadow-card":
      tokens?.shadowCard ??
      "0 1px 2px rgba(15, 23, 42, 0.05), 0 12px 32px -12px rgba(15, 23, 42, 0.08)",
    "--ui-highlight": tokens?.highlight ?? "inset 0 1px 0 rgba(255, 255, 255, 0.8)"
  } as CSSProperties;

  return (
    <div style={tokenStyle} className={compact ? "h-full" : undefined}>
      <HeroTiltedShowcase
        key={isZh ? "zh" : "en"}
        brandName={isZh ? "科瓦协作" : "Kova"}
        headlinePrimary={isZh ? "让协作流自动推进" : "Flows that do the work"}
        headlineSecondary={isZh ? "把关键审批留在手中。" : "Reviews keep you safe."}
        subtitle={
          isZh
            ? "打通任务排期、设计评审与版本发布全链路，让重复事务自动运转，每个关键节点皆由团队清晰签发。"
            : "Run autonomous product workflows across issues, specs, and releases—with human sign-off built right into every step."
        }
        primaryCtaLabel={isZh ? "免费开始试用" : "Start your free trial"}
        secondaryCtaLabel={isZh ? "切换 3D 界面视图" : "View role based demos"}
        inboxLabel={isZh ? "收件箱" : "Inbox"}
        inboxCount={30}
        myIssuesLabel={isZh ? "我的事项" : "My issues"}
        workspaceSectionLabel={isZh ? "工作区" : "Workspace"}
        teamsSectionLabel={isZh ? "所属团队" : "Your teams"}
        navItems={isZh ? ["项目", "视图", "更多"] : ["Projects", "Views", "More"]}
        scenes={isZh ? SCENES_ZH : SCENES_EN}
        compact={compact}
      />
    </div>
  );
}
