// News-image entry for Saturday 28 November 2026 ("The Saturday Globe").
// The program copies the cover image drawn for this competition (entry.png,
// beside this file) to /output/entry.png. Node 22, standard library only,
// no network, deterministic: the same bytes on every run.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const src = join(here, 'entry.png');
copyFileSync(src, join(outDir, 'entry.png'));

// The gate's limits, checked here so a local run shows a problem early: at
// most 1 MiB and 1024 by 1024 pixels. The gate re-checks the whole file
// itself, so passing here is no promise — it only catches a bad local copy.
const bytes = readFileSync(src);
const pngSig = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
if (!pngSig.every((v, i) => bytes[i] === v)) console.error('main.ts: entry.png is not a PNG');
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (bytes.length > 1048576) console.error(`main.ts: entry.png is ${bytes.length} bytes (max 1048576)`);
if (width > 1024 || height > 1024) console.error(`main.ts: entry.png is ${width}x${height} (max 1024x1024)`);
