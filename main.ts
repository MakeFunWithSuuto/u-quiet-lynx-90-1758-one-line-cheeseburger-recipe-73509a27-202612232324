import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Draft 1: every classic ingredient, one quantity, plain cooking order.
const RECIPE = "Toast a soft bun. Sear a thin 1.6oz beef patty, salt and pepper, melt American cheese on it. Add ketchup, mustard, diced onion and 2 pickles. Wrap 1 min.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), RECIPE, "utf8");
