"use client";

import { Briefcase, ChevronRight, FileText, House, Library, NotebookPen, Palette, UsersRound } from "lucide-react";
import type { ComponentType } from "react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import {
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
import type { PageIcon, PageNode } from "./types";

const ICONS: Record<PageIcon, ComponentType> = {
  home: House,
  projects: Briefcase,
  brand: Palette,
  notes: NotebookPen,
  hiring: UsersRound,
  handbook: Library,
  page: FileText
};

function containsPage(node: PageNode, pageId: string): boolean {
  return node.id === pageId || (node.children ?? []).some((child) => containsPage(child, pageId));
}

interface PageTreeProps {
  readonly pages: readonly PageNode[];
  readonly activeId: string;
  readonly onSelect: (id: string) => void;
}

export function PageTree({ pages, activeId, onSelect }: PageTreeProps) {
  return (
    <SidebarMenu>
      {pages.map((page) => (
        <TopLevelPage key={page.id} page={page} activeId={activeId} onSelect={onSelect} />
      ))}
    </SidebarMenu>
  );
}

interface NodeProps {
  readonly page: PageNode;
  readonly activeId: string;
  readonly onSelect: (id: string) => void;
}

function TopLevelPage({ page, activeId, onSelect }: NodeProps) {
  const Icon = ICONS[page.icon ?? "page"];
  const hasChildren = (page.children?.length ?? 0) > 0;

  const button = (
    <SidebarMenuButton
      asChild
      tooltip={page.title}
      isActive={page.id === activeId}
      className={cn(hasChildren && "pr-8")}
    >
      <a
        href="#"
        onClick={(event) => {
          event.preventDefault();
          onSelect(page.id);
        }}
      >
        <Icon />
        <span>{page.title}</span>
      </a>
    </SidebarMenuButton>
  );

  if (!hasChildren) return <SidebarMenuItem>{button}</SidebarMenuItem>;

  return (
    <Collapsible asChild defaultOpen={containsPage(page, activeId)} className="group/collapsible">
      <SidebarMenuItem>
        {button}
        <CollapsibleTrigger asChild>
          <SidebarMenuAction className="data-[state=open]:rotate-90">
            <ChevronRight />
            <span className="sr-only">{page.title}</span>
          </SidebarMenuAction>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <SubPages pages={page.children ?? []} activeId={activeId} onSelect={onSelect} />
        </CollapsibleContent>
      </SidebarMenuItem>
    </Collapsible>
  );
}

interface SubPagesProps {
  readonly pages: readonly PageNode[];
  readonly activeId: string;
  readonly onSelect: (id: string) => void;
}

function SubPages({ pages, activeId, onSelect }: SubPagesProps) {
  return (
    <SidebarMenuSub>
      {pages.map((page) => (
        <SubPage key={page.id} page={page} activeId={activeId} onSelect={onSelect} />
      ))}
    </SidebarMenuSub>
  );
}

function SubPage({ page, activeId, onSelect }: NodeProps) {
  const hasChildren = (page.children?.length ?? 0) > 0;

  const link = (
    <SidebarMenuSubButton
      asChild
      isActive={page.id === activeId}
      className={cn(hasChildren && "pr-8")}
    >
      <a
        href="#"
        onClick={(event) => {
          event.preventDefault();
          onSelect(page.id);
        }}
      >
        <span>{page.title}</span>
      </a>
    </SidebarMenuSubButton>
  );

  if (!hasChildren) return <SidebarMenuSubItem>{link}</SidebarMenuSubItem>;

  return (
    <Collapsible asChild defaultOpen={containsPage(page, activeId)}>
      <SidebarMenuSubItem>
        {link}
        <CollapsibleTrigger asChild>
          <button
            type="button"
            className="absolute top-1 right-1 flex size-5 items-center justify-center rounded-md text-sidebar-foreground outline-hidden ring-sidebar-ring transition-transform hover:bg-sidebar-accent focus-visible:ring-2 data-[state=open]:rotate-90 [&>svg]:size-4"
          >
            <ChevronRight />
            <span className="sr-only">{page.title}</span>
          </button>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <SubPages pages={page.children ?? []} activeId={activeId} onSelect={onSelect} />
        </CollapsibleContent>
      </SidebarMenuSubItem>
    </Collapsible>
  );
}
