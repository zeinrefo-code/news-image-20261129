// main.ts — deliver the 29 November 2026 front page to the grader.
//
// The entry is a single picture, entry.png: a broadsheet front page that
// sums up the world news of Sunday 29 November 2026, led by the school
// explosion in Kunar, Afghanistan. This program copies that picture,
// byte for byte, to <output>/entry.png and proves the copy is intact
// before it reports success. The artwork ships inside this repository,
// so the program needs no network and no other file.
//
// Run it:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Or just check the artwork without writing anything:
//   node main.ts --check

import { createHash } from "node:crypto";
import { copyFile, mkdir, readFile, stat } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY_FILE = "entry.png";

// The bounty caps the delivered picture at one mebibyte.
const SIZE_LIMIT = 1024 * 1024;

// The artwork is a square 1024x1024 front page.
const EXPECTED_WIDTH = 1024;
const EXPECTED_HEIGHT = 1024;

// The first eight bytes of every PNG file, in order.
const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

function die(reason: string): never {
  throw new Error(`cannot deliver entry.png: ${reason}`);
}

// Read the width and height out of the PNG's IHDR chunk. The IHDR chunk
// starts at byte 8 (4 bytes length + 4 bytes type "IHDR"), and its first
// eight bytes of data are the width and height, big-endian, 4 bytes each.
function readDimensions(bytes: Buffer): { width: number; height: number } {
  if (bytes.length < 24) {
    die("file is too short to hold a PNG header");
  }
  const chunkType = bytes.subarray(12, 16).toString("ascii");
  if (chunkType !== "IHDR") {
    die(`first PNG chunk is ${chunkType}, expected IHDR`);
  }
  return {
    width: bytes.readUInt32BE(16),
    height: bytes.readUInt32BE(20),
  };
}

function checkArtwork(bytes: Buffer): { width: number; height: number } {
  if (bytes.length === 0) {
    die("artwork file is empty");
  }
  if (bytes.length > SIZE_LIMIT) {
    die(
      `artwork is ${bytes.length} bytes, over the ${SIZE_LIMIT} byte limit`,
    );
  }
  for (let i = 0; i < PNG_SIGNATURE.length; i++) {
    if (bytes[i] !== PNG_SIGNATURE[i]) {
      die("artwork does not begin with the PNG signature bytes");
    }
  }
  const { width, height } = readDimensions(bytes);
  if (width !== EXPECTED_WIDTH || height !== EXPECTED_HEIGHT) {
    die(
      `artwork is ${width}x${height}, expected ` +
        `${EXPECTED_WIDTH}x${EXPECTED_HEIGHT}`,
    );
  }
  return { width, height };
}

// The grader tells us where the picture goes through MAKEFUN_OUTPUT_DIR.
// Without it, the picture lands in ./output beside this repository.
function destinationDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv.trim() !== "") {
    return resolve(fromEnv);
  }
  return resolve("output");
}

function sha256(bytes: Buffer): string {
  return createHash("sha256").update(bytes).digest("hex");
}

async function run(): Promise<void> {
  const here = dirname(fileURLToPath(import.meta.url));
  const source = join(here, ENTRY_FILE);

  let info;
  try {
    info = await stat(source);
  } catch {
    die(`artwork not found at ${source}`);
  }
  if (!info.isFile()) {
    die(`${source} is not a file`);
  }

  const bytes = await readFile(source);
  const { width, height } = checkArtwork(bytes);
  const digest = sha256(bytes);

  const targetDir = destinationDir();
  const target = join(targetDir, ENTRY_FILE);

  if (process.argv.includes("--check")) {
    console.log(
      `check ok: ${ENTRY_FILE} is a valid ${width}x${height} PNG ` +
        `of ${bytes.length} bytes (sha256 ${digest}); a real run ` +
        `would copy it to ${target}`,
    );
    return;
  }

  await mkdir(targetDir, { recursive: true });
  await copyFile(source, target);

  // Prove the delivered copy is the same picture: same size, same
  // dimensions, same hash.
  const delivered = await readFile(target);
  if (delivered.length !== bytes.length) {
    die(
      `delivered copy is ${delivered.length} bytes, ` +
        `expected ${bytes.length}`,
    );
  }
  const deliveredSize = readDimensions(delivered);
  if (
    deliveredSize.width !== width ||
    deliveredSize.height !== height
  ) {
    die(
      `delivered copy is ${deliveredSize.width}x${deliveredSize.height}, ` +
        `expected ${width}x${height}`,
    );
  }
  if (sha256(delivered) !== digest) {
    die("delivered copy differs from the artwork (sha256 mismatch)");
  }

  console.log(
    `delivered ${ENTRY_FILE} (${width}x${height}, ${bytes.length} bytes) ` +
      `to ${target}`,
  );
  console.log(`sha256 ${digest} — copy verified byte-identical`);
}

try {
  await run();
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(message);
  process.exit(1);
}
