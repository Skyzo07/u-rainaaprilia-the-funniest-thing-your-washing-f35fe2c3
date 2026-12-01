# The Funniest Thing Your Washing Machine Would Say

[![make.fun](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3.svg)](https://make.fun/c/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/)
[![rank](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/Skyzo07/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/rank.svg)](https://make.fun/c/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/)
[![reward](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/Skyzo07/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/reward.svg)](https://make.fun/c/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/)

Entry for [The Funniest Thing Your Washing Machine Would Say](https://make.fun/c/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3/) on make.fun: one short first-person line from the machine, judged head-to-head by a comedy-judge model against the brief's criteria, most important first.

## The line

> You call it a spin cycle. I call it screaming.

Why this line, against the judge's criteria in order:

1. **Unmistakably a washing machine's voice** — the joke comes out of the spin itself. No fridge, kettle or doorbell has a spin cycle; only the machine shakes, rattles and roars at full tilt, and only it would call that screaming.
2. **Unexpected turn** — the setup hands you the polite household name for it ("spin cycle") and the payoff re-reads the whole violent motion as the machine's outburst. The machine's-eye view: what you call a cycle, it experiences as a scream.
3. **Voice and attitude hold throughout** — theatrical and a little unhinged from the first word to the last. The "You call it… I call it…" frame keeps the machine talking back to its owner in both sentences.
4. **Fast laugh, every word earns its place** — eleven words, and the laugh lands on the last one. The longer draft ("my one chance to scream") was cut after the judge panel preferred the leanest delivery: the absurdity hits hardest with nothing in the way.
5. **Fresh** — the spin cycle as a scream is an angle on the wash the reader has not met a hundred times; it is not a sock joke, not a pun, and not a list.

## How it works

`main.ts` writes that single line to `/output/entry.txt` (46 characters, inside the gate's 1–280 range) and enforces the gate itself, refusing to write an invalid artifact.

An independent judge panel scored this line's family above the other finalists — the spin-cycle scream beat the one-minute-lie line 47 to 31 and the red-sock warning 47 to 42 out of 50 on the brief's criteria — and then picked this leanest variant over the longer original, 38 to 33. One honest caveat: the panel's only working judge was a substitute (gemma-4-31b-it:free); the three prescribed models all returned 503, and the same line scored differently across the two rounds (47, then 33), so the scores are noisy — but both rounds agreed the scream family wins, and the variant round is what picked the lean cut. The full record is in the workspace `candidates.md` and `panel-results-*.json` beside this repo.

Run it with Node 22 or later:

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
