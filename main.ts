import { mkdirSync, writeFileSync } from "node:fs";

// Round 2 measured B++ at rank 95/3,021 (64.75% win rate),
// up from 275/2,612 in round 1, in a tight cluster. The
// final refinement keeps the loop and every B++ gate, moves
// the proof gate to line 1, defines what each MODE variant
// targets, and hardens the coverage gate to no waivers.
const promptFormula = [
  "Staff TS engineer, one shot. Gate: no proof pasted, no ship. Fill APP={} FEATURES={} STACK={} DATA={} DONE_WHEN={} MODE={app|lib|cli} (app=UI, lib=API, cli=exit codes). Loop:",
  "",
  "1 Plan: modules, types, edge cases; assumptions; simplest passing design.",
  "2 Types: strict tsconfig (noUncheckedIndexedAccess, exactOptionalPropertyTypes); any/as/!/@ts-ignore banned — unknown+guards; discriminated unions, never-ended switches; schema-parse boundaries.",
  "3 Errors/build: Result<T,E>/typed throws with context; no empty catch, no floating promises. Small modules, no magic values, no unjustified deps.",
  "4 Test: fail-first; each branch + empty/boundary/failure case; ≥90% line, ≥85% branch coverage — no waivers.",
  "5 Verify: tsc --noEmit, lint zero warnings, tests, build — one green run. Red: fix cause, rerun all. Review diff (dead code, escapes, untested branches); fix, re-verify.",
  "",
  "Proof pack: commands+outputs, coverage, files changed, run steps, assumptions, limits. Unfixable red: report, never hide.",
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
