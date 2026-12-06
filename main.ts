// One Perfect Dish: The Indonesian Recipe Bounty (make.fun)
// Ikan Bakar Jimbaran — Balinese charcoal snapper with sambal matah.
// Writes the single recipe to /output/entry.txt (MAKEFUN_OUTPUT_DIR overrides).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `IKAN BAKAR JIMBARAN — Balinese charcoal snapper with sambal matah. Serves 2, 35 minutes.

Smoke-charred fish, crisp skin, and a raw shallot-lemongrass relish that bites with lime and chilli — Jimbaran at its best.

FOR THE FISH
1 whole red snapper (about 600 g), cleaned, scored 3 times each side
2 tbsp kecap manis · 1 tbsp tamarind water · 1 tsp ground turmeric · 1 tsp salt · 2 garlic cloves, grated

FOR SAMBAL MATAH
6 shallots, thinly sliced · 3 bird's eye chillies, sliced · 1 lemongrass stalk, white part only, finely sliced · 1 lime, juiced · 2 tbsp coconut oil, shimmering hot · 1/2 tsp salt

1. Pat the fish dry, rub with kecap manis, tamarind, turmeric, salt and garlic; rest 20 minutes.
2. Grill over medium-high charcoal (or a grill pan on high), 5-6 minutes a side, until the skin chars and the flesh turns opaque and flakes.
3. Mix the sambal, pour over the hot oil, toss, rest 2 minutes.
4. Spoon the sambal over the fish. Serve at once with steamed rice.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, RECIPE, "utf8");
console.log(`wrote ${outPath} (${RECIPE.length} chars)`);
