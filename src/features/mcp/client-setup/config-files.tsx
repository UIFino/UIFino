"use client";

import { useTranslations } from "next-intl";
import { CodeViewer } from "@/components/patterns/code-viewer";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/primitives/tabs";
import type { McpClientConfigFile } from "@/core/ai-delivery";
import { TAB_LIST_CLASS, TAB_TRIGGER_CLASS } from "../tab-styles";

interface ConfigFilesProps {
  readonly files: readonly McpClientConfigFile[];
}

function ConfigFileView({ file }: { readonly file: McpClientConfigFile }) {
  const t = useTranslations("mcp");

  return (
    <CodeViewer
      code={file.snippet}
      lang={file.lang}
      title={file.path}
      copyLabel={t("copy")}
      headerRight={<span className="text-subtle">{t(`setup.scope.${file.scope}`)}</span>}
    />
  );
}

export function ConfigFiles({ files }: ConfigFilesProps) {
  const first = files[0];
  if (!first) return null;
  if (files.length === 1) return <ConfigFileView file={first} />;

  return (
    <Tabs defaultValue={first.path} className="flex min-w-0 flex-col gap-3">
      <TabsList className={TAB_LIST_CLASS}>
        {files.map((file) => (
          <TabsTrigger key={file.path} value={file.path} className={TAB_TRIGGER_CLASS}>
            {file.path}
          </TabsTrigger>
        ))}
      </TabsList>
      {files.map((file) => (
        <TabsContent key={file.path} value={file.path} className="min-w-0">
          <ConfigFileView file={file} />
        </TabsContent>
      ))}
    </Tabs>
  );
}
