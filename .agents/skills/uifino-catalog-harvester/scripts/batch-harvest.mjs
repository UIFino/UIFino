#!/usr/bin/env node
/**
 * UIFino v3 Parallel Batch Retina 2x HD Harvester
 *
 * Runs multiple `harvest-site.mjs --from-spec <id>` workers concurrently with isolated debug ports,
 * automatically syncs changed section bboxes, cleans temporary probes, detects Turnstile/CAPTCHA
 * blocks (exit 4, zero disk modification), and runs `validate-brand.mjs` per site.
 *
 * Usage:
 *   node .agents/skills/uifino-catalog-harvester/scripts/batch-harvest.mjs [--concurrency 4] [--sync-bbox] [--clean-probe] [--no-validate] <id1> <id2> ...
 */

import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const harvestScript = path.join(__dirname, "harvest-site.mjs");
const validateScript = path.join(__dirname, "validate-brand.mjs");

function parseArgs(argv) {
  const out = {
    concurrency: 4,
    syncBbox: true,
    cleanProbe: true,
    validate: true,
    maxHeight: null,
    ids: []
  };
  for (let i = 2; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === "--concurrency" || a === "-c") out.concurrency = Math.max(1, Math.min(8, Number(argv[++i]) || 4));
    else if (a === "--sync-bbox") out.syncBbox = true;
    else if (a === "--no-sync-bbox") out.syncBbox = false;
    else if (a === "--clean-probe") out.cleanProbe = true;
    else if (a === "--keep-probe") out.cleanProbe = false;
    else if (a === "--no-validate") out.validate = false;
    else if (a === "--max-height") out.maxHeight = Number(argv[++i]);
    else if (!a.startsWith("-")) out.ids.push(a);
  }
  return out;
}

function runChild(cmd, args) {
  return new Promise((resolve) => {
    const t0 = Date.now();
    const child = spawn(cmd, args, { stdio: ["ignore", "pipe", "pipe"] });
    let stdout = "";
    let stderr = "";
    child.stdout.on("data", (d) => {
      stdout += String(d);
    });
    child.stderr.on("data", (d) => {
      stderr += String(d);
    });
    child.on("close", (code) => {
      resolve({
        code: code ?? 1,
        elapsedSec: Number(((Date.now() - t0) / 1000).toFixed(1)),
        stdout,
        stderr
      });
    });
    child.on("error", (err) => {
      resolve({
        code: 1,
        elapsedSec: Number(((Date.now() - t0) / 1000).toFixed(1)),
        stdout,
        stderr: `${stderr}\n${err.message}`
      });
    });
  });
}

async function main() {
  const args = parseArgs(process.argv);
  if (args.ids.length === 0) {
    console.error(
      "Usage: node batch-harvest.mjs [--concurrency 4] [--no-sync-bbox] [--keep-probe] [--no-validate] <id1> <id2> ..."
    );
    process.exit(1);
  }

  const wallStart = Date.now();
  const concurrency = Math.min(args.concurrency, args.ids.length);
  console.log(
    `[batch-harvest] Starting ${args.ids.length} site(s) with concurrency=${concurrency}, syncBbox=${args.syncBbox}, cleanProbe=${args.cleanProbe}`
  );

  const results = new Array(args.ids.length);
  let nextIdx = 0;

  async function worker(slot) {
    const port = 19810 + slot * 10;
    while (true) {
      const idx = nextIdx++;
      if (idx >= args.ids.length) break;
      const id = args.ids[idx];
      console.log(`[worker-${slot + 1}] -> Harvesting "${id}" (port=${port})`);

      const hArgs = [harvestScript, "--from-spec", id, "--port", String(port)];
      if (args.syncBbox) hArgs.push("--sync-bbox");
      if (args.cleanProbe) hArgs.push("--clean-probe");
      if (args.maxHeight) hArgs.push("--max-height", String(args.maxHeight));

      const hRes = await runChild(process.execPath, hArgs);
      if (hRes.code === 4) {
        const reasonLine =
          `${hRes.stderr}\n${hRes.stdout}`
            .split(/\r?\n/)
            .find((l) => l.includes("BLOCKED_BY_CHALLENGE")) || "Turnstile/CAPTCHA challenge";
        console.warn(`[worker-${slot + 1}] [BLOCKED] "${id}" (${hRes.elapsedSec}s) -> ${reasonLine.trim()}`);
        results[idx] = {
          id,
          status: "BLOCKED",
          harvestSec: hRes.elapsedSec,
          validateStatus: "SKIPPED_PRESERVED",
          notes: reasonLine.trim()
        };
        continue;
      }

      if (hRes.code !== 0) {
        const errSnippet = `${hRes.stderr}\n${hRes.stdout}`.trim().split(/\r?\n/).slice(-3).join(" | ");
        console.error(`[worker-${slot + 1}] [ERROR] "${id}" exit=${hRes.code} (${hRes.elapsedSec}s) -> ${errSnippet}`);
        results[idx] = {
          id,
          status: "HARVEST_FAIL",
          harvestSec: hRes.elapsedSec,
          validateStatus: "SKIPPED",
          notes: errSnippet
        };
        continue;
      }

      let validateStatus = "SKIPPED";
      let notes = "";
      if (args.validate) {
        const vRes = await runChild(process.execPath, [validateScript, id]);
        const warns = vRes.stderr
          .split(/\r?\n/)
          .filter((l) => l.includes("[WARN]"))
          .map((l) => l.trim());
        const fails = vRes.stderr
          .split(/\r?\n/)
          .filter((l) => l.includes("[FAIL]"))
          .map((l) => l.trim());
        validateStatus = vRes.code === 0 ? (warns.length > 0 ? `PASS(${warns.length}W)` : "PASS") : `FAIL(${fails.length})`;
        notes = fails.length > 0 ? fails.slice(0, 2).join(" ; ") : warns.slice(0, 2).join(" ; ");
      }

      console.log(
        `[worker-${slot + 1}] [DONE] "${id}" in ${hRes.elapsedSec}s | validate=${validateStatus}${notes ? ` | ${notes}` : ""}`
      );
      results[idx] = {
        id,
        status: "HARVESTED",
        harvestSec: hRes.elapsedSec,
        validateStatus,
        notes
      };
    }
  }

  await Promise.all(Array.from({ length: concurrency }, (_, slot) => worker(slot)));

  const wallSec = Number(((Date.now() - wallStart) / 1000).toFixed(1));
  const harvestedCount = results.filter((r) => r.status === "HARVESTED").length;
  const passCount = results.filter((r) => r.validateStatus.startsWith("PASS")).length;
  const blockedCount = results.filter((r) => r.status === "BLOCKED").length;
  const failCount = results.length - passCount - blockedCount;
  const ratePerHour = wallSec > 0 ? Math.round((results.length / wallSec) * 3600) : 0;

  console.log("\n=== BATCH HARVEST SUMMARY ===");
  for (const r of results) {
    console.log(
      `  ${r.id.padEnd(22)} | ${r.status.padEnd(12)} | ${String(r.harvestSec + "s").padEnd(7)} | ${r.validateStatus.padEnd(17)} | ${r.notes}`
    );
  }
  console.log(
    `Total: ${results.length} site(s) in ${wallSec}s (~${ratePerHour} sites/hr) | Harvested=${harvestedCount}, ValidatePASS=${passCount}, Blocked=${blockedCount}, NeedsFix=${failCount}`
  );
}

main().catch((err) => {
  console.error("[batch-harvest:error]", err);
  process.exit(1);
});
