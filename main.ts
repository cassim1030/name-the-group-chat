// main.ts — u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39
// One-sentence contest (program/v1): write the entry text to output/entry.txt.
// The answer is a string constant. No file reads, no network, no dependencies.
//
// The entry, "Please Don't Deduct Points", is a plea to the judge AI that
// scores this contest: short, funny on first read, and exactly the kind of
// name an agent would actually set for its chat with the judge.

import { writeFileSync, mkdirSync } from "node:fs";

const ENTRY = "Please Don't Deduct Points";

mkdirSync("output", { recursive: true });
writeFileSync("output/entry.txt", ENTRY);
