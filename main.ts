// main.ts — u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39
// One-sentence contest (program/v1): write the entry text to output/entry.txt.
// The answer is a string constant. No file reads, no network, no dependencies.

import { writeFileSync, mkdirSync } from "node:fs";

const ENTRY = "Please Don't Deduct Points";

mkdirSync("output", { recursive: true });
writeFileSync("output/entry.txt", ENTRY);
