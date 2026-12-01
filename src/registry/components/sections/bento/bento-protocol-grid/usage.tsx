"use client";

import {
  BentoProtocolGrid,
  type BentoAccessMember,
  type BentoAuditEntry,
  type BentoGuardrailPreset
} from "./component";

const AUDIT_ENTRIES: readonly BentoAuditEntry[] = [
  {
    id: "a1",
    label: "Release Dispatch",
    statusKind: "duration",
    statusText: "15s",
    summary: "Changelog digest sent to 240 workspace subscribers",
    iconTone: "blue"
  },
  {
    id: "a2",
    label: "Peer Review",
    statusKind: "failed",
    statusText: "FAILED",
    summary: "Missing contrast verification on billing modal diff",
    iconTone: "rose"
  },
  {
    id: "a3",
    label: "Spec Drafting",
    statusKind: "processing",
    statusText: "PROCESSING",
    summary: "Compiled launch brief from Q4 product roadmap notes",
    iconTone: "amber"
  },
  {
    id: "a4",
    label: "Admin Sign-off",
    statusKind: "processing",
    statusText: "PROCESSING",
    summary: "Pending final approval for enterprise SSO policy update",
    iconTone: "ink"
  },
  {
    id: "a5",
    label: "Weekly Digest",
    statusKind: "verified",
    statusText: "VERIFIED",
    summary: "Archived 14 completed reviews into version v4.2 ledger",
    iconTone: "violet"
  }
];

const ACCESS_MEMBERS: readonly BentoAccessMember[] = [
  {
    id: "m1",
    name: "Maya Lin",
    role: "Workspace Owner",
    initials: "ML",
    avatarUrl: "/components/bento-protocol-grid/avatar-1.jpg"
  },
  {
    id: "m2",
    name: "Daniel Park",
    role: "Release Approver",
    initials: "DP",
    avatarUrl: "/components/bento-protocol-grid/avatar-2.jpg"
  },
  {
    id: "m3",
    name: "Claire Zhou",
    role: "Design Lead",
    initials: "CZ",
    avatarUrl: "/components/bento-protocol-grid/avatar-3.jpg"
  },
  {
    id: "m4",
    name: "Evan Brooks",
    role: "Policy Reviewer",
    initials: "EB",
    avatarUrl: "/components/bento-protocol-grid/avatar-4.jpg"
  },
  {
    id: "m5",
    name: "Hannah Wu",
    role: "Security Auditor",
    initials: "HW",
    avatarUrl: "/components/bento-protocol-grid/avatar-5.jpg"
  },
  {
    id: "m6",
    name: "Noah Patel",
    role: "Operations Lead",
    initials: "NP",
    avatarUrl: "/components/bento-protocol-grid/avatar-6.jpg"
  }
];

const GUARDRAILS: readonly BentoGuardrailPreset[] = [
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

export function BentoProtocolGridDemo() {
  return (
    <BentoProtocolGrid
      auditTitle="Audit Trail"
      auditDescription="Tracks every workflow run with full input-output visibility and timestamps."
      auditPanelTitle="Recent Activity"
      auditEntries={AUDIT_ENTRIES}
      accessTitle="Role-Based Access"
      accessDescription="Controls who can launch, review, or approve workspace workflows by role."
      accessMembers={ACCESS_MEMBERS}
      orchestrationTitle="Multi-Flow Orchestration"
      orchestrationDescription="Coordinate specialized playbooks across tools using shared context and gates."
      orbitalCards={[
        { id: "c1", title: "Release Planner", subtitle: "Sync launch milestones across teams" },
        { id: "c2", title: "Ready-made playbooks", subtitle: "Verified review & publish templates" }
      ]}
      guardrailTitle="Guardrail Engine"
      guardrailDescription="Applies brand, tone, and policy checks before any update goes live."
      guardrails={GUARDRAILS}
    />
  );
}
