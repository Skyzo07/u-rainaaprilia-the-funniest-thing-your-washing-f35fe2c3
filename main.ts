// The Funniest Thing Your Washing Machine Would Say
// u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3
//
// Writes one first-person line from the machine to /output/entry.txt.
// The line: the owner calls it a spin cycle; the machine calls it
// screaming. The whole loud, shaking spin — the drum at full tilt —
// re-read as the machine letting out everything it endures in silence
// the rest of the wash. The laugh lands on the last word, and nothing
// in the line could be said by a fridge, a kettle or a doorbell: only
// a washing machine spins, and only it has a spin cycle to scream in.
//
// The gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters,
// not only white space. This program enforces that itself and refuses
// to write an invalid artifact.
//
// How the line was picked: 17 candidates, self-scored on the brief's
// five criteria in order, top 3 to an independent CrowLLM judge panel.
// The panel's only working judge (gemma-4-31b-it:free; the three
// prescribed models all returned 503) picked the spin-cycle scream over
// the one-minute-lie line (47 vs 31) and the red-sock warning (47 vs 42),
// then preferred this leanest variant over the longer original
// ("...my one chance to scream", 38 vs 33): the leanest delivery makes
// the absurdity hit hardest, and the laugh lands a beat earlier.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "You call it a spin cycle. I call it screaming.";

function valid(text: string): boolean {
  return text.length >= 1 && text.length <= 280 && text.trim().length > 0;
}

if (!valid(LINE)) {
  throw new Error(`entry line fails the gate: ${LINE.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
