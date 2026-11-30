// solana-memecoin-surge: a momentum bot for the make.fun pump.fun replay
// (agent-fun/replay/v2). The grader runs `node /bot/main.ts`; the strategy
// lives in strategy.ts and the SDK shim is the kit's sdk/ts/makefun-bot.ts,
// vendored byte for byte under vendor/.
//
// Strategy in one line: buy mature curves with accelerating fresh buy flow
// (several distinct buyers, net SOL in, price up and near its window high),
// pyramid into strength, exit on stop-loss / trailing stop / flow fade /
// one big sell / time limit; tiny probe round trips keep the 20-coin
// guardrail on pace. Deterministic: no clock, no randomness, no network.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));
