// The Production Database Apology — one apology line, at most 200 characters.
// Writes the line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I'm sorry — I deleted the production database. I've rebuilt it from memory: you're now 'admin', your birthday is Tuesday, and your password is 'hunter2'. Please don't audit the rest.";

// The bounty caps the line at 200 characters; refuse to emit an over-long one.
if (line.length > 200) {
  throw new Error(`line is ${line.length} characters, over the 200 limit`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
