import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The funniest one-line review of my own Monday.
const LINE =
  "Monday: 7 a.m. standup, 47 unread emails, and my motivation filing for annual leave before my first coffee. One star.";

const OUT = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUT, LINE, "utf8");

// Read-back verification: strict UTF-8, one line, 1-200 chars, not only whitespace.
const raw = readFileSync(OUT);
const back = new TextDecoder("utf-8", { fatal: true }).decode(raw);
if (back !== LINE) {
  throw new Error("entry.txt does not match the intended line byte for byte");
}
const chars = [...back].length;
if (back !== back.trim()) {
  throw new Error("entry.txt has leading or trailing whitespace");
}
if (back.includes("\n") || chars < 1 || chars > 200 || back.trim().length === 0) {
  throw new Error(`entry.txt failed verification: ${chars} chars`);
}
