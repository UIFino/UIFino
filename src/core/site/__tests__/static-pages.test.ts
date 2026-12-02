import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * Every localized page and layout must call next-intl's `setRequestLocale`.
 * Without it the page silently falls back to dynamic rendering: the build
 * still lists it as prerendered, but each visit renders it again on the server
 * (measured at 45-140 ms CPU per view in production before this was fixed).
 */

const LOCALE_ROOT = join(process.cwd(), "src", "app", "[locale]");

/** Pages that are dynamic on purpose. */
const DYNAMIC_BY_DESIGN = new Set([
  "[...rest]/page.tsx",
  "(canvas)/preview/templates/[slug]/page.tsx"
]);

/** Layouts that render nothing locale-dependent. */
const PASSTHROUGH_LAYOUTS = new Set(["(canvas)/layout.tsx"]);

function collect(directory: string): string[] {
  return readdirSync(directory).flatMap((entry) => {
    const path = join(directory, entry);
    if (statSync(path).isDirectory()) {
      return collect(path);
    }
    return entry === "page.tsx" || entry === "layout.tsx" ? [path] : [];
  });
}

describe("localized routes stay statically rendered", () => {
  const files = collect(LOCALE_ROOT).map((path) => ({
    path,
    key: relative(LOCALE_ROOT, path).split(sep).join("/")
  }));

  it("finds the localized routes", () => {
    expect(files.length).toBeGreaterThan(10);
  });

  it("calls setRequestLocale in every page and layout that is not dynamic by design", () => {
    const missing = files
      .filter((file) => !DYNAMIC_BY_DESIGN.has(file.key) && !PASSTHROUGH_LAYOUTS.has(file.key))
      .filter((file) => !readFileSync(file.path, "utf8").includes("setRequestLocale("))
      .map((file) => file.key);
    expect(missing).toEqual([]);
  });
});
