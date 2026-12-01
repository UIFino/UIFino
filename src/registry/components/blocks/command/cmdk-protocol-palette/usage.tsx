"use client";

import {
  CmdkProtocolPalette,
  type CommandPaletteGroup,
  type CommandPaletteItem
} from "./component";

const GROUPS: readonly CommandPaletteGroup[] = [
  { id: "pages", label: "Jump to" },
  { id: "actions", label: "Workspace Actions" },
  { id: "team", label: "Teammates" }
];

const COMMANDS: readonly CommandPaletteItem[] = [
  {
    id: "go-reviews",
    groupId: "pages",
    label: "Open Design Reviews",
    description: "Inspect active component diffs and pending approvals",
    shortcut: ["G", "R"],
    keywords: ["review", "specs", "diff"],
    icon: "review",
    badge: "4 open"
  },
  {
    id: "go-roadmap",
    groupId: "pages",
    label: "Product Roadmap",
    description: "Q4 milestones and release calendar",
    shortcut: ["G", "M"],
    keywords: ["milestone", "plan"],
    icon: "navigate"
  },
  {
    id: "act-new-review",
    groupId: "actions",
    label: "Create Release Spec",
    description: "Start a structured design & engineering review ticket",
    shortcut: ["⌘", "⇧", "N"],
    keywords: ["new", "create", "ticket"],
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
    label: "Export Token Stylesheet",
    description: "Download dual-mode tokens.css for the current brand",
    shortcut: ["⌘", "E"],
    keywords: ["css", "tokens", "export"],
    icon: "export"
  },
  {
    id: "mem-maya",
    groupId: "team",
    label: "Maya Lin",
    description: "Staff Product Designer · Design Systems",
    keywords: ["designer", "maya"],
    icon: "member",
    badge: "Reviewer"
  }
];

export function CmdkProtocolPaletteDemo() {
  return (
    <CmdkProtocolPalette
      workspaceLabel="Atelier Workspace"
      groups={GROUPS}
      items={COMMANDS}
      onSelectItem={(item) => console.info("Selected command:", item.id)}
    />
  );
}
