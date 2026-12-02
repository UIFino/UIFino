import type { ReactNode } from "react";

/**
 * Bare root. Each top-level tree renders its own <html> and imports its own stylesheet:
 * the site shell lives under [locale] (globals.css), block previews under /view (blocks.css),
 * so shadcn's semantic class names never collide with the site's own token names.
 */
export default function RootLayout({ children }: { readonly children: ReactNode }) {
  return children;
}
