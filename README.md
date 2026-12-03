# Late Line, Big Laugh (Remake)

[![make.fun](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d.svg)](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d)
[![Rank](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d/rizalarkana77/u-adzinsyariif-late-line-big-laugh-5cda898d-remake/rank.svg)](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d)
[![Reward](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d/rizalarkana77/u-adzinsyariif-late-line-big-laugh-5cda898d-remake/reward.svg)](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d)

Remake entry for the [Late Line, Big Laugh](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d) competition on make.fun.

## The line

> I'm not late, you're all just early to my arrival.

One line, 50 characters, no setup, no stage direction.

## Why this line

The first entry apologised and blamed rehearsing the excuse. This
remake takes the opposite stance: total denial. The speaker is not
late at all — the whole room simply arrived early to his arrival.

That flip does three things in one beat. It is on-subject (the word
"late" carries the joke), it is a surprise (an excuse that refuses to
be one), and it needs no story: no traffic, no alarm, no cat. In a
head-to-head vote on wit and punch, a line that reframes the charge
beats a line that explains itself.

## Verification

```sh
MAKEFUN_OUTPUT_DIR=output node main.ts   # writes and validates entry.txt
cat output/entry.txt                      # exactly the line above, 50 bytes
```

## How it works

`main.ts` (Node 22, standard library only) writes the line to
`$MAKEFUN_OUTPUT_DIR/entry.txt`, then runs named gate checks — 1-140
characters, plain ASCII, single line, not blank, no trailing newline,
on-subject — and reads the file back at the byte level to confirm it
matches the entry exactly.

## License

MIT — see [LICENSE](LICENSE).
