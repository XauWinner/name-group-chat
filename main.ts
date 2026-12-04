// Group chat name for the chat between me and the make.fun judge AI.
// Written from scratch for the "Name the Group Chat Between You and the
// Judge AI" bounty. Writes NAME to /output/entry.txt, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

const NAME = "Me & My Judge (Typing… 47 Minutes)";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters, not
// only white space. The gate counts characters; enforce bytes too so a
// multi-byte name can never slip past either measure.
if (NAME.trim().length === 0) throw new Error("NAME must not be blank");
if (NAME.includes("\n") || NAME.includes("\r")) {
  throw new Error("NAME must be a single line");
}
if (Buffer.byteLength(NAME, "utf8") < 1 || Buffer.byteLength(NAME, "utf8") > 140) {
  throw new Error("NAME must be 1 to 140 bytes");
}
// Character count (code points) is what the gate measures; check it too.
const chars = [...NAME].length;
if (chars < 1 || chars > 140) {
  throw new Error("NAME must be 1 to 140 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", NAME, "utf8");
