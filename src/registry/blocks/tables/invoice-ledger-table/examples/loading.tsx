"use client";

import { InvoiceLedgerTable } from "../invoice-ledger-table";
import { content } from "./content";

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  const c = content[lang];
  return (
    <div className="flex min-h-svh items-start justify-center bg-muted/40 px-4 py-12">
      <div className="w-full max-w-4xl">
        <InvoiceLedgerTable title={c.title} rows={c.rows} labels={c.labels} status="loading" />
      </div>
    </div>
  );
}
