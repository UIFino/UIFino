// Everything that touches the cicd mac: ssh, tar transfers, the toolchain env.
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';

export const HOST = 'golfjoy@192.168.0.68';
export const REMOTE_ROOT = '~/remote-work/UIFino-video';
const SSH = ['-o', 'LogLevel=ERROR', '-o', 'UserKnownHostsFile=/dev/null', '-o', 'StrictHostKeyChecking=no', '-o', 'BatchMode=yes', '-o', 'ServerAliveInterval=30'];

/** Run a bash script on the mac (script is piped over stdin, so no quoting trouble). */
export function sshRun(script, { onData } = {}) {
  return new Promise((resolve, reject) => {
    const p = spawn('ssh', [...SSH, HOST, 'bash', '-s'], { stdio: ['pipe', 'pipe', 'pipe'] });
    let out = '', err = '';
    p.stdout.on('data', (d) => { out += d; onData?.(d.toString()); });
    p.stderr.on('data', (d) => { err += d; });
    p.on('error', reject);
    p.on('close', (code) => resolve({ code, out, err }));
    p.stdin.end(script);
  });
}

/** tar the local dir (cwd-relative so Windows drive letters are never parsed as hosts) and unpack it remotely. */
export function pushDir(localDir, remoteDir, excludes = []) {
  return new Promise((resolve, reject) => {
    const ex = excludes.flatMap((e) => ['--exclude', e]);
    const tar = spawn('tar', ['-cf', '-', ...ex, '.'], { cwd: localDir, stdio: ['ignore', 'pipe', 'pipe'] });
    const ssh = spawn('ssh', [...SSH, HOST, `rm -rf ${remoteDir} && mkdir -p ${remoteDir} && tar -xf - -C ${remoteDir}`], { stdio: ['pipe', 'pipe', 'pipe'] });
    let err = '';
    tar.stderr.on('data', (d) => (err += d));
    ssh.stderr.on('data', (d) => (err += d));
    tar.stdout.pipe(ssh.stdin);
    tar.on('error', reject);
    ssh.on('error', reject);
    ssh.on('close', (code) => (code === 0 ? resolve() : reject(new Error(`push failed (${code}): ${err.trim()}`))));
  });
}

/** Pull a remote directory (relative file list optional) into a local folder. */
export function pullDir(remoteDir, localDir, files = '.') {
  mkdirSync(localDir, { recursive: true });
  return new Promise((resolve, reject) => {
    const ssh = spawn('ssh', [...SSH, HOST, `cd ${remoteDir} && COPYFILE_DISABLE=1 tar -cf - ${files}`], { stdio: ['ignore', 'pipe', 'pipe'] });
    const tar = spawn('tar', ['-xf', '-'], { cwd: localDir, stdio: ['pipe', 'pipe', 'pipe'] });
    let err = '';
    ssh.stderr.on('data', (d) => (err += d));
    tar.stderr.on('data', (d) => (err += d));
    ssh.stdout.pipe(tar.stdin);
    ssh.on('error', reject);
    tar.on('error', reject);
    tar.on('close', (code) => (code === 0 ? resolve() : reject(new Error(`pull failed (${code}): ${err.trim()}`))));
  });
}

/** Header every remote script starts with: toolchain env + strict mode. */
export const ENV_HEADER = `set -u
. ${REMOTE_ROOT}/toolchain/env.sh
`;
