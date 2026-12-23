import { describe, expect, it } from "vitest";
import { splitSummaryLinks } from "../summary-links";

describe("catalog summary attribution", () => {
  it("preserves ordinary descriptions and never promotes arbitrary schemes", () => {
    const text = "Source: javascript:prompt(1), data:text/plain, or http://example.org.";
    expect(splitSummaryLinks(text)).toEqual([{ text }]);
  });

  it("keeps English and Chinese sentence punctuation outside the source link", () => {
    const url = "https://uifino.com/catalog/culture-amp/ATTRIBUTION.txt";
    for (const punctuation of [".", "。", "）；"]) {
      const text = "来源：" + url + punctuation;
      expect(splitSummaryLinks(text)).toEqual([
        { text: "来源：" }, { text: url, href: url }, { text: punctuation }
      ]);
    }
  });

  it("preserves both a brand credit and a distinct attribution notice", () => {
    const urls = ["https://proton.me/", "https://uifino.com/catalog/proton/ATTRIBUTION.txt"];
    const text = `Brand: ${urls[0]} . Sources: ${urls[1]} .`;
    const parts = splitSummaryLinks(text);
    expect(parts.map((part) => part.text).join("")).toBe(text);
    expect(parts.flatMap((part) => part.href ? [part.href] : [])).toEqual(urls);
  });

  it("leaves malformed or credential-bearing links as plain text", () => {
    const text = "See https://% or https://example.org@other.test.";
    expect(splitSummaryLinks(text)).toEqual([{ text }]);
  });
});
