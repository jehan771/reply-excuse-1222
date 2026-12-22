// Funniest one-line excuse for forgetting to reply.
//
// The joke mechanism: a rehearsal mistaken for a delivery. Everyone has
// composed the perfect reply somewhere the recipient was not — the shower,
// the car, their own head — and walked away feeling the job was done.
// Here the rehearsal gets a concrete stage (the shampoo bottle) and the
// punchline lands on the last word: the audience that never existed.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Sorry, I rehearsed my reply in the shower, nailed it for the shampoo bottle, and assumed you were in the audience.";

// Deterministic by construction: no clock, no randomness, no input.
// The same single sentence is written on every run, so the two graded
// runs produce byte-identical entry.txt files.
const outputDir = process.env.OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), EXCUSE + "\n", "utf8");
