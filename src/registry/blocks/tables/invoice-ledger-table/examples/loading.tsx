"use client";

import { InvoiceLedgerTable } from "../invoice-ledger-table";
import { content } from "./content";

export default function Example({ lang = "en" }: { lang?: "en" | "zh" }) {
  const c = content[lang];
  return (
    <div className="@container flex min-h-svh items-center justify-center bg-muted/40 px-4 py-12">
      <InvoiceLedgerTable ledger={c.ready} labels={c.labels} status="loading" />
    </div>
  );
}
