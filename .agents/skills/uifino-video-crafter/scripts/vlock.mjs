#!/usr/bin/env node
// vlock -- <command ...>: run any command while holding the machine-wide heavy-job lock that vgate and
// vpublish use, so a type check, test run or build never overlaps a render on this machine.
import { spawn } from 'node:child_process';
import { join } from 'node:path';
import { withLock } from './lib/runner/lock.mjs';
import { LOCAL_ROOT } from './lib/runner/local.mjs';

const sep = process.argv.indexOf('--');
const cmd = (sep >= 0 ? process.argv.slice(sep + 1) : process.argv.slice(2)).join(' ');
if (!cmd) {
  console.error('usage: node vlock.mjs -- <command ...>');
  process.exit(2);
}
const code = await withLock(join(LOCAL_ROOT, 'heavy.lock'), cmd.slice(0, 80), () =>
  new Promise((resolve) => {
    // The command comes from whoever runs vlock, as typed on their own command line.
    const p = spawn(cmd, { stdio: 'inherit', shell: true });
    p.on('close', (c) => resolve(c ?? 1));
    p.on('error', () => resolve(1));
  }),
);
process.exit(code);
