import { Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle
} from "@/components/ui/empty";
import { cn } from "@/lib/utils";

export type LearningEmptyVariant = "first-run" | "no-results" | "offline";

export interface LearningEmptyItem {
  readonly title: string;
  readonly meta: readonly string[];
}

export interface LearningEmptyLabels {
  readonly title: string;
  readonly description: string;
  readonly primaryAction: string;
  readonly secondaryAction?: string;
  readonly listTitle: string;
}

export interface LearningEmptyProps {
  readonly variant?: LearningEmptyVariant;
  readonly query?: string;
  readonly items: readonly LearningEmptyItem[];
  readonly labels: LearningEmptyLabels;
  readonly onPrimary?: () => void;
  readonly onSecondary?: () => void;
  readonly className?: string;
}

export function LearningEmpty({
  variant = "first-run",
  query,
  items,
  labels,
  onPrimary,
  onSecondary,
  className
}: LearningEmptyProps) {
  const isOffline = variant === "offline";

  return (
    <section className={cn("@container w-full", className)}>
      <Empty className="border-0 p-0 md:p-0">
        <EmptyHeader className="max-w-md">
          {variant === "no-results" && query ? (
            <p className="mb-1 inline-flex max-w-full items-center gap-1.5 text-sm text-muted-foreground">
              <Search className="size-3.5 shrink-0" aria-hidden />
              <span className="truncate">{query}</span>
            </p>
          ) : null}
          <EmptyTitle className="font-heading text-2xl text-balance">{labels.title}</EmptyTitle>
          <EmptyDescription className="text-pretty">{labels.description}</EmptyDescription>
        </EmptyHeader>
        <EmptyContent className="max-w-none flex-row flex-wrap justify-center gap-2">
          <Button onClick={onPrimary}>
            {labels.primaryAction}
          </Button>
          {labels.secondaryAction ? (
            <Button variant="outline" onClick={onSecondary}>
              {labels.secondaryAction}
            </Button>
          ) : null}
        </EmptyContent>
        <div className="w-full max-w-3xl text-left">
          <h3 className="mb-3 text-sm font-medium text-muted-foreground">{labels.listTitle}</h3>
          <ul
            className={cn(
              "grid gap-3",
              isOffline ? "@md:grid-cols-2" : "@xl:grid-cols-3 @md:grid-cols-2"
            )}
          >
            {items.map((item) => (
              <li
                key={item.title}
                className="flex min-w-0 flex-col gap-1 rounded-xl border border-border bg-card p-4"
              >
                <span className="truncate font-medium text-card-foreground">{item.title}</span>
                <span className="truncate text-sm text-muted-foreground">
                  {item.meta.join(" · ")}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Empty>
    </section>
  );
}
