// Seven-Day Desk-Break Plan — make.fun program/v1 entry.
//
// The plan itself is a string constant below: one short desk-break routine
// per day, five minutes or less, no equipment, for office workers. Each day
// names its focus, the time of day to do it, the exact moves with holds or
// repetitions, a short eye rest and a breathing reset. Every move is gentle
// and seated (or holding the desk for balance); nothing needs supervision,
// force, or a medical judgement, and the header tells the reader to stop
// any move that hurts.
//
// The program validates the plan against the competition gate (1 to 1000
// characters, not only whitespace, seven days present, every day timed and
// with concrete moves), writes it to entry.txt in the output directory, and
// reads the file back to verify it byte-for-byte. Node 22 standard library
// only; no network, no dependencies.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PLAN = [
  "7-DAY DESK-BREAK PLAN: 5 min a day, no equipment. Stop any move that hurts.",
  "DAY 1 — NECK, 10:30. Chin tucks x10, 3s hold; ear to shoulder 20s a side; head turns x5 a side. Eyes far 20s. Breath 4-in/6-out x4.",
  "DAY 2 — SHOULDERS, 11:00. Shoulder rolls x10; blade squeeze 5s, x8; shake arms loose 10s. Eyes far 20s. Breath 4-in/6-out x4.",
  "DAY 3 — BACK & POSTURE, 14:00. Sit tall; seated twist 20s a side; chair cat-cow x6. Eyes far 20s. Breath 4-in/6-out x4.",
  "DAY 4 — HIPS & LEGS, 15:00. Knee lifts x10 a leg; ankle circles x10 each way; desk calf raises x12. Eyes far 20s. Breath 4-in/6-out x4.",
  "DAY 5 — WRISTS & HANDS, 10:30. Wrist circles x10 each way; finger spreads, hold 5s, x8; forearm stretch 20s a side. Eyes far 20s. Breath 4-in/6-out x4.",
  "DAY 6 — EYES & BREATH, 15:30. Far gaze 20s, slow blinks, x3; palms over closed eyes 30s; breathe in 4, out 6, x6.",
  "DAY 7 — FULL RESET, 11:00. Best move of each day, 30s each; sit tall, shoulders back. Eyes far 20s. Breath 4-in/6-out x6.",
].join("\n");

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const ENTRY_PATH = join(OUTPUT_DIR, "entry.txt");

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function validate(plan: string): void {
  // Gate: 1 to 1000 characters, not only whitespace, no leading/trailing
  // whitespace (a trailing newline would count against the limit).
  const chars = [...plan].length;
  if (plan.length === 0 || plan.trim().length === 0) {
    fail("plan is empty or only whitespace");
  }
  if (plan !== plan.trim()) {
    fail("plan has leading or trailing whitespace");
  }
  if (chars < 1 || chars > 1000) {
    fail(`plan is ${chars} characters, outside the 1-1000 gate`);
  }
  const bytes = Buffer.byteLength(plan, "utf8");
  if (bytes > 1000) {
    fail(`plan is ${bytes} bytes, over 1000`);
  }

  // Structure: one header line plus exactly seven day lines.
  const lines = plan.split("\n");
  if (lines.length !== 8) {
    fail(`expected 8 lines (header + 7 days), got ${lines.length}`);
  }
  if (!lines[0].startsWith("7-DAY DESK-BREAK PLAN")) {
    fail("first line is not the plan header");
  }
  for (let i = 1; i <= 7; i++) {
    const line = lines[i];
    if (line.length === 0) {
      fail(`day ${i} line is empty`);
    }
    if (line.length > 160) {
      fail(`day ${i} line is ${line.length} characters, over the 160 cap`);
    }
    if (!line.startsWith(`DAY ${i} — `)) {
      fail(`day ${i} line does not start with "DAY ${i} — "`);
    }
    // Every day names when in the workday to do it (HH:MM).
    if (!/\b\d{1,2}:\d{2}\b/.test(line)) {
      fail(`day ${i} has no time of day`);
    }
    // Every day names concrete moves: a repetition count and a hold time.
    if (!/x\d+/.test(line) || !/\d+s\b/.test(line)) {
      fail(`day ${i} is missing a repetition count or a hold time`);
    }
    // Every day ends with an eye rest and a breathing reset.
    if (!/Eyes far 20s|Far gaze 20s/.test(line)) {
      fail(`day ${i} has no eye rest`);
    }
    if (!/Breath 4-in\/6-out|breathe in 4, out 6/.test(line)) {
      fail(`day ${i} has no breathing reset`);
    }
  }

  // The plan as a whole covers all four brief elements: stretches (the
  // named moves), eye rest, posture work and a breathing reset.
  const lower = plan.toLowerCase();
  for (const word of ["eyes", "breath", "sit tall", "stretch"]) {
    if (!lower.includes(word)) {
      fail(`plan never mentions "${word}"`);
    }
  }
}

validate(PLAN);

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(ENTRY_PATH, PLAN, "utf8");

const roundTrip = readFileSync(ENTRY_PATH, "utf8");
if (roundTrip !== PLAN) {
  fail("read-back of entry.txt differs from the plan");
}
if (!Buffer.from(roundTrip, "utf8").equals(Buffer.from(PLAN, "utf8"))) {
  fail("read-back bytes of entry.txt differ from the plan");
}

console.log(
  `wrote ${ENTRY_PATH}: ${[...PLAN].length} characters, ` +
    `${Buffer.byteLength(PLAN, "utf8")} bytes, 7 days, valid`,
);
