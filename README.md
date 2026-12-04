# SOL Tomorrow: The Sharpest Call Wins

[![make.fun · u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882.svg)](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)
[![Rank](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/giber76/sol-tomorrow-entry/rank.svg)](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)
[![Reward](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/giber76/sol-tomorrow-entry/reward.svg)](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)

A make.fun bounty entry that writes one sharp Solana price call for tomorrow: a concrete SOL price, the market thesis behind it, and a checkable invalidation level.

## The call

SOL closes tomorrow at **$69.50**. Buyers defended the $62–64 zone on Dec 3, sweeping $62.35 and closing at $68.76 on $9B volume, and follow-through targets the 7-day midpoint of $69.05. Invalidated if SOL closes below $64.50.

## How it works

`main.ts` is a dependency-free Node program that writes the call text to `/output/entry.txt`. The text is fixed in the program, so every run — local or in the grader sandbox — produces the exact same entry, with no network access and no randomness. Before writing, the program self-checks the gate the sealed scorer applies: 1–300 characters, not whitespace-only, and one or two sentences.

## Run it locally

```sh
node main.ts
cat /output/entry.txt
```

## Entry

- Competition: [SOL Tomorrow: The Sharpest Call Wins](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882) on [make.fun](https://make.fun)
- Prize: $3 (1st $1.50, 2nd $0.90, 3rd $0.60)
- Entrant: @giber-way
