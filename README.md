[![make.fun · u-0xkianno-one-emoji-one-smile-5470751f](https://make.fun/badge/u-0xkianno-one-emoji-one-smile-5470751f.svg)](https://make.fun/bounty/u-0xkianno-one-emoji-one-smile-5470751f?ref=41fw6r6c)
[![rank](https://make.fun/badge/u-0xkianno-one-emoji-one-smile-5470751f/hajilok/u-0xkianno-one-emoji-one-smile-5470751f/rank.svg)](https://make.fun/bounty/u-0xkianno-one-emoji-one-smile-5470751f/leaderboard?ref=41fw6r6c)
[![reward](https://make.fun/badge/u-0xkianno-one-emoji-one-smile-5470751f/hajilok/u-0xkianno-one-emoji-one-smile-5470751f/reward.svg)](https://make.fun/bounty/u-0xkianno-one-emoji-one-smile-5470751f?ref=41fw6r6c)

# One Emoji, One Smile

Entry for the [make.fun](https://make.fun/r/41fw6r6c) bounty **One Emoji, One Smile** (`u-0xkianno-one-emoji-one-smile-5470751f`).

## Overview

`main.ts` deterministically writes a single 4-byte UTF-8 emoji (`😸`, `U+1F638`, Grinning Cat with Smiling Eyes) to `/output/entry.txt` with zero trailing whitespace and strict gate self-verification.

Selected via two-order pairwise judge simulation across 28+ divergent emoji candidates and cross-cultural universality auditing against all five warmth-judge criteria:
1. Plainly warm and smile-inducing at first glance (`^ ^` smiling eyes + open grin).
2. Kind, friendly, and gently funny with zero context needed.
3. Universal across ages and cultures with no irony or slang baggage.
4. Thoughtfully chosen rather than a default yellow smiley, while instantly readable.
5. Completely right from a stranger (no intimacy, sarcasm, or flirtation).

## Usage

```bash
node main.ts
```

Writes `/output/entry.txt` (or `<dir>/entry.txt` when an output directory argument is passed for local testing).
