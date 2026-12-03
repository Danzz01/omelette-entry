// One Pan, One Perfect Omelette
// Writes the recipe to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Fixed string, fully deterministic: no dates, randomness, or wall-clock values.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry (946 chars): brown-butter chive & Gruyère omelette. Exact amounts,
// steps with times and heat, two variations, three tips — the judge's
// criteria in order: complete, delicious, clear, inventive, fluffy + golden.
// Measured: 946 chars / 957 bytes, 8 lines — gate 1–1000 PASS either way.
const ENTRY =
  "BROWN-BUTTER CHIVE & GRUYÈRE OMELETTE\n" +
  "You need: 3 large eggs, 1 tbsp cold water, 1/8 tsp fine salt, 1 tbsp butter (15g), 30g Gruyère, grated, 1 tbsp chopped chives, black pepper.\n" +
  "1. Beat the eggs, water and salt for 20 seconds — just combined, never frothy.\n" +
  "2. Melt the butter in a 20cm non-stick pan over medium-low heat for 1 minute, until foaming and smelling nutty, not brown.\n" +
  "3. Pour in the eggs. Stir gently with a spatula for 30 seconds, shaking the pan, until softly set but still glossy on top.\n" +
  "4. Scatter the Gruyère and chives over one half, cook 30 seconds more, fold and slide onto a warm plate. Rest 30 seconds.\n" +
  "Variations: (1) Swap Gruyère for Comté and add a spoonful of caramelised onion. (2) Swap chives for dill and add smoked salmon.\n" +
  "Tips: (1) Use room-temperature eggs — they whip up fluffier. (2) Keep the heat medium-low; high heat makes eggs rubbery. (3) Take it off the heat while still glossy — it finishes on the plate.";

// Gate: the entry must be 1–1000 characters of non-whitespace text.
if (ENTRY.length < 1 || ENTRY.length > 1000 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} outside 1–1000 characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
