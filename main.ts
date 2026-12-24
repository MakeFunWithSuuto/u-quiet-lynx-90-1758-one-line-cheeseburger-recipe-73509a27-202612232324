import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Cooking order: bun, patty with its sear time, cheese, toppings, wrap.
const RECIPE = "Toast soft bun. Sear a thin 1.6oz beef patty 40 sec a side, salt+pepper, drape melty American cheese; mustard, ketchup, diced onion, 2 dill pickles. Wrap 1 min.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), RECIPE, "utf8");
