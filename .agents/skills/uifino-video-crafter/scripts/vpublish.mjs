#!/usr/bin/env node
// vpublish <breakdownDir>: validate a breakdown and mark it published (nothing to render).
// vpublish <entryDir> --repack: only rebuild source/, files.json and source.zip of a published entry.
// vpublish <entryDir>: final render in the toolchain (--quality looks), web preview MP4, poster,
// one JPG per beat; copies them to public/videos/<id>/, marks the entry published, rebuilds the index.
// Publishing a planned entry also links it from the breakdown techniques it implements (lib/plan-links.mjs).
import { existsSync, mkdirSync, readdirSync, rmSync, statSync, copyFileSync } from 'node:fs';
import { join } from 'node:path';
import { resolveEntryDir, parseArgs, isMain, entryId, readJson, writeJson, PUBLIC_VIDEOS_DIR } from './lib/paths.mjs';
import { checkEntry } from './lib/entry.mjs';
import { runner, envHeader } from './lib/runner/index.mjs';
import { fontStepScript } from './lib/fonts.mjs';
import { readText } from './lib/text.mjs';
import { writeIndex } from './lib/index-build.mjs';
import { packSource } from './lib/source-pack.mjs';
import { isBreakdownDir, publishBreakdown } from './lib/breakdown.mjs';
import { linkTechniques } from './lib/plan-links.mjs';

const now = () => Date.now() / 1000;

/** REVIEW.md must carry a verdict line such as "结论：PASS" or "Verdict: PASS". */
export function reviewVerdict(text) {
  const line = text.split('\n').find((l) => /(结论|verdict|result|conclusion)/i.test(l));
  if (!line) return { pass: false, why: 'REVIEW.md has no verdict line (write e.g. "结论：PASS")' };
  if (/REJECT/i.test(line)) return { pass: false, why: `REVIEW.md verdict is REJECT: ${line.trim()}` };
  if (!/\bPASS\b/.test(line)) return { pass: false, why: `REVIEW.md verdict is not PASS: ${line.trim()}` };
  return { pass: true };
}

const clampT = (t, dur) => Math.max(0, Math.min(t, dur - 0.05));

export function stepScript(id, entry) {
  const W = `${runner.root}/work/${id}`;
  const dur = entry.canvas.duration;
  const frames = [['poster.jpg', clampT(entry.poster, dur)], ...entry.beats.map((b) => [`beats/${b.id}.jpg`, clampT(b.start + b.duration / 2, dur)])];
  const frameCmds = frames.map(([f, t]) => `"$HYPERFRAMES_FFMPEG_PATH" -nostdin -v error -y -ss ${t.toFixed(3)} -i ../publish/final.mp4 -frames:v 1 -q:v 3 ../publish/out/${f} || exit 41`).join('\n');
  return `${envHeader()}
cd ${W}/project || exit 90
rm -rf .hyperframes ../publish && mkdir -p ../publish/out/beats
${fontStepScript('../publish/fontstep.json')}hyperframes render --quality looks --output ../publish/final.mp4 < /dev/null > ../publish/render.txt 2>&1 || { tail -30 ../publish/render.txt; exit 40; }
"$HYPERFRAMES_FFMPEG_PATH" -nostdin -v error -y -i ../publish/final.mp4 -vf "scale='min(1920,iw)':-2" -c:v libx264 -crf 23 -preset medium -pix_fmt yuv420p -movflags +faststart -c:a aac -b:a 128k -map 0:v:0 -map '0:a?' ../publish/out/preview.mp4 || exit 42
${frameCmds}
"$HYPERFRAMES_FFPROBE_PATH" -v error -print_format json -show_format -show_streams ../publish/out/preview.mp4 < /dev/null > ../publish/out/probe.json || exit 43
echo done
`;
}

export async function publish(dir) {
  const t0 = now();
  const id = entryId(dir);
  const { errors, entry } = checkEntry(dir);
  if (errors.length) throw new Error(`entry is not valid (run vschema):\n  ${errors.join('\n  ')}`);
  if (entry.status !== 'review') throw new Error(`status is "${entry.status}"; vpublish needs "review"`);
  const reviewFile = join(dir, 'REVIEW.md');
  if (!existsSync(reviewFile)) throw new Error('REVIEW.md is missing');
  const v = reviewVerdict(readText(reviewFile));
  if (!v.pass) throw new Error(v.why);

  const W = `work/${id}`;
  console.log(`copying entry to the ${runner.name} toolchain ...`);
  await runner.push(dir, W, ['.gate', 'node_modules', '.hyperframes', 'renders']);
  console.log(`rendering (looks) and encoding on ${runner.name} ...`);
  const r = await runner.run(stepScript(id, entry), `publish ${id}`);
  if (r.code !== 0 || !/done/.test(r.out)) throw new Error(`${runner.name} publish step failed (${r.code}):\n${r.out.trim()}\n${r.err.trim()}`);

  const stage = join(dir, '.gate', 'publish');
  try { await runner.pull(`${W}/project/assets/fonts`, join(dir, 'project', 'assets', 'fonts')); } catch { /* entry uses no local fonts */ }
  rmSync(stage, { recursive: true, force: true, maxRetries: 8, retryDelay: 500 });
  await runner.pull(`${W}/publish/out`, stage);
  const out = join(PUBLIC_VIDEOS_DIR, id);
  rmSync(out, { recursive: true, force: true });
  mkdirSync(join(out, 'beats'), { recursive: true });
  copyFileSync(join(stage, 'preview.mp4'), join(out, 'preview.mp4'));
  copyFileSync(join(stage, 'poster.jpg'), join(out, 'poster.jpg'));
  for (const f of readdirSync(join(stage, 'beats'))) copyFileSync(join(stage, 'beats', f), join(out, 'beats', f));

  const probe = readJson(join(stage, 'probe.json'));
  const vs = probe.streams.find((s) => s.codec_type === 'video');
  const size = (p) => statSync(join(out, p)).size;
  writeJson(join(out, 'meta.json'), {
    id,
    publishedAt: new Date().toISOString(),
    preview: { file: 'preview.mp4', bytes: size('preview.mp4'), width: vs.width, height: vs.height, codec: vs.codec_name, duration: Number(probe.format.duration) },
    poster: { file: 'poster.jpg', bytes: size('poster.jpg'), at: entry.poster },
    beats: entry.beats.map((b) => ({ id: b.id, file: `beats/${b.id}.jpg`, bytes: size(`beats/${b.id}.jpg`), at: Math.round((b.start + b.duration / 2) * 1000) / 1000 })),
  });
  rmSync(stage, { recursive: true, force: true });
  const pack = packSource(dir, id, out);
  console.log(`source: ${pack.files} text files, source.zip ${pack.zipBytes} bytes`);

  entry.status = 'published';
  writeJson(join(dir, 'entry.json'), entry);
  const links = linkTechniques([id]);
  const idx = writeIndex();
  return { out, seconds: Math.round((now() - t0) * 10) / 10, count: idx.count, links };
}

/** Rebuild source/, files.json and source.zip of an already published entry; no render. */
export function repack(dir) {
  const id = entryId(dir);
  const out = join(PUBLIC_VIDEOS_DIR, id);
  if (!existsSync(join(out, 'meta.json'))) throw new Error(`${id} is not published yet (no public/videos/${id}/meta.json)`);
  rmSync(join(out, 'source'), { recursive: true, force: true });
  const pack = packSource(dir, id, out);
  const idx = writeIndex();
  return { out, ...pack, count: idx.count };
}

if (isMain(import.meta.url)) {
  try {
    const { pos, flags } = parseArgs(process.argv.slice(2));
    if (isBreakdownDir(resolveEntryDir(pos[0]))) {
      const r = publishBreakdown(resolveEntryDir(pos[0]));
      for (const w of r.warnings) console.log(`WARN   ${w}`);
      const idx = writeIndex();
      console.log(`published breakdown ${r.entry.id}; index lists ${idx.count} entries`);
      process.exit(0);
    }
    if (flags.has('repack')) {
      const r = repack(resolveEntryDir(pos[0]));
      console.log(`repacked ${r.out}: ${r.files} text files, source.zip ${r.zipBytes} bytes; index lists ${r.count} entries`);
      process.exit(0);
    }
    const res = await publish(resolveEntryDir(pos[0]));
    for (const l of res.links.linked) console.log(`linked ${l}`);
    for (const k of [...res.links.kept, ...res.links.missing]) console.log(`WARN   ${k}`);
    console.log(`published to ${res.out} in ${res.seconds}s; index now lists ${res.count} entries`);
  } catch (e) {
    console.error(`vpublish: ${e.message}`);
    process.exit(1);
  }
}
