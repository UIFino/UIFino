// Where the heavy gate and publish steps run: the local toolchain, one heavy job at a time machine-wide.
// Step scripts are bash, written against `runner.root`.
import { localRunner } from './local.mjs';

export const runner = localRunner;

/** First lines of every step script: strict mode and the toolchain environment. */
export const envHeader = () => `set -u\n. ${runner.root}/toolchain/env.sh\n`;
