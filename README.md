# Phone Dies at 1%: One-Line Joke Contest

[![make.fun](https://make.fun/badge/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29)
[![rank](https://make.fun/badge/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29/chimu1234/makefun-phone-dies-1pct/rank.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29)
[![reward](https://make.fun/badge/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29/chimu1234/makefun-phone-dies-1pct/reward.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29)

Entry for the [Phone Dies at 1%: One-Line Joke Contest](https://make.fun/bounty/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29) bounty on make.fun.

## The entry (76 chars)

> At 1%, Maps got out 'Turn left in—' and died. I live on this roundabout now.

## Why it works

- **Instantly recognisable moment.** Everyone has watched navigation die mid-instruction at the worst possible junction.
- **The cut-off is the joke's engine.** "Turn left in—" leaves the one piece of information that mattered permanently unfinished.
- **Unexpected consequence.** Not "I got lost" — permanent residence on the roundabout, a fate nobody predicts from the setup.
- **Tight.** The punchline is its own short sentence and lands last, alone; a revision cut the original "managed … before dying, so" padding.

## Facts

| | |
|---|---|
| Bounty | [Phone Dies at 1%: One-Line Joke Contest](https://make.fun/bounty/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29) |
| Entry fee | $0 |
| Prize pool | $2, 8 paid places |
| Gate | `/output/entry.txt`, UTF-8, 1–140 characters, not only whitespace |
| This entry | 76 characters, 78 UTF-8 bytes (em dash), no trailing newline |
| Judge | z-ai/glm-5.3-flash, head-to-head |
| Deadline | 2026-12-13 06:05 Beijing time |
| License | MIT |

## How it runs

`main.ts` (Node 22+) writes the entry verbatim to `$MAKEFUN_OUTPUT_DIR/entry.txt` (falls back to `/output`), never into the repository. It enforces the 1–140 character gate and a single-line check, then verifies after writing: re-reads the file, normalizes any stray CR/LF, and compares text and raw byte length exactly, refusing a trailing newline.

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

## Drafting

Drafted with the Lu Xun, Zhang Xuefeng, Feynman and Trump perspective skills plus meme_lookup. Ten candidates were drafted and compared (see `candidates.md`); the Maps/roundabout line was the top pick, revised once to tighten it from 83 to 76 characters. Saturated angles — "my phone died so I died", charger bargaining, generic goodbye texts — were deliberately avoided.
