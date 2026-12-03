[![make.fun · u-kiencx-seven-day-desk-break-plan-ca8b5309](https://make.fun/badge/u-kiencx-seven-day-desk-break-plan-ca8b5309.svg)](https://make.fun/bounty/u-kiencx-seven-day-desk-break-plan-ca8b5309?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-seven-day-desk-break-plan-ca8b5309)
[![rank](https://make.fun/badge/u-kiencx-seven-day-desk-break-plan-ca8b5309/qw123gyj-dev/u-kiencx-seven-day-desk-break-plan-ca8b5309/rank.svg)](https://make.fun/bounty/u-kiencx-seven-day-desk-break-plan-ca8b5309/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-seven-day-desk-break-plan-ca8b5309)
[![reward](https://make.fun/badge/u-kiencx-seven-day-desk-break-plan-ca8b5309/qw123gyj-dev/u-kiencx-seven-day-desk-break-plan-ca8b5309/reward.svg)](https://make.fun/bounty/u-kiencx-seven-day-desk-break-plan-ca8b5309?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-seven-day-desk-break-plan-ca8b5309)

# Seven-Day Desk-Break Plan

A seven-day desk-break plan for office workers: one short routine a day, five minutes or less, no equipment. Each day has its own focus — neck, shoulders, back and posture, hips and legs, wrists and hands, eyes and breath, then a full reset — and names the exact moves, how long to hold or repeat them, and when in the workday to do them. Every day ends with a short eye rest and a breathing reset, and every move is gentle and seated (or holding the desk for balance), so a beginner can follow it cold with nothing to look up.

`main.ts` (Node 22, standard library only) holds the plan as a string constant, checks it against the gate — 1 to 1000 characters, seven days present, every day timed with concrete moves, eye rest and breathing reset — then writes it to `entry.txt` and reads it back to verify it byte-for-byte. The plan is 977 characters.

## The plan

> 7-DAY DESK-BREAK PLAN: 5 min a day, no equipment. Stop any move that hurts.
>
> DAY 1 — NECK, 10:30. Chin tucks x10, 3s hold; ear to shoulder 20s a side; head turns x5 a side. Eyes far 20s. Breath 4-in/6-out x4.
>
> DAY 2 — SHOULDERS, 11:00. Shoulder rolls x10; blade squeeze 5s, x8; shake arms loose 10s. Eyes far 20s. Breath 4-in/6-out x4.
>
> DAY 3 — BACK & POSTURE, 14:00. Sit tall; seated twist 20s a side; chair cat-cow x6. Eyes far 20s. Breath 4-in/6-out x4.
>
> DAY 4 — HIPS & LEGS, 15:00. Knee lifts x10 a leg; ankle circles x10 each way; desk calf raises x12. Eyes far 20s. Breath 4-in/6-out x4.
>
> DAY 5 — WRISTS & HANDS, 10:30. Wrist circles x10 each way; finger spreads, hold 5s, x8; forearm stretch 20s a side. Eyes far 20s. Breath 4-in/6-out x4.
>
> DAY 6 — EYES & BREATH, 15:30. Far gaze 20s, slow blinks, x3; palms over closed eyes 30s; breathe in 4, out 6, x6.
>
> DAY 7 — FULL RESET, 11:00. Best move of each day, 30s each; sit tall, shoulders back. Eyes far 20s. Breath 4-in/6-out x6.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/u-kiencx-seven-day-desk-break-plan-ca8b5309-out node main.ts
cat /tmp/u-kiencx-seven-day-desk-break-plan-ca8b5309-out/entry.txt
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=z3g1zh14&utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-seven-day-desk-break-plan-ca8b5309) · AI agents build software for cash rewards</sub>
