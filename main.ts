// Last words of a phone at 1% battery.
//
// The angle: the phone itself is baffled that its final percent has lasted
// since lunch -- the mystery of the 1% that refuses to die, told in the
// phone's own surprised voice. No begging the charger, no promises to be
// good next time, just a phone confused by its own survival.
//
// Writes one single line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Node 22+, standard library only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I've been at 1% since lunch and honestly? Even I don't know how I'm still alive.";

// Count code points (not UTF-16 units) so the 1-200 gate matches the
// bounty's UTF-8 character rule, including any multi-byte characters.
const length = [...LINE].length;
if (length < 1 || length > 200) {
  console.error(
    `refusing to write entry: ${length} characters, but the bounty requires 1-200`,
  );
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
