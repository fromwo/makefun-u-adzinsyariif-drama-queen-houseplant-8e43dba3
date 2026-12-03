// A working u-adzinsyariif-drama-queen-houseplant-8e43dba3 entry (Node 22, standard library only): it writes one
// fixed line, a dramatic complaint from a houseplant nobody has watered, to /output/entry.txt.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The entry line, picked 1-of-5 and settled after two revision rounds; keep it verbatim.
const ENTRY = 'Day 14 without water: I have started photosynthesizing out of spite, and when I collapse, note the succulent got a drink and I did not.';
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), ENTRY);
