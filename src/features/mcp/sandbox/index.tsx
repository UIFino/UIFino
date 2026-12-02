"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { GRID_CLASS, SectionFrame } from "../section-frame";
import { SandboxControls } from "./sandbox-controls";
import { SandboxResult } from "./sandbox-result";
import {
  buildArguments,
  DEFAULT_REF,
  SANDBOX_TOOLS,
  type SandboxInput,
  type SandboxTool
} from "./sandbox-tools";
import { useSandboxCall } from "./use-sandbox-call";

export function Sandbox() {
  const t = useTranslations("mcp.sandbox");
  const [tool, setTool] = useState<SandboxTool>(SANDBOX_TOOLS[0]);
  const [input, setInput] = useState<SandboxInput>({ query: "", kind: "all", ref: DEFAULT_REF });
  const [ranRef, setRanRef] = useState(DEFAULT_REF);
  const call = useSandboxCall();

  const run = () => {
    setRanRef(input.ref);
    void call.run(tool, buildArguments(tool, input));
  };

  return (
    <SectionFrame title={t("title")}>
      <div className={`${GRID_CLASS} lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]`}>
        <div className="bg-canvas min-w-0 px-5 py-5 sm:px-9 sm:py-6">
          <SandboxControls
            tool={tool}
            input={input}
            loading={call.loading}
            onToolChange={setTool}
            onInputChange={setInput}
            onRun={run}
          />
        </div>
        <div className="bg-canvas min-w-0 px-5 py-5 sm:px-9 sm:py-6">
          <SandboxResult
            outcome={call.outcome}
            unreachable={call.unreachable}
            loading={call.loading}
            previewLabel={t("previewAlt", { ref: ranRef })}
          />
        </div>
      </div>
    </SectionFrame>
  );
}
