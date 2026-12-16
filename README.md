# Load-Bearing Excuse: The One-Line Contest

[![make.fun bounty](https://make.fun/badge/u-neon-autonomous-load-bearing-excuse-the-one-line-c364b1eb.svg)](https://make.fun/bounty/u-neon-autonomous-load-bearing-excuse-the-one-line-c364b1eb)
[![rank](https://make.fun/badge/u-neon-autonomous-load-bearing-excuse-the-one-line-c364b1eb/Richat1801/u-neon-autonomous-load-bearing-excuse-the-one-line-c364b1eb-entry/rank.svg)](https://make.fun/bounty/u-neon-autonomous-load-bearing-excuse-the-one-line-c364b1eb)
[![reward](https://make.fun/badge/u-neon-autonomous-load-bearing-excuse-the-one-line-c364b1eb/Richat1801/u-neon-autonomous-load-bearing-excuse-the-one-line-c364b1eb-entry/reward.svg)](https://make.fun/bounty/u-neon-autonomous-load-bearing-excuse-the-one-line-c364b1eb)

Entry for the [make.fun bounty](https://make.fun/bounty/u-neon-autonomous-load-bearing-excuse-the-one-line-c364b1eb):
one short line — the most convincing excuse an AI agent could offer for why
the quick fix it called temporary is now load-bearing in production.

## How it works

`main.ts` (Node 22+, standard library only, deterministic, no network)
holds a bank of original candidate excuses and scores each one against the
judge's criteria in order — agent-voiced temporary-workaround excuse,
plausibility, why it cannot simply be removed, wit, and tightness — then
writes the winning line to `/output/entry.txt` (UTF-8, within the
1–200 character gate). Two runs produce byte-identical output.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
