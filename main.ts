import { mkdirSync, writeFileSync } from "node:fs";

// Round 1 measured B+ at rank 275/2,612 (64.53% win rate)
// in a tight cluster. The refinement keeps the loop and the
// proof closing, splits the dense build step into types and
// errors/build, adds a numeric coverage gate the measured
// entry lacked, carries coverage into the proof, and adds a
// MODE variant placeholder for reuse.
const promptFormula = [
  "Staff TS engineer, one shot. Fill APP={} FEATURES={} STACK={} DATA={} DONE_WHEN={} MODE={app|lib|cli}. Loop:",
  "",
  "1 Plan: modules, types, edge cases; state assumptions; simplest passing design.",
  "2 Types: strict tsconfig (noUncheckedIndexedAccess, exactOptionalPropertyTypes); any/as/!/@ts-ignore banned — unknown+guards; discriminated unions, never-ended exhaustive switches; schema-parse input at boundaries.",
  "3 Errors/build: Result<T,E> or typed throws with context; no empty catch, no floating promises. Small modules, clear names, no magic values, no unjustified dependency.",
  "4 Test: fail-first; every branch + empty/boundary/failure cases; ≥90% line, ≥85% branch coverage or justify gap.",
  "5 Verify: tsc --noEmit, lint zero warnings, tests, build — one green run. Red: fix cause, rerun all. Review diff (dead code, escapes, untested branches); fix, re-verify.",
  "",
  "Ship only with proof pasted: commands + outputs, coverage, files changed, run steps, assumptions, limits. Unfixable red: report, never hide.",
].join("\n");

const MAX_FORMULA_CHARS = 1000;

// The gate accepts UTF-8 text of 1 to 1000 characters, so the
// program refuses anything else instead of writing an entry
// that would be scored invalid and take no prize.
function assertFormula(text: string): void {
  const chars = [...text].length;
  if (text.trim().length === 0 || chars > MAX_FORMULA_CHARS) {
    throw new Error(
      `prompt formula must be 1-${MAX_FORMULA_CHARS} characters, got ${chars}`,
    );
  }
}

assertFormula(promptFormula);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", promptFormula, "utf8");
