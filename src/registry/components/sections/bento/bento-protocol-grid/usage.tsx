"use client";

import {
  BentoProtocolGrid,
  type BentoArchiveEntry,
  type BentoDiffLine,
  type BentoGuardrailRule,
  type BentoReviewStage,
  type BentoShortcutItem
} from "./component";

const STAGES: readonly BentoReviewStage[] = [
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
        note: "Updated concentric radii and mobile table scroll padding."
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
        note: "Verified 4.5:1 ring contrast on both paper and dark themes."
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
        note: "Includes automated codemod examples for workspace themes."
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
        title: "WCAG AA text & badge contrast sweep",
        owner: "Design Bot",
        ownerInitials: "DB",
        statusLabel: "Passed",
        diffAdded: 14,
        diffRemoved: 0,
        note: "All 42 surface combinations verified above 4.8:1 contrast."
      },
      {
        id: "c2",
        code: "CHK-119",
        title: "Zero-overflow 390px narrow-screen audit",
        owner: "Layout CI",
        ownerInitials: "LC",
        statusLabel: "Passed",
        diffAdded: 8,
        diffRemoved: 4,
        note: "Container query stacks cleanly across all five bento cells."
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
        title: "Workspace v3.8 design-review release",
        owner: "Hannah Wu",
        ownerInitials: "HW",
        statusLabel: "Scheduled",
        diffAdded: 192,
        diffRemoved: 61,
        note: "Changelog drafted and synced to team release calendar."
      }
    ]
  }
];

const RULES: readonly BentoGuardrailRule[] = [
  { id: "contrast", label: "AA Contrast Verification", detail: "Body text >= 4.5:1 in light & dark", defaultEnabled: true },
  { id: "radii", label: "Concentric Corner Sync", detail: "Inner radius tracks outer card tokens", defaultEnabled: true },
  { id: "i18n", label: "Bilingual Length Guard", detail: "Prevents narrow-screen button wrapping", defaultEnabled: true },
  { id: "motion", label: "Reduced-Motion Fallback", detail: "Honors system accessibility settings", defaultEnabled: false }
];

const SHORTCUTS: readonly BentoShortcutItem[] = [
  { id: "cmdk", keys: ["⌘", "K"], label: "Jump to review", description: "Open quick switcher across active specs and PRs." },
  { id: "approve", keys: ["G", "A"], label: "Approve spec", description: "Sign off current design diff and advance queue." },
  { id: "diff", keys: ["⇧", "D"], label: "Toggle side-by-side", description: "Compare light and dark surfaces in split view." }
];

const DIFF_LINES: readonly BentoDiffLine[] = [
  { id: "d1", kind: "context", content: "surface.card.border: var(--ui-border)" },
  { id: "d2", kind: "remove", content: "surface.card.radius: 4px" },
  { id: "d3", kind: "add", content: "surface.card.radius: var(--ui-radius-card)" },
  { id: "d4", kind: "add", content: "surface.card.shadow: var(--ui-shadow-card)" }
];

const ARCHIVES: readonly BentoArchiveEntry[] = [
  { id: "a1", version: "v3.8", title: "Review Queues", dateLabel: "Nov 28", countLabel: "14 items" },
  { id: "a2", version: "v3.7", title: "Token Diffing", dateLabel: "Nov 14", countLabel: "11 items" },
  { id: "a3", version: "v3.6", title: "Quick Actions", dateLabel: "Oct 30", countLabel: "9 items" }
];

export function BentoProtocolGridDemo() {
  return (
    <BentoProtocolGrid
      eyebrow="Product Collaboration System"
      title="Everything your design & engineering review loop needs"
      subtitle="Keep specs, visual diffs, automated quality checks, and release archives moving in one calm workspace."
      queueTitle="Review Flow"
      queueDescription="Route design feedback and code diffs into one prioritized queue."
      stages={STAGES}
      guardrailsTitle="Live Spec Guardrails"
      guardrailsDescription="Toggle workspace quality gates that run automatically on every update."
      rules={RULES}
      shortcutsTitle="Keyboard First"
      shortcutsDescription="Navigate queues and trigger sign-offs without leaving home row."
      shortcuts={SHORTCUTS}
      diffTitle="Visual Token Diff"
      diffDescription="Inspect exact surface, radius, and contrast deltas before merging."
      diffBranch="main ← feat/card-surface"
      diffSummary="+2 -1"
      diffLines={DIFF_LINES}
      archiveTitle="Release Archive"
      archiveDescription="Every approved iteration is versioned and ready for changelog export."
      archives={ARCHIVES}
    />
  );
}
