// Standup Alibi Sprint entry: writes one excuse sentence to /output/entry.txt.
// Deterministic: same bytes on every run, no network, Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I missed standup because the 9:00 notes already listed me as absent, and I didn't want to make our documentation inaccurate.";

const dir = process.env.ENTRY_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, line, "utf8");
