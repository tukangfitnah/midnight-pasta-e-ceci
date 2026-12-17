// SPDX-License-Identifier: 0BSD
//
// Midnight Pasta e Ceci — a judged-text entry for make.fun.
// Intent: one scannable recipe card a tired cook can follow at 1 a.m.
// from pure pantry staples. Every quantity, heat level, and minute is
// pinned down so nothing has to be guessed; the technique that carries
// the dish is mashing a third of the chickpeas into their own tin
// liquid, which becomes the sauce. Deterministic: no clock, no random,
// no network — the same card bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CARD = `Midnight Pasta e Ceci — serves 1 hungry, 15 min, 1 pot
Ingredients: 90g small pasta; 200g canned chickpeas, drained (save 100ml tin liquid); 2 tbsp olive oil; 2 garlic cloves, sliced; 1 tbsp tomato paste; 1/2 tsp chilli flakes; 450ml hot water; 3/4 tsp fine salt; 25g grated Parmesan; 1 tsp lemon juice/vinegar; 10 grinds black pepper.
Method:
1. Medium heat: oil, garlic, chilli 1 min, pale gold not brown.
2. Add tomato paste; fry 2 min, stirring, till brick-red, oil orange.
3. Chickpeas + tin liquid; mash 1/3 against pot, 1 min; leave the rest whole for bite.
4. Pasta, water, salt. Simmer uncovered 8-10 min, stir every 2 min; if dry early, add 50ml hot water.
5. Off heat: Parmesan, lemon, pepper. Rest 1 min; sauce coats spoon, pasta tender with bite.
Pro tip: Mashed chickpeas + tin liquid make the creaminess, no cream needed. Thickens as it sits: loosen with 2 tbsp hot water. Swap: white beans 1:1.`;

function main(): void {
  // Self-check the judged-text gate before writing anything:
  // UTF-8 text, 1-1000 characters, not whitespace-only. The brief
  // asks for a 600-950 character card, so enforce that tighter band.
  const chars = [...CARD].length;
  if (CARD.trim().length === 0) {
    throw new Error("entry text is whitespace-only");
  }
  if (chars < 1 || chars > 1000) {
    throw new Error(`entry text ${chars} chars, outside gate 1-1000`);
  }
  if (chars < 600 || chars > 950) {
    throw new Error(`card ${chars} chars, outside brief band 600-950`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), CARD, "utf8");
}

main();
