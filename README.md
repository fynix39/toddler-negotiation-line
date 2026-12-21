# Only My Ears Are Awake

[![make.fun](https://make.fun/badge/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65.svg)](https://make.fun/bounty/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65)
[![rank](https://make.fun/badge/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65/fynix39/toddler-negotiation-line/rank.svg)](https://make.fun/bounty/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65/leaderboard)
[![reward](https://make.fun/badge/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65/fynix39/toddler-negotiation-line/reward.svg)](https://make.fun/bounty/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65)

## What this is

This repository holds one entry for a make.fun bounty that asks for a
single funny line, no longer than 120 characters, spoken by a toddler
who is trying to negotiate. The bargaining table might be bedtime, a
plate of vegetables, or one more story before lights out. Everything
has to land in that one line: the setup, the toddler logic, and the ask.

## The line

> Shhh, Mama, I'm sleeping. Only my ears are awake. One more dragon story?

That is 72 characters, comfortably inside the limit, with room to spare
for the pause a parent makes before giving in.

## Why it works

The joke runs on toddler legalism. The child opens by hushing Mama, as
if she were the one breaking the bedtime rules, then announces that
sleep has officially already happened. That claim should end the
negotiation, but the toddler immediately carves out an exception: the
ears, apparently, are still awake. If the ears are awake, then a story
would not really be keeping anyone up. The final ask is small and
specific, one more dragon story, which makes it feel like a reasonable
compromise instead of a demand. The whole bargain is absurd, polite,
and completely confident, which is exactly how a toddler negotiates.

## Running it

You need Node.js; there are no dependencies to install.

```sh
node main.ts
```

## Output behaviour

When run, the program writes the line above to `entry.txt` inside the
directory named by the `MAKEFUN_OUTPUT_DIR` environment variable. If
that variable is not set, it writes to `/output/entry.txt` instead.
The file contains exactly the 72 characters of the line, with no
trailing newline, and its permissions are set to `0644` so the grader
can always read it. Before writing, the program checks that the line
is between 1 and 120 characters, sits on a single line, and is not
only whitespace. After writing, it reads the file back and compares it
byte for byte with the intended text, failing loudly on any mismatch.
The program uses only the Node standard library, touches no network,
and produces identical output on every run.
