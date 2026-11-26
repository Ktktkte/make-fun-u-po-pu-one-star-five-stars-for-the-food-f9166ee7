import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One sentence, 151 characters: an alien tourist's one-star review of
// Earth that still compliments the food. The twist: the food is so good
// it is the reason for the complaint — the reviewer missed the flight
// home and was charged with defection by their own planet, and the
// deadpan verdict is that the salsa alone made it worth it.
const LINE =
  "One star: Earth's tacos were so criminally good I missed my return flight, and my home planet charged me with defection — worth it for the salsa alone.";

// Resolve entry files relative to this script file, never process.cwd().
// (The line is embedded above, so no file read is needed at run time.)
const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
