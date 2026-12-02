import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@/styles/blocks.css";
import { fontVariablesClass } from "@/lib/fonts";
import { NOINDEX_METADATA } from "@/lib/seo/metadata";

/** Bare document for block previews. Only blocks.css (shadcn variables) is loaded here. */
export const metadata: Metadata = NOINDEX_METADATA;

export default function BlockViewLayout({ children }: { readonly children: ReactNode }) {
  return (
    <html lang="en" className={fontVariablesClass} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
