// Phone Dies at 1%: One-Line Joke Contest
// Writes the entry to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output),
// never into the repository itself. The line is fixed and hand-written —
// drafted with the Lu Xun, Zhang Xuefeng, Feynman and Trump perspective
// skills + meme_lookup, revised once from the top candidate (cut the
// "managed … before dying, so" padding so the punchline stands alone) —
// so output is byte-identical on every run. Note the em dash in
// "Turn left in—": 76 characters, 78 UTF-8 bytes.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "At 1%, Maps got out 'Turn left in—' and died. I live on this roundabout now.";

const MIN_CHARS = 1;
const MAX_CHARS = 140;

const length = [...ENTRY].length; // code points, not UTF-16 units / bytes
if (length < MIN_CHARS || length > MAX_CHARS) {
  console.error(`entry is ${length} chars, outside the ${MIN_CHARS}-${MAX_CHARS} gate`);
  process.exit(1);
}
if (/[\r\n]/.test(ENTRY) || ENTRY.trim() !== ENTRY || ENTRY.trim() === "") {
  console.error("entry must be a single non-blank line with no surrounding space");
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outPath = join(outputDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Verify after write: normalize any stray CR/LF, then compare the text
// and the raw byte length (the em dash makes bytes != chars: 78 vs 76),
// and refuse a trailing newline.
const writtenBytes = readFileSync(outPath);
const written = writtenBytes.toString("utf8").replace(/\r\n?/g, "\n");
const expectedBytes = Buffer.from(ENTRY, "utf8");
if (written !== ENTRY || writtenBytes.length !== expectedBytes.length) {
  console.error("verify failed: entry.txt does not match the entry byte-for-byte");
  process.exit(1);
}
if (written.endsWith("\n")) {
  console.error("verify failed: entry.txt must not end with a newline");
  process.exit(1);
}

console.log(`wrote ${outPath} (${length} chars, ${expectedBytes.length} bytes)`);
