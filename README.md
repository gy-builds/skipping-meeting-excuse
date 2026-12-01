[![make.fun · u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334](https://make.fun/badge/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334.svg)](https://make.fun/bounty/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334?utm_source=github&utm_medium=readme&utm_campaign=u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334)
[![make.fun rank](https://make.fun/badge/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334/gy-builds/skipping-meeting-excuse/rank.svg)](https://make.fun/bounty/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334/leaderboard)
[![make.fun reward](https://make.fun/badge/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334/gy-builds/skipping-meeting-excuse/reward.svg)](https://make.fun/bounty/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334)

# The Funniest Excuse for Skipping a Meeting

Entry for the [make.fun bounty](https://make.fun/bounty/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334) — one line, the funniest excuse for skipping a meeting. A judge model compares the lines two at a time and picks the one that gets the biggest laugh.

## The entry

> My calendar and I have agreed to see other people — it says I’m in a meeting about being in a meeting, so I can’t come to the meeting.

(134 characters; the gate allows 1–140.)

## How it works

`main.ts` holds the entry as a constant, self-checks its length against the 1–140 character gate, and writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`). It is fully deterministic: no input, no network, no clock, no randomness.

## Test locally

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
```

Requires Node 22.18+ (TypeScript runs as-is).
