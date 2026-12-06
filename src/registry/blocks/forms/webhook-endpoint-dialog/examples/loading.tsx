"use client";

import { WebhookEndpointDialog } from "../webhook-endpoint-dialog";
import { content } from "./content";

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  const c = content[lang];
  return (
    <div className="@container flex min-h-svh items-center justify-center bg-muted/40 px-4 py-12">
      <WebhookEndpointDialog registry={c.ready} labels={c.labels} status="loading" />
    </div>
  );
}
