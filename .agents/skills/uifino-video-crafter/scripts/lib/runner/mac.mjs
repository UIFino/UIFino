// Runs the heavy steps on the cicd mac over ssh (UIFINO_VIDEO_RUNNER=mac). Entries travel as tar streams.
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';

const HOST = 'golfjoy@192.168.0.68';
const ROOT = '~/remote-work/UIFino-video';
const SSH = ['-o', 'LogLevel=ERROR', '-o', 'UserKnownHostsFile=/dev/null', '-o', 'StrictHostKeyChecking=no', '-o', 'BatchMode=yes', '-o', 'ServerAliveInterval=30'];

/** Run a bash script on the mac (piped over stdin, so no quoting trouble). */
function sshRun(script) {
  return new Promise((resolve, reject) => {
    const p = spawn('ssh', [...SSH, HOST, 'bash', '-s'], { stdio: ['pipe', 'pipe', 'pipe'] });
    let out = '', err = '';
    p.stdout.on('data', (d) => { out += d; });
    p.stderr.on('data', (d) => { err += d; });
    p.on('error', reject);
    p.on('close', (code) => resolve({ code, out, err }));
    p.stdin.end(script);
  });
}

/** tar the local dir (cwd-relative so Windows drive letters are never parsed as hosts) and unpack it remotely. */
function pushDir(localDir, remoteDir, excludes = []) {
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

/** Pull a remote directory into a local folder. */
function pullDir(remoteDir, localDir) {
  mkdirSync(localDir, { recursive: true });
  return new Promise((resolve, reject) => {
    const ssh = spawn('ssh', [...SSH, HOST, `cd ${remoteDir} && COPYFILE_DISABLE=1 tar -cf - .`], { stdio: ['ignore', 'pipe', 'pipe'] });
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

export const macRunner = {
  name: 'mac',
  root: ROOT,
  push: (localDir, rel, excludes) => pushDir(localDir, `${ROOT}/${rel}`, excludes),
  pull: (rel, localDir) => pullDir(`${ROOT}/${rel}`, localDir),
  // HyperFrames' own render lock already queues renders on the mac.
  run: (script) => sshRun(script),
};
