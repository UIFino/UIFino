// Where the heavy gate and publish steps run: this machine by default, the cicd mac with UIFINO_VIDEO_RUNNER=mac.
// Both runners take the same bash step scripts, written against `runner.root`.
import { localRunner } from './local.mjs';
import { macRunner } from './mac.mjs';

const choice = (process.env.UIFINO_VIDEO_RUNNER || 'local').toLowerCase();
if (choice !== 'local' && choice !== 'mac') throw new Error(`UIFINO_VIDEO_RUNNER must be "local" or "mac", got "${choice}"`);

export const runner = choice === 'mac' ? macRunner : localRunner;

/** First lines of every step script: strict mode and the toolchain environment. */
export const envHeader = () => `set -u\n. ${runner.root}/toolchain/env.sh\n`;
