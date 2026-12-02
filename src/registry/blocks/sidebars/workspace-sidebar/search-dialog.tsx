"use client";

import { useEffect } from "react";
import { CommandDialog, CommandEmpty, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import type { PageNode, WorkspaceSidebarLabels } from "./types";

function flatten(pages: readonly PageNode[]): readonly PageNode[] {
  return pages.flatMap((page) => [page, ...flatten(page.children ?? [])]);
}

interface SearchDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly pages: readonly PageNode[];
  readonly labels: WorkspaceSidebarLabels;
  readonly onSelect: (id: string) => void;
}

export function SearchDialog({ open, onOpenChange, pages, labels, onSelect }: SearchDialogProps) {
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        onOpenChange(!open);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange} title={labels.search} description={labels.search}>
      <CommandInput placeholder={labels.search} />
      <CommandList>
        <CommandEmpty>{labels.noResults}</CommandEmpty>
        {flatten(pages).map((page) => (
          <CommandItem
            key={page.id}
            value={page.title}
            onSelect={() => {
              onSelect(page.id);
              onOpenChange(false);
            }}
          >
            {page.title}
          </CommandItem>
        ))}
      </CommandList>
    </CommandDialog>
  );
}
