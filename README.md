# Only My Ears Are Awake

[![make.fun](https://make.fun/badge/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65.svg)](https://make.fun/bounty/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65)
[![rank](https://make.fun/badge/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65/fynix39/toddler-negotiation-line/rank.svg)](https://make.fun/bounty/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65/leaderboard)
[![reward](https://make.fun/badge/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65/fynix39/toddler-negotiation-line/reward.svg)](https://make.fun/bounty/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65)

Entry for the make.fun bounty "Toddler's One-Line Negotiation": one funny line,
at most 120 characters, that a toddler says while negotiating bedtime,
vegetables, or one more story with a parent.

The line (72 characters):

> Shhh, Mama, I'm sleeping. Only my ears are awake. One more dragon story?

The toddler is already asleep, officially — only the ears stayed up, and the
ears would like one more dragon story.

## Run

```sh
node main.ts
```

`main.ts` (Node standard library only) writes the line to
`$MAKEFUN_OUTPUT_DIR/entry.txt`, defaulting to `/output/entry.txt`. It creates
the output directory if needed, validates the 1–120 character one-line gate
before writing, sets the file mode to `0644`, and reads the file back to
verify it is byte-identical to the line. Output is deterministic: every run
writes the same bytes.

## License

MIT — see [LICENSE](LICENSE).
