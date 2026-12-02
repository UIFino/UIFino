"use client";

import { ServiceDirectory } from "../service-directory";
import { content } from "./content";

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  const c = content[lang];
  return (
    <div className="flex min-h-svh items-start justify-center bg-muted/40 px-4 py-16 sm:py-24">
      <div className="w-full max-w-4xl">
        <ServiceDirectory title={c.title} rows={c.rows} labels={c.labels} defaultSelectedIds={["billing-meter", "image-resizer"]} />
      </div>
    </div>
  );
}
