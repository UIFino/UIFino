import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

const ENCRYPTED_MAGIC = '%TSD-Header-';

/**
 * Reads a text file as UTF-8 with LF line endings.
 * On the authoring workstation a transparent disk-encryption tool encrypts some files that
 * other processes (notably git checkouts) write; Node then sees ciphertext. When that happens
 * the file is decrypted in place with the workstation's `jiemi.exe` and read again.
 */
export function readText(path) {
  let buf = readFileSync(path);
  if (buf.subarray(0, ENCRYPTED_MAGIC.length).toString('latin1') === ENCRYPTED_MAGIC) {
    const r = spawnSync('jiemi.exe', [path], { stdio: 'ignore', windowsHide: true });
    if (r.status !== 0) throw new Error(`${path} is encrypted on disk and jiemi.exe could not decrypt it`);
    buf = readFileSync(path);
  }
  return buf.toString('utf8').replace(/\r\n/g, '\n');
}
