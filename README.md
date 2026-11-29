[![make.fun · news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/zeinrefo-code/news-image-20261129/rank.svg)](https://make.fun/bounty/news-image-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/zeinrefo-code/news-image-20261129/reward.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)

# The World in One Day — 29 November 2026

An entry for make.fun's **news-image-20261129** bounty ($100, 50 places).
One 1024×1024 picture that sums up the world news of Sunday 29 November
2026, laid out as a newspaper front page: the date up top, the day's
biggest story as the lead image, and the rest of the day's headlines
underneath.

## The stories in the picture

- **SCHOOL BLAST KILLS 10 IN AFGHANISTAN** — the lead. An explosion at a
  school in Kunar province, eastern Afghanistan, killed 10 people and
  wounded 110; local officials blamed a neighbouring depot storing
  mining explosives.
- **EL NINO FLOODS KILL 34 IN ECUADOR** — El Niño floods swamped Ecuador
  and northern Peru; about 47,000 people were affected.
- **SPAIN VOTES IN GENERAL ELECTION** — 38.6 million Spaniards were
  eligible to vote in Sunday's general election.
- **NETANYAHU OFFERS RIVAL FIRST TURN AS PM** — Israel's prime minister
  offered Gadi Eisenkot the first turn as prime minister in a unity
  government.
- **IRAN: HORMUZ TO REMAIN CLOSED** — Iran's army chief said the Strait
  of Hormuz would stay closed until Iran's conditions are met.
- **BLACK FRIDAY ONLINE SPEND HITS $13.1 BILLION** — US online spending
  rose 11 percent on Black Friday to a new record, per Adobe Analytics.
- **MAGNITUDE 5.0 QUAKE SHAKES LOS ANGELES** — a magnitude 5.0 quake off
  Manhattan Beach rattled homes across Los Angeles, followed by
  aftershocks.

## How it is delivered

`entry.png` is the front page itself (1024×1024, 560,550 bytes, under the
1 MiB cap). `main.ts` is a small Node.js program that hands it to the
grader: it checks the file exists, is under the size cap, starts with a
genuine PNG signature and carries a 1024×1024 IHDR, copies it to the
output directory, then verifies the copy by size, dimensions and SHA-256
digest so a damaged delivery fails loudly. A `--check` flag runs the
same validation without writing anything.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see `LICENSE`.
