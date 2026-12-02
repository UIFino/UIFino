import type { Metadata } from "next";
import type { ReactNode } from "react";
import { NOINDEX_METADATA } from "@/lib/seo/metadata";

/** Bare preview canvases are embedded by detail pages and must stay out of search results. */
export const metadata: Metadata = NOINDEX_METADATA;

export default function CanvasLayout({ children }: { readonly children: ReactNode }) {
  return children;
}
