import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One sentence, 154 characters: an alien tourist's one-star review of
// Earth that still compliments the food. The twist: the food is so good
// it is the reason for the complaint — the reviewer missed the flight
// home and is now listed as a defector on their own planet.
const LINE =
  "One star: Earth's tacos were so good I missed my return flight, and now my home planet lists me as a defector — but the salsa alone was worth the treason.";

// Resolve entry files relative to this script file, never process.cwd().
// (The line is embedded above, so no file read is needed at run time.)
const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
