import { readFileSync, writeFileSync, mkdirSync, renameSync } from "node:fs";
import { join } from "node:path";

function fail(message: string): never {
  console.error("error: " + message);
  process.exit(1);
}

const botDir: string = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const inputPath: string = join(botDir, "POSTS.json");
const outputPath: string = join(outputDir, "POSTS.json");

let raw: Buffer;
try {
  raw = readFileSync(inputPath);
} catch {
  fail("cannot read POSTS.json from " + inputPath);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw.toString("utf8"));
} catch {
  fail("POSTS.json is not valid JSON");
}

if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
  fail("POSTS.json must contain a JSON object");
}

const record = parsed as Record<string, unknown>;
const posts: unknown = record.posts;

if (!Array.isArray(posts)) {
  fail('"posts" must be an array');
}
if (posts.length < 1 || posts.length > 4) {
  fail('"posts" must contain between 1 and 4 items');
}

const pattern = /^https:\/\/x\.com\/([A-Za-z0-9_]+)\/status\/([0-9]{10,})$/;
let sharedHandle: string | null = null;

for (let i = 0; i < posts.length; i++) {
  const item: unknown = posts[i];
  if (typeof item !== "string") {
    fail("posts[" + i + "] must be a string");
  }
  const match = pattern.exec(item);
  if (match === null) {
    fail("posts[" + i + "] is not a valid X status URL: " + item);
  }
  const handle: string = match[1];
  if (sharedHandle === null) {
    sharedHandle = handle;
  } else if (handle !== sharedHandle) {
    fail("all posts must share one handle");
  }
}

mkdirSync(outputDir, { recursive: true });
const tempPath: string = join(outputDir, ".POSTS.json.tmp");
writeFileSync(tempPath, raw);
renameSync(tempPath, outputPath);

let written: Buffer;
try {
  written = readFileSync(outputPath);
} catch {
  fail("cannot read back written file " + outputPath);
}
if (!written.equals(raw)) {
  fail("written file does not match input bytes");
}
console.log("wrote " + outputPath);
