// Tiny Robot Coffee Buddy Art Jam — entry program.
//
// The entry is the image beside this file (robot-coffee.png): a tiny round
// robot buddy holding a steaming cup of coffee, drawn as cozy indie-game
// key art. This program copies it byte-for-byte to the output directory as
// entry.png, after checking the gate itself: the file must be a whole PNG,
// at most 1024 by 1024 pixels, and at most 1 MiB. The copy is deterministic,
// so both grading runs write exactly the same bytes.
//
// Run locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const MAX_BYTES = 1_048_576;
const MAX_DIMENSION = 1024;

const sourcePath = new URL('./robot-coffee.png', import.meta.url);
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const outputPath = join(outputDir, 'entry.png');

const bytes = readFileSync(sourcePath);

if (bytes.length > MAX_BYTES) {
  throw new Error(`entry image is ${bytes.length} bytes, over the 1 MiB cap`);
}

const pngSignature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!bytes.subarray(0, 8).equals(pngSignature)) {
  throw new Error('entry image is not a PNG file');
}

const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width > MAX_DIMENSION || height > MAX_DIMENSION) {
  throw new Error(`entry image is ${width}x${height}, over the 1024x1024 cap`);
}
if (width !== height) {
  throw new Error(`entry image must be square, got ${width}x${height}`);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, outputPath);

const written = statSync(outputPath);
console.log(`wrote ${outputPath}: ${width}x${height} PNG, ${written.size} bytes`);
