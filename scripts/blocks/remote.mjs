#!/usr/bin/env node
/**
 * Runs the block pipeline on the cicd mac so the Windows dev box only edits files.
 *
 *   node scripts/blocks/remote.mjs sync                 push the working tree (incl. untracked) to the mac copy
 *   node scripts/blocks/remote.mjs dev                  sync, install if package.json changed, ensure `next dev` on :3100
 *   node scripts/blocks/remote.mjs shoot <name...>      dev + screenshots on the mac, pngs copied to .tmp/blocks/
 *   node scripts/blocks/remote.mjs covers [name...]     gallery covers on the mac, copied to public/blocks/covers/
 *   node scripts/blocks/remote.mjs check [name...]      sync + build-registry, lint, typecheck on the mac
 *   node scripts/blocks/remote.mjs ref <url> <slug>     screenshot a reference site, copied to .tmp/refs/<slug>/
 *   node scripts/blocks/remote.mjs exec "<command>"     sync + any command in the mac copy
 *
 * Sync sends HEAD plus this module's uncommitted paths (MODULE_PATHS) through a private index file,
 * so neither the shared git index nor other sessions' unfinished files are involved.
 * The mac copy is ~/remote-work/UIFino-blocks, separate from other sessions' ~/remote-work/UIFino.
 */
import fs from "node:fs";
import path from "node:path";
import { execFileSync, spawnSync } from "node:child_process";
import { ROOT } from "./lib.mjs";

const HOST = process.env.UIFINO_MAC ?? "golfjoy@192.168.0.68";
const REMOTE_DIR = "remote-work/UIFino-blocks";
const PORT = 3100;
const PROXY = "http://127.0.0.1:7897";

function git(args, env) {
  return execFileSync("git", args, { cwd: ROOT, encoding: "utf8", env: { ...process.env, ...env } }).trim();
}

function ssh(command, { capture = false } = {}) {
  const full = `cd ~/${REMOTE_DIR} && source ~/.nvm/nvm.sh >/dev/null && export https_proxy=${PROXY} http_proxy=${PROXY} && ${command}`;
  const result = spawnSync("ssh", ["-o", "LogLevel=ERROR", HOST, full], {
    encoding: "utf8",
    stdio: capture ? ["ignore", "pipe", "pipe"] : "inherit",
    maxBuffer: 64 * 1024 * 1024
  });
  if (result.status !== 0 && !capture) throw new Error(`remote command failed (${result.status}): ${command}`);
  return result;
}

/**
 * Uncommitted work that belongs to the component module. Everything else is taken from HEAD,
 * so another session's half-written files can't break the shared preview server.
 */
const MODULE_PATHS = [
  "src/registry/blocks",
  "src/components/ui",
  "src/features/blocks",
  "src/features/library",
  "src/app/view",
  "src/app/r/themes",
  "src/app/[locale]/(site)/components",
  "src/core/tokens",
  "src/styles/blocks.css",
  "src/lib/utils.ts",
  "src/hooks/use-mobile.ts",
  "public/r/blocks",
  "public/blocks",
  "scripts/blocks",
  "components.json",
  "next.config.ts",
  "package.json",
  "pnpm-lock.yaml"
];

function snapshotCommit() {
  const gitDir = git(["rev-parse", "--absolute-git-dir"]);
  const index = path.join(gitDir, `uifino-blocks-sync-index-${process.pid}`);
  try {
    git(["read-tree", "HEAD"], { GIT_INDEX_FILE: index });
    const present = MODULE_PATHS.filter((p) => fs.existsSync(path.join(ROOT, p)));
    git(["add", "-A", "--", ...present], { GIT_INDEX_FILE: index });
    const tree = git(["write-tree"], { GIT_INDEX_FILE: index });
    return git(["commit-tree", tree, "-p", "HEAD", "-m", "blocks sync"]);
  } finally {
    fs.rmSync(index, { force: true });
  }
}

function sync() {
  spawnSync("ssh", ["-o", "LogLevel=ERROR", HOST, `mkdir -p ~/${REMOTE_DIR} && cd ~/${REMOTE_DIR} && (test -d .git || git init -q)`], { stdio: "inherit" });
  const commit = snapshotCommit();
  execFileSync("git", ["push", "-q", "-f", `ssh://${HOST}/~/${REMOTE_DIR}`, `${commit}:refs/heads/run`], { cwd: ROOT, stdio: ["ignore", "ignore", "inherit"] });
  const before = ssh("git rev-parse -q --verify HEAD:package.json 2>/dev/null || true", { capture: true }).stdout.trim();
  ssh("git checkout -qf --detach run");
  const after = ssh("git rev-parse HEAD:package.json", { capture: true }).stdout.trim();
  const hasModules = ssh("test -d node_modules && echo yes || true", { capture: true }).stdout.trim() === "yes";
  if (before !== after || !hasModules) ssh("pnpm install --frozen-lockfile 2>&1 | tail -2");
  console.log(`synced ${commit.slice(0, 8)}`);
}

function ensureDev() {
  const running = ssh(`lsof -ti tcp:${PORT} || true`, { capture: true }).stdout.trim();
  if (running) return;
  ssh(`nohup node scripts/blocks/serve.mjs ${PORT} > ~/${REMOTE_DIR}.log 2>&1 &`);
  for (let i = 0; i < 60; i += 1) {
    const code = ssh(`curl -s -o /dev/null -w '%{http_code}' http://localhost:${PORT}/view/__warmup || true`, { capture: true }).stdout.trim();
    if (code && code !== "000") return;
    Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 2000);
  }
  throw new Error(`dev server did not come up; see ~/${REMOTE_DIR}.log on the mac`);
}

function pullDir(remoteRel, localRel) {
  const tar = spawnSync("ssh", ["-o", "LogLevel=ERROR", HOST, `cd ~/${REMOTE_DIR} && COPYFILE_DISABLE=1 tar cf - --no-xattrs ${remoteRel}`], { maxBuffer: 512 * 1024 * 1024 });
  if (tar.status !== 0) throw new Error(`could not read ${remoteRel} from the mac`);
  fs.mkdirSync(path.join(ROOT, localRel), { recursive: true });
  spawnSync("tar", ["xf", "-"], { cwd: ROOT, input: tar.stdout, stdio: ["pipe", "inherit", "ignore"] });
}

/** Several agents share one mac copy: run heavy commands one at a time. */
function serialized(command) {
  const lock = "/tmp/uifino-blocks-heavy.lock";
  return `(until mkdir ${lock} 2>/dev/null; do sleep 2; done; trap 'rmdir ${lock}' EXIT; ${command})`;
}

const [command, ...rest] = process.argv.slice(2);
const quote = (args) => args.map((a) => `'${a.replace(/'/g, "'\\''")}'`).join(" ");

switch (command) {
  case "sync":
    sync();
    break;
  case "dev":
    sync();
    ensureDev();
    console.log(`dev server on the mac: http://localhost:${PORT} (tunnel: ssh -N -L ${PORT}:127.0.0.1:${PORT} ${HOST})`);
    break;
  case "shoot": {
    sync();
    ssh("node scripts/blocks/build-registry.mjs");
    ensureDev();
    const names = rest.filter((a) => !a.startsWith("--"));
    if (!names.length) throw new Error("shoot needs at least one block name");
    ssh(`node scripts/blocks/shoot.mjs ${quote(rest)} --base http://localhost:${PORT}`);
    for (const name of names) pullDir(`.tmp/blocks/${name}`, `.tmp/blocks/${name}`);
    console.log(`screenshots: ${names.map((n) => path.join(ROOT, ".tmp/blocks", n)).join(", ")}`);
    break;
  }
  case "covers": {
    sync();
    ssh("node scripts/blocks/build-registry.mjs");
    ensureDev();
    ssh(`node scripts/blocks/covers.mjs ${quote(rest)} --base http://localhost:${PORT}`);
    pullDir("public/blocks/covers", "public/blocks/covers");
    break;
  }
  case "check":
    sync();
    ssh(`node scripts/blocks/build-registry.mjs && node scripts/blocks/lint.mjs ${quote(rest)} && ${serialized("pnpm exec tsc --noEmit")}`);
    break;
  case "ref": {
    const [url, slug] = rest;
    if (!url || !slug) throw new Error("ref needs <url> <slug>");
    sync();
    ssh(`node scripts/blocks/shoot-ref.mjs ${quote([url, slug])}`);
    pullDir(`.tmp/refs/${slug}`, `.tmp/refs/${slug}`);
    break;
  }
  case "exec":
    sync();
    ssh(rest.join(" "));
    break;
  default:
    console.error("usage: remote.mjs sync | dev | shoot <name...> | check [name...] | ref <url> <slug> | exec <command>");
    process.exit(1);
}
