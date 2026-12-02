#!/usr/bin/env node
/**
 * Dev server for block previews on the cicd mac. Runs Next through its API so this process's
 * command line doesn't contain "next dev": other sessions restart their own servers with
 * `pkill -f 'next dev'`, which used to take this one down in the middle of a screenshot run.
 * Usage: node scripts/blocks/serve.mjs [port]
 */
import { createServer } from "node:http";
import next from "next";
import { ROOT } from "./lib.mjs";

const port = Number(process.argv[2] ?? 3100);
const app = next({ dev: true, dir: ROOT, port, hostname: "0.0.0.0" });
await app.prepare();
const handle = app.getRequestHandler();
createServer((req, res) => handle(req, res)).listen(port, "0.0.0.0", () => {
  console.log(`block preview server on :${port}`);
});
