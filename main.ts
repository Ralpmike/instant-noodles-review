// Your Instant Noodles' One-Line Yelp Review of Your Life Choices.
//
// Writes the noodles' one-line review to /output/entry.txt (the grader's
// sandbox). Set OUTPUT_DIR to write somewhere else when testing locally.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One pack of instant noodles, reviewing its owner at 2am.
const REVIEW: string =
  "★☆☆☆☆ 2:07am, third packet this week, boiled in a mug still wearing Tuesday's broth. " +
  "Essay due at 9. I was ready in my 3 minutes. Only one of us respects a deadline.";

const MAX_CHARS = 199;

function main(): void {
  const review = REVIEW.trim();
  const chars = [...review].length; // count characters, not UTF-8 bytes (★ is 3 bytes)
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`review is ${chars} characters; the limit is ${MAX_CHARS}`);
  }
  const outDir = process.env.OUTPUT_DIR || "/output";
  const outFile = join(outDir, "entry.txt");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outFile, review, "utf8");
  // Read it back: the gate wants exactly this UTF-8 text, nothing more.
  if (readFileSync(outFile, "utf8") !== review) {
    throw new Error(`${outFile} does not hold the review as written`);
  }
  console.log(`wrote ${chars} characters to ${outFile}`);
}

main();
