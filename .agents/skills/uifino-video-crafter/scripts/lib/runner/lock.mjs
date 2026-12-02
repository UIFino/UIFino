// One heavy job (browser checks, renders) at a time on this machine, across every gate and publish
// process. The lock is a directory because creating one is atomic; a lock whose owner process is gone,
// or that is older than STALE_MS, is taken over.
import { mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const STALE_MS = 15 * 60 * 1000;
const POLL_MS = 3000;

function alive(pid) {
  try { process.kill(pid, 0); return true; } catch (e) { return e.code === 'EPERM'; }
}

function lockAge(dir, owner) {
  if (owner?.since) return Date.now() - Date.parse(owner.since);
  try { return Date.now() - statSync(dir).mtimeMs; } catch { return 0; }
}

function readOwner(dir) {
  try { return JSON.parse(readFileSync(join(dir, 'owner.json'), 'utf8')); } catch { return null; }
}

export async function withLock(dir, label, fn) {
  let announced = false;
  for (;;) {
    try {
      mkdirSync(dir);
      writeFileSync(join(dir, 'owner.json'), JSON.stringify({ pid: process.pid, label, since: new Date().toISOString() }));
      break;
    } catch (e) {
      if (e.code !== 'EEXIST') throw e;
      const owner = readOwner(dir);
      if ((owner && !alive(owner.pid)) || lockAge(dir, owner) > STALE_MS) {
        rmSync(dir, { recursive: true, force: true });
        continue;
      }
      if (!announced) {
        process.stderr.write(`waiting for "${owner?.label ?? 'another heavy job'}" to finish (one heavy job at a time on this machine)\n`);
        announced = true;
      }
      await new Promise((r) => setTimeout(r, POLL_MS));
    }
  }
  try {
    return await fn();
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}
