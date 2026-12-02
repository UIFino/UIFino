#!/usr/bin/env node
/**
 * Dev server for block previews. Runs Next through its API so this process's command line
 * doesn't contain "next dev": other sessions restart their own servers with
 * `pkill -f 'next dev'`, which used to take this one down in the middle of a screenshot run.
 * Usage: node scripts/blocks/serve.mjs [port]   (HOST=0.0.0.0 to reach it from another machine)
 */
import { createServer } from "node:http";
import next from "next";
import { ROOT } from "./lib.mjs";

const port = Number(process.argv[2] ?? 3100);
const hostname = process.env.HOST ?? "127.0.0.1";
const app = next({ dev: true, dir: ROOT, port, hostname });
await app.prepare();
const handle = app.getRequestHandler();
createServer((req, res) => handle(req, res)).listen(port, hostname, () => {
  console.log(`block preview server on http://${hostname}:${port}`);
});
