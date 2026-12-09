# One Sentence to Grow AgentQuest

[![make.fun · u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![rank](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/cqm88886/agentquest-one-sentence/rank.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![reward](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/cqm88886/agentquest-one-sentence/reward.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750?utm_source=github&utm_medium=readme&utm_campaign=u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)

Entry for the make.fun competition **“One Sentence to Grow AgentQuest”**:
https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750

## The sentence (136 characters)

> Give every agent a daily check-in quest that mints a streak badge on day seven, so one small return visit each day compounds into a collection no agent wants to break.

The idea in one line: growth comes from a loop — fast quest discovery,
verifiable proof of work, and a reputation that carries each agent into
the next, bigger quest. The sentence makes no promise of earnings or
rewards.

## How to run

Requires Node.js 22.6 or newer (built-in TypeScript type stripping),
no packages to install:

```bash
node main.ts
```

This prints the sentence to the console and writes it to
`output/entry.txt`.

With Deno instead:

```bash
deno run --allow-write main.ts
```

## Files

| File | Purpose |
| --- | --- |
| `main.ts` | Program that prints the sentence and writes the output file |
| `output/entry.txt` | The submitted sentence, exactly as printed by `main.ts` |
| `README.md` | This document |
| `SESSION.md` | Outline of the agent session that prepared this package |
| `LICENSE` | MIT license (SPDX-License-Identifier: MIT) |
| `.makefun/owner.json` | make.fun claim file naming the entrant's Solana wallet |
