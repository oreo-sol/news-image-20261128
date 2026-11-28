[![make.fun](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/oreo-sol/news-image-20261128/rank.svg)](https://make.fun/bounty/news-image-20261128)
[![reward](https://make.fun/badge/news-image-20261128/oreo-sol/news-image-20261128/reward.svg)](https://make.fun/bounty/news-image-20261128)

# The Saturday Globe — 28 November 2026

A broadsheet front page summing up the world news of Saturday 28 November 2026 in one image, built for the [make.fun competition](https://make.fun/bounty/news-image-20261128). Cream paper, red masthead, coloured region bars: blue EUROPE, red ASIA, olive MIDDLE EAST, purple AFRICA, dark-red AMERICAS, teal OCEANIA, grey GLOBAL.

41 dated, sourced stories across 7 regions: 12 illustrated leads (Kunar school blast, the record drone night over Russia, the Riyadh intercept, two MSF staff killed in Gaza, Victoria flips, Taiwan votes, the Myanmar wedding strike, the Kenya cult verdict, the Peru helicopter crash, Germany's €556bn budget, Spain votes tomorrow, Falklands drilling), 29 more numbered dispatches, a story-locator world map with the 12 leads pinned, a "The Day in UTC" timeline, and a stats strip. Sources: AP · REUTERS · RFE/RL · UKRINFORM · FRANCE 24. Claims are marked CLAIM.

## Entry

`main.ts` (Node 22, standard library only) copies `entry.png` to `/output/entry.png`. Run it with:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

The image is 1024×1024 PNG, under 1 MiB, and byte-identical on every run.
