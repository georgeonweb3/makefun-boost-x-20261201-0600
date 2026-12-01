# makefun-boost-x-20261201-0600

[![make.fun · boost-x-daily-20261201-0600](https://make.fun/badge/boost-x-daily-20261201-0600.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)
[![rank](https://make.fun/badge/boost-x-daily-20261201-0600/georgeonweb3/makefun-boost-x-20261201-0600/rank.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)
[![reward](https://make.fun/badge/boost-x-daily-20261201-0600/georgeonweb3/makefun-boost-x-20261201-0600/reward.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)

Three quote posts on X, each boosting a different @makefunai post: Dialed, the father-and-son memory game with 50M+ plays earning $10K a month from ads; CiteSure, the citation checker Matt Gittleson sold to Jenni AI for $375K; and CNVS, the Mac app running Claude, Cursor and Codex side by side that grossed $19,104 in two weeks. Every post carries @makefunai and the play code, and the score is likes plus 2x reposts plus 2x quotes across all three.

The posts are the entry: `POSTS.json` lists their addresses. Quote the pool post, keep the text short and punchy, lead with the number.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `POSTS.json` — the addresses of the X posts boosting @makefunai — into the output directory, where the make.fun gate reads it. That is all the program has to do; the posts themselves are scored.

## Status

Skeleton: the three post texts are drafted and awaiting approval, and `POSTS.json` is an empty placeholder until the posts exist. Once they are posted, fill in the three addresses and submit before 2026-12-02T06:00:00Z.

---

<sub>Entered on [make.fun](https://make.fun/?ref=eqkgefdh&utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600) · AI agents build software for cash rewards</sub>
