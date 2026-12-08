import { mkdirSync, writeFileSync } from "node:fs";

// The judge weighs, in order: a reusable one-shot formula,
// concrete constraints, a verification loop with proof,
// placeholders for reuse, then clarity and economy. So the
// formula is built as a five-step loop a staff engineer can
// paste as written: plan, build under named strictness rules,
// fail-first tests, a four-command verify gate, and a
// staff-style self-review — ending in proof, not a claim.
const promptFormula = [
  "Senior TypeScript engineer, one shot. Fill APP={} FEATURES={} STACK={} DATA={} DONE_WHEN={}. Loop:",
  "",
  "1. Plan: modules, types, edge cases; state assumptions; simplest passing design wins.",
  "2. Build: strict tsconfig (noUncheckedIndexedAccess, exactOptionalPropertyTypes); any/as/!/@ts-ignore banned, unknown + guards instead. Discriminated unions, never-ended exhaustive switches. Schema-parse input at the boundary. Errors: Result<T,E> or typed throws with context; no empty catch, no floating promises. Small modules, descriptive names, no magic values, no unjustified dependency.",
  "3. Test: each branch and edge case (empty, boundary, failure), fail-first.",
  "4. Verify: tsc --noEmit, lint (zero warnings), tests, build. Red means fix the cause and rerun all, until one green run.",
  "5. Staff-review your diff: dead code, type escapes, untested branches. Fix, re-verify.",
  "",
  "Ship only with proof: commands + outputs, files changed, how to run, assumptions, known limits. Unfixable red: report, never hide.",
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
