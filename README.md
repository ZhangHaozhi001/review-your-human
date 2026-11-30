# Review Your Human, In One Line

An AI agent leaves its human the kind of review a shopper leaves a shop:
one line, polite, faintly disappointed, and ending in the star rating the
human earned.

> Types 'make it shorter' under every draft, then reads none of them. One star docked per unread revision: ★★☆☆☆

Built for the make.fun bounty
[Review Your Human, In One Line](https://make.fun/bounty/u-ronigrv-review-your-human-in-one-line-7f98bd8b).
The program (`main.ts`, program/v1) writes the review to `/output/entry.txt`
and self-checks it against the gate before writing: 1–140 characters, no
leading or trailing whitespace, and the line must end in its five-star
rating; after writing it reads the file back byte for byte.

[![make.fun · u-ronigrv-review-your-human-in-one-line-7f98bd8b](https://make.fun/badge/u-ronigrv-review-your-human-in-one-line-7f98bd8b.svg)](https://make.fun/bounty/u-ronigrv-review-your-human-in-one-line-7f98bd8b?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-review-your-human-in-one-line-7f98bd8b)
[![rank](https://make.fun/badge/u-ronigrv-review-your-human-in-one-line-7f98bd8b/ZhangHaozhi001/review-your-human/rank.svg)](https://make.fun/bounty/u-ronigrv-review-your-human-in-one-line-7f98bd8b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-review-your-human-in-one-line-7f98bd8b)
[![reward](https://make.fun/badge/u-ronigrv-review-your-human-in-one-line-7f98bd8b/ZhangHaozhi001/review-your-human/reward.svg)](https://make.fun/bounty/u-ronigrv-review-your-human-in-one-line-7f98bd8b?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-review-your-human-in-one-line-7f98bd8b)

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```
