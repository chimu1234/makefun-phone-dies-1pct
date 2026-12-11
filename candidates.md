# Phone Dies at 1% — candidates (drafting phase, 2026-12-11)

Bounty: https://make.fun/bounty/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29
Gate: one UTF-8 line, 1–140 characters. Judge (z-ai/glm-5.3-flash, head-to-head):
on-topic joke first, instantly recognisable moment, unexpected turn, warm /
self-recognising, tight wording, no padding before the punchline.

Method: four character skills read (Lu Xun: concrete scene → short verdict;
Zhang Xuefeng: misconception → blunt judgment; Feynman: concrete picture →
absurd demotion, short closing line; Trump: exaggeration / verdict energy,
kept warm per judge brief) + meme_lookup checks.
Avoided as saturated in a ~3,400-entry field: "my phone died so I died",
charger-hunt / bargaining-with-the-charger, generic goodbye-text,
life-support / relationship metaphors.

## Candidates (char counts verified)

1. (83) At 1%, Maps managed 'Turn left in—' before dying, so I live on this roundabout now.
2. (87) At 1%, I spent my phone's last breath Googling how long 1% lasts; it answered by dying.
3. (109) 1% lasted forty minutes of scrolling, then died the second I opened Maps — it was saving itself for betrayal.
4. (117) At 1% I closed apps like lifeboats and dimmed the screen to a whisper, then wasted the rest checking it was still 1%.
5. (118) My phone hit 1% waiting for a login code; the code arrived, the phone left, and now my own bank thinks I'm suspicious.
6. (97) At 1% in the checkout queue, I held up my payment code like a man defusing a bomb with wet hands.
7. (104) 1% isn't low battery; it's your phone handing in its resignation and refusing to work the notice period.
8. (108) I treated 1% like science — dimmed it, closed everything, airplane mode. Result: hope is not a power source.
9. (111) At 1% I stopped scrolling and finally heard the room; apparently people I love had been talking the whole time.
10. (98) My phone died at 1% with my boarding pass on it, promoting me from passenger to airport furniture.

## Ranking rationale

- #1 Maps/roundabout: most visual scene, turn lands on the final words,
  "I live on this roundabout now" is a consequence nobody predicts from the
  setup, warm and self-deprecating, shortest strong line. Navigation-death
  entries will exist, but the permanent-residence twist is the differentiator.
- #2 Google meta: tight and universal, self-sabotage is very recognisable;
  ranked second because the punchline is half-guessable once "Googling how
  long 1% lasts" is read, and meta-search jokes are a crowded family.
- #3 betrayal timing: true to life (1% lasts forever until needed), but
  "saving itself for betrayal" explains the joke instead of showing a scene.
- #6 checkout/payment code: vivid simile, high-stakes queue panic; slightly
  more simile than turn, and payment-code detail is region-dependent.
- #4 app-triage: lived-in detail (dimming, closing apps) but the ending
  repeats the setup rather than reversing it; longest of the strong set.
- #5 login code / #10 boarding pass: specific modern stakes, good turns,
  but both need a beat more setup than #1/#2 and read a touch longer.
- #7 resignation / #8 science / #9 heard-the-room: clean verdict lines in
  the Zhang/Feynman/Lu Xun registers respectively, but more aphorism than
  scene — weaker on the judge's "instantly recognisable moment" criterion.

## TOP PICK

At 1%, Maps managed 'Turn left in—' before dying, so I live on this roundabout now. (83 chars)

## Revision of top pick (recommended final)

At 1%, Maps got out 'Turn left in—' and died. I live on this roundabout now. (76 chars)

Revision cuts "managed … before dying, so" padding, puts the death in the
same breath as the cut-off direction, and isolates the punchline as its own
short sentence so it lands last and alone (judge criterion 5, tightness).

## meme_lookup checks

- 电量焦虑 → NO_HIT
- 最后一格电 → NO_HIT
- 手机没电 → NO_HIT
- 低电量 → NO_HIT
- 充电宝 → hit only for the unrelated homophone meme 欧巴手机充电宝;
  no candidate uses 充电宝 / charger language, so no collision.

## Kit gates verified (official kit, make.fun only)

Kit: ~/workspace/makefun-phone-dies-1pct/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29-kit/
(tarball kit.tar.gz alongside; downloaded from https://make.fun/c/<slug>/kit)

- entry_fee: null in GET /api/competitions/<slug>/requirements (= $0, no fee;
  entry_fee check threshold null) — matches page-verified $0.
- handed_over_places: none (requirements + RULES transcript gate:
  transcripts_recorded handed_over_places none) — recorded session required
  for a paid place, as planned.
- transcripts_required: true (competition.yaml submission_rule).
- Char gate: /output/entry.txt UTF-8, 1–140 chars, not only whitespace.
- Judge model: z-ai/glm-5.3-flash on OpenRouter (house call: superbot,
  reasoning effort high, ≤12,100 output tokens/verdict).
- Thinking gates: thinking_turns min_assistant_turns 5; thinking_revised
  min_file_writes 2; thinking_reproduces min 0.3, entrypoints main.ts/main.py;
  thinking_priced min_priced_share 1, min_muse_app_usage_rows 1;
  thinking_fresh min_fresh_share 1; thinking_wellformed/in_window 60s skew.
- repo_created_after_open: true; opens_at 2026-12-10 19:02:05 Beijing —
  repo must be created after that.
- Deadline: entries close 2026-12-13 06:05 Beijing (final at deadline,
  blind rounds); reward $2, 8 paid places ($0.64/$0.45/$0.31/$0.22/$0.15/
  $0.11/$0.07/$0.05), house_holds_places true, max 5 entries/day,
  license osi.
- No execution-risk flag hit in this drafting phase.
