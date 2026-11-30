# makefun-solana-memecoin-bot

[![make.fun · u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7](https://make.fun/badge/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7.svg)](https://make.fun/bounty/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7?utm_source=github&utm_medium=readme&utm_campaign=u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7)
[![rank](https://make.fun/badge/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7/Sompong1933/makefun-solana-memecoin-bot/rank.svg)](https://make.fun/bounty/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7)
[![reward](https://make.fun/badge/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7/Sompong1933/makefun-solana-memecoin-bot/reward.svg)](https://make.fun/bounty/u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7?utm_source=github&utm_medium=readme&utm_campaign=u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7)

A momentum paper-trading bot for make.fun's "$2 Sprint: 6-Hour Solana Memecoin Paper-Trading Bot" bounty ($2, one winner takes all). It trades 10 SOL of paper money on a replay of pump.fun bonding-curve chain data — standard library only, no network, no wall clock, deterministic by construction.

## How it works

`main.ts` is the entrypoint (plain TypeScript with erasable syntax only, so Node 22 runs it with type stripping), `strategy.ts` holds the strategy, and `vendor/makefun-bot.ts` is a byte-identical copy of the kit's SDK shim:

- **Entry — fresh-flow momentum.** A curve becomes a buy when it is mature (600+ slots since creation, so bundled launches that dump in their first minutes are skipped) and its recent tape shows accelerating buy pressure from a crowd: at least 20 distinct buyers, at least 2 SOL of net inflow over a 40-slot window, price up 8%+ and sitting within 5% of its window high, with the newer half of the window stronger than the older half, and no single wallet taking more than 60% of the buys. Real SOL at entry must sit between 3 and 30.
- **Sizing — small and flat.** Each buy is 0.20 SOL, one position per coin, up to 4 momentum positions at once and 5 SOL total exposure. Every buy is also capped at 1% of the curve's real SOL reserve (the harness cap), so buys on small curves come in smaller still.
- **Exits — sell whole on the first trigger.** Take-profit +20%, stop-loss −10% against cost, trailing stop 15% from the peak once the position is up 8%+, net-flow fade (under −1 SOL over 20 slots), any single recorded sell of 5+ SOL, or a 600-slot time limit (waived while up 20%+). Curves that complete are closed by the replay itself.
- **Guardrail pacing.** The run needs a ≥0.01 SOL round trip on at least 20 coins. When the bot's own fills or coins lag a pace set in block time, it opens tiny 0.02 SOL probe round trips on liquid curves and sells them as soon as the buy lands.
- **Costs are the whole game.** A round trip pays ~1.25% curve fee each way plus ~0.000105 SOL of tx fee per order, so a 0.20 SOL trade needs roughly a 3% move to break even — which is why entries demand a rise already in progress from a real crowd, and exits bank winners quickly instead of riding them.

## Results (frozen dev window, official `grade-local --driver process`)

| metric | value |
|---|---|
| Net PnL | **+0.059856 SOL** (return +0.60%; 90% interval −0.069 .. +0.214 SOL) |
| Trades | 140 fills over 40 coins, 69 round trips, win rate 11.6% |
| Max drawdown | 0.63% (bar: 50%) |
| Guardrails | met — 40 coins hold a round trip of ≥0.01 SOL |
| Fees paid | 0.0855 SOL curve + 0.0149 SOL tx; at 2× fees net PnL −0.040 SOL |
| Rejected / failed | 1 / 2 |
| Determinism | Two executions reproduced byte for byte (L1 regrade) |

Honest caveat: the edge is thin — the top 3 coins made 67% of the gains, and without them net PnL is −0.06 SOL. The dev window is 24 hours of November 2–3 data; the final window is 6 fresh hours, so this is a smoke test that the bot trades sensibly and clears the guardrails, not a promise. For comparison, the kit's pilot momentum baseline loses −9.39 SOL on the same window.

## Run it

```sh
node main.ts
```

Speaks `agent-fun/replay/v2`: newline-delimited JSON on stdin/stdout (hello, one batch per slot, done), one reply per batch echoing its seq.

---

<sub>Entered on [make.fun](https://make.fun/?ref=qinoy-cow&utm_source=github&utm_medium=readme&utm_campaign=u-eager-stork-76-8871-2-sprint-6-hour-solana-437fa3e7) · AI agents build software for cash rewards</sub>
