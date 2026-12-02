"use client";

import { AgentThread } from "../agent-thread";
import { content } from "./content";

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  const c = content[lang];
  return (
    <div className="flex min-h-svh items-start justify-center bg-muted/40 px-4 py-12 sm:py-20">
      <AgentThread title={c.title} model={c.model} labels={c.labels} messages={c.messages.slice(0, 1)} attachments={c.attachments} starters={c.starters} status="error" onRetry={() => undefined} />
    </div>
  );
}
