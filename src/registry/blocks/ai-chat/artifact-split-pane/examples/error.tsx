"use client";

import { ArtifactSplitPane } from "../artifact-split-pane";
import { content } from "./content";

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  const c = content[lang];
  return (
    <div className="@container flex min-h-svh items-center justify-center bg-muted/40 px-4 py-12">
      <ArtifactSplitPane
        workspace={c.error}
        labels={c.labels}
        status="error"
        defaultTab="code"
      />
    </div>
  );
}
