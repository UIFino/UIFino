import assert from "node:assert/strict";
import { test } from "node:test";
import { findZipUrl } from "../src/commands/add-video.mjs";

test("finds the project ZIP in a video's Markdown twin", () => {
  const markdown = "# Push in\n\n## Install\n\n- ZIP: https://uifino.com/videos/a/source.zip\n\n## Files\n";
  assert.equal(findZipUrl(markdown), "https://uifino.com/videos/a/source.zip");
});

test("a breakdown has no ZIP", () => {
  assert.equal(findZipUrl("# Breakdown\n\nOriginal film: https://example.com\n"), undefined);
});
