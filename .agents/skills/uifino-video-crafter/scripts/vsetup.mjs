#!/usr/bin/env node
// vsetup [--no-install]: build the local toolchain vgate and vpublish run in (.local/video/toolchain):
// pinned npm packages, the curated OFL fonts, the impeccable detector, and env.sh pointing at this
// machine's ffmpeg, ffprobe and Chrome. Re-running only fills in what is missing.
import { cpSync, existsSync, mkdirSync, readdirSync, realpathSync, renameSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { isMain, parseArgs } from './lib/paths.mjs';
import { LOCAL_ROOT, toBashPath } from './lib/runner/local.mjs';
import { PACKAGES, FONT_REPO, FONT_SOURCES, STATIC_ENV } from './lib/toolchain/sources.mjs';

const TC = join(LOCAL_ROOT, 'toolchain');
const WIN = process.platform === 'win32';
const fwd = (p) => p.replace(/\\/g, '/');
const FETCH_HEADERS = {
  'User-Agent': 'Mozilla/5.0 (compatible; Google-Agent; +https://developers.google.com/crawling/docs/crawlers-fetchers/google-agent)',
};

function onPath(cmd) {
  const r = spawnSync(WIN ? 'where' : 'which', [cmd], { encoding: 'utf8' });
  const first = r.status === 0 ? r.stdout.split(/\r?\n/).find((l) => l.trim()) : null;
  return first ? realpathSync(first.trim()) : null;
}

function cachedHeadlessShell() {
  for (const base of [
    join(homedir(), '.cache', 'hyperframes', 'chrome', 'chrome-headless-shell'),
    join(homedir(), '.cache', 'puppeteer', 'chrome-headless-shell'),
  ]) {
    if (!existsSync(base)) continue;
    for (const ver of readdirSync(base).sort().reverse()) {
      for (const sub of ['chrome-headless-shell-linux64/chrome-headless-shell', 'chrome-headless-shell-mac-arm64/chrome-headless-shell', 'chrome-headless-shell-win64/chrome-headless-shell.exe']) {
        const bin = join(base, ver, sub);
        if (existsSync(bin)) return bin;
      }
    }
  }
  return null;
}

function chromePath() {
  const cached = cachedHeadlessShell();
  if (cached) return cached;
  const candidates = WIN
    ? ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe', join(homedir(), 'AppData/Local/Google/Chrome/Application/chrome.exe')]
    : process.platform === 'darwin'
      ? ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome']
      : ['/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'];
  return candidates.find((p) => existsSync(p)) ?? null;
}

function impeccableSource() {
  const roots = [
    process.env.IMPECCABLE_DIR,
    process.env.CLAUDE_CONFIG_DIR && join(process.env.CLAUDE_CONFIG_DIR, 'skills', 'impeccable'),
    join(homedir(), '.claude', 'skills', 'impeccable'),
    join(homedir(), '.agents', 'skills', 'impeccable'),
  ].filter(Boolean);
  return roots.find((r) => existsSync(join(r, 'scripts', 'detect.mjs')) && existsSync(join(r, 'scripts', 'detector'))) ?? null;
}

async function fetchFonts() {
  const done = [];
  for (const [slug, path] of Object.entries(FONT_SOURCES)) {
    const dir = join(TC, 'fonts', slug);
    mkdirSync(dir, { recursive: true });
    for (const [file, url] of [['font.ttf', `${FONT_REPO}/${encodeURI(path)}`], ['OFL.txt', `${FONT_REPO}/${dirname(path)}/OFL.txt`]]) {
      if (existsSync(join(dir, file))) continue;
      const res = await fetch(url, { headers: FETCH_HEADERS });
      if (!res.ok) throw new Error(`font download failed (${res.status}): ${url}`);
      writeFileSync(join(dir, `${file}.part`), Buffer.from(await res.arrayBuffer()));
      renameSync(join(dir, `${file}.part`), join(dir, file));
      done.push(`${slug}/${file}`);
    }
  }
  return done;
}

function envScript(tools) {
  const q = (v) => `'${String(v).replace(/'/g, `'\\''`)}'`;
  const nodeBin = toBashPath(dirname(process.execPath));
  const lines = [
    '# written by vsetup.mjs; re-run it after moving tools',
    `export PATH=${q(`${toBashPath(TC)}/node_modules/.bin`)}:${q(nodeBin)}:"$PATH"`,
    ...Object.entries(STATIC_ENV).map(([k, v]) => `export ${k}=${q(v)}`),
    `export HYPERFRAMES_BROWSER_PATH=${q(fwd(tools.chrome))}`,
    `export HYPERFRAMES_FFMPEG_PATH=${q(fwd(tools.ffmpeg))}`,
    `export HYPERFRAMES_FFPROBE_PATH=${q(fwd(tools.ffprobe))}`,
  ];
  return lines.join('\n') + '\n';
}

export async function setup({ install = true } = {}) {
  mkdirSync(TC, { recursive: true });
  writeFileSync(join(TC, 'package.json'), JSON.stringify({ name: 'uifino-video-toolchain', private: true, type: 'module', dependencies: PACKAGES }, null, 2) + '\n');

  const tools = {
    chrome: process.env.HYPERFRAMES_BROWSER_PATH || chromePath(),
    ffmpeg: process.env.HYPERFRAMES_FFMPEG_PATH || onPath('ffmpeg'),
    ffprobe: process.env.HYPERFRAMES_FFPROBE_PATH || onPath('ffprobe'),
  };
  const missing = Object.entries(tools).filter(([, v]) => !v).map(([k]) => k);
  if (missing.length) throw new Error(`not found on this machine: ${missing.join(', ')} (install them, or set HYPERFRAMES_BROWSER_PATH / HYPERFRAMES_FFMPEG_PATH / HYPERFRAMES_FFPROBE_PATH)`);
  writeFileSync(join(TC, 'env.sh'), envScript(tools));

  const fonts = await fetchFonts();

  const imp = impeccableSource();
  // The whole scripts folder: the detector imports shared helpers from scripts/lib.
  if (imp) cpSync(join(imp, 'scripts'), join(TC, 'impeccable', 'scripts'), { recursive: true });

  if (install) {
    // One command string: Windows needs a shell to start npm.cmd, and there are no user-supplied arguments.
    const r = spawnSync('npm install --no-audit --no-fund --loglevel=error', {
      cwd: TC,
      stdio: 'inherit',
      shell: true,
      env: { ...process.env, PUPPETEER_SKIP_DOWNLOAD: '1' },
    });
    if (r.status !== 0) throw new Error(`npm install failed in ${TC}`);
  }
  return { dir: TC, tools, fonts, impeccable: imp };
}

if (isMain(import.meta.url)) {
  try {
    const { flags } = parseArgs(process.argv.slice(2));
    const r = await setup({ install: !flags.has('no-install') });
    console.log(`toolchain ready: ${r.dir}`);
    console.log(`  chrome   ${r.tools.chrome}\n  ffmpeg   ${r.tools.ffmpeg}\n  ffprobe  ${r.tools.ffprobe}`);
    console.log(`  fonts    ${r.fonts.length ? `downloaded ${r.fonts.join(', ')}` : 'all present'}`);
    console.log(`  impeccable detector ${r.impeccable ? `copied from ${r.impeccable}` : 'not found; the gate will skip that stage'}`);
  } catch (e) {
    console.error(`vsetup: ${e.message}`);
    process.exit(1);
  }
}
