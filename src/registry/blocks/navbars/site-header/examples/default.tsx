"use client";

import { Button } from "@/components/ui/button";
import { SiteHeader } from "../site-header";
import { content } from "./content";

const hero = {
  en: {
    title: "Slow stays, easy mornings",
    description: "One hundred and fifty small hotels, chosen by people who have slept in every one.",
    fields: ["Where", "Check in", "Guests"],
    search: "Search stays"
  },
  zh: {
    title: "慢慢住，晚点起",
    description: "一百五十家小而美的酒店，每一家都有人亲自住过。",
    fields: ["去哪里", "入住日期", "入住人数"],
    search: "搜索住处"
  }
} as const;

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  const page = hero[lang];
  return (
    <div className="@container min-h-svh bg-background">
      <SiteHeader {...content[lang]} />
      <main className="mx-auto flex w-full max-w-3xl flex-col items-center gap-8 px-4 py-16 text-center @3xl:py-24">
        <div className="flex flex-col gap-3">
          <h1 className="font-heading text-balance text-3xl font-semibold tracking-tight @3xl:text-5xl">{page.title}</h1>
          <p className="text-pretty text-muted-foreground @3xl:text-lg">{page.description}</p>
        </div>
        <div className="flex w-full flex-col gap-2 rounded-xl border border-border bg-card p-2 text-left @xl:flex-row @xl:items-center">
          {page.fields.map((field) => (
            <div key={field} className="flex-1 rounded-lg px-4 py-2 text-sm text-muted-foreground">
              {field}
            </div>
          ))}
          <Button size="lg">{page.search}</Button>
        </div>
      </main>
    </div>
  );
}
