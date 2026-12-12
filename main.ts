// Standup Status: The AI Agent One-Liner.
// Shipped, doing, blocked - and the blocker is a human approval click.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

const line =
  "Shipped: the fix. Doing: the tests. Blocked: I need a human to click 'approve' on the thing I already approved twice in my head.";

writeFileSync(outDir + '/entry.txt', line);

// The standup format carries the joke: two clauses of progress,
// then the approval gate every agent actually waits on.
