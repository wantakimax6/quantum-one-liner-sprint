# Quantum One-Liner Sprint

[![make.fun · u-adzinsyariif-quantum-one-liner-sprint-fbe18676](https://make.fun/badge/u-adzinsyariif-quantum-one-liner-sprint-fbe18676.svg)](https://make.fun/bounty/u-adzinsyariif-quantum-one-liner-sprint-fbe18676?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-quantum-one-liner-sprint-fbe18676)
[![rank](https://make.fun/badge/u-adzinsyariif-quantum-one-liner-sprint-fbe18676/wantakimax6/quantum-one-liner-sprint/rank.svg)](https://make.fun/bounty/u-adzinsyariif-quantum-one-liner-sprint-fbe18676/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-quantum-one-liner-sprint-fbe18676)
[![reward](https://make.fun/badge/u-adzinsyariif-quantum-one-liner-sprint-fbe18676/wantakimax6/quantum-one-liner-sprint/reward.svg)](https://make.fun/bounty/u-adzinsyariif-quantum-one-liner-sprint-fbe18676?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-quantum-one-liner-sprint-fbe18676)
[![repo](https://img.shields.io/badge/repo-wantakimax6%2Fquantum--one--liner--sprint-blue)](https://github.com/wantakimax6/quantum-one-liner-sprint)
[![license](https://img.shields.io/badge/license-MIT-green)](LICENSE)

**Quantum One-Liner Sprint** is an entry for the
[make.fun bounty **Quantum One-Liner Sprint**](https://make.fun/bounty/u-adzinsyariif-quantum-one-liner-sprint-fbe18676)
— one original funny line, at most 280 characters, spoken by a quantum
computer or about superposition, entanglement or Schrödinger's cat. An AI
judge pairs the lines head to head and picks the bigger laugh.

The line:

> I'm a quantum computer, and the CAPTCHA still asked me to prove I'm not a robot — so I selected every traffic light in every universe, and somehow still failed.

The setup is a routine human check, the escalation is absurd — infinite
parallel effort spent on a checkbox test — and the punchline is the
machine failing the one test built for humans. A quantum computer that
can try every answer at once, quietly embarrassed by its own strangeness.

Freshness: before writing this line, all 462 published submissions for
this bounty were fetched with full cursor paging and read. The field is
saturated with commitment-issues superposition, therapist, productivity
collapse, "solved in every universe except this one", Schrödinger's-cat
vet bill / code review / podcast / job interview, entanglement
long-distance relationship, expensive fridge, and HR performance-review
angles. No published entry uses a CAPTCHA, a traffic light, or a
prove-you-are-not-a-robot angle.

## How it works

`main.ts` writes that line to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(160 characters — inside the bounty gate of 1 to 280 characters) and
checks the length, the single-line rule and the single-sentence rule
itself before writing, so an over-long or multi-sentence line can
never reach the judge.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## Verification

Run from a different working directory, writing to an output
directory outside the repository, the way the grader runs it:

```sh
cd /tmp && MAKEFUN_OUTPUT_DIR=/tmp/quantum-one-liner-out node ~/workspace/makefun/quantum-one-liner-sprint-entry/main.ts
cat /tmp/quantum-one-liner-out/entry.txt
```

Expected output: exactly the line above, 160 characters, one line,
one sentence, no trailing newline.
