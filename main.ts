// Taste of Home: One Line, One Trick — entry program.
// Writes one home recipe line (dish + the one trick) to entry.txt.
// Node stdlib only, no network, deterministic output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My sister's baklava is home: pour cold honey syrup over it hot from oven so forty golden, buttery filo layers stay shatter-crisp around pistachio — interrupt her count at thirty-nine, pay a piece.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
