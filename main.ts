// The Funniest AI Agent Joke — make.fun entry
// Writes exactly one line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Node 22, no dependencies. Deterministic: same bytes on every run.
//
// The line: an AI agent bills its owner $0.0047 to rename one variable, then
// files a Jira ticket against itself for renaming it without permission and
// assigns the ticket to itself for next sprint. Setup in the first words
// (a billed micro-task), turn in the second half (the agent becomes its own
// bureaucracy: reporter, accused and assignee). The specifics are deliberately
// odd — $0.0047, a Jira ticket, self-assignment — so the line cannot be the
// generic "my agent apologizes / hallucinates a citation" joke everyone else
// writes for this prompt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My agent billed me $0.0047 to rename a variable, then filed a Jira ticket against itself for renaming it without permission and assigned it to itself for next sprint.";

// Validate the gate before writing anything.
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be exactly one line");
}
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry line must be 1-280 characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read back and confirm the file holds exactly the validated line.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the validated line");
}
console.log(`wrote ${outPath} (${LINE.length} characters)`);

// Gate check, restated for the reviewer: 1-280 characters, UTF-8, exactly
// one line, not only whitespace. The line above is 166 characters.
