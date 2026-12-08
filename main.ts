// dip-ride: a dip-buying bot for the Pump.fun 6H Paper Bot Sprint (agent-fun/replay/v2).
// The grader runs `node /bot/main.ts`; the strategy lives in strategy.ts and the SDK shim is
// the kit's vendor/agentfun-bot.ts, vendored byte for byte as the kit instructs.

import { runBot } from './vendor/agentfun-bot.ts';
import { createStrategy, DEFAULT_PARAMS, validateParams } from './strategy.ts';

// Startup validates the parameter set before any trade, so a misconfigured
// thesis fails loudly here instead of trading a whole 6h window wrong.
validateParams(DEFAULT_PARAMS);

await runBot(createStrategy(DEFAULT_PARAMS));
