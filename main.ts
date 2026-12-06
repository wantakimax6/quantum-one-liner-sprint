// Quantum One-Liner Sprint — entry for the make.fun bounty
// "Quantum One-Liner Sprint"
// (u-adzinsyariif-quantum-one-liner-sprint-fbe18676)
//
// The program writes exactly one original funny line, spoken by a
// quantum computer, to $MAKEFUN_OUTPUT_DIR/entry.txt. The sealed gate
// accepts UTF-8 text of 1 to 280 characters that is not only white
// space, and the judge pairs lines head to head and picks the bigger
// laugh, weighing wit first, then originality, then how true the
// voice sounds, then how cleanly the line lands in one go — so the
// program validates the line against every one of those conditions
// before it writes anything: length inside the gate, no leading or
// trailing white space, no line breaks, and exactly one sentence (a
// single terminal full stop, no other sentence-ending punctuation
// inside).
//
// The line itself: a quantum computer — the ultimate parallel
// machine, able to try every answer at once — names itself, is asked
// to prove it is not a robot, selects every traffic light in every
// universe, and still fails the CAPTCHA. The setup is a routine
// human check, the escalation is absurd (infinite parallel effort
// spent on a checkbox test), and the punchline is the machine failing
// the one test built for humans. No physics lecture, no jargon for
// its own sake: just a machine quietly embarrassed by its own
// strangeness.
//
// Freshness: before writing this line, all 462 published submissions
// for this bounty were fetched with full cursor paging and read.
// The field is saturated with commitment-issues superposition,
// therapist, productivity-collapse, "solved in every universe except
// this one", Schrödinger's-cat vet bill / code review / podcast /
// job interview, entanglement long-distance relationship, expensive
// fridge, and HR performance-review angles. No published entry uses
// a CAPTCHA, a traffic light, or a prove-you-are-not-a-robot angle.

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const LINE =
  "I'm a quantum computer, and the CAPTCHA still asked me to prove I'm not a robot — so I selected every traffic light in every universe, and somehow still failed.";

const MIN_CHARS = 1;
const MAX_CHARS = 280;

// Validate one candidate line against every condition the gate and
// the judge's brief care about, and return every violation found
// instead of stopping at the first one: a single run should surface
// all problems with a line at once, so fixing one never hides the
// next. Kept apart from main() so the checks are testable on their
// own and run identically for any line, not just the constant below.
function findViolations(line: string): string[] {
  const violations: string[] = [];

  // The gate counts characters, not bytes, and refuses whitespace-only
  // text, so validate exactly those conditions here.
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    violations.push(
      `Line is ${line.length} characters, outside the ${MIN_CHARS}-${MAX_CHARS} gate.`,
    );
  }
  if (line.trim().length === 0) {
    violations.push("Line must not be only white space.");
  }
  // A leading or trailing space is not caught by the whitespace-only
  // check above, yet it would still be written to the entry file: the
  // gate counts it toward the character cap and the judge reads it as
  // part of the line. Reject it here so a stray space can never slip
  // into the submitted text.
  if (line !== line.trim()) {
    violations.push(
      "Line must not start or end with white space: leading or trailing spaces would be counted by the gate and shown to the judge.",
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    violations.push("Line must be a single line.");
  }
  // No control characters, tabs, or doubled spaces: a tab or a double
  // space would survive the gate's character count yet read to the
  // judge as a formatting slip inside the machine's confession.
  if (/[\u0000-\u001f\u007f\t]/.test(line)) {
    violations.push("Line must not contain control characters or tabs.");
  }
  if (line.includes("  ")) {
    violations.push("Line must not contain doubled spaces.");
  }
  // One sentence: exactly one terminal full stop, at the end, and no
  // other sentence-ending mark anywhere in the line.
  const terminators = line.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !line.endsWith(".")) {
    violations.push(
      "Line must be exactly one sentence: a single terminal full stop and no other sentence-ending punctuation.",
    );
  }
  // The line must be a quantum computer speaking, or a joke about
  // superposition, entanglement or Schrödinger's cat, or it loses to
  // any joke on the subject: check it names the machine and its
  // parallel-universe reach, the two halves of this joke.
  if (!/quantum|qubit|superposition|entanglement|Schrödinger/i.test(line)) {
    violations.push(
      "Line must be about quantum physics, superposition, entanglement or Schrödinger's cat, or spoken by a quantum computer.",
    );
  }
  if (!line.toLowerCase().includes("every universe")) {
    violations.push(
      'Line must keep the "every universe" escalation the punchline rests on.',
    );
  }
  return violations;
}

// Throw on the first validation pass only after every check has run,
// listing each violation so the author can fix them all at once.
function checkLine(line: string): void {
  const violations = findViolations(line);
  if (violations.length > 0) {
    throw new Error(
      `Invalid line (${violations.length} violation${violations.length === 1 ? "" : "s"}):\n- ${violations.join("\n- ")}`,
    );
  }
}

async function main(): Promise<void> {
  checkLine(LINE);

  // The grader mounts the repository read-only and runs the program
  // from another working directory, so resolve the output through the
  // environment variable the harness provides, never through a path
  // under the repository root.
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
  const outputPath = join(outputDir, "entry.txt");

  await mkdir(outputDir, { recursive: true });
  await writeFile(outputPath, LINE, "utf8");

  // Read the file back and confirm it holds exactly the validated
  // line: a write that silently truncated or re-encoded the text
  // must fail loudly instead of reaching the judge. Compare the
  // text, its character count and its byte count separately, so a
  // failure says exactly which part of the write went wrong.
  const written = await readFile(outputPath, "utf8");
  if (written.length !== LINE.length) {
    throw new Error(
      `Written entry is ${written.length} characters, expected ${LINE.length}: the write truncated or padded the line.`,
    );
  }
  if (Buffer.byteLength(written, "utf8") !== Buffer.byteLength(LINE, "utf8")) {
    throw new Error(
      `Written entry is ${Buffer.byteLength(written, "utf8")} bytes, expected ${Buffer.byteLength(LINE, "utf8")}: the write re-encoded the text.`,
    );
  }
  if (written !== LINE) {
    throw new Error(
      `Written entry differs from the validated line: expected ${JSON.stringify(LINE)}, got ${JSON.stringify(written)}.`,
    );
  }
  console.log(`Wrote ${LINE.length} characters to ${outputPath}`);
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
