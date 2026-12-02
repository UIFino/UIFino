import assert from "node:assert/strict";
import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { isDirectoryEmpty, resolveInside, writeWithStatus } from "../src/files.mjs";

async function scratch() {
  return mkdtemp(path.join(os.tmpdir(), "uifino-files-"));
}

test("resolveInside accepts nested relative paths", () => {
  const root = path.resolve("proj");
  assert.equal(resolveInside(root, "a/b.txt"), path.join(root, "a", "b.txt"));
});

test("resolveInside rejects escapes and absolute paths", () => {
  const root = path.resolve("proj");
  for (const bad of ["../x", "a/../../x", "/etc/passwd", "C:\\x", "..\\x", "", "a\0b"]) {
    assert.throws(() => resolveInside(root, bad), undefined, bad);
  }
});

test("writeWithStatus reports created, unchanged, updated, skipped", async () => {
  const root = await scratch();
  try {
    assert.equal(await writeWithStatus(root, "d/a.txt", "one"), "created");
    assert.equal(await writeWithStatus(root, "d/a.txt", "one"), "unchanged");
    assert.equal(await writeWithStatus(root, "d/a.txt", "two", { resolveConflict: () => false }), "skipped");
    assert.equal(await readFile(path.join(root, "d/a.txt"), "utf8"), "one");
    assert.equal(await writeWithStatus(root, "d/a.txt", "two", { resolveConflict: () => true }), "updated");
    assert.equal(await readFile(path.join(root, "d/a.txt"), "utf8"), "two");
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("dry run writes nothing", async () => {
  const root = await scratch();
  try {
    assert.equal(await writeWithStatus(root, "a.txt", "x", { dryRun: true }), "created");
    assert.equal(await isDirectoryEmpty(root), true);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("isDirectoryEmpty handles missing, empty and filled", async () => {
  const root = await scratch();
  try {
    assert.equal(await isDirectoryEmpty(path.join(root, "nope")), true);
    await mkdir(path.join(root, "e"));
    assert.equal(await isDirectoryEmpty(path.join(root, "e")), true);
    await writeFile(path.join(root, "e", "f"), "x");
    assert.equal(await isDirectoryEmpty(path.join(root, "e")), false);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
