import assert from "node:assert/strict";
import { test } from "node:test";
import { buildQuery, resolveRef } from "../src/refs.mjs";

test("kinds map to registry names", () => {
  assert.equal(resolveRef("brand/stripe").name, "design-stripe");
  assert.equal(resolveRef("style/hairline-grid").name, "style-hairline-grid");
  assert.equal(resolveRef("component/kpi-strip").name, "kpi-strip");
  assert.equal(resolveRef("template/x").name, "tpl-x");
});

test("videos resolve to an id and no registry name", () => {
  assert.deepEqual(resolveRef("video/motion-a"), {
    name: undefined,
    writesDesign: false,
    kind: "video",
    id: "motion-a"
  });
  assert.equal(resolveRef("videos/a").id, "a");
});

test("aliases resolve", () => {
  assert.equal(resolveRef("catalog/stripe").name, "design-stripe");
  assert.equal(resolveRef("design/stripe").name, "design-stripe");
  assert.equal(resolveRef("blocks/a").name, "a");
  assert.equal(resolveRef("tpl/a").name, "tpl-a");
});

test("bare names pass through and design kinds are flagged", () => {
  assert.deepEqual(resolveRef("kpi-strip"), { name: "kpi-strip", writesDesign: false });
  assert.equal(resolveRef("design-stripe").writesDesign, true);
  assert.equal(resolveRef("brand/stripe").writesDesign, true);
  assert.equal(resolveRef("component/a").writesDesign, false);
});

test("unknown kind throws", () => {
  assert.throws(() => resolveRef("foo/bar"));
});

test("buildQuery keeps only options the registry applies", () => {
  assert.equal(buildQuery({ skin: "dark", radius: "8", yes: true }), "?skin=dark&radius=8");
  assert.equal(buildQuery({ format: "remotion", aspect: "9:16" }), "");
  assert.equal(buildQuery({}), "");
});
