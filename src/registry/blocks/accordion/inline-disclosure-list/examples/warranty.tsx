"use client";

import { InlineDisclosureList } from "../inline-disclosure-list";
import { cameraService } from "./content";

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  const t = cameraService[lang];

  return (
    <div className="flex min-h-svh items-center justify-center bg-muted/40 px-4 py-12">
      <div className="w-full max-w-2xl space-y-4">
        <div className="space-y-1">
          <h2 className="font-heading text-xl font-semibold tracking-tight text-foreground">
            {t.heading}
          </h2>
          <p className="text-sm text-pretty text-muted-foreground">{t.subheading}</p>
        </div>

        <InlineDisclosureList
          items={t.items}
          defaultOpenIds={["shutter-cal"]}
        />
      </div>
    </div>
  );
}
