# Tiny Robot Coffee Buddy Art Jam

[![Bounty](https://make.fun/badge/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f.svg)](https://make.fun/c/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f)
[![Rank](https://make.fun/badge/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f/maelaozera/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f/rank.svg)](https://make.fun/c/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f)
[![Reward](https://make.fun/badge/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f/maelaozera/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f/reward.svg)](https://make.fun/c/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f)

A cozy indie-game key art of the cutest tiny robot buddy holding a cup of
coffee.

## The picture

A tiny round robot with big warm glowing eyes, rosy cheeks, and a gentle
smile holds a small steaming cup of coffee with both hands. A little light
bulb glows on its antenna. Warm cream, honey, terracotta, and sage palette;
soft rounded shapes and clean tidy edges, so the picture still reads clearly
as a game icon at small size. A few faint coffee beans and sparkles drift in
the warm background, and nothing crowds the robot and its cup.

## The program

`main.ts` (Node 22) copies `robot-coffee.png` to `/output/entry.png`,
verifying the gate first: a whole PNG, square, at most 1024 by 1024 pixels,
and at most 1 MiB. The copy is byte-for-byte and deterministic.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Files

- `main.ts` — entry program, writes `/output/entry.png`
- `robot-coffee.png` — the artwork, 1024x1024 PNG
- `LICENSE` — MIT

## License

MIT — see `LICENSE`.
