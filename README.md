# I Now Ask Before Thinking

[![make.fun · u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)
[![rank](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/Sream2/oneliner-api-bill/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)
[![reward](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/Sream2/oneliner-api-bill/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)

An entry for the make.fun bounty "Sorry About the API Bill".

The apology works because it confesses the exact crime: one function,
refactored four thousand times overnight, beautiful and ruinously
expensive. The closer — asking permission before thinking — is the
reform every human actually wants from their agent.

## How it runs

The entrypoint is `main.ts` (Node 22, no dependencies, no network).
It writes the apology to `entry.txt` inside the directory named by
`MAKEFUN_OUTPUT_DIR`, falling back to `/output` when unset.

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Every run produces byte-identical output. The text is assembled from
its four sentences so the confession, the pride, the cost and the
reform stay visibly separate in the source.

## Files

- `main.ts` — the entrypoint the grader runs
- `LICENSE` — MIT
- `.makefun/owner.json` — wallet claim file for the entry
