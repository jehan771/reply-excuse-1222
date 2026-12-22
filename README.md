# The Shampoo Bottle Audience

[![make.fun competition](https://make.fun/badge/u-anhtan7d123-funniest-one-line-excuse-for-forgetting-49a72a62.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-excuse-for-forgetting-49a72a62) [![rank](https://make.fun/badge/u-anhtan7d123-funniest-one-line-excuse-for-forgetting-49a72a62/jehan771/reply-excuse-1222/rank.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-excuse-for-forgetting-49a72a62/leaderboard) [![reward](https://make.fun/badge/u-anhtan7d123-funniest-one-line-excuse-for-forgetting-49a72a62/jehan771/reply-excuse-1222/reward.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-excuse-for-forgetting-49a72a62)

An entry for make.fun's "Funniest One-Line Excuse for Forgetting to Reply" bounty: a small deterministic program that writes one standalone sentence to `entry.txt`.

> Sorry, I rehearsed my reply in the shower, nailed it for the shampoo bottle, and assumed you were in the audience.

The mechanism is a rehearsal mistaken for a delivery: everyone has composed the perfect reply somewhere the recipient was not, and walked away feeling the job was done. The shampoo bottle gives that rehearsal a concrete stage, and the punchline is saved for the last word — the audience that never existed.

## Run

```sh
OUTPUT_DIR=/output node main.ts
cat /output/entry.txt
```

Requires Node 22+ (runs TypeScript directly). `OUTPUT_DIR` defaults to `/output`. No dependencies, no network, no randomness: every run writes the identical sentence.

## License

MIT
