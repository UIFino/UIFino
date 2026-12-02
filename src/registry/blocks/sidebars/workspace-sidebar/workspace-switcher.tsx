"use client";

import { useState } from "react";
import { Check, ChevronsUpDown, Plus } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar } from "@/components/ui/sidebar";
import type { Workspace, WorkspaceSidebarLabels } from "./types";

interface WorkspaceSwitcherProps {
  readonly workspaces: readonly Workspace[];
  readonly labels: WorkspaceSidebarLabels;
}

export function WorkspaceSwitcher({ workspaces, labels }: WorkspaceSwitcherProps) {
  const { isMobile } = useSidebar();
  const [activeId, setActiveId] = useState(workspaces[0]?.id);
  const active = workspaces.find((workspace) => workspace.id === activeId) ?? workspaces[0];
  if (!active) return null;

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton size="lg" tooltip={active.name} className="data-[state=open]:bg-sidebar-accent group-data-[collapsible=icon]:p-0!">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary font-heading text-base text-primary-foreground">
                {active.name.charAt(0)}
              </span>
              <span className="grid min-w-0 flex-1 leading-tight">
                <span className="truncate font-medium">{active.name}</span>
                <span className="truncate text-xs text-sidebar-foreground/70">{active.plan}</span>
              </span>
              <ChevronsUpDown className="ml-auto text-sidebar-foreground/60" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="min-w-60" side={isMobile ? "bottom" : "right"} align="start" sideOffset={8}>
            <DropdownMenuLabel className="text-xs text-muted-foreground">{labels.workspaces}</DropdownMenuLabel>
            {workspaces.map((workspace) => (
              <DropdownMenuItem key={workspace.id} onSelect={() => setActiveId(workspace.id)} className="gap-2">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-md border font-heading text-xs">
                  {workspace.name.charAt(0)}
                </span>
                <span className="min-w-0 flex-1 truncate">{workspace.name}</span>
                {workspace.id === active.id ? <Check className="size-4" /> : null}
              </DropdownMenuItem>
            ))}
            <DropdownMenuSeparator />
            <DropdownMenuItem className="gap-2">
              <Plus className="size-4" />
              {labels.addWorkspace}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
