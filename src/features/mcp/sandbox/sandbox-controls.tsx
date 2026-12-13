"use client";

import { Loader2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/primitives/button";
import { SegmentedControl } from "@/components/primitives/segmented";
import { NativeSelect } from "@/components/primitives/select";
import { AI_TOOL_NAMES } from "@/core/ai-delivery";
import {
  EXAMPLE_REFS,
  type KindFilter,
  SANDBOX_KINDS,
  SANDBOX_TOOLS,
  type SandboxInput,
  type SandboxTool,
  takesRef
} from "./sandbox-tools";
import { TextField } from "./text-field";

interface SandboxControlsProps {
  readonly tool: SandboxTool;
  readonly input: SandboxInput;
  readonly loading: boolean;
  readonly onToolChange: (tool: SandboxTool) => void;
  readonly onInputChange: (input: SandboxInput) => void;
  readonly onRun: () => void;
}

export function SandboxControls({
  tool,
  input,
  loading,
  onToolChange,
  onInputChange,
  onRun
}: SandboxControlsProps) {
  const t = useTranslations("mcp.sandbox");

  return (
    <form
      className="flex min-w-0 flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        if (!loading) onRun();
      }}
    >
      <SegmentedControl
        ariaLabel={t("toolLabel")}
        options={SANDBOX_TOOLS.map((name) => ({ value: name, label: name }))}
        value={tool}
        onChange={onToolChange}
        className="self-start"
        itemClassName="font-mono"
      />

      {tool === AI_TOOL_NAMES.search ? (
        <div className="flex min-w-0 flex-col gap-2 sm:flex-row">
          <TextField
            aria-label={t("queryLabel")}
            placeholder={t("queryPlaceholder")}
            value={input.query}
            onChange={(event) => onInputChange({ ...input, query: event.target.value })}
          />
          <NativeSelect
            aria-label={t("kindLabel")}
            value={input.kind}
            onChange={(event) =>
              onInputChange({ ...input, kind: event.target.value as KindFilter })
            }
            className="shrink-0"
          >
            <option value="all">{t("kindAll")}</option>
            {SANDBOX_KINDS.map((kind) => (
              <option key={kind} value={kind}>
                {t(`kinds.${kind}`)}
              </option>
            ))}
          </NativeSelect>
        </div>
      ) : null}

      {takesRef(tool) ? (
        <div className="flex min-w-0 flex-col gap-2">
          <TextField
            aria-label={t("refLabel")}
            value={input.ref}
            className="font-mono"
            onChange={(event) => onInputChange({ ...input, ref: event.target.value })}
          />
          <div className="flex flex-wrap gap-2">
            {EXAMPLE_REFS.map((example) => (
              <Button
                key={example}
                variant="hairline"
                size="xs"
                className="max-w-full font-mono"
                onClick={() => onInputChange({ ...input, ref: example })}
              >
                <span className="truncate">{example}</span>
              </Button>
            ))}
          </div>
        </div>
      ) : null}

      <Button type="submit" variant="contrast" size="md" disabled={loading} className="self-start">
        {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" /> : null}
        {loading ? t("running") : t("run")}
      </Button>
    </form>
  );
}
