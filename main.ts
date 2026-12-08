// One-Shot TypeScript Prompt Formula — Ship It Once, Ship It Right
// Entry program: writes the prompt formula text to /output/entry.txt.
// Deterministic: fixed text, no network, no clock, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `You are a senior TypeScript engineer. Build [APP] for [USERS] on [STACK] in one pass - no second shot.
RULES: strict mode on; never any, unknown-cast, @ts-ignore, @ts-expect-error, or non-null assertion. Validate unknown input at the boundary (zod); exhaustive switch on unions. Every error is a typed Result<T, AppError>; no silent catch, no empty catch, no console.log shipped. Pure functions first; no global mutable state.
TESTS: vitest, >=90% branch coverage; one test per happy path, edge case, and failure case. A test that never fails is deleted.
GATES (all must pass, no exceptions): tsc --noEmit, eslint --max-warnings 0, vitest run, npm run build, prettier --check. A red gate is a fire alarm, not a suggestion - stop, fix, rerun from the top.
PROOF: paste the gate receipt - gate, command, result - then smoke-run [FEATURES] for 60s. Only then write SHIPPED.
VARIANTS: API -> [endpoints, schemas]; UI -> [screens, states]; CLI -> [commands, flags].
One pass. Zero bugs. Proof attached.`;

// The gate: entry.txt must be UTF-8 text of 1 to 1000 characters.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 1000 || ENTRY.trim().length === 0) {
  console.error(`gate fail: entry is ${chars} chars`);
  process.exit(1);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt: ${chars} chars, ${Buffer.byteLength(ENTRY, "utf8")} bytes`);
