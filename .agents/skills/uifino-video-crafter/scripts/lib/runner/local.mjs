// Runs the heavy steps on this machine inside the toolchain that vsetup.mjs builds at .local/video/toolchain.
// The step scripts are the same bash the mac runner ships; on Windows they run in Git Bash.
import { spawn } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { REPO_ROOT } from '../paths.mjs';
import { withLock } from './lock.mjs';

export const LOCAL_ROOT = join(REPO_ROOT, '.local', 'video');
const WIN = process.platform === 'win32';
export const toBashPath = (p) => (WIN ? p.replace(/^([A-Za-z]):/, (_, d) => `/${d.toLowerCase()}`).replace(/\\/g, '/') : p);
const rm = (p) => rmSync(p, { recursive: true, force: true, maxRetries: 8, retryDelay: 500 });

function bashBinary() {
  if (process.env.UIFINO_BASH) return process.env.UIFINO_BASH;
  if (!WIN) return 'bash';
  // Plain "bash" can resolve to WSL on Windows, so prefer Git Bash explicitly.
  return ['C:\\Program Files\\Git\\bin\\bash.exe', 'C:\\Program Files (x86)\\Git\\bin\\bash.exe'].find((p) => existsSync(p)) ?? 'bash';
}

function runBash(script) {
  const dir = join(LOCAL_ROOT, 'run');
  mkdirSync(dir, { recursive: true });
  const file = join(dir, `${process.pid}.sh`);
  // A file instead of stdin, so a tool that reads stdin cannot swallow the rest of the script.
  writeFileSync(file, script);
  return new Promise((resolve, reject) => {
    const p = spawn(bashBinary(), [toBashPath(file)], { stdio: ['ignore', 'pipe', 'pipe'], windowsHide: true });
    let out = '', err = '';
    p.stdout.on('data', (d) => { out += d; });
    p.stderr.on('data', (d) => { err += d; });
    p.on('error', reject);
    p.on('close', (code) => { rm(file); resolve({ code, out, err }); });
  });
}

export const localRunner = {
  name: 'local',
  root: toBashPath(LOCAL_ROOT),
  async push(localDir, rel, excludes = []) {
    const dest = join(LOCAL_ROOT, rel);
    rm(dest);
    mkdirSync(dest, { recursive: true });
    cpSync(localDir, dest, { recursive: true, filter: (src) => !excludes.includes(basename(src)) });
  },
  async pull(rel, localDir) {
    mkdirSync(localDir, { recursive: true });
    cpSync(join(LOCAL_ROOT, rel), localDir, { recursive: true });
  },
  run(script, label = 'video job') {
    if (!existsSync(join(LOCAL_ROOT, 'toolchain', 'env.sh'))) {
      throw new Error('local video toolchain is missing; build it once with: node .agents/skills/uifino-video-crafter/scripts/vsetup.mjs');
    }
    return withLock(join(LOCAL_ROOT, 'heavy.lock'), label, () => runBash(script));
  },
};
