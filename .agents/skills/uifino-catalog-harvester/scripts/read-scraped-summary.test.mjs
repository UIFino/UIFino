import assert from "node:assert/strict";
import test from "node:test";
import { readScrapedSummary } from "./read-scraped-summary.mjs";

for (const [label, quote] of [["unquoted", ""], ["double-quoted", '"'], ["single-quoted", "'"]]) {
  test(`reads static ${label} fields without changing values or page counts`, () => {
    const k = (key) => `${quote}${key}${quote}`;
    const scraped = `export const study: CatalogScrapedData = {
      ${k("capturedAt")}: "2026-12-24",
      ${k("pages")}: [ { ${k("desktopImg")}: '/catalog/example/pages/home-desktop.jpg' },
        { ${k("desktopImg")}: "/catalog/example/pages/detail-desktop.jpg" } ]
    };`;
    const index = `export const spec: CatalogBrandSpec = { ${k("defaultTheme")}: "dark" };`;
    assert.deepEqual(readScrapedSummary(scraped, index), { capturedAt: "2026-12-24", pageCount: 2, defaultTheme: "dark" });
  });
}

test("does not mistake comments, strings, unrelated fields, computed keys or invalid values for metadata", () => {
  const scraped = `const unrelated = { capturedAt: "1999-01-01", desktopImg: "fake.jpg" };
    export const study: CatalogScrapedData = {
      /* capturedAt: "1999-01-01", */
      note: 'capturedAt: "1999-01-01", desktopImg: "fake.jpg"',
      pages: [
        // { desktopImg: "comment.jpg" },
        { unrelated: { desktopImg: "inner.jpg" } },
        { ["desktopImg"]: "computed.jpg" },
        { desktopImg: false }, { desktopImg: "" },
        { desktopImg: "one.jpg", "desktopImg": "two.jpg" },
        { "desktopImg": "real.jpg" }
      ]
    };`;
  const index = `const unrelated = { defaultTheme: "dark" }; export const spec: CatalogBrandSpec = {
    /* defaultTheme: "dark", */ note: 'defaultTheme: "dark"', defaultTheme: "green"
  };`;
  assert.deepEqual(readScrapedSummary(scraped, index), { capturedAt: null, pageCount: 1, defaultTheme: null });
});

test("returns no summary for malformed or unrelated source declarations", () => {
  assert.equal(readScrapedSummary('export const study: CatalogScrapedData = { pages: [{ "desktopImg": "oops.jpg" } ]', ""), null);
  assert.equal(readScrapedSummary('const fake = { capturedAt: "2026-12-24", pages: [{ desktopImg: "fake.jpg" }] };', ""), null);
});
