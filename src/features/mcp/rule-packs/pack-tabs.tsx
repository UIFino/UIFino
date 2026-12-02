"use client";

import { useTranslations } from "next-intl";
import { CodeViewer } from "@/components/patterns/code-viewer";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/primitives/tabs";
import { TAB_LIST_CLASS, TAB_TRIGGER_CLASS } from "../tab-styles";

export interface PackView {
  readonly id: string;
  readonly label: string;
  readonly targetPath: string;
  readonly description: string;
  readonly content: string;
}

interface PackTabsProps {
  readonly packs: readonly PackView[];
}

export function PackTabs({ packs }: PackTabsProps) {
  const t = useTranslations("mcp");
  const first = packs[0];
  if (!first) return null;

  return (
    <Tabs defaultValue={first.id} className="flex min-w-0 flex-col gap-4">
      <TabsList className={TAB_LIST_CLASS}>
        {packs.map((pack) => (
          <TabsTrigger key={pack.id} value={pack.id} className={TAB_TRIGGER_CLASS}>
            {pack.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {packs.map((pack) => (
        <TabsContent key={pack.id} value={pack.id} className="flex min-w-0 flex-col gap-3">
          <div className="flex min-w-0 flex-col gap-1">
            <code className="font-mono-ui text-ink text-[13px] break-all">{pack.targetPath}</code>
            <p className="text-muted text-[13.5px] leading-[1.55]">{pack.description}</p>
          </div>
          <CodeViewer
            code={pack.content}
            lang="markdown"
            title={pack.label}
            copyLabel={t("copy")}
            maxHeightClassName="max-h-[520px]"
          />
        </TabsContent>
      ))}
    </Tabs>
  );
}
