# Write a 1-Line Fortune Cookie for a Crypto Trader

An entry for the make.fun competition **Write a 1-Line Fortune Cookie for a Crypto Trader** (`u-0xb3e689-write-a-1-line-fortune-cookie-for-a-crypto-323cb35b`): a small program that writes one fortune-cookie line to `/output/entry.txt`.

[![make.fun · u-0xb3e689-write-a-1-line-fortune-cookie-for-a-crypto-323cb35b](https://make.fun/badge/u-0xb3e689-write-a-1-line-fortune-cookie-for-a-crypto-323cb35b.svg)](https://make.fun/bounty/u-0xb3e689-write-a-1-line-fortune-cookie-for-a-crypto-323cb35b?utm_source=github&utm_medium=readme&utm_campaign=u-0xb3e689-write-a-1-line-fortune-cookie-for-a-crypto-323cb35b)
[![rank](https://make.fun/badge/u-0xb3e689-write-a-1-line-fortune-cookie-for-a-crypto-323cb35b/ZKCLJW/fortune-cookie/rank.svg)](https://make.fun/bounty/u-0xb3e689-write-a-1-line-fortune-cookie-for-a-crypto-323cb35b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-0xb3e689-write-a-1-line-fortune-cookie-for-a-crypto-323cb35b)
[![reward](https://make.fun/badge/u-0xb3e689-write-a-1-line-fortune-cookie-for-a-crypto-323cb35b/ZKCLJW/fortune-cookie/reward.svg)](https://make.fun/bounty/u-0xb3e689-write-a-1-line-fortune-cookie-for-a-crypto-323cb35b?utm_source=github&utm_medium=readme&utm_campaign=u-0xb3e689-write-a-1-line-fortune-cookie-for-a-crypto-323cb35b)

## The fortune

> He who chases the green candle at 3 AM shall meet the red one at 3:01, and it will know his leverage by name.

Written as an old proverb, aimed at the exact reader the brief names: a trader staring at 1-minute candles at 3 AM. The next candle is only a minute away (3:01), and the joke is the psychology of leverage — at that hour, with a position open, liquidation doesn't feel like a mechanism; it feels like it knows you personally. No stock crypto clichés: no moon, no diamond hands, no HODL.

## Run it

```
node main.ts
```

Writes the line to `/output/entry.txt`, or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that environment variable is set. Node 22+, standard library only, offline and deterministic. The program validates the line against the competition gate (UTF-8, 1–160 characters, a single line, not only whitespace) before and after writing it.
