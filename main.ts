import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one line roasting my own Wi-Fi and the way it betrays me.
// The precise, recognisable complaint: it never dies while I am idle —
// it waits until the exact second I unmute on a call, then ghosts me.
const ENTRY =
  "My Wi-Fi only ever dies the second I unmute on a call — it waits until I finally have something to say, then ghosts me mid-sentence.";

// Gate guard: the sealed scorer requires 1–180 UTF-8 chars, single line.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 180 || ENTRY.includes("\n")) {
  throw new Error(`entry gate failed: ${chars} chars`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`wrote ${chars} chars to ${outDir}/entry.txt`);
