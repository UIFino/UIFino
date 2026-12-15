import { describe, expect, it } from "vitest";
import { resolveAcceptLanguage } from "../accept-language";

describe("resolveAcceptLanguage", () => {
  it("falls back to English when the header is missing or blank", () => {
    expect(resolveAcceptLanguage(null)).toBe("en");
    expect(resolveAcceptLanguage("")).toBe("en");
    expect(resolveAcceptLanguage("   ")).toBe("en");
  });

  it("keeps a real header untouched", () => {
    expect(resolveAcceptLanguage("zh-CN,zh;q=0.9")).toBe("zh-CN,zh;q=0.9");
    expect(resolveAcceptLanguage("en-US")).toBe("en-US");
  });
});
