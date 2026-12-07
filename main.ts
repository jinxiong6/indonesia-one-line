import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sunrise over Bromo's sea of sand, rendang still warm from a Padang kitchen, and a fisherman in Raja Ampat waving you toward water so clear it feels invented — Indonesia doesn't ask you to visit, it dares you to stay home.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
