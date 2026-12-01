"use client";

import { HeroTiltedShowcase, type HeroShowcaseScene } from "./component";

const SHOWCASE_SCENES: readonly HeroShowcaseScene[] = [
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
            id: "k1",
            code: "KOV-179",
            title: "Audit design system token contrast",
            tag: "Document",
            tagTone: "amber",
            assigneeInitials: "ML",
            assigneeTone: "blue"
          },
          {
            id: "k2",
            code: "KOV-148",
            title: "Streamline customer onboarding checklist",
            tag: "Workflow",
            tagTone: "rose",
            assigneeInitials: "DP",
            assigneeTone: "emerald"
          },
          {
            id: "k3",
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
            id: "k4",
            code: "KOV-228",
            title: "Improve keyboard command search",
            tag: "Improvement",
            tagTone: "blue",
            assigneeInitials: "ML",
            assigneeTone: "blue"
          },
          {
            id: "k5",
            code: "KOV-199",
            title: "Record quarterly product walkthrough",
            tag: "Content",
            tagTone: "amber",
            assigneeInitials: "EB",
            assigneeTone: "violet"
          },
          {
            id: "k6",
            code: "KOV-235",
            title: "Ship role-based approval templates",
            tag: "Governance",
            tagTone: "emerald",
            assigneeInitials: "HW",
            assigneeTone: "rose"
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
            id: "k7",
            code: "KOV-243",
            title: "Build visual diff review drawer",
            tag: "Design Review",
            tagTone: "amber",
            assigneeInitials: "DP",
            assigneeTone: "emerald"
          },
          {
            id: "k8",
            code: "KOV-250",
            title: "Automate weekly release digest",
            tag: "Automation",
            tagTone: "blue",
            assigneeInitials: "CZ",
            assigneeTone: "amber"
          },
          {
            id: "k9",
            code: "KOV-249",
            title: "Finalize Q4 launch readiness gate",
            tag: "Release",
            tagTone: "violet",
            assigneeInitials: "HW",
            assigneeTone: "rose"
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
    tabs: ["Pending", "Escalated", "Signed off"],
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
            id: "a1",
            code: "APR-084",
            title: "Publish billing migration guide",
            tag: "Legal Check",
            tagTone: "amber",
            assigneeInitials: "ML",
            assigneeTone: "blue"
          },
          {
            id: "a2",
            code: "APR-089",
            title: "Approve enterprise SSO rollout",
            tag: "Security",
            tagTone: "rose",
            assigneeInitials: "DP",
            assigneeTone: "emerald"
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
            id: "a3",
            code: "APR-091",
            title: "Verify brand tone guidelines",
            tag: "Quality Gate",
            tagTone: "violet",
            assigneeInitials: "CZ",
            assigneeTone: "amber"
          },
          {
            id: "a4",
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
            id: "a5",
            code: "APR-077",
            title: "Release workspace v4.2 notes",
            tag: "Signed Off",
            tagTone: "emerald",
            assigneeInitials: "HW",
            assigneeTone: "rose"
          }
        ]
      }
    ]
  }
];

export function HeroTiltedShowcaseDemo() {
  return (
    <HeroTiltedShowcase
      brandName="Kova"
      headlinePrimary="Flows that do the work"
      headlineSecondary="Reviews keep you safe."
      subtitle="Run autonomous product workflows across issues, specs, and releases—with human sign-off built right into every step."
      primaryCtaLabel="Start your free trial"
      secondaryCtaLabel="Switch workspace view"
      scenes={SHOWCASE_SCENES}
    />
  );
}
