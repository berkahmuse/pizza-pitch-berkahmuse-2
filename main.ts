// Pitch the 1 kg High-Protein Pizza — entry for @berkahmuse-2
// make.fun competition u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0
// Deterministic program: writes one original pitch to /output/entry.txt.
// Drand anchor quoted from the drand API before the first write:
//   drand quicknet round 6690371
//   randomness 77c42ef0b609990cb9aedead197905ec72b72548416eb2873500e136481e9bd1
//   fetched 2026-12-01T16:22:50Z
// Wallet: EXesNUF7XDNnnP24HCxcSgB1KuXaPXhxEhtxQuDieFpp
import { mkdirSync, writeFileSync } from "node:fs";

// One short pitch (543 characters, inside the 1-600 gate).
// Protein math behind the claim, per 1 kg total:
//   200 g Greek yogurt 0% (~20 g) + 200 g self-raising flour (~19 g)
//   + 150 g part-skim mozzarella (~33 g) + 50 g parmesan (~17 g)
//   + 150 g grilled chicken breast (~46 g) + 100 g passata and 150 g
//   peppers/mushrooms (~3 g) = ~138 g protein, rounded to ~140 g.
// Weights: 200+200+100+150+50+150+150 = 1000 g.
const PITCH =
  "One kilo of pizza, 140 grams of protein, zero compromise. The base is 200g Greek yogurt kneaded with 200g self-raising flour \u2014 no yeast, no waiting, just dough that bakes crisp and golden. Spread 100g passata, then load 150g part-skim mozzarella, 50g parmesan and 150g garlicky grilled chicken, with peppers and mushrooms to finish. Twenty minutes at 220\u00b0C and it comes out bubbling, stretchy, charred at the edges. A whole kilo on the tray, a protein count most gym meals dream of, eaten with your hands like pizza should be. Bake it tonight.";

// MAKEFUN_OUTPUT_DIR is read as data (a path) only, so parallel builders do
// not share /output; in the grading sandbox it is unset and the program
// writes /output.
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Gate (competition.yaml): 1-600 chars, not only whitespace.
if (PITCH.length < 1 || PITCH.length > 600 || PITCH.trim().length === 0) {
  console.error(`pitch fails gate: ${PITCH.length} chars`);
  process.exit(1);
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(`${OUT_DIR}/entry.txt`, PITCH, "utf8");
