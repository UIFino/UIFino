import { Copy, Download } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { CodeViewer } from "@/components/patterns/code-viewer";
import { EmptyState } from "@/components/patterns/state-views";
import { Button } from "@/components/primitives/button";
import { SegmentedControl } from "@/components/primitives/segmented";
import type { ToolExport, ToolExportId } from "@/core/tools/types";
import { useClipboard } from "@/hooks/use-clipboard";

function downloadSvg(code: string, filename: string) {
  const url = URL.createObjectURL(new Blob([code], { type: "image/svg+xml" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function CodePanel({ exports }: { readonly exports: readonly ToolExport[] }) {
  const t = useTranslations("tools");
  const tCommon = useTranslations("common");
  const { copy } = useClipboard();
  const [selected, setSelected] = useState<ToolExportId>("css");
  const active = exports.find(({ id }) => id === selected) ?? exports[0];

  if (!active) return <EmptyState title={tCommon("emptyResult")} />;

  const { code, language, label, filename } = active;

  return (
    <div className="grid min-w-0 content-start gap-4 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <SegmentedControl
          ariaLabel={exports.map(({ label }) => label).join(" / ")}
          options={exports.map(({ id, label }) => ({ value: id, label }))}
          value={active.id}
          onChange={setSelected}
        />
        {filename ? (
          <Button size="sm" onClick={() => downloadSvg(code, filename)}>
            <Download className="size-3.5" aria-hidden="true" />
            {t("generator.download", { format: label })}
          </Button>
        ) : (
          <Button size="sm" onClick={() => void copy(code, t("generator.copiedFormat", { format: label }))}>
            <Copy className="size-3.5" aria-hidden="true" />
            {t("generator.copy")} {label}
          </Button>
        )}
      </div>
      <CodeViewer
        key={`${active.id}:${code}`}
        code={code}
        lang={language === "xml" ? "html" : language}
        maxHeightClassName="max-h-96"
      />
    </div>
  );
}
