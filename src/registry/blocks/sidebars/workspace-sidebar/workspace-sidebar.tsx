"use client";

import { Fragment, useState } from "react";
import { Plus, Search, Star } from "lucide-react";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Checkbox } from "@/components/ui/checkbox";
import { Kbd } from "@/components/ui/kbd";
import { Separator } from "@/components/ui/separator";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger
} from "@/components/ui/sidebar";
import { PageTree } from "./page-tree";
import type { DocumentBody, PageNode, Workspace, WorkspaceSidebarLabels, WorkspaceUser } from "./types";
import { UserMenu } from "./user-menu";
import { WorkspaceSwitcher } from "./workspace-switcher";

export type { DocumentBody, PageIcon, PageNode, Workspace, WorkspaceSidebarLabels, WorkspaceUser } from "./types";

export interface WorkspaceSidebarProps {
  readonly workspaces: readonly Workspace[];
  readonly pages: readonly PageNode[];
  readonly favoriteIds: readonly string[];
  readonly user: WorkspaceUser;
  readonly document: DocumentBody;
  readonly labels: WorkspaceSidebarLabels;
  readonly activeId: string;
  readonly defaultOpen?: boolean;
}

function findTrail(pages: readonly PageNode[], id: string): readonly PageNode[] {
  for (const page of pages) {
    if (page.id === id) return [page];
    const inner = findTrail(page.children ?? [], id);
    if (inner.length > 0) return [page, ...inner];
  }
  return [];
}

function findPage(pages: readonly PageNode[], id: string): PageNode | undefined {
  return findTrail(pages, id).at(-1);
}

export function WorkspaceSidebar({
  workspaces,
  pages,
  favoriteIds,
  user,
  document,
  labels,
  activeId: initialActiveId,
  defaultOpen = true
}: WorkspaceSidebarProps) {
  const [activeId, setActiveId] = useState(initialActiveId);
  const trail = findTrail(pages, activeId);
  const current = trail.at(-1);
  const favorites = favoriteIds.flatMap((id) => {
    const page = findPage(pages, id);
    return page ? [page] : [];
  });
  const [checked, setChecked] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(document.checklist.map((item) => [item.id, item.done]))
  );

  return (
    <SidebarProvider defaultOpen={defaultOpen} className="@container">
      <Sidebar collapsible="icon">
        <SidebarHeader>
          <WorkspaceSwitcher workspaces={workspaces} labels={labels} />
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton tooltip={labels.search} className="text-sidebar-foreground/70">
                <Search />
                <span className="flex-1">{labels.search}</span>
                <Kbd className="bg-background text-foreground">⌘K</Kbd>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup className="group-data-[collapsible=icon]:hidden">
            <SidebarGroupLabel>{labels.favorites}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {favorites.map((page) => (
                  <SidebarMenuItem key={page.id}>
                    <SidebarMenuButton
                      asChild
                      size="sm"
                      tooltip={page.title}
                      isActive={page.id === activeId}
                    >
                      <a
                        href="#"
                        onClick={(event) => {
                          event.preventDefault();
                          setActiveId(page.id);
                        }}
                      >
                        <Star />
                        <span>{page.title}</span>
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
          <SidebarGroup>
            <SidebarGroupLabel>{labels.pages}</SidebarGroupLabel>
            <SidebarGroupAction title={labels.newPage}>
              <Plus />
              <span className="sr-only">{labels.newPage}</span>
            </SidebarGroupAction>
            <SidebarGroupContent>
              <PageTree pages={pages} activeId={activeId} onSelect={setActiveId} />
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <UserMenu user={user} labels={labels} />
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>
      <SidebarInset className="min-w-0">
        <header className="flex h-12 shrink-0 items-center gap-2 border-b px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-1 h-4" />
          <Breadcrumb className="min-w-0">
            <BreadcrumbList className="flex-nowrap">
              {trail.map((page, index) => {
                const last = index === trail.length - 1;
                if (last) {
                  return (
                    <BreadcrumbItem key={page.id} className="min-w-0">
                      <BreadcrumbPage className="truncate">{page.title}</BreadcrumbPage>
                    </BreadcrumbItem>
                  );
                }
                return (
                  <Fragment key={page.id}>
                    <BreadcrumbItem className="hidden @2xl:inline-flex">
                      <BreadcrumbLink
                        href="#"
                        className="truncate"
                        onClick={(event) => {
                          event.preventDefault();
                          setActiveId(page.id);
                        }}
                      >
                        {page.title}
                      </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator className="hidden @2xl:block" />
                  </Fragment>
                );
              })}
            </BreadcrumbList>
          </Breadcrumb>
        </header>
        <article className="mx-auto w-full max-w-2xl px-6 py-10 @3xl:py-16">
          <h1 className="font-heading text-3xl font-semibold tracking-tight text-balance @3xl:text-4xl">{current?.title}</h1>
          <p className="mt-2 text-sm text-muted-foreground">{document.edited}</p>
          <p className="mt-8 leading-7 text-pretty">{document.intro}</p>
          <h2 className="mt-8 font-heading text-xl font-semibold">{document.checklistTitle}</h2>
          <ul className="mt-3 flex flex-col gap-2">
            {document.checklist.map((item) => (
              <li key={item.id} className="flex items-start gap-3 text-sm leading-6">
                <Checkbox
                  id={item.id}
                  className="mt-1"
                  checked={checked[item.id] ?? false}
                  onCheckedChange={(value) => setChecked((prev) => ({ ...prev, [item.id]: value === true }))}
                />
                <label htmlFor={item.id} className={checked[item.id] ? "text-muted-foreground line-through" : undefined}>
                  {item.text}
                </label>
              </li>
            ))}
          </ul>
          <p className="mt-8 leading-7 text-pretty text-muted-foreground">{document.closing}</p>
        </article>
      </SidebarInset>
    </SidebarProvider>
  );
}
