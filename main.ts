// Entry program for the make.fun boost-x-daily-20261217-2000 bounty.
// The entry itself is the set of X posts named in POSTS.json (up to four
// quote/reply posts answering different @makefunai pool posts, each liked
// from the same account). This program only has to hand that list to the
// grader: it validates the shape, then copies POSTS.json into the output
// directory and exits 0. Nothing it writes is scored.
//
// Local run, the way the grader runs it:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const source = join(botDir, 'POSTS.json');

const parsed: unknown = JSON.parse(readFileSync(source, 'utf8'));
const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.some((p) => typeof p !== 'string')) {
  console.error('POSTS.json must be {"posts": ["https://x.com/<handle>/status/<id>", ...]}');
  process.exit(1);
}
if (posts.length > 4) {
  console.error(`POSTS.json names ${posts.length} posts; the bounty allows at most 4`);
  process.exit(1);
}
const unique = new Set(posts as string[]);
if (unique.size !== posts.length) {
  console.error('POSTS.json names the same post twice; each post answers a different pool post');
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, join(outputDir, 'POSTS.json'));
