import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Pets Complain: One Line, One Laugh
// Tournament winner D15 (7-0): first-person cat voice, one hyper-specific
// grievance (litter box moved two inches), deadpan revenge escalation.
// Gate: entry is 110 chars, within the 1-140 char limit; UTF-8, no trailing newline.
const ENTRY =
  "You moved my litter box two inches to the left. I have used the rug ever since. The rug is the litter box now.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
