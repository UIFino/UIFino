import type { SfxCue } from "./types";

/**
 * Generates a standalone zero-dependency Node ESM script (`scripts/synth-sfx.mjs`)
 * that deterministically synthesizes subtle royalty-free UI/transition sound effects
 * into a 44.1kHz 16-bit mono WAV file using pure sine/triangle waves and exponential envelopes.
 * Enabled optionally via `--sfx` when rendering MP4 locally.
 */
export function buildSynthSfxScript(
  cues: readonly SfxCue[],
  fps: number,
  totalFrames: number
): string {
  const safeFps = Math.max(1, Math.round(fps));
  const safeFrames = Math.max(1, Math.round(totalFrames));
  const serializedCues = JSON.stringify(cues, null, 2);

  return `#!/usr/bin/env node
// Zero-copyright deterministic UI & transition SFX synthesizer (MIT License)
// Generates a 44.1kHz 16-bit PCM mono WAV track synced to storyboard frames.
// Usage: node scripts/synth-sfx.mjs [output-wav-path]

import fs from "node:fs";
import path from "node:path";

const SAMPLE_RATE = 44100;
const FPS = ${safeFps};
const TOTAL_FRAMES = ${safeFrames};
const CUES = ${serializedCues};

function mixCue(samples, cue) {
  const startSample = Math.max(0, Math.floor((cue.frame / FPS) * SAMPLE_RATE));
  const gain = typeof cue.gain === "number" ? cue.gain : 0.24;

  if (cue.kind === "tap" || cue.kind === "tick") {
    const dur = cue.kind === "tick" ? 0.032 : 0.055;
    const freq = cue.freqHz ?? (cue.kind === "tick" ? 1320 : 880);
    const len = Math.floor(dur * SAMPLE_RATE);
    for (let i = 0; i < len && startSample + i < samples.length; i += 1) {
      const t = i / SAMPLE_RATE;
      const env = Math.exp(-t * (cue.kind === "tick" ? 95 : 58));
      const tone = Math.sin(2 * Math.PI * (freq - t * 2400) * t);
      samples[startSample + i] += tone * env * gain;
    }
    return;
  }

  if (cue.kind === "chime") {
    const dur = 0.28;
    const base = cue.freqHz ?? 523.25;
    const len = Math.floor(dur * SAMPLE_RATE);
    for (let i = 0; i < len && startSample + i < samples.length; i += 1) {
      const t = i / SAMPLE_RATE;
      const attack = Math.min(1, t / 0.008);
      const env = attack * Math.exp(-t * 11);
      const tone =
        0.65 * Math.sin(2 * Math.PI * base * t) +
        0.35 * Math.sin(2 * Math.PI * base * 1.5 * t);
      samples[startSample + i] += tone * env * gain;
    }
    return;
  }

  if (cue.kind === "impact") {
    const dur = 0.22;
    const freq = cue.freqHz ?? 140;
    const len = Math.floor(dur * SAMPLE_RATE);
    for (let i = 0; i < len && startSample + i < samples.length; i += 1) {
      const t = i / SAMPLE_RATE;
      const env = Math.exp(-t * 18);
      const sweep = freq * Math.exp(-t * 7);
      const tone = Math.sin(2 * Math.PI * sweep * t);
      samples[startSample + i] += tone * env * gain * 1.15;
    }
    return;
  }

  // Default: soft deterministic harmonic whoosh
  const dur = 0.24;
  const freq = cue.freqHz ?? 260;
  const len = Math.floor(dur * SAMPLE_RATE);
  for (let i = 0; i < len && startSample + i < samples.length; i += 1) {
    const t = i / SAMPLE_RATE;
    const p = t / dur;
    const env = Math.sin(Math.PI * p) * Math.exp(-p * 1.4);
    const sweep = freq + p * 220;
    const tone =
      0.5 * Math.sin(2 * Math.PI * sweep * t) +
      0.25 * Math.sin(2 * Math.PI * sweep * 1.498 * t) +
      0.15 * Math.sin(2 * Math.PI * sweep * 2.01 * t);
    samples[startSample + i] += tone * env * gain * 0.7;
  }
}

function encodeWavMono16(floatSamples, sampleRate) {
  const dataBytes = floatSamples.length * 2;
  const buffer = Buffer.alloc(44 + dataBytes);
  buffer.write("RIFF", 0);
  buffer.writeUInt32LE(36 + dataBytes, 4);
  buffer.write("WAVE", 8);
  buffer.write("fmt ", 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20); // PCM
  buffer.writeUInt16LE(1, 22); // Mono
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(sampleRate * 2, 28);
  buffer.writeUInt16LE(2, 32);
  buffer.writeUInt16LE(16, 34);
  buffer.write("data", 36);
  buffer.writeUInt32LE(dataBytes, 40);

  for (let i = 0; i < floatSamples.length; i += 1) {
    const clamped = Math.max(-1, Math.min(1, floatSamples[i]));
    buffer.writeInt16LE(Math.round(clamped * 32767), 44 + i * 2);
  }
  return buffer;
}

export function generateSfxWav(outputPath) {
  const durationSec = TOTAL_FRAMES / FPS;
  const totalSamples = Math.ceil(durationSec * SAMPLE_RATE);
  const samples = new Float32Array(totalSamples);
  for (const cue of CUES) {
    mixCue(samples, cue);
  }
  const wav = encodeWavMono16(samples, SAMPLE_RATE);
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, wav);
  return outputPath;
}

const isDirectRun =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname.replace(/^\\/([A-Za-z]:)/, "$1"));

if (isDirectRun) {
  const out = path.resolve(process.argv[2] || "dist/sfx-track.wav");
  generateSfxWav(out);
  console.log(\`[sfx] Synthesized \${CUES.length} cues -> \${out}\`);
}
`;
}
