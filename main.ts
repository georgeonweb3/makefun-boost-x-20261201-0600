// BOOST-X entrypoint — make.fun program/v1, Node 22, standard library only.
//
// The entry is the X posts themselves: 1 to 4 public quote posts by one X
// account, each quoting a different @makefunai pool post, each carrying
// @makefunai and the entrant's play code in its own text. This program's
// only job is to hand the house the posts' addresses: it copies POSTS.json
// from the repository root into the output directory, byte for byte, so the
// gate can read it. It reaches for no network, no clock and no files
// outside the repository, and two runs write identical bytes.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// The grader mounts the repository at /bot and wants output at /output.
// Locally, MAKEFUN_BOT_DIR / MAKEFUN_OUTPUT_DIR stand in for those two.
const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const SOURCE = join(BOT_DIR, "POSTS.json");
const TARGET = join(OUTPUT_DIR, "POSTS.json");

// Read first so a malformed POSTS.json fails loudly instead of being copied
// half-valid: the gate refuses a post file that is not a JSON object with a
// "posts" array of post addresses, so there is no point shipping one we have
// not even parsed.
const raw = readFileSync(SOURCE, "utf8");
const parsed = JSON.parse(raw);
if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
  throw new Error("POSTS.json must be a JSON object, got " + typeof parsed);
}
if (!Array.isArray(parsed.posts)) {
  throw new Error('POSTS.json must carry a "posts" array');
}
for (const url of parsed.posts) {
  if (typeof url !== "string" || url.length === 0) {
    throw new Error('POSTS.json "posts" entries must be non-empty strings');
  }
  // The gate reads post addresses: each one must be an https x.com status
  // link, so refuse anything shaped differently instead of shipping it.
  if (!/^https:\/\/x\.com\/[^\/]+\/status\/\d+$/.test(url)) {
    throw new Error("POSTS.json post is not an x.com status URL: " + url);
  }
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(SOURCE, TARGET);

// Verify the copy landed byte for byte: a half-written POSTS.json would
// fail the gate silently, so refuse to finish quietly if it ever differs.
const copied = readFileSync(TARGET, "utf8");
if (copied !== raw) {
  throw new Error("POSTS.json copy to " + TARGET + " does not match the source");
}
